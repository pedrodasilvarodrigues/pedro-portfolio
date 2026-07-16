import type { Metadata } from "next";
import Link from "next/link";
import { Icons } from "@/components/icons";
import { Badge, Container, PageHero } from "@/components/ui";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Projeto", description: "Projeto publicado de Pedro Silva." };

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return (
    <main>
      <PageHero eyebrow="Projeto publicado" title={project?.title ?? "Projeto não encontrado"} description={project?.description ?? "Esse projeto não está cadastrado no portfólio."} />
      <Container className="grid gap-8 pb-24 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <section className="glass rounded-2xl p-6"><h2 className="text-xl font-bold">Objetivo</h2><p className="mt-3 text-sm leading-6 text-[var(--muted)]">{project?.objective ?? "Projeto não cadastrado."}</p></section>
          <section className="glass rounded-2xl p-6"><h2 className="text-xl font-bold">Solução</h2><p className="mt-3 text-sm leading-6 text-[var(--muted)]">{project?.solution ?? "Projeto não cadastrado."}</p></section>
          <section className="glass rounded-2xl p-6">
            <h2 className="text-xl font-bold">Funcionalidades reais</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {(project?.features ?? ["Projeto não cadastrado."]).map((feature) => <div key={feature} className="rounded-xl border border-[var(--border)] px-4 py-3 text-sm text-[var(--muted)]">{feature}</div>)}
            </div>
          </section>
          <div className="flex flex-wrap justify-between gap-3 text-sm font-semibold text-indigo-400">
            <Link href="/projetos">← Voltar para projetos</Link>
            {project?.liveUrl ? <Link href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2">Acessar site <Icons.ExternalLink className="size-4" /></Link> : null}
          </div>
        </div>
        <aside className="glass h-fit rounded-2xl p-6 lg:sticky lg:top-24">
          <h2 className="font-bold">Resumo</h2>
          <div className="mt-5 grid gap-3 text-sm text-[var(--muted)]">
            <p>Status: {project?.status ?? "Não cadastrado"}</p>
            <p>Data: {project?.date ?? "Não informada"}</p>
            <p>Tecnologias:</p>
            <div className="flex flex-wrap gap-2">{(project?.technologies ?? []).map((tech) => <Badge key={tech}>{tech}</Badge>)}</div>
            {project?.liveUrl ? <Link href={project.liveUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-indigo-400"><Icons.ExternalLink className="size-4" /> Acessar site</Link> : null}
          </div>
        </aside>
      </Container>
    </main>
  );
}
