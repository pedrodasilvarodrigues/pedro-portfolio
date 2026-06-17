import type { Metadata } from "next";
import { Icons } from "@/components/icons";
import { MotionDiv, reveal } from "@/components/motion";
import { Badge, Container, PageHero, SectionHeading } from "@/components/ui";
import { focusAreas, stack, timeline } from "@/data/site";

export const metadata: Metadata = { title: "Sobre", description: "Conheça a trajetória, áreas de atuação e tecnologias favoritas de Pedro Silva." };

export default function AboutPage() {
  return (
    <main>
      <PageHero eyebrow="Sobre mim" title="Código com intenção, produto com identidade." description="Meu trabalho fica no encontro entre engenharia full stack, clareza visual e experiência de uso." />
      <Container className="grid gap-10 pb-24 lg:grid-cols-[0.85fr_1.15fr]">
        <MotionDiv {...reveal} className="glass aspect-[4/5] rounded-3xl p-6">
          <div className="grid h-full place-items-center rounded-2xl bg-gradient-to-br from-indigo-500/20 via-violet-400/10 to-transparent text-center">
            <div>
              <p className="text-7xl font-black text-gradient">PS</p>
              <p className="mt-3 text-sm text-[var(--muted)]">Foto profissional pronta para substituir este bloco.</p>
            </div>
          </div>
        </MotionDiv>
        <div>
          <SectionHeading title="Desenvolvedor Full Stack orientado a resultados" />
          <div className="space-y-5 text-[var(--muted)]">
            <p>Sou Pedro Silva, desenvolvedor focado em construir produtos digitais que parecem simples por fora e bem pensados por dentro. Gosto de interfaces precisas, fluxos rápidos e sistemas que continuam fáceis de evoluir.</p>
            <p>Trabalho com React, Next.js, TypeScript e tecnologias de backend modernas para transformar necessidades reais em experiências funcionais. Minha identidade visual parte de contraste, ritmo e pequenos detalhes que comunicam confiança.</p>
            <p>Este portfólio foi preparado para crescer: projetos, certificados, artigos e produtos podem ser populados pelos arquivos de dados sem mexer na arquitetura.</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">{stack.map((item) => <Badge key={item}>{item}</Badge>)}</div>
        </div>
      </Container>
      <Container className="pb-24">
        <SectionHeading eyebrow="Linha do tempo" title="Formação e experiências" />
        <div className="grid gap-4">
          {timeline.map((item) => <div key={item.year} className="glass rounded-2xl p-5"><p className="mono text-sm text-indigo-400">{item.year}</p><h3 className="mt-2 font-semibold">{item.title}</h3><p className="mt-2 text-sm text-[var(--muted)]">{item.description}</p></div>)}
        </div>
      </Container>
      <Container className="pb-24">
        <SectionHeading eyebrow="Atuação" title="Onde consigo gerar mais valor" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {focusAreas.map((area) => { const Icon = Icons[area.icon as keyof typeof Icons]; return <div key={area.title} className="border-glow glass rounded-2xl p-5"><Icon className="mb-4 size-6 text-indigo-400" /><h3 className="font-semibold">{area.title}</h3><p className="mt-2 text-sm leading-6 text-[var(--muted)]">{area.description}</p></div>; })}
        </div>
      </Container>
    </main>
  );
}
