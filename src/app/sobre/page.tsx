import type { Metadata } from "next";
import { Icons } from "@/components/icons";
import { MotionDiv, reveal } from "@/components/motion";
import { Badge, Container, PageHero, SectionHeading } from "@/components/ui";
import { focusAreas, stack } from "@/data/site";

export const metadata: Metadata = { title: "Sobre", description: "Conheça Pedro Silva e os projetos reais publicados no portfólio." };

export default function AboutPage() {
  return (
    <main>
      <PageHero eyebrow="Sobre mim" title="Desenvolvedor Full Stack em evolução." description="Tenho 1 ano de experiência criando sites e aplicações web responsivas." />
      <Container className="grid gap-10 pb-24 lg:grid-cols-[0.85fr_1.15fr]">
        <MotionDiv {...reveal} className="glass aspect-[4/5] rounded-3xl p-6">
          <div className="grid h-full place-items-center rounded-2xl bg-gradient-to-br from-indigo-500/20 via-violet-400/10 to-transparent text-center">
            <div>
              <p className="text-7xl font-black text-gradient">PS</p>
              <p className="mt-3 text-sm text-[var(--muted)]">Pedro Silva</p>
            </div>
          </div>
        </MotionDiv>
        <div>
          <SectionHeading title="Foco em projetos web publicados" />
          <div className="space-y-5 text-[var(--muted)]">
            <p>Sou Pedro Silva, desenvolvedor focado em construir interfaces web responsivas, claras e funcionais.</p>
            <p>Atualmente meu portfólio reúne 4 projetos publicados: Conecta Estudos, Agenda, Restaurante e Violão Mestre.</p>
            <p>As tecnologias usadas nesses projetos são React, Next.js, TypeScript, Tailwind CSS e Vercel.</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">{stack.map((item) => <Badge key={item}>{item}</Badge>)}</div>
        </div>
      </Container>
      <Container className="pb-24">
        <SectionHeading eyebrow="Atuação" title="Áreas presentes nos projetos" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {focusAreas.map((area) => { const Icon = Icons[area.icon as keyof typeof Icons]; return <div key={area.title} className="border-glow glass rounded-2xl p-5"><Icon className="mb-4 size-6 text-indigo-400" /><h3 className="font-semibold">{area.title}</h3><p className="mt-2 text-sm leading-6 text-[var(--muted)]">{area.description}</p></div>; })}
        </div>
      </Container>
    </main>
  );
}
