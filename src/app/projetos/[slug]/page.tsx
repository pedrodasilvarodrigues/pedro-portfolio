import type { Metadata } from "next";
import Link from "next/link";
import { Icons } from "@/components/icons";
import { Badge, Container, PageHero } from "@/components/ui";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Projeto", description: "Estrutura de case study de projeto de Pedro Silva." };

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return (
    <main>
      <PageHero eyebrow="Case study" title={project?.title ?? "Projeto em preparação"} description={project?.description ?? "Esta página está pronta para receber objetivo, problema, solução, arquitetura, funcionalidades e galeria."} />
      <Container className="grid gap-8 pb-24 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <section className="glass rounded-2xl p-6"><h2 className="text-xl font-bold">Objetivo</h2><p className="mt-3 text-sm leading-6 text-[var(--muted)]">{project?.objective ?? "Conteúdo pronto para ser preenchido quando o projeto for publicado."}</p></section>
          <section className="glass rounded-2xl p-6"><h2 className="text-xl font-bold">Problema resolvido</h2><p className="mt-3 text-sm leading-6 text-[var(--muted)]">{project?.problem ?? "Conteúdo pronto para ser preenchido quando o projeto for publicado."}</p></section>
          <section className="glass rounded-2xl p-6"><h2 className="text-xl font-bold">Solução</h2><p className="mt-3 text-sm leading-6 text-[var(--muted)]">{project?.solution ?? "Conteúdo pronto para ser preenchido quando o projeto for publicado."}</p></section>
          <section className="glass rounded-2xl p-6"><h2 className="text-xl font-bold">Arquitetura</h2><p className="mt-3 text-sm leading-6 text-[var(--muted)]">{project?.architecture ?? "Conteúdo pronto para ser preenchido quando o projeto for publicado."}</p></section>
          <section className="glass rounded-2xl p-6">
            <h2 className="text-xl font-bold">Funcionalidades</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {(project?.features ?? ["Conteúdo pronto para ser preenchido."]).map((feature) => <div key={feature} className="rounded-xl border border-[var(--border)] px-4 py-3 text-sm text-[var(--muted)]">{feature}</div>)}
            </div>
          </section>
          <section className="grid gap-4 sm:grid-cols-2"><div className="glass grid aspect-video place-items-center rounded-2xl text-sm text-[var(--muted)]">Screenshot principal</div><div className="glass grid aspect-video place-items-center rounded-2xl text-sm text-[var(--muted)]">Detalhes da interface</div></section>
          <div className="flex justify-between text-sm font-semibold text-indigo-400"><Link href="/projetos">← Voltar para projetos</Link><Link href="/contato">Próximo projeto →</Link></div>
        </div>
        <aside className="glass h-fit rounded-2xl p-6 lg:sticky lg:top-24">
          <h2 className="font-bold">Resumo</h2>
          <div className="mt-5 grid gap-3 text-sm text-[var(--muted)]">
            <p>Status: {project?.status ?? "Em preparação"}</p>
            <p>Data: {project?.date ?? "A definir"}</p>
            <p>Tecnologias:</p>
            <div className="flex flex-wrap gap-2">{(project?.technologies ?? ["Next.js", "TypeScript"]).map((tech) => <Badge key={tech}>{tech}</Badge>)}</div>
            {project?.liveUrl ? <Link href={project.liveUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-indigo-400"><Icons.ExternalLink className="size-4" /> Abrir projeto online</Link> : null}
            <Link href="/contato" className="inline-flex items-center gap-2 text-indigo-400"><Icons.ExternalLink className="size-4" /> Solicitar projeto parecido</Link>
          </div>
        </aside>
      </Container>
    </main>
  );
}
