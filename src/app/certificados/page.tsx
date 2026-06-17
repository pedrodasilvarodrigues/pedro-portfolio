import type { Metadata } from "next";
import { Container, EmptyState, PageHero } from "@/components/ui";
import { certificates } from "@/data/certificates";

export const metadata: Metadata = { title: "Certificados", description: "Certificados e formações de Pedro Silva." };

export default function CertificatesPage() {
  return (
    <main>
      <PageHero eyebrow="Certificados" title="Formações e validações técnicas." description="Cards com visualização inline de PDF e download estão preparados para certificados reais." />
      <Container className="pb-24">
        {certificates.length === 0 ? <EmptyState icon="Award" title="Nenhum certificado publicado ainda." description="Quando os PDFs forem adicionados, esta página exibirá instituição, data, descrição e modal de visualização." actionLabel="Ver currículo" actionHref="/curriculo" /> : <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{certificates.map((certificate) => <article key={certificate.name} className="glass rounded-2xl p-5"><h2>{certificate.name}</h2><p>{certificate.institution}</p></article>)}</div>}
      </Container>
    </main>
  );
}
