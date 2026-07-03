import Link from "next/link";
import { Icons } from "@/components/icons";
import { MotionDiv, MotionSection, reveal } from "@/components/motion";
import { Badge, ButtonLink, Container, EmptyState, SectionHeading } from "@/components/ui";
import { projects } from "@/data/projects";
import { metrics, stack } from "@/data/site";

export default function Home() {
  return (
    <main>
      <section className="relative isolate min-h-screen overflow-hidden pt-36">
        <div className="premium-grid absolute inset-0 opacity-50" />
        <div className="absolute left-1/2 top-28 -z-10 size-80 -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl animate-ambient-1" />
        <div className="absolute bottom-10 right-0 -z-10 size-96 rounded-full bg-violet-400/15 blur-3xl animate-ambient-2" />
        <Container className="relative flex min-h-[72vh] flex-col items-center justify-center text-center">
          <MotionDiv {...reveal}>
            <Badge>✦ Disponível para projetos</Badge>
            <h1 className="text-gradient mt-7 text-[clamp(48px,10vw,96px)] font-black leading-none tracking-tight">Pedro Silva</h1>
            <p className="mt-5 text-2xl font-semibold text-[var(--muted)] sm:text-3xl">Desenvolvedor Full Stack</p>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg">Transformo ideias em produtos digitais rápidos, acessíveis e visualmente memoráveis, unindo engenharia sólida com experiência de usuário premium.</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/projetos">Ver Projetos</ButtonLink>
              <ButtonLink href="/sobre" variant="ghost">Sobre Mim</ButtonLink>
              <ButtonLink href="/curriculo" variant="outline"><Icons.ArrowDown className="mr-2 size-4" /> Currículo</ButtonLink>
            </div>
          </MotionDiv>
        </Container>
      </section>

      <section className="border-y border-[var(--border)] py-8">
        <Container className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric, index) => (
            <MotionDiv key={metric.label} {...reveal} transition={{ duration: 0.45, delay: index * 0.05 }} className="text-center">
              <p className="text-3xl font-black">{metric.value}</p>
              <p className="mt-1 text-sm text-[var(--muted)]">{metric.label}</p>
            </MotionDiv>
          ))}
        </Container>
      </section>

      <MotionSection {...reveal} className="py-24">
        <Container>
          <SectionHeading title="Projetos em destaque" action={<Link href="/projetos" className="text-sm font-semibold text-indigo-400">Ver todos →</Link>} />
          {projects.length === 0 ? <EmptyState icon="FolderOpen" title="Em breve — projetos a caminho." description="A estrutura já está pronta para receber estudos de caso completos, screenshots e links de deploy." actionLabel="Acompanhe no GitHub" actionHref="https://github.com/" /> : (
            <div className="grid gap-5 md:grid-cols-2">
              {projects.slice(0, 2).map((project) => (
                <Link key={project.slug} href={`/projetos/${project.slug}`} className="border-glow glass rounded-2xl p-6">
                  <Badge>{project.category}</Badge>
                  <h3 className="mt-4 text-2xl font-bold">{project.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{project.description}</p>
                  <span className="mt-6 inline-flex text-sm font-semibold text-indigo-400">Ver case →</span>
                </Link>
              ))}
            </div>
          )}
        </Container>
      </MotionSection>

      <section className="py-10">
        <Container>
          <SectionHeading eyebrow="Stack principal" title="Tecnologias escolhidas para produto, performance e manutenção" />
          <div className="flex flex-wrap gap-3">
            {stack.map((item) => <span key={item} title={item} className="mono rounded-full border border-[var(--border)] px-4 py-3 text-sm text-[var(--muted)] transition hover:border-indigo-500/40 hover:text-[var(--foreground)]">{item}</span>)}
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <div className="border-glow glass rounded-3xl p-8 text-center sm:p-12">
            <h2 className="text-3xl font-black tracking-tight sm:text-5xl">Vamos trabalhar juntos?</h2>
            <p className="mx-auto mt-4 max-w-xl text-[var(--muted)]">Se você precisa de um site, sistema ou produto digital com acabamento sério, eu posso ajudar do protótipo ao deploy.</p>
            <div className="mt-8"><ButtonLink href="/contato">Entrar em contato</ButtonLink></div>
          </div>
        </Container>
      </section>
    </main>
  );
}
