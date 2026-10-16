"use client";

import { useEffect, useState } from "react";

// FORMULARIO DE AFILIADOS — envia cada lead por WhatsApp al numero de HosT.ia.
const WA_NUMBER = "34677659820"; // +34 677 65 98 20

export default function AffiliateForm() {
  const [ref, setRef] = useState("");
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", web: "", plan: "" });

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("ref");
    const stored = window.localStorage.getItem("hostia_aff_ref");
    const active = q || stored || "";
    if (active) {
      setRef(active);
      if (q) window.localStorage.setItem("hostia_aff_ref", q);
    }
  }, []);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const { name, email, web, plan } = form;
    if (!name || !email) return;

    const lead = { name, email, web, plan, ref: ref || "directo", ts: new Date().toISOString() };

    // Respaldo: guardar localmente
    try {
      const prev = JSON.parse(window.localStorage.getItem("hostia_leads") || "[]");
      prev.push(lead);
      window.localStorage.setItem("hostia_leads", JSON.stringify(prev));
    } catch (_) {}

    // Enviar por WhatsApp: mensaje pre-rellenado dirigido al numero de HosT.ia
    const msg =
      `*NUEVO LEAD AFILIADO* 🎯\n` +
      `━━━━━━━━━━━━━━━━\n` +
      `👤 Nombre: ${name}\n` +
      `📧 Email: ${email}\n` +
      `🌐 Web/Canal: ${web || "-"}\n` +
      `📋 Plan: ${plan || "-"}\n` +
      `🔗 Ref afiliado: ${ref || "directo"}\n` +
      `🕐 ${new Date().toLocaleString("es-ES")}\n` +
      `━━━━━━━━━━━━━━━━\n` +
      `Vía: hostia.solutions/afiliados`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-8 text-center">
        <div className="text-4xl">✅</div>
        <h3 className="mt-3 font-display text-xl font-bold text-emerald-300">¡Listo!</h3>
        <p className="mt-2 text-sm text-slate-300">
          Se ha abierto WhatsApp con tu solicitud preparada para enviar a HosT.ia
          {ref ? ` (ref: ${ref})` : ""}. Pulsa <strong>enviar</strong> y la recibiremos al instante.
        </p>
        <p className="mt-2 text-xs text-slate-500">No te hemos cobrado nada. Te contactaremos en menos de 48h.</p>
      </div>
    );
  }

  return (
    <form className="mt-8 grid gap-4 md:grid-cols-2" onSubmit={submit}>
      <input className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 outline-none focus:border-indigo-400"
        placeholder="Tu nombre *" required value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 outline-none focus:border-indigo-400"
        placeholder="Email *" type="email" required value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 outline-none focus:border-indigo-400"
        placeholder="Web / canal / comunidad" value={form.web}
        onChange={(e) => setForm({ ...form, web: e.target.value })} />
      <input className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 outline-none focus:border-indigo-400"
        placeholder="¿Cómo planeas promocionarnos?" value={form.plan}
        onChange={(e) => setForm({ ...form, plan: e.target.value })} />
      {ref && (
        <div className="md:col-span-2 rounded-lg border border-indigo-400/30 bg-indigo-500/10 px-3 py-2 text-xs text-indigo-200">
          🔗 Afiliado detectado: <code className="font-mono">?ref={ref}</code> — viaja con la solicitud.
        </div>
      )}
      <div className="md:col-span-2">
        <button type="submit" className="btn-primary w-full">Enviar solicitud por WhatsApp →</button>
      </div>
    </form>
  );
}