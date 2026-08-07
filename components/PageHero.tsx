import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";

type PageHeroProps = {
  eyebrow: string;
  /** The page's single H1. */
  title: string;
  intro: string;
  crumbs: Crumb[];
  children?: React.ReactNode;
};

/**
 * Standard top-of-page block for interior pages. Owns the H1 so that every
 * page built on it has exactly one.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
}: PageHeroProps) {
  return (
    <section className="sky-bg pb-16 pt-28 sm:pb-20 sm:pt-36">
      <div className="container-px">
        <Breadcrumbs crumbs={crumbs} />
        <div className="mt-8 max-w-3xl">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="section-heading mt-3">{title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-ink/70">{intro}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
