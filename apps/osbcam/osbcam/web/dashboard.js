/* OSB Cam dashboard: live grid, motion feed, per-camera settings. */
(() => {
  'use strict';

  const params = new URLSearchParams(location.search);
  const $ = (sel, root = document) => root.querySelector(sel);

  let token = params.get('token') || '';
  try {
    if (token) localStorage.setItem('osb.token', token);
    else token = localStorage.getItem('osb.token') || '';
  } catch (err) { /* private mode */ }

  const withToken = (path) => {
    if (!token) return path;
    return path + (path.includes('?') ? '&' : '?') + 'token=' + encodeURIComponent(token);
  };

  async function api(path, options = {}) {
    const opts = { method: options.method || 'GET', headers: {} };
    if (token) opts.headers['X-OSB-Token'] = token;
    if (options.body !== undefined && options.body !== null) {
      opts.headers['Content-Type'] = 'application/json';
      opts.body = JSON.stringify(options.body);
    }
    const response = await fetch(path, opts);
    if (!response.ok) {
      let message = 'HTTP ' + response.status;
      try {
        const data = await response.json();
        if (data && data.error) message = data.error;
      } catch (err) { /* non-JSON error */ }
      throw new Error(message);
    }
    if (response.status === 204) return {};
    return response.json();
  }

  // ------------------------------------------------------------- utilities
  const bytes = (value) => {
    if (!value) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    let index = 0;
    let number = Number(value);
    while (number >= 1024 && index < units.length - 1) { number /= 1024; index += 1; }
    return number.toFixed(number >= 10 || index === 0 ? 0 : 1) + ' ' + units[index];
  };

  const clock = (isoValue) => {
    if (!isoValue) return '—';
    const date = new Date(isoValue);
    if (Number.isNaN(date.getTime())) return isoValue;
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  let toastTimer = 0;
  function toast(message, kind = 'ok') {
    const el = $('#toast');
    el.textContent = message;
    el.className = 'toast toast-' + kind;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 4000);
  }

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      toast('Copied to clipboard');
    } catch (err) {
      toast('Copy failed — select the text manually', 'error');
    }
  }

  // ---------------------------------------------------------------- state
  let state = null;
  let refreshTimer = 0;
  let eventSignature = '';
  let focusCamId = null;
  const cards = new Map();
  const grid = $('#grid');

  function findCam(id) {
    return state && state.cams ? state.cams.find((cam) => cam.id === id) : null;
  }

  async function refresh() {
    try {
      state = await api('/api/state');
      renderTop();
      renderHubInfo();
      renderCameras();
      renderEvents(state.events || []);
      renderFocusMeta();
      $('#empty').hidden = (state.cams || []).length > 0;
    } catch (err) {
      $('#hubName').textContent = 'disconnected';
      $('#hubName').classList.add('error');
      toast('Hub unreachable: ' + err.message, 'error');
    } finally {
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(refresh, 2500);
    }
  }

  // ------------------------------------------------------------------ top
  function renderTop() {
    const hub = state.hub;
    $('#hubName').textContent = hub.name + ' · v' + hub.version;
    $('#hubName').classList.remove('error');
    const online = state.online || 0;
    const total = (state.cams || []).length;
    const storage = state.storage || {};
    $('#topStats').innerHTML = '';
    const add = (label, value, cls) => {
      const el = document.createElement('div');
      el.className = 'stat' + (cls ? ' ' + cls : '');
      const strong = document.createElement('strong');
      strong.textContent = value;
      const span = document.createElement('span');
      span.textContent = label;
      el.append(strong, span);
      $('#topStats').append(el);
    };
    add('cameras', online + '/' + total, online === total && total ? 'good' : '');
    add('events', String((state.events || []).length));
    add('recordings', bytes(storage.recordings_bytes));
    add('free', bytes(storage.free_bytes));
    add('uptime', formatUptime(hub.uptime));
  }

  function formatUptime(seconds) {
    const total = Math.max(0, Math.floor(seconds || 0));
    const days = Math.floor(total / 86400);
    const hours = Math.floor((total % 86400) / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    if (days) return days + 'd ' + hours + 'h';
    if (hours) return hours + 'h ' + minutes + 'm';
    return minutes + 'm';
  }

  // ------------------------------------------------------------------ hub
  function renderHubInfo() {
    const hub = state.hub;
    const storage = state.storage || {};
    const list = $('#hubInfo');
    list.innerHTML = '';
    const rows = [
      ['LAN', (hub.lan || []).join(', ') || 'unknown'],
      ['Port', String(hub.port)],
      ['Discovery', 'UDP ' + hub.discovery_port],
      ['Motion', hub.motion_engine],
      ['Events on disk', bytes(storage.events_bytes)],
      ['Data dir', storage.data_dir || '—'],
      ['Auth', hub.auth ? 'token required' : 'open (no token)'],
    ];
    for (const [key, value] of rows) {
      const dt = document.createElement('dt');
      dt.textContent = key;
      const dd = document.createElement('dd');
      dd.textContent = value;
      list.append(dt, dd);
    }
  }

  // -------------------------------------------------------------- cameras
  function createCard(cam) {
    const card = document.createElement('article');
    card.className = 'cam';
    card.dataset.id = cam.id;
    card.innerHTML = `
      <div class="cam-frame">
        <img class="cam-stream" alt="">
        <div class="cam-offline"><span class="cam-offline-text">waiting for frames…</span></div>
        <div class="cam-top">
          <span class="badge"></span>
          <span class="cam-fps"></span>
        </div>
        <div class="cam-actions">
          <button class="icon" data-act="snapshot" type="button" title="Save snapshot">◉</button>
          <button class="icon" data-act="record" type="button" title="Record flag">⏺</button>
          <button class="icon" data-act="focus" type="button" title="Focus view">⤢</button>
          <button class="icon" data-act="settings" type="button" title="Camera settings">⚙</button>
        </div>
      </div>
      <div class="cam-meta">
        <div class="cam-name"></div>
        <div class="cam-sub"></div>
      </div>`;
    const img = card.querySelector('.cam-stream');
    img.addEventListener('error', () => {
      img.removeAttribute('src');
      img.dataset.live = '0';
    });
    return card;
  }

  function updateCard(card, cam) {
    const img = card.querySelector('.cam-stream');
    const offline = card.querySelector('.cam-offline-text');
    const badge = card.querySelector('.badge');
    const fps = card.querySelector('.cam-fps');
    const record = card.querySelector('[data-act="record"]');

    card.querySelector('.cam-name').textContent = cam.name;
    const bits = [];
    bits.push(cam.kind === 'node' ? 'phone node' : cam.kind.toUpperCase());
    if (cam.width && cam.height) bits.push(cam.width + '×' + cam.height);
    if (cam.fps) bits.push(cam.fps + ' fps');
    if (cam.battery !== null && cam.battery !== undefined) bits.push(Math.round(cam.battery * 100) + '%');
    if (cam.last_motion) bits.push('motion ' + clock(cam.last_motion));
    card.querySelector('.cam-sub').textContent = bits.join(' · ');

    badge.textContent = cam.status;
    badge.className = 'badge badge-' + cam.status;

    fps.textContent = cam.fps ? cam.fps + ' fps' : '';

    record.classList.toggle('active', !!cam.record);
    record.title = cam.record ? 'Recording enabled' : 'Recording disabled';

    offline.textContent = cam.detail ? cam.detail : 'waiting for frames…';
    card.classList.toggle('is-online', cam.online);
    card.classList.toggle('is-offline', !cam.online);

    if (cam.online) {
      if (img.dataset.live !== '1') {
        img.dataset.live = '1';
        img.src = withToken('/api/cams/' + cam.id + '/stream.mjpg') + '&t=' + Date.now();
      }
    } else if (img.dataset.live === '1' || img.getAttribute('src')) {
      img.removeAttribute('src');
      img.dataset.live = '0';
    }
  }

  function renderCameras() {
    const list = (state && state.cams) || [];
    const seen = new Set();
    for (const cam of list) {
      seen.add(cam.id);
      let card = cards.get(cam.id);
      if (!card) {
        card = createCard(cam);
        cards.set(cam.id, card);
        grid.appendChild(card);
      }
      updateCard(card, cam);
    }
    for (const [id, card] of Array.from(cards.entries())) {
      if (!seen.has(id)) {
        card.remove();
        cards.delete(id);
      }
    }
  }

  grid.addEventListener('click', async (event) => {
    const button = event.target.closest('button[data-act]');
    if (!button) return;
    const id = button.closest('.cam').dataset.id;
    const cam = findCam(id);
    if (!cam) return;
    const action = button.dataset.act;
    try {
      if (action === 'snapshot') {
        const result = await api('/api/cams/' + id + '/snapshot', { method: 'POST', body: {} });
        toast(result.file ? 'Saved ' + result.file : 'Snapshot saved');
      } else if (action === 'record') {
        await api('/api/cams/' + id, { method: 'POST', body: { record: !cam.record } });
        toast(cam.record ? 'Recording stopped' : 'Recording started');
        refresh();
      } else if (action === 'focus') {
        openFocus(cam);
      } else if (action === 'settings') {
        openCameraDialog(cam);
      }
    } catch (err) {
      toast(err.message, 'error');
    }
  });

  // -------------------------------------------------------------- events
  function renderEvents(events) {
    const container = $('#events');
    const signature = events.map((item) => item.id).join(',');
    if (signature === eventSignature) return;
    eventSignature = signature;
    container.innerHTML = '';
    if (!events.length) {
      const p = document.createElement('p');
      p.className = 'muted small';
      p.textContent = 'No motion detected yet.';
      container.appendChild(p);
      return;
    }
    for (const item of events) {
      const row = document.createElement('a');
      row.className = 'event';
      row.href = withToken('/media/events/' + item.thumb + '.jpg');
      row.target = '_blank';
      row.rel = 'noopener';
      const img = document.createElement('img');
      if (item.thumb) img.src = withToken('/media/events/' + item.thumb + '.jpg');
      img.alt = '';
      const main = document.createElement('span');
      main.className = 'event-main';
      const name = document.createElement('strong');
      name.textContent = item.name;
      const when = document.createElement('span');
      when.className = 'muted small';
      when.textContent = clock(item.iso);
      main.append(name, when);
      const score = document.createElement('span');
      score.className = 'event-score';
      score.textContent = Math.round((item.score || 0) * 100) + '%';
      row.append(img, main, score);
      container.appendChild(row);
    }
  }

  $('#clearEvents').addEventListener('click', async () => {
    if (!confirm('Delete all motion events and their snapshots?')) return;
    try {
      await api('/api/events/clear', { method: 'POST', body: {} });
      eventSignature = '';
      toast('Events cleared');
      refresh();
    } catch (err) {
      toast(err.message, 'error');
    }
  });

  // ------------------------------------------------------------ add camera
  const addDialog = $('#addDialog');
  $('#addBtn').addEventListener('click', () => {
    $('#addForm').reset();
    $('#addError').hidden = true;
    addDialog.showModal();
  });

  $('#addForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = event.target;
    const errorEl = $('#addError');
    errorEl.hidden = true;
    const payload = {
      name: form.name.value.trim(),
      url: form.url.value.trim(),
      fps: Number(form.fps.value) || 10,
    };
    if (form.kind.value !== 'auto') payload.kind = form.kind.value;
    try {
      await api('/api/cams', { method: 'POST', body: payload });
      addDialog.close();
      toast('Camera added');
      refresh();
    } catch (err) {
      errorEl.textContent = err.message;
      errorEl.hidden = false;
    }
  });

  // ---------------------------------------------------------- camera setup
  const cameraDialog = $('#cameraDialog');
  let editingId = null;

  function openCameraDialog(cam) {
    editingId = cam.id;
    const form = $('#cameraForm');
    $('#cameraTitle').textContent = cam.name;
    form.name.value = cam.name;
    form.width.value = cam.width || 640;
    form.fps.value = cam.fps_target || 10;
    form.quality.value = cam.quality || 0.6;
    form.record.checked = !!cam.record;
    $('#qualityValue').textContent = Math.round((cam.quality || 0.6) * 100) + '%';
    $('#cameraDetail').textContent = [
      cam.kind === 'node' ? 'Browser node' : cam.kind + ' source',
      cam.url || '',
      cam.frames ? cam.frames + ' frames received' : 'no frames yet',
      cam.dropped ? cam.dropped + ' frames dropped' : '',
    ].filter(Boolean).join(' · ');
    cameraDialog.showModal();
  }

  $('#cameraForm').addEventListener('input', (event) => {
    if (event.target.name === 'quality') {
      $('#qualityValue').textContent = Math.round(Number(event.target.value) * 100) + '%';
    }
  });

  $('#cameraForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!editingId) return;
    const form = event.target;
    try {
      await api('/api/cams/' + editingId, {
        method: 'POST',
        body: {
          name: form.name.value.trim(),
          width: Number(form.width.value) || 640,
          fps: Number(form.fps.value) || 10,
          quality: Number(form.quality.value) || 0.6,
          record: form.record.checked,
        },
      });
      cameraDialog.close();
      toast('Camera updated');
      refresh();
    } catch (err) {
      toast(err.message, 'error');
    }
  });

  $('#copyStream').addEventListener('click', () => {
    const cam = findCam(editingId);
    if (!cam) return;
    copy(location.origin + withToken('/api/cams/' + cam.id + '/stream.mjpg'));
  });

  $('#deleteCamera').addEventListener('click', async () => {
    if (!editingId) return;
    if (!confirm('Remove this camera? A phone node will stop streaming until it is reloaded.')) return;
    try {
      await api('/api/cams/' + editingId, { method: 'DELETE' });
      cameraDialog.close();
      toast('Camera removed');
      refresh();
    } catch (err) {
      toast(err.message, 'error');
    }
  });

  // -------------------------------------------------------------- settings
  const settingsDialog = $('#settingsDialog');
  $('#settingsBtn').addEventListener('click', async () => {
    try {
      const config = await api('/api/config');
      const form = $('#settingsForm');
      form.name.value = config.name || '';
      form.retention_days.value = config.recording.retention_days;
      form.auto_record.checked = !!config.recording.auto_record;
      form.auto_record_events.checked = !!config.recording.auto_record_events;
      form.motion_enabled.checked = !!config.motion.enabled;
      form.cooldown_s.value = config.motion.cooldown_s;
      form.min_score.value = config.motion.min_score;
      form.webhook.value = config.notify.webhook || '';
      form.ntfy_topic.value = config.notify.ntfy_topic || '';
      $('#settingsError').hidden = true;
      settingsDialog.showModal();
    } catch (err) {
      toast(err.message, 'error');
    }
  });

  $('#settingsForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = event.target;
    const errorEl = $('#settingsError');
    errorEl.hidden = true;
    try {
      await api('/api/config', {
        method: 'POST',
        body: {
          name: form.name.value.trim(),
          recording: {
            retention_days: Number(form.retention_days.value) || 0,
            auto_record: form.auto_record.checked,
            auto_record_events: form.auto_record_events.checked,
          },
          motion: {
            enabled: form.motion_enabled.checked,
            cooldown_s: Number(form.cooldown_s.value) || 20,
            min_score: Number(form.min_score.value) || 0.02,
          },
          notify: {
            webhook: form.webhook.value.trim(),
            ntfy_topic: form.ntfy_topic.value.trim(),
          },
        },
      });
      settingsDialog.close();
      toast('Settings saved');
      refresh();
    } catch (err) {
      errorEl.textContent = err.message;
      errorEl.hidden = false;
    }
  });

  // ------------------------------------------------------------------ scan
  const scanDialog = $('#scanDialog');

  async function runScan() {
    $('#scanStatus').textContent = 'Scanning the local network…';
    $('#scanResults').innerHTML = '';
    scanDialog.showModal();
    try {
      const result = await api('/api/scan');
      const found = result.found || [];
      $('#scanStatus').textContent = found.length
        ? found.length + ' device' + (found.length > 1 ? 's' : '') + ' found on ' + result.local_ip
        : 'Nothing found. Check that the phone app is running and on the same Wi-Fi.';
      for (const item of found) {
        const row = document.createElement('div');
        row.className = 'scan-row';
        const info = document.createElement('div');
        const title = document.createElement('strong');
        title.textContent = item.host + ':' + item.port;
        const sub = document.createElement('div');
        sub.className = 'muted small';
        sub.textContent = item.kind + ' · ' + item.url;
        info.append(title, sub);
        const button = document.createElement('button');
        button.className = 'btn';
        button.type = 'button';
        button.textContent = item.already_added ? 'Added' : 'Add camera';
        button.disabled = !!item.already_added;
        button.addEventListener('click', async () => {
          button.disabled = true;
          try {
            await api('/api/cams', {
              method: 'POST',
              body: { name: 'Phone ' + item.host.split('.').pop(), url: item.url, kind: item.kind },
            });
            button.textContent = 'Added';
            toast('Camera added');
            refresh();
          } catch (err) {
            button.disabled = false;
            toast(err.message, 'error');
          }
        });
        row.append(info, button);
        $('#scanResults').appendChild(row);
      }
    } catch (err) {
      $('#scanStatus').textContent = 'Scan failed: ' + err.message;
    }
  }

  $('#scanBtn').addEventListener('click', runScan);
  $('#emptyScan').addEventListener('click', runScan);
  $('#rescanBtn').addEventListener('click', runScan);

  // ------------------------------------------------------------------ help
  const helpDialog = $('#helpDialog');
  async function openHelp() {
    try {
      const data = await api('/api/provision');
      $('#helpUsb').textContent =
        'adb reverse tcp:8099 tcp:8099\n' +
        'adb shell am start -a android.intent.action.VIEW -d "' + data.usb.url + '" com.android.chrome';
      $('#helpWifi').textContent = data.wifi.url;
      helpDialog.showModal();
    } catch (err) {
      toast(err.message, 'error');
    }
  }
  $('#helpBtn').addEventListener('click', openHelp);
  $('#emptyHelp').addEventListener('click', openHelp);
  $('#helpUsb').addEventListener('click', () => copy($('#helpUsb').textContent));
  $('#helpWifi').addEventListener('click', () => copy($('#helpWifi').textContent));

  // ----------------------------------------------------------------- focus
  const focusDialog = $('#focusDialog');
  function openFocus(cam) {
    focusCamId = cam.id;
    $('#focusTitle').textContent = cam.name;
    const img = $('#focusImg');
    img.dataset.live = '1';
    img.src = withToken('/api/cams/' + cam.id + '/stream.mjpg') + '&t=' + Date.now();
    renderFocusMeta();
    focusDialog.showModal();
  }

  function renderFocusMeta() {
    if (!focusDialog.open || !focusCamId) return;
    const cam = findCam(focusCamId);
    if (!cam) return;
    $('#focusTitle').textContent = cam.name;
    $('#focusMeta').textContent = [
      cam.status,
      cam.width && cam.height ? cam.width + '×' + cam.height : '',
      cam.fps ? cam.fps + ' fps' : '',
      cam.frames ? cam.frames + ' frames' : '',
      cam.last_motion ? 'last motion ' + clock(cam.last_motion) : '',
    ].filter(Boolean).join(' · ');
    const record = $('#focusRecord');
    record.textContent = cam.record ? 'Stop recording' : 'Record';
    record.classList.toggle('active', !!cam.record);
  }

  $('#focusSnapshot').addEventListener('click', async () => {
    if (!focusCamId) return;
    try {
      const result = await api('/api/cams/' + focusCamId + '/snapshot', { method: 'POST', body: {} });
      toast(result.file ? 'Saved ' + result.file : 'Snapshot saved');
    } catch (err) {
      toast(err.message, 'error');
    }
  });

  $('#focusRecord').addEventListener('click', async () => {
    const cam = findCam(focusCamId);
    if (!cam) return;
    try {
      await api('/api/cams/' + cam.id, { method: 'POST', body: { record: !cam.record } });
      toast(cam.record ? 'Recording stopped' : 'Recording started');
      refresh();
    } catch (err) {
      toast(err.message, 'error');
    }
  });

  focusDialog.addEventListener('close', () => {
    const img = $('#focusImg');
    img.removeAttribute('src');
    focusCamId = null;
  });

  // --------------------------------------------------------------- closing
  document.addEventListener('click', (event) => {
    const closer = event.target.closest('[data-close]');
    if (!closer) return;
    const dialog = closer.closest('dialog');
    if (dialog) dialog.close();
  });

  // ------------------------------------------------------------------- init
  refresh();
})();
