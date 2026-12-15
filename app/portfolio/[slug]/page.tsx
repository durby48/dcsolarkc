import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CheckIcon, MapPinIcon } from "@/components/icons";
import { PortfolioCta, ProjectBadges } from "@/components/Portfolio";
import { coverPhoto, getPortfolioProject, portfolioProjects } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site";

type Props = { params: { slug: string } };

// Every project page is built at deploy time; unknown slugs are a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return portfolioProjects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const project = getPortfolioProject(params.slug);
  if (!project) return {};
  const cover = coverPhoto(project);
  const title = `${project.title} in ${project.location}`;
  const url = `${siteConfig.url}/portfolio/${project.slug}`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/portfolio/${project.slug}` },
    openGraph: {
      type: "article",
      locale: "en_US",
      url,
      siteName: siteConfig.name,
      title: `${title} | ${siteConfig.name}`,
      description: project.summary,
      images: [{ url: cover.src, width: cover.width, height: cover.height, alt: cover.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description: project.summary,
      images: [cover.src],
    },
  };
}

export default function PortfolioProjectPage({ params }: Props) {
  const project = getPortfolioProject(params.slug);
  if (!project) notFound();

  const cover = coverPhoto(project);
  const others = portfolioProjects.filter((p) => p.slug !== project.slug);

  return (
    <>
      <Header />
      <main>
        {/* Title band over the cover photo */}
        <section className="relative overflow-hidden bg-deep pb-16 pt-32 sm:pb-20 sm:pt-40">
          <Image
            src={cover.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep via-deep/80 to-evergreen/60" />
          <div className="container-px relative">
            <nav aria-label="Breadcrumb" className="text-sm text-cream/75">
              <a href="/portfolio" className="font-semibold text-gold-light hover:underline">
                Portfolio
              </a>
              <span aria-hidden="true" className="mx-2">/</span>
              <span>{project.location}</span>
            </nav>
            <div className="mt-6">
              <ProjectBadges project={project} onDark />
            </div>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-[1.08] text-cream sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 inline-flex items-center gap-2 text-lg text-cream/85">
              <MapPinIcon className="h-5 w-5 text-gold-light" />
              {project.location} &middot; {project.dateLabel}
            </p>
            <dl className="mt-10 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
              {project.stats.map((s) => (
                <div key={s.label} className="rounded-xl border border-cream/15 bg-cream/5 px-4 py-3 backdrop-blur-sm">
                  <dt className="text-xs uppercase tracking-wide text-cream/65">{s.label}</dt>
                  <dd className="mt-1 font-display text-xl font-bold text-gold-light">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Write-up + scope */}
        <section className="bg-surface py-16 sm:py-20">
          <div className="container-px grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            <div>
              <span className="eyebrow">The project</span>
              <div className="mt-5 space-y-5 text-lg leading-relaxed text-ink-soft">
                {project.story.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
            </div>
            <aside className="card h-fit">
              <h2 className="font-display text-xl font-bold text-evergreen">What we did</h2>
              <ul className="mt-5 space-y-3">
                {project.scope.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-ink-soft">
                    <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-sage" />
                    {item}
                  </li>
                ))}
              </ul>
              <a href="/#contact" className="btn-primary mt-7 w-full">
                Get a quote for your project
              </a>
            </aside>
          </div>
        </section>

        {/* Gallery */}
        <section className="tint-bg py-16 sm:py-20" aria-labelledby="gallery-heading">
          <div className="container-px">
            <span className="eyebrow">Photos</span>
            <h2 id="gallery-heading" className="section-heading mt-3">
              From the job site
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {project.photos.map((photo) => (
                <figure key={photo.src} className="overflow-hidden rounded-2xl border border-hairline bg-surface shadow-card">
                  <a
                    href={photo.src}
                    target="_blank"
                    rel="noopener"
                    className="group relative block aspect-[4/3] overflow-hidden bg-cream-deep"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="sr-only"> (opens full-size photo)</span>
                  </a>
                  <figcaption className="px-5 py-4 text-sm leading-relaxed text-ink-soft">{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* More projects */}
        {others.length > 0 && (
          <section className="bg-surface py-14">
            <div className="container-px">
              <h2 className="font-display text-2xl font-bold text-evergreen">More of our work</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {others.map((p) => {
                  const c = coverPhoto(p);
                  return (
                    <li key={p.slug}>
                      <a
                        href={`/portfolio/${p.slug}`}
                        className="group flex items-center gap-4 rounded-2xl border border-hairline bg-cream p-3 transition-colors hover:border-gold/60"
                      >
                        <span className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-cream-deep">
                          <Image src={c.src} alt="" fill sizes="96px" className="object-cover" />
                        </span>
                        <span>
                          <span className="block font-display font-bold text-evergreen group-hover:text-gold-dark">
                            {p.title}
                          </span>
                          <span className="mt-1 block text-sm text-muted">
                            {p.location} &middot; {p.category}
                          </span>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
              <a
                href="/portfolio"
                className="mt-6 inline-block text-sm font-semibold text-evergreen underline decoration-gold/50 underline-offset-4 hover:text-gold-dark"
              >
                &larr; All projects
              </a>
            </div>
          </section>
        )}

        <PortfolioCta />
      </main>
      <Footer />
    </>
  );
}
