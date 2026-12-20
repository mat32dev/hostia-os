/* OSB Cam node: runs inside a phone browser, captures the camera and streams
 * JPEG frames to the hub over WebSocket.  No dependencies, no build step. */
(() => {
  'use strict';

  const params = new URLSearchParams(location.search);
  const $ = (id) => document.getElementById(id);
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, Number(n) || lo));

  // ---------------------------------------------------------------- config
  const cfg = {
    fps: clamp(params.get('fps') || 10, 1, 30),
    quality: clamp(params.get('q') || 0.6, 0.25, 0.95),
    width: clamp(params.get('w') || 640, 160, 1920),
  };
  const facing = params.get('facing') || 'environment';
  const deviceParam = params.get('device') || '';
  const wantedName = (params.get('name') || '').trim();
  const showHud = params.get('hud') !== '0';

  let token = '';
  try {
    token = params.get('token') || localStorage.getItem('osb.token') || '';
    if (params.get('token')) localStorage.setItem('osb.token', token);
  } catch (err) { /* private mode */ }

  let nodeId = '';
  try {
    nodeId = params.get('id') || localStorage.getItem('osb.id') || '';
    if (params.get('id')) localStorage.setItem('osb.id', nodeId);
  } catch (err) { /* ignore */ }
  if (!nodeId) {
    const rand = (window.crypto && crypto.randomUUID)
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 10)
      : Math.random().toString(36).slice(2, 12);
    nodeId = 'cam-' + rand;
    try { localStorage.setItem('osb.id', nodeId); } catch (err) { /* ignore */ }
  }

  // Hub candidates: the page's own origin first, then anything passed in the
  // URL (comma separated), then friendly mDNS names.  This lets a phone find
  // the hub again if it was re-launched from a cached page.
  const origins = [];
  const addOrigin = (value) => {
    try {
      const url = new URL(value, location.href);
      if (url.protocol === 'http:' || url.protocol === 'https:') {
        const origin = url.origin;
        if (!origins.includes(origin)) origins.push(origin);
      }
    } catch (err) { /* ignore bad candidate */ }
  };
  addOrigin(location.origin);
  (params.get('hub') || '').split(',').forEach((item) => item && addOrigin(item.trim()));
  if (!origins.length) addOrigin('http://127.0.0.1:8099');

  // ---------------------------------------------------------------- state
  let ws = null;
  let wsOpen = false;
  let stopped = false;
  let failures = 0;
  let originIndex = 0;
  let stream = null;
  let video = null;
  let canvas = null;
  let ctx = null;
  let motionCanvas = null;
  let motionCtx = null;
  let previousGray = null;
  let lastMotionSent = 0;
  let rafId = 0;
  let inFlight = false;
  let lastEncode = 0;
  let sentFrames = 0;
  let droppedFrames = 0;
  let statMark = performance.now();
  let statFrames = 0;
  let measuredFps = 0;
  let battery = null;
  let charging = null;
  let wakeLock = null;
  let cameraStarting = false;
  let lastHud = '';

  // ---------------------------------------------------------------- HUD
  const dot = $('dot');
  const stateEl = $('state');
  const detailEl = $('detail');
  const countersEl = $('counters');
  const hintEl = $('hint');
  if (!showHud) $('hud').hidden = true;

  function setHud(state, detail) {
    const key = state + '|' + (detail || '');
    if (key === lastHud) return;
    lastHud = key;
    if (stateEl) stateEl.textContent = state;
    if (detailEl) detailEl.textContent = detail || '';
    if (dot) {
      dot.className = 'dot dot-' + (state === 'live' ? 'live'
        : state === 'camera' ? 'ok'
        : state === 'reconnecting' || state === 'connecting' ? 'wait'
        : state === 'stopped' ? 'off' : 'error');
    }
  }

  function setCounters() {
    if (!countersEl || !showHud) return;
    const bits = [];
    if (sentFrames) bits.push(sentFrames + ' frames');
    if (measuredFps) bits.push(measuredFps + ' fps');
    if (droppedFrames) bits.push(droppedFrames + ' dropped');
    if (canvas) bits.push(canvas.width + '×' + canvas.height);
    if (battery !== null) bits.push(Math.round(battery * 100) + '%' + (charging ? ' ⚡' : ''));
    countersEl.textContent = bits.join(' · ');
  }

  function setHint(text) {
    if (hintEl) hintEl.textContent = text || '';
  }

  // ---------------------------------------------------------------- camera
  function resizeCanvas(settings) {
    if (!canvas) return;
    const sw = Number(settings && settings.width) || 0;
    const sh = Number(settings && settings.height) || 0;
    const aspect = sw && sh ? sh / sw : 9 / 16;
    const width = Math.round(cfg.width);
    const height = Math.max(90, Math.round(width * aspect));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
  }

  async function startCamera() {
    if (cameraStarting || stream || stopped) return;
    cameraStarting = true;
    const base = {
      width: { ideal: Math.round(cfg.width * 2) },
      height: { ideal: Math.round(cfg.width * 2 * 0.5625) },
      frameRate: { ideal: Math.min(30, Math.max(cfg.fps, 10)), max: 30 },
    };
    const attempts = [];
    if (deviceParam) attempts.push({ deviceId: { exact: deviceParam } });
    attempts.push(Object.assign({ facingMode: facing }, base));
    attempts.push({ facingMode: facing });
    attempts.push({ facingMode: 'environment' });
    attempts.push(true);

    let lastError = null;
    for (const videoConstraints of attempts) {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: videoConstraints });
        video.srcObject = stream;
        await video.play();
        const track = stream.getVideoTracks()[0];
        const settings = (track && track.getSettings) ? track.getSettings() : {};
        resizeCanvas(settings);
        cameraStarting = false;
        setHud('camera', 'camera ready');
        requestWakeLock();
        startLoop();
        sendHello(settings);
        return;
      } catch (err) {
        lastError = err;
      }
    }
    cameraStarting = false;
    const name = (lastError && (lastError.name || lastError.message)) || 'unavailable';
    setHud('error', 'camera: ' + name);
    if (!navigator.mediaDevices) {
      setHint('No camera API. Open this page over https:// or http://localhost (adb reverse).');
    } else if (name === 'NotAllowedError') {
      setHint('Camera permission denied. Grant it with: adb shell appops set com.android.chrome CAMERA allow');
    } else if (name === 'NotFoundError' || name === 'OverconstrainedError') {
      setHint('Camera busy or unavailable — close other camera apps and reload.');
    }
    setTimeout(() => { if (!stream && !stopped) startCamera(); }, 8000);
  }

  function startLoop() {
    if (rafId) return;
    const step = (ts) => {
      rafId = requestAnimationFrame(step);
      maybeEncode(ts);
    };
    rafId = requestAnimationFrame(step);
  }

  // ---------------------------------------------------------------- encode
  function maybeEncode(ts) {
    if (!wsOpen || stopped || !stream || video.readyState < 2) return;
    const interval = 1000 / cfg.fps;
    if (ts - lastEncode < interval - 2) return;
    if (inFlight) { droppedFrames += 1; return; }
    if (ws.bufferedAmount > 2 * 1024 * 1024) { droppedFrames += 1; return; }
    lastEncode = ts;
    if (canvas.width === 0) resizeCanvas({});
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    detectMotion();
    inFlight = true;
    canvas.toBlob((blob) => {
      inFlight = false;
      if (!blob || !wsOpen || stopped) return;
      blob.arrayBuffer()
        .then((buffer) => {
          if (wsOpen && ws && ws.readyState === WebSocket.OPEN) {
            ws.send(buffer);
            sentFrames += 1;
          }
        })
        .catch(() => { /* encode lost a frame; next tick retries */ });
    }, 'image/jpeg', cfg.quality);
  }

  // ---------------------------------------------------------------- motion
  function detectMotion() {
    if (!motionCanvas) return;
    motionCtx.drawImage(video, 0, 0, motionCanvas.width, motionCanvas.height);
    let data;
    try {
      data = motionCtx.getImageData(0, 0, motionCanvas.width, motionCanvas.height).data;
    } catch (err) { return; }
    const gray = new Uint8Array(motionCanvas.width * motionCanvas.height);
    for (let i = 0, j = 0; i < data.length; i += 4, j += 1) {
      gray[j] = (data[i] * 77 + data[i + 1] * 150 + data[i + 2] * 29) >> 8;
    }
    if (previousGray && previousGray.length === gray.length) {
      let changed = 0;
      for (let i = 0; i < gray.length; i += 1) {
        if (Math.abs(gray[i] - previousGray[i]) > 18) changed += 1;
      }
      const score = changed / gray.length;
      const now = Date.now();
      if (score > 0.02 && now - lastMotionSent > 4000) {
        lastMotionSent = now;
        sendJson({ type: 'motion', score: Math.round(score * 1000) / 1000 });
      }
    }
    previousGray = gray;
  }

  // ---------------------------------------------------------------- socket
  function sendJson(obj) {
    if (ws && ws.readyState === WebSocket.OPEN) {
      try { ws.send(JSON.stringify(obj)); } catch (err) { /* ignore */ }
    }
  }

  function sendHello(settings) {
    const track = stream && stream.getVideoTracks()[0];
    sendJson({
      type: 'hello',
      model: (navigator.userAgentData && navigator.userAgentData.model)
        || (navigator.userAgent || '').slice(0, 60),
      width: (settings && settings.width) || (canvas && canvas.width) || 0,
      height: (settings && settings.height) || (canvas && canvas.height) || 0,
      facing: (track && track.getSettings && track.getSettings().facingMode) || facing,
      quality: cfg.quality,
    });
  }

  function connect() {
    if (stopped) return;
    const origin = origins[originIndex % origins.length];
    const query = new URLSearchParams({ id: nodeId, name: wantedName || 'Phone' });
    if (token) query.set('token', token);
    if (facing) query.set('facing', facing);
    if (canvas && canvas.width) query.set('width', String(canvas.width));
    if (canvas && canvas.height) query.set('height', String(canvas.height));
    const url = origin.replace(/^http/, 'ws') + '/ws/node?' + query.toString();
    setHud('connecting', origin);
    try {
      ws = new WebSocket(url);
    } catch (err) {
      scheduleReconnect();
      return;
    }
    ws.binaryType = 'arraybuffer';
    ws.onopen = () => {
      wsOpen = true;
      failures = 0;
      setHud('live', 'connected to ' + origin);
      setHint('');
      if (!stream) startCamera();
      sendHello();
    };
    ws.onmessage = (event) => {
      if (typeof event.data === 'string') handleMessage(event.data);
    };
    ws.onclose = () => {
      wsOpen = false;
      inFlight = false;
      if (!stopped) {
        setHud('reconnecting', 'hub at ' + origin + ' unreachable');
        scheduleReconnect();
      }
    };
    ws.onerror = () => { /* onclose follows */ };
  }

  function scheduleReconnect() {
    failures += 1;
    if (failures % 3 === 0) originIndex += 1;
    const delay = Math.min(15000, 700 * Math.pow(1.7, Math.min(failures, 8))) + Math.random() * 400;
    setTimeout(connect, delay);
  }

  function handleMessage(raw) {
    let msg;
    try { msg = JSON.parse(raw); } catch (err) { return; }
    if (!msg || typeof msg !== 'object') return;
    if (msg.type === 'welcome' || msg.type === 'config') {
      applyConfig(msg.config || (msg.cam && msg.cam.config) || msg);
      if (msg.type === 'welcome') {
        setHud('live', 'hub: ' + ((msg.hub && msg.hub.name) || 'connected'));
        if (msg.cam && msg.cam.name) document.title = 'OSB Cam — ' + msg.cam.name;
      }
    } else if (msg.type === 'stop') {
      shutdown('stopped by hub');
    } else if (msg.type === 'ping') {
      sendJson({ type: 'pong' });
    }
  }

  function applyConfig(incoming) {
    if (!incoming) return;
    let changed = false;
    const fps = Number(incoming.fps);
    if (fps && fps !== cfg.fps) { cfg.fps = clamp(fps, 1, 30); changed = true; }
    const quality = Number(incoming.quality);
    if (quality && quality !== cfg.quality) { cfg.quality = clamp(quality, 0.25, 0.95); changed = true; }
    const width = Number(incoming.width);
    if (width && width !== cfg.width) {
      cfg.width = clamp(width, 160, 1920);
      resizeCanvas((stream && stream.getVideoTracks()[0] && stream.getVideoTracks()[0].getSettings())
        || { width: canvas.width, height: canvas.height });
      changed = true;
    }
    if (changed && wsOpen) sendHello();
  }

  // ---------------------------------------------------------------- stats
  async function readBattery() {
    if (!navigator.getBattery) return;
    try {
      const manager = await navigator.getBattery();
      const update = () => { battery = manager.level; charging = manager.charging; };
      update();
      manager.addEventListener('levelchange', update);
      manager.addEventListener('chargingchange', update);
    } catch (err) { /* not supported */ }
  }

  function sendStats() {
    const now = performance.now();
    const dt = (now - statMark) / 1000;
    if (dt >= 2.9) {
      measuredFps = Math.round(((sentFrames - statFrames) / dt) * 10) / 10;
      statMark = now;
      statFrames = sentFrames;
    }
    if (!wsOpen) return;
    const track = stream && stream.getVideoTracks()[0];
    const settings = (track && track.getSettings) ? track.getSettings() : {};
    sendJson({
      type: 'stat',
      fps: measuredFps,
      dropped: droppedFrames,
      width: canvas ? canvas.width : settings.width,
      height: canvas ? canvas.height : settings.height,
      facing: settings.facingMode || facing,
      battery: battery === null ? undefined : battery,
      charging: charging === null ? undefined : charging,
    });
    setCounters();
  }

  // ---------------------------------------------------------------- system
  async function requestWakeLock() {
    if (!('wakeLock' in navigator) || document.visibilityState !== 'visible' || wakeLock) return;
    try {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => { wakeLock = null; });
    } catch (err) { /* unsupported or denied */ }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      requestWakeLock();
      setHint('');
    } else {
      setHint('Backgrounded: Android may throttle capture. Keep this tab in the foreground.');
    }
  });

  function shutdown(reason) {
    stopped = true;
    setHud('stopped', reason || 'stopped');
    setHint('This camera was stopped from the hub. Reload to restart it.');
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
    if (ws) { try { ws.close(1000); } catch (err) { /* ignore */ } }
    ws = null;
    wsOpen = false;
    if (stream) {
      stream.getTracks().forEach((track) => { try { track.stop(); } catch (err) { /* ignore */ } });
      stream = null;
    }
    if (wakeLock) { try { wakeLock.release(); } catch (err) { /* ignore */ } wakeLock = null; }
  }

  // ---------------------------------------------------------------- boot
  function boot() {
    video = $('video');
    canvas = $('canvas');
    ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
    motionCanvas = document.createElement('canvas');
    motionCanvas.width = 64;
    motionCanvas.height = 36;
    motionCtx = motionCanvas.getContext('2d', { alpha: false, willReadFrequently: true });

    if (!showHud) document.body.classList.add('hud-off');

    setHud('starting', 'requesting camera…');

    if (!window.isSecureContext) {
      setHint('Insecure origin: Chrome blocks cameras on http:// LAN addresses. Use adb reverse + http://localhost, or a camera app in hub-pull mode.');
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setHud('error', 'camera API unavailable');
      setHint('Open this page over https:// or http://localhost. On the LAN, use adb reverse.');
      return;
    }

    startCamera().then(() => {
      connect();
      setInterval(sendStats, 3000);
      setInterval(requestWakeLock, 20000);
      readBattery();
      if ('serviceWorker' in navigator && window.isSecureContext) {
        navigator.serviceWorker.register('/node-sw.js').catch(() => { /* offline cache optional */ });
      }
    });

    window.addEventListener('pagehide', () => {
      if (ws) { try { ws.close(1001); } catch (err) { /* ignore */ } }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
