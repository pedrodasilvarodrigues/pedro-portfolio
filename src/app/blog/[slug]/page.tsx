import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";
import { posts } from "@/data/posts";

export const metadata: Metadata = { title: "Artigo", description: "Artigo de Pedro Silva." };

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  return (
    <main>
      <PageHero eyebrow={post?.category ?? "Artigo"} title={post?.title ?? "Artigo em preparação"} description={post?.excerpt ?? "Esta rota está pronta para receber conteúdo em seções, data, categoria e tempo de leitura."} />
      <Container className="pb-24">
        <article className="glass prose prose-invert max-w-none rounded-3xl p-6 sm:p-10">
          {(post?.content ?? ["Conteúdo pendente. Adicione artigos em `src/data/posts.ts` para publicar automaticamente."]).map((paragraph) => <p key={paragraph} className="text-[var(--muted)]">{paragraph}</p>)}
        </article>
      </Container>
    </main>
  );
}
