import type { Metadata } from "next";
import { Icons } from "@/components/icons";
import { MotionDiv, reveal } from "@/components/motion";
import { Container, PageHero, SectionHeading } from "@/components/ui";
import { skills } from "@/data/site";

export const metadata: Metadata = { title: "Habilidades", description: "Skills e tecnologias de Pedro Silva." };

export default function SkillsPage() {
  return (
    <main>
      <PageHero eyebrow="Skills & Tecnologias" title="Stack enxuta para construir, medir e evoluir." description="Frontend polido, backend estático ou integrado e ferramentas que mantem o fluxo produtivo." />
      <Container className="pb-24">
        <SectionHeading title="Proficiencias principais" />
        <div className="grid gap-5 lg:grid-cols-3">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group} className="glass rounded-2xl p-6">
              <h2 className="mb-6 flex items-center gap-2 text-xl font-bold"><Icons.Code2 className="size-5 text-indigo-400" /> {group}</h2>
              <div className="grid gap-5">
                {items.map((skill, index) => (
                  <MotionDiv key={skill.name} {...reveal} transition={{ duration: 0.45, delay: index * 0.05 }}>
                    <div className="mb-2 flex justify-between text-sm"><span>{skill.name}</span><span className="text-[var(--muted)]">{skill.level}%</span></div>
                    <div className="h-2 overflow-hidden rounded-full bg-indigo-500/10"><div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-400" style={{ width: `${skill.level}%` }} /></div>
                  </MotionDiv>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </main>
  );
}
