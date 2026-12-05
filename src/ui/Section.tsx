import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "./cn";

export type SectionProps = HTMLAttributes<HTMLElement> & {
  /** Small label above the title. */
  eyebrow?: string;
  title?: string;
  intro?: ReactNode;
  /** Background tone of the full-width band. */
  tone?: "default" | "muted";
};

/** A full-width page band with a centred, max-width content column. */
export function Section({ eyebrow, title, intro, tone = "default", className, children, ...props }: SectionProps) {
  return (
    <section className={cn("py-16 sm:py-24", tone === "muted" && "bg-cream", className)} {...props}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {(eyebrow || title || intro) && (
          <header className="mb-10 max-w-2xl">
            {eyebrow && (
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand-700">{eyebrow}</p>
            )}
            {title && <h2 className="font-display text-3xl text-ink sm:text-4xl">{title}</h2>}
            {intro && <div className="mt-4 text-lg text-stone-600">{intro}</div>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
