"use client";

import Link from "next/link";
import { useState } from "react";
import { useTheme } from "next-themes";
import { Icons } from "./icons";

const nav = [
  { href: "/projetos", label: "Projetos" },
  { href: "/sobre", label: "Sobre" },
  { href: "/habilidades", label: "Tecnologias" },
  { href: "/contato", label: "Contato" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const isDark = theme !== "light";

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 font-bold tracking-tight" aria-label="Pedro Silva - inicio">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-indigo-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-indigo-500" />
          </span>
          Pedro Silva
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-medium text-[var(--muted)] md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-[var(--foreground)]">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <button aria-label="Alternar tema" onClick={() => setTheme(isDark ? "light" : "dark")} className="grid size-10 place-items-center rounded-full border border-[var(--border)] transition hover:bg-indigo-500/10">
            {isDark ? <Icons.Sun className="size-4" /> : <Icons.Moon className="size-4" />}
          </button>
          <Link href="/curriculo" className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold transition hover:border-indigo-500/40">
            Currículo
          </Link>
          <Link href="/contato" className="rounded-full bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400">
            Contratar
          </Link>
        </div>
        <button aria-label="Abrir menu" onClick={() => setOpen(true)} className="grid size-10 place-items-center rounded-full border border-[var(--border)] md:hidden">
          <Icons.Menu className="size-5" />
        </button>
      </div>
      {open ? (
        <div className="fixed inset-0 z-50 bg-black/40 md:hidden" onClick={() => setOpen(false)}>
          <aside className="ml-auto h-screen w-80 max-w-[86vw] border-l border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl" onClick={(event) => event.stopPropagation()}>
            <div className="mb-8 flex items-center justify-between">
              <span className="font-bold">Pedro Silva</span>
              <button aria-label="Fechar menu" onClick={() => setOpen(false)} className="grid size-9 place-items-center rounded-full border border-[var(--border)]">
                <Icons.X className="size-4" />
              </button>
            </div>
            <nav className="grid gap-3">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-sm font-semibold hover:bg-indigo-500/10">
                  {item.label}
                </Link>
              ))}
              <Link href="/curriculo" onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-sm font-semibold hover:bg-indigo-500/10">Currículo</Link>
            </nav>
          </aside>
        </div>
      ) : null}
    </header>
  );
}
