import Image from "next/image";
import { BuildingIcon, HomeIcon, MapPinIcon, PhoneIcon } from "@/components/icons";
import { coverPhoto, type PortfolioProject } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site";

const telHref = `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`;

/** Category + status pills. `onDark` for evergreen grounds. */
export function ProjectBadges({ project, onDark = false }: { project: PortfolioProject; onDark?: boolean }) {
  const Icon = project.category === "Commercial installation" ? BuildingIcon : HomeIcon;
  const inProgress = project.status === "In progress";
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
          onDark ? "bg-cream/10 text-cream" : "bg-evergreen/10 text-evergreen"
        }`}
      >
        <Icon className="h-3.5 w-3.5" />
        {project.category}
      </span>
      <span
        className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
          inProgress
            ? onDark
              ? "bg-gold-light/20 text-gold-light"
              : "bg-gold/15 text-gold-dark"
            : onDark
              ? "bg-sage/30 text-cream"
              : "bg-sage/15 text-evergreen"
        }`}
      >
        {project.status}
      </span>
    </div>
  );
}

export function ProjectCard({ project }: { project: PortfolioProject }) {
  const cover = coverPhoto(project);
  const href = `/portfolio/${project.slug}`;
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-hairline bg-surface shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      <a href={href} className="relative block aspect-[4/3] overflow-hidden bg-cream-deep" tabIndex={-1} aria-hidden="true">
        <Image
          src={cover.src}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </a>
      <div className="flex flex-1 flex-col p-6">
        <ProjectBadges project={project} />
        <h2 className="mt-4 font-display text-xl font-bold leading-snug text-evergreen">
          <a href={href} className="hover:text-gold-dark">
            {project.title}
          </a>
        </h2>
        <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-muted">
          <MapPinIcon className="h-4 w-4 text-gold" />
          {project.location} &middot; {project.dateLabel}
        </p>
        <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{project.summary}</p>
        <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-hairline pt-5">
          {project.stats.slice(0, 2).map((s) => (
            <div key={s.label}>
              <dt className="text-xs uppercase tracking-wide text-muted">{s.label}</dt>
              <dd className="font-display text-lg font-bold text-evergreen">{s.value}</dd>
            </div>
          ))}
        </dl>
        <a
          href={href}
          className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-evergreen underline decoration-gold/50 underline-offset-4 hover:text-gold-dark"
        >
          View project photos <span aria-hidden="true">&rarr;</span>
          <span className="sr-only">: {project.title}</span>
        </a>
      </div>
    </article>
  );
}

/** Closing call to action, pointing at the quote form on the homepage. */
export function PortfolioCta() {
  return (
    <section className="relative overflow-hidden bg-evergreen py-16 sm:py-20">
      <div className="dot-bg pointer-events-none absolute inset-0" />
      <div className="container-px relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <span className="eyebrow eyebrow-on-dark">Your project next</span>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-cream sm:text-4xl">
            Re-roofing under solar, or ready to go solar?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-cream/80">
            We handle removals and reinstalls for homeowners and roofing contractors, and new
            residential and commercial installs across the Kansas City area. Tell us about the job and
            we&apos;ll get back to you with a clear quote.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col xl:flex-row">
          <a href="/#contact" className="btn-gold text-base">
            Get a Free Quote
          </a>
          <a href={telHref} className="btn-outline-light text-base">
            <PhoneIcon className="h-4 w-4" />
            Call {siteConfig.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
