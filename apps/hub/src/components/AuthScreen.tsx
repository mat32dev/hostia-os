'use client';

import { useState } from 'react';
import { login, registerBusiness } from '@/lib/auth';

type Mode = 'welcome' | 'login' | 'register';

export function AuthScreen() {
  const [mode, setMode] = useState<Mode>('welcome');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        // Support email or phone as the identifier.
        await login(email.trim().replace(/\s+/g, ''), password);
      } else if (mode === 'register') {
        if (!businessName.trim()) {
          setError('Escribe el nombre de tu negocio.');
          setLoading(false);
          return;
        }
        if (!email.trim()) {
          setError('Escribe tu email o teléfono.');
          setLoading(false);
          return;
        }
        await registerBusiness({ businessName, email: email.trim(), password, fullName, phone });
      }
      window.location.reload();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ha ocurrido un error.');
      setLoading(false);
    }
  }

  if (mode === 'welcome') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="w-full max-w-md text-center">
          <div className="mb-6 flex items-center justify-center gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-xl font-bold text-emerald-400">
              H
            </div>
            <span className="text-2xl font-bold text-white">HosT.ia</span>
          </div>
          <h1 className="text-3xl font-bold text-white">Gestiona tu negocio</h1>
          <p className="mt-2 text-slate-400">
            Ventas, WhatsApp, seguridad y tu agente de IA en un solo panel. Gratis para empezar.
          </p>
          <div className="mt-8 space-y-3">
            <button
              onClick={() => setMode('register')}
              className="w-full rounded-xl bg-emerald-500 px-4 py-3 font-semibold text-black transition hover:bg-emerald-400"
            >
              Crear mi negocio gratis
            </button>
            <button
              onClick={() => setMode('login')}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-medium text-white transition hover:bg-white/10"
            >
              Ya tengo cuenta — Entrar
            </button>
          </div>
          <p className="mt-6 text-xs text-slate-500">
            POS gratis para siempre · Guard 3 min de vídeo gratis · Chat 30 días gratis
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center justify-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-lg font-bold text-emerald-400">
            H
          </div>
          <span className="text-xl font-bold text-white">HosT.ia</span>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-xl font-bold text-white">
            {mode === 'login' ? 'Entrar' : 'Crear mi negocio'}
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            {mode === 'login'
              ? 'Accede a tu panel.'
              : 'Monta tu panel en menos de un minuto. Sin tarjeta.'}
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {mode === 'register' && (
              <>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-400">
                    Nombre del negocio
                  </label>
                  <input
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Mi Tienda, Mi Bar, Mi Clínica…"
                    className="w-full rounded-lg border border-white/10 bg-background px-3 py-2.5 text-sm text-white outline-none focus:border-emerald-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-400">
                    Tu nombre
                  </label>
                  <input
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Nombre y apellido"
                    className="w-full rounded-lg border border-white/10 bg-background px-3 py-2.5 text-sm text-white outline-none focus:border-emerald-400"
                  />
                </div>
              </>
            )}
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-400">
                {mode === 'register' ? 'Email (o teléfono)' : 'Email'}
              </label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={mode === 'register' ? 'tu@email.com o +34 600 000 000' : 'tu@email.com'}
                required
                className="w-full rounded-lg border border-white/10 bg-background px-3 py-2.5 text-sm text-white outline-none focus:border-emerald-400"
              />
            </div>
            {mode === 'register' && (
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-400">
                  Teléfono / WhatsApp (opcional)
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+34 600 000 000"
                  className="w-full rounded-lg border border-white/10 bg-background px-3 py-2.5 text-sm text-white outline-none focus:border-emerald-400"
                />
              </div>
            )}
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-400">Contraseña</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full rounded-lg border border-white/10 bg-background px-3 py-2.5 text-sm text-white outline-none focus:border-emerald-400"
              />
            </div>

            {error && <p className="text-sm text-red-400">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-emerald-500 px-4 py-3 font-semibold text-black transition hover:bg-emerald-400 disabled:opacity-60"
            >
              {loading
                ? 'Un momento…'
                : mode === 'login'
                  ? 'Entrar'
                  : 'Crear negocio y empezar'}
            </button>
          </form>

          <button
            onClick={() => {
              setMode(mode === 'login' ? 'register' : 'login');
              setError('');
            }}
            className="mt-4 w-full text-center text-sm text-slate-400 transition hover:text-white"
          >
            {mode === 'login'
              ? '¿No tienes cuenta? Crear mi negocio gratis'
              : '¿Ya tienes cuenta? Entrar'}
          </button>
        </div>
      </div>
    </div>
  );
}