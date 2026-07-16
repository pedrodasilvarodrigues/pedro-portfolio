import type { Metadata } from "next";
import { Icons } from "@/components/icons";
import { Container, PageHero, SectionHeading } from "@/components/ui";
import { skillGroups } from "@/data/site";

export const metadata: Metadata = { title: "Habilidades", description: "Tecnologias usadas nos projetos reais de Pedro Silva." };

export default function SkillsPage() {
  return (
    <main>
      <PageHero eyebrow="Tecnologias" title="Ferramentas usadas nos projetos publicados." description="Sem porcentagens inventadas: aqui aparecem apenas tecnologias presentes nos projetos reais do portfólio." />
      <Container className="pb-24">
        <SectionHeading title="Stack real" />
        <div className="grid gap-5 md:grid-cols-2">
          {Object.entries(skillGroups).map(([group, items]) => (
            <div key={group} className="glass rounded-2xl p-6">
              <h2 className="mb-6 flex items-center gap-2 text-xl font-bold"><Icons.Code2 className="size-5 text-indigo-400" /> {group}</h2>
              <div className="flex flex-wrap gap-3">
                {items.map((skill) => <span key={skill} className="mono rounded-full border border-[var(--border)] px-4 py-3 text-sm text-[var(--muted)]">{skill}</span>)}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </main>
  );
}
