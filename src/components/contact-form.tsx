"use client";

import { useState } from "react";
import { Icons } from "./icons";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    window.setTimeout(() => setStatus("success"), 700);
  }

  return (
    <form onSubmit={submit} className="glass grid gap-4 rounded-2xl p-5 sm:p-6">
      {["Nome", "Email", "Assunto"].map((label) => (
        <label key={label} className="grid gap-2 text-sm font-medium">
          {label}
          <input required type={label === "Email" ? "email" : "text"} className="h-11 rounded-xl border border-[var(--border)] bg-transparent px-4 text-sm" />
        </label>
      ))}
      <label className="grid gap-2 text-sm font-medium">
        Mensagem
        <textarea required rows={6} className="resize-none rounded-xl border border-[var(--border)] bg-transparent px-4 py-3 text-sm" />
      </label>
      <button className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-indigo-500 px-5 text-sm font-semibold text-white transition hover:bg-indigo-400 disabled:opacity-70" disabled={status === "loading"}>
        <Icons.Send className="size-4" />
        {status === "loading" ? "Enviando..." : "Enviar mensagem"}
      </button>
      {status === "success" ? <p role="status" className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">Mensagem registrada com sucesso. Conecte um serviço de email para envio real.</p> : null}
    </form>
  );
}
