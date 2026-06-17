import Link from "next/link";
import { stack, socialLinks } from "@/data/site";
import { Icons, type IconName } from "./icons";
import { Container } from "./ui";

const quick = [
  ["Home", "/"],
  ["Projetos", "/projetos"],
  ["Habilidades", "/habilidades"],
  ["Contato", "/contato"],
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border)] py-12">
      <Container>
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h2 className="text-lg font-bold">Pedro Silva</h2>
            <p className="mt-3 max-w-sm text-sm leading-6 text-[var(--muted)]">Desenvolvedor Full Stack criando produtos digitais com performance, clareza e uma identidade visual precisa.</p>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold">Navegação rápida</h3>
            <div className="grid gap-2 text-sm text-[var(--muted)]">
              {quick.map(([label, href]) => <Link key={href} href={href} className="hover:text-[var(--foreground)]">{label}</Link>)}
            </div>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold">Redes sociais</h3>
            <div className="mb-5 flex gap-2">
              {socialLinks.map((link) => {
                const Icon = Icons[link.icon as IconName];
                return <Link key={link.label} href={link.href} aria-label={link.label} className="grid size-10 place-items-center rounded-full border border-[var(--border)] hover:border-indigo-500/40"><Icon className="size-4" /></Link>;
              })}
            </div>
            <p className="mono text-xs text-[var(--muted)]">Stack: {stack.slice(0, 5).join(" · ")}</p>
          </div>
        </div>
        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-[var(--border)] pt-6 text-sm text-[var(--muted)] sm:flex-row">
          <p>© 2026 Pedro Silva. Todos os direitos reservados.</p>
          <p>Feito com Next.js & Tailwind</p>
        </div>
      </Container>
    </footer>
  );
}
