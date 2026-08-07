import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";

import {
  cityPath,
  completedCities,
  portfolioTotals,
  servedCities,
} from "@/lib/portfolio";
import { siteConfig } from "@/lib/site";
import { absoluteUrl, breadcrumbSchema, pageMetadata } from "@/lib/seo";

/**
 * PRIVACY: this page renders only the aggregate fields in data/portfolio.json —
 * city, state, project count, panel count. Customer names, street addresses,
 * job numbers and dollar values must never appear here. See handoff §5.4 and
 * the guard in scripts/fetch-portfolio.mjs.
 */

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Completed Projects", path: "/completed-projects" },
];

export const metadata = pageMetadata({
  title: "Completed Solar Projects by City",
  description: `${portfolioTotals.projects} completed solar projects and ${portfolioTotals.panels} panels installed across the Kansas City metro — broken down by city.`,
  path: "/completed-projects",
});

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "DC Solar KC completed projects by city",
  itemListElement: completedCities.map((city, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: `${city.city}, ${city.state} — ${city.projects} completed ${
      city.projects === 1 ? "project" : "projects"
    }, ${city.panels} panels installed`,
    url: absoluteUrl(cityPath(city.slug)),
  })),
};

export default function CompletedProjectsPage() {
  const inProgress = servedCities.filter((c) => !c.hasCompletedWork);
  const maxPanels = Math.max(...completedCities.map((c) => c.panels), 1);

  return (
    <>
      <JsonLd schema={[itemListSchema, breadcrumbSchema(crumbs)]} />
      <Header />
      <main>
        <PageHero
          eyebrow="Our track record"
          title="Completed solar projects across the metro"
          intro="Every finished job we've done, grouped by city. Two numbers per city: projects completed and panels installed."
          crumbs={crumbs}
        >
          <dl className="mt-8 flex flex-wrap gap-4">
            <div className="rounded-2xl border border-ink/10 bg-white/70 px-7 py-5">
              <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-ocean">
                Completed projects
              </dt>
              <dd className="mt-1 font-display text-4xl font-bold text-ink">
                {portfolioTotals.projects}
              </dd>
            </div>
            <div className="rounded-2xl border border-ink/10 bg-white/70 px-7 py-5">
              <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-ocean">
                Panels installed
              </dt>
              <dd className="mt-1 font-display text-4xl font-bold text-ink">
                {portfolioTotals.panels}
              </dd>
            </div>
            <div className="rounded-2xl border border-ink/10 bg-white/70 px-7 py-5">
              <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-ocean">
                Cities served
              </dt>
              <dd className="mt-1 font-display text-4xl font-bold text-ink">
                {completedCities.length}
              </dd>
            </div>
          </dl>
        </PageHero>

        <section className="bg-cream py-16 sm:py-20">
          <div className="container-px">
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              By city
            </h2>

            <ul className="mt-8 space-y-4">
              {completedCities.map((city) => (
                <li
                  key={city.slug}
                  className="rounded-2xl border border-ink/10 bg-white/70 p-6 shadow-card"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                    <h3 className="font-display text-xl font-bold text-ink">
                      <a
                        href={cityPath(city.slug)}
                        className="transition-colors hover:text-ocean"
                      >
                        {city.city}, {city.state}
                      </a>
                    </h3>
                    <p className="text-sm text-ink/70">
                      <strong className="font-semibold text-ink">
                        {city.projects}
                      </strong>{" "}
                      completed {city.projects === 1 ? "project" : "projects"}
                      <span className="mx-2 text-ink/30">·</span>
                      <strong className="font-semibold text-ink">
                        {city.panels}
                      </strong>{" "}
                      panels installed
                    </p>
                  </div>
                  <div
                    className="mt-4 h-2 overflow-hidden rounded-full bg-sky-soft"
                    role="presentation"
                  >
                    <div
                      className="h-full rounded-full bg-ocean"
                      style={{ width: `${(city.panels / maxPanels) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink/60">
              We publish city-level totals only. Our customers&apos; names and
              addresses stay private — a solar array is on someone&apos;s home,
              and that isn&apos;t ours to advertise.
            </p>
          </div>
        </section>

        {inProgress.length > 0 && (
          <section className="sky-bg py-16 sm:py-20">
            <div className="container-px">
              <div className="mx-auto max-w-2xl text-center">
                <span className="eyebrow">Also covered</span>
                <h2 className="section-heading mt-3">
                  The rest of our service area
                </h2>
                <p className="mt-5 leading-relaxed text-ink/70">
                  We cover these cities too — we just haven&apos;t completed a
                  job in them yet. They&apos;ll show counts here as soon as we do.
                </p>
              </div>
              <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-2.5">
                {inProgress.map((city) => (
                  <li key={city.slug}>
                    <a
                      href={cityPath(city.slug)}
                      className="inline-block rounded-full border border-ink/15 bg-white/70 px-4 py-2 text-sm font-medium text-ink/80 transition-colors hover:border-ocean hover:text-ocean"
                    >
                      {city.city}, {city.state}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <CtaBand
          heading={`Want to be number ${portfolioTotals.projects + 1}?`}
          body={`We work across the Kansas City metro from ${siteConfig.baseCity}. Tell us about your roof or your array and we'll give you an itemized quote.`}
        />
      </main>
      <Footer />
    </>
  );
}
