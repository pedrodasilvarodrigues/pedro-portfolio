import type { Metadata } from "next";
import { Badge, Container, EmptyState, PageHero } from "@/components/ui";
import { productCategories, products } from "@/data/products";

export const metadata: Metadata = { title: "Produtos", description: "Produtos digitais de Pedro Silva." };

export default function ProductsPage() {
  return (
    <main>
      <PageHero eyebrow="Produtos digitais" title="Templates, sistemas, apostilas e planilhas para acelerar trabalho real." description="A vitrine está pronta para receber produtos sem precisar mudar a estrutura." />
      <Container className="pb-24">
        <div className="mb-8 flex flex-wrap gap-2">{productCategories.map((category) => <Badge key={category}>{category}</Badge>)}</div>
        {products.length === 0 ? <EmptyState icon="BriefcaseBusiness" title="Produtos em preparação." description="Nenhum produto publicado ainda. A area já está pronta para imagens, preços e botões de compra." actionLabel="Falar sobre um produto" actionHref="/contato" /> : <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{products.map((product) => <article key={product.name} className="glass rounded-2xl p-5"><h2>{product.name}</h2><p>{product.description}</p></article>)}</div>}
      </Container>
    </main>
  );
}
