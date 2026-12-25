'use client';

import { useEffect, useMemo, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { posts, getPostLang } from '@/data/posts';
import { Clock, MessageCircle, Phone, Coins, Utensils, TerminalSquare, Download, Zap, GitBranch } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  'message-circle': MessageCircle,
  phone: Phone,
  coins: Coins,
  utensils: Utensils,
  terminal: TerminalSquare,
  download: Download,
  zap: Zap,
  'git-branch': GitBranch,
};

export default function BlogIndex() {
  const [tag, setTag] = useState<string | null>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('tag');
    if (q) setTag(q);
  }, []);

  const categories = useMemo(
    () => Array.from(new Set(posts.map((p) => p.category))).sort(),
    []
  );
  const filtered = useMemo(
    () => (tag ? posts.filter((p) => p.category === tag) : posts),
    [tag]
  );

  function pickTag(t: string | null) {
    setTag(t);
    const url = t ? `?tag=${encodeURIComponent(t)}` : '/blog/';
    window.history.replaceState({}, '', t ? url : '/blog/');
  }

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-20">
        <div className="container">
          <div className="max-w-2xl">
            <p className="eyebrow">Blog</p>
            <h1 className="section-title">
              Notas sobre <span className="gradient-text">agentes de IA</span> para tu negocio
            </h1>
            <p className="section-subtitle">
              Sin humo. Guías prácticas sobre automatización con WhatsApp, agentes de voz,
              cobros automatizados e IA para hostelería — escritas por el equipo que las despliega.
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <a
              href="/como-aparecer-en-chatgpt/"
              className="group glass flex flex-col justify-between rounded-2xl p-6 transition-all hover:border-white/25"
            >
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                  Guía destacada · Visibilidad en IA · 21 dic 2026
                </div>
                <h2 className="mt-3 font-display text-xl font-bold leading-snug text-white transition-colors group-hover:text-indigo-300">
                  Cómo aparecer en las búsquedas de ChatGPT: guía práctica sin humo
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Rastreo, contenido verificable, autoridad externa, medición de citas y plan de acción de 14 días.
                </p>
              </div>
              <span className="mt-4 text-xs font-semibold text-indigo-400">
                Leer guía completa →
              </span>
            </a>
            <a
              href="/blog/neo-saas-adhoc-que-es/"
              className="group glass flex flex-col justify-between rounded-2xl p-6 transition-all hover:border-white/25"
            >
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                  Ensayo · Categoría · 21 dic 2026
                </div>
                <h2 className="mt-3 font-display text-xl font-bold leading-snug text-white transition-colors group-hover:text-indigo-300">
                  Neo-SaaS ad hoc: el fin del software que te obliga a adaptarte
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Software pequeño, hiperespecializado y propio alrededor de un cuello de botella real de tu operación.
                </p>
              </div>
              <span className="mt-4 text-xs font-semibold text-indigo-400">
                Leer ensayo →
              </span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            <button
              onClick={() => pickTag(null)}
              className={`rounded-full border px-3 py-1 text-xs transition-colors ${!tag ? 'border-indigo-400 bg-indigo-500/20 text-white' : 'border-white/10 text-slate-400 hover:border-white/25 hover:text-white'}`}
            >
              Todos
            </button>
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => pickTag(c)}
                className={`rounded-full border px-3 py-1 text-xs transition-colors ${tag === c ? 'border-indigo-400 bg-indigo-500/20 text-white' : 'border-white/10 text-slate-400 hover:border-white/25 hover:text-white'}`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {filtered.map((post) => {
              const Icon = iconMap[post.icon] ?? MessageCircle;
              return (
                <a
                  key={post.slug}
                  href={`/blog/${post.slug}/`}
                  className="group glass flex flex-col overflow-hidden rounded-2xl transition-all hover:border-white/20 hover:bg-white/[0.05]"
                >
                  {post.cover && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={post.cover} alt={post.title} className="aspect-video w-full object-cover" height={252} width={448} />
                  )}
                  <div className="flex flex-1 flex-col p-6 pt-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${post.accent}`}
                      >
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            pickTag(post.category);
                          }}
                          className="font-semibold uppercase tracking-wider text-indigo-400 hover:underline"
                        >
                          {post.category}
                        </button>
                        <span>·</span>
                        <span>{new Date(post.date).toLocaleDateString(getPostLang(post) === 'es' ? 'es-ES' : 'en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      </div>
                    </div>

                    <h2 className="mt-5 font-display text-xl font-bold leading-snug text-white transition-colors group-hover:text-indigo-300">
                      {post.title}
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
                      {post.excerpt}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readMinutes} {getPostLang(post) === 'es' ? 'min de lectura' : 'min read'}
                      </span>
                      <span className="font-semibold text-indigo-400 transition-colors group-hover:text-indigo-300">
                        {getPostLang(post) === 'es' ? 'Leer artículo →' : 'Read article →'}
                      </span>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}