import type { Metadata } from "next";
import { Icons } from "@/components/icons";
import { ButtonLink, Container, PageHero, SectionHeading } from "@/components/ui";
import { skills, stack, timeline } from "@/data/site";

export const metadata: Metadata = { title: "Currículo", description: "Currículo visual e imprimível de Pedro Silva." };

export default function ResumePage() {
  return (
    <main>
      <PageHero eyebrow="Currículo" title="Resumo profissional imprimível." description="Uma versão visual para leitura online, com regras de impressão para gerar PDF pelo navegador." />
      <Container className="relative pb-24">
        <div className="no-print sticky top-20 z-20 mb-8 flex justify-end"><ButtonLink href="#" variant="outline"><Icons.Download className="mr-2 size-4" /> Baixar PDF</ButtonLink></div>
        <div className="glass rounded-3xl p-6 sm:p-10">
          <SectionHeading title="Pedro Silva — Desenvolvedor Full Stack" />
          <section className="mb-8"><h2 className="font-bold">Resumo</h2><p className="mt-3 text-[var(--muted)]">Desenvolvedor focado em produtos digitais modernos, combinando Next.js, TypeScript, backend e design system para criar experiências rápidas e funcionais.</p></section>
          <section className="mb-8"><h2 className="font-bold">Formação e experiência</h2><div className="mt-4 grid gap-3">{timeline.map((item) => <div key={item.year} className="border-l border-indigo-500/40 pl-4"><p className="mono text-sm text-indigo-400">{item.year}</p><p className="font-semibold">{item.title}</p><p className="text-sm text-[var(--muted)]">{item.description}</p></div>)}</div></section>
          <section className="mb-8"><h2 className="font-bold">Competências</h2><p className="mt-3 text-[var(--muted)]">{stack.join(" · ")}</p></section>
          <section><h2 className="font-bold">Certificações</h2><p className="mt-3 text-[var(--muted)]">Área preparada para certificados reais cadastrados em `src/data/certificates.ts`.</p></section>
          <section className="mt-8"><h2 className="font-bold">Skills</h2><p className="mt-3 text-[var(--muted)]">{Object.entries(skills).map(([group, items]) => `${group}: ${items.map((item) => item.name).join(", ")}`).join(" | ")}</p></section>
        </div>
      </Container>
    </main>
  );
}
