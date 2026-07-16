import type { Metadata } from "next";
import Link from "next/link";
import { Icons } from "@/components/icons";
import { EmptyState, PageHero, Container, Badge } from "@/components/ui";
import { projectCategories, projects } from "@/data/projects";

export const metadata: Metadata = { title: "Projetos", description: "Grid de projetos e estudos de caso de Pedro Silva." };

export default function ProjectsPage() {
  return (
    <main>
      <PageHero eyebrow="Projetos" title="Cases preparados para mostrar problema, solução e impacto." description="Filtros, cards e páginas individuais já estão prontos para receber trabalhos reais." />
      <Container className="pb-24">
        <div className="mb-8 flex flex-wrap gap-2">{projectCategories.map((category) => <Badge key={category}>{category}</Badge>)}</div>
        {projects.length === 0 ? (
          <EmptyState icon="FolderOpen" title="Nenhum projeto por aqui ainda." description="Estou construindo coisas incríveis. Acompanhe o progresso no GitHub." actionLabel="Ver GitHub →" actionHref="https://github.com/" />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article key={project.slug} className="border-glow glass overflow-hidden rounded-2xl">
                <div className="grid aspect-video place-items-center border-b border-[var(--border)] bg-gradient-to-br from-indigo-500/20 via-violet-400/10 to-transparent">
                  <Icons.GraduationCap className="size-14 text-indigo-300" strokeWidth={1.4} />
                </div>
                <div className="p-5">
                  <div className="mb-4 flex flex-wrap gap-2">
                    <Badge>{project.category}</Badge>
                    <Badge>{project.status}</Badge>
                  </div>
                  <h2 className="text-xl font-bold">{project.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech) => <Badge key={tech}>{tech}</Badge>)}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
                    <Link href={`/projetos/${project.slug}`} className="text-indigo-400">Ver case →</Link>
                    <Link href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[var(--muted)] hover:text-[var(--foreground)]">
                      Acessar site <Icons.ExternalLink className="size-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </Container>
    </main>
  );
}
