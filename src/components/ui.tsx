"use client";

import Link from "next/link";
import { Icons, type IconName } from "./icons";
import { MotionDiv, reveal } from "./motion";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function Badge({ children }: { children: React.ReactNode }) {
  return <span className="mono inline-flex rounded-full border px-3 py-1 text-xs font-medium" style={{ borderColor: "var(--border)", color: "var(--muted)" }}>{children}</span>;
}

export function ButtonLink({ href, children, variant = "primary" }: { href: string; children: React.ReactNode; variant?: "primary" | "ghost" | "outline" }) {
  const styles = {
    primary: "bg-indigo-500 text-white hover:bg-indigo-400",
    ghost: "text-[var(--foreground)] hover:bg-indigo-500/10",
    outline: "border text-[var(--foreground)] hover:border-indigo-500/40 hover:bg-indigo-500/10",
  };
  return (
    <Link href={href} className={`inline-flex h-11 items-center justify-center rounded-full px-5 text-sm font-semibold transition ${styles[variant]}`} style={variant === "outline" ? { borderColor: "var(--border)" } : undefined}>
      {children}
    </Link>
  );
}

export function SectionHeading({ eyebrow, title, action }: { eyebrow?: string; title: string; action?: React.ReactNode }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        {eyebrow ? <p className="mono mb-3 text-xs uppercase tracking-[0.22em] text-indigo-400">{eyebrow}</p> : null}
        <h2 className="soft-gradient-text text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      </div>
      {action}
    </div>
  );
}

export function EmptyState({ icon, title, description, actionLabel, actionHref }: { icon: IconName; title: string; description: string; actionLabel: string; actionHref: string }) {
  const Icon = Icons[icon];
  return (
    <MotionDiv {...reveal} className="glass flex min-h-72 flex-col items-center justify-center rounded-2xl p-8 text-center">
      <Icon aria-hidden className="mb-5 size-14 text-indigo-400" strokeWidth={1.4} />
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-3 max-w-md text-sm leading-6 text-[var(--muted)]">{description}</p>
      <ButtonLink href={actionHref} variant="outline">
        {actionLabel}
      </ButtonLink>
    </MotionDiv>
  );
}

export function PageHero({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <section className="relative overflow-hidden pt-36 pb-16">
      <div className="premium-grid absolute inset-0 opacity-40" />
      <Container className="relative">
        <Badge>{eyebrow}</Badge>
        <h1 className="mt-6 max-w-4xl text-5xl font-black tracking-tight sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">{description}</p>
      </Container>
    </section>
  );
}
