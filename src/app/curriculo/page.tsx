import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink, Container, PageHero, SectionHeading } from "@/components/ui";
import { projects } from "@/data/projects";
import { stack } from "@/data/site";

export const metadata: Metadata = { title: "Currículo", description: "Resumo profissional de Pedro Silva." };

export default function ResumePage() {
  return (
    <main>
      <PageHero eyebrow="Currículo" title="Resumo profissional." description="Informações diretas e reais sobre experiência, projetos publicados e tecnologias usadas." />
      <Container className="relative pb-24">
        <div className="glass rounded-3xl p-6 sm:p-10">
          <SectionHeading title="Pedro Silva — Desenvolvedor Full Stack" />
          <section className="mb-8"><h2 className="font-bold">Resumo</h2><p className="mt-3 text-[var(--muted)]">Desenvolvedor com 1 ano de experiência, focado em criar sites e aplicações web responsivas com React, Next.js, TypeScript, Tailwind CSS e publicação na Vercel.</p></section>
          <section className="mb-8"><h2 className="font-bold">Projetos publicados</h2><div className="mt-4 grid gap-3">{projects.map((project) => <Link key={project.slug} href={`/projetos/${project.slug}`} className="rounded-xl border border-[var(--border)] px-4 py-3 text-sm text-[var(--muted)] transition hover:border-indigo-500/40 hover:text-[var(--foreground)]">{project.title}</Link>)}</div></section>
          <section className="mb-8"><h2 className="font-bold">Tecnologias usadas</h2><p className="mt-3 text-[var(--muted)]">{stack.join(" · ")}</p></section>
          <ButtonLink href="/contato">Entrar em contato</ButtonLink>
        </div>
      </Container>
    </main>
  );
}
