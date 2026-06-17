import type { Metadata } from "next";
import { Icons } from "@/components/icons";
import { Badge, Container, EmptyState, PageHero } from "@/components/ui";
import { postCategories, posts } from "@/data/posts";

export const metadata: Metadata = { title: "Blog", description: "Artigos de Pedro Silva sobre desenvolvimento, carreira, tutoriais e projetos." };

export default function BlogPage() {
  return (
    <main>
      <PageHero eyebrow="Blog" title="Notas de desenvolvimento, carreira e projetos." description="Busca, filtros e grid estão prontos para uma biblioteca de artigos estática." />
      <Container className="pb-24">
        <label className="mb-5 flex h-12 items-center gap-3 rounded-full border border-[var(--border)] px-5 text-[var(--muted)]"><Icons.Search className="size-4" /><input placeholder="Buscar artigos..." className="w-full bg-transparent text-sm outline-none" /></label>
        <div className="mb-8 flex flex-wrap gap-2">{postCategories.map((category) => <Badge key={category}>{category}</Badge>)}</div>
        {posts.length === 0 ? <EmptyState icon="BookOpen" title="Nenhum artigo publicado ainda." description="Os artigos serão exibidos aqui com categoria, resumo, tempo de leitura e data." actionLabel="Sugerir assunto" actionHref="/contato" /> : <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{posts.map((post) => <article key={post.slug} className="glass rounded-2xl p-5"><h2>{post.title}</h2><p>{post.excerpt}</p></article>)}</div>}
      </Container>
    </main>
  );
}
