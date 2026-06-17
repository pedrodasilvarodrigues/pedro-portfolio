import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { Icons, type IconName } from "@/components/icons";
import { Container, PageHero } from "@/components/ui";
import { socialLinks } from "@/data/site";

export const metadata: Metadata = { title: "Contato", description: "Entre em contato com Pedro Silva para projetos e parcerias." };

export default function ContactPage() {
  return (
    <main>
      <PageHero eyebrow="Contato" title="Tem uma ideia? Vamos transformar em produto." description="Envie uma mensagem ou escolha um canal social para iniciar a conversa." />
      <Container className="grid gap-8 pb-24 lg:grid-cols-[1.1fr_0.9fr]">
        <ContactForm />
        <aside className="space-y-5">
          <div className="glass rounded-2xl p-6"><h2 className="font-bold">Canais</h2><div className="mt-5 grid gap-3">{socialLinks.map((link) => { const Icon = Icons[link.icon as IconName]; return <Link key={link.label} href={link.href} className="flex items-center gap-3 rounded-xl border border-[var(--border)] px-4 py-3 text-sm hover:border-indigo-500/40"><Icon className="size-4 text-indigo-400" /> {link.label}</Link>; })}</div></div>
          <div className="glass rounded-2xl p-6"><h2 className="flex items-center gap-2 font-bold"><Icons.MapPin className="size-5 text-indigo-400" /> São Paulo, Brasil</h2><p className="mt-3 text-sm leading-6 text-[var(--muted)]">Disponível para projetos remotos, produtos digitais e parcerias sob demanda.</p></div>
        </aside>
      </Container>
    </main>
  );
}
