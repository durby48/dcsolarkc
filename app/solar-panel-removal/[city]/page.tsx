import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { FaqSection, faqSchema, type Faq } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { CheckIcon } from "@/components/icons";

import {
  cityPath,
  getCity,
  nearbyCities,
  servedCities,
  type ServedCity,
} from "@/lib/portfolio";
import { getService, services } from "@/lib/services";
import { getCityNote } from "@/lib/city-notes";
import { siteConfig } from "@/lib/site";
import {
  absoluteUrl,
  breadcrumbSchema,
  pageMetadata,
  providerSchema,
} from "@/lib/seo";

type Params = { params: { city: string } };

export function generateStaticParams() {
  // A city page without local context is a template clone, which is the exact
  // pattern search engines discount. Fail the build rather than ship one.
  const missing = servedCities.filter((c) => !getCityNote(c.slug));
  if (missing.length) {
    throw new Error(
      `No local content for: ${missing.map((c) => `${c.city}, ${c.state}`).join("; ")}. ` +
        `Add an entry to lib/city-notes.ts — researched, not invented.`,
    );
  }
  return servedCities.map((city) => ({ city: city.slug }));
}

function stateName(abbr: string): string {
  return abbr === "KS" ? "Kansas" : abbr === "MO" ? "Missouri" : abbr;
}

function metaDescription(city: ServedCity): string {
  const where = `${city.city}, ${city.state}`;
  if (city.hasCompletedWork) {
    return `Solar removal and reinstall — detach and reset — in ${where} for roof replacements and insurance claims, plus solar installation. ${city.projects} completed ${city.projects === 1 ? "project" : "projects"} and ${city.panels} panels installed locally by DC Solar KC.`;
  }
  return `Solar removal and reinstall — detach and reset — in ${where} for roof replacements and insurance claims, plus solar installation, critter guard and repair from DC Solar KC.`;
}

export function generateMetadata({ params }: Params): Metadata {
  const city = getCity(params.city);
  if (!city) return {};
  return pageMetadata({
    title: `Solar Removal & Reinstall in ${city.city}, ${city.state} — Detach & Reset`,
    description: metaDescription(city),
    path: cityPath(city.slug),
  });
}

function cityFaqs(city: ServedCity): Faq[] {
  const where = `${city.city}, ${city.state}`;
  const faqs: Faq[] = [
    {
      q: `Do you serve ${where}?`,
      a: city.hasCompletedWork
        ? `Yes. We've completed ${city.projects} ${city.projects === 1 ? "project" : "projects"} in ${city.city}, installing ${city.panels} panels there. We work across the Kansas City metro in both Missouri and Kansas from our base in ${siteConfig.baseCity}.`
        : `Yes — ${city.city} is inside our service area. We haven't completed a job there yet, so we're not going to claim a local track record we don't have, but we cover the greater Kansas City metro across Missouri and Kansas from our base in ${siteConfig.baseCity}.`,
    },
    {
      q: `My roofer in ${city.city} says the panels have to come off first. Can you handle that?`,
      a: "That's the job we do most. We take the array down before the roofing crew starts, store the components safely, and reinstall onto the new roof with fresh flashing at every penetration — scheduled around your roofer's timeline.",
    },
    {
      q: `Can you help with a storm or hail claim in ${stateName(city.state)}?`,
      a: "Yes. We document the array's condition with dated photographs and provide the itemized quote adjusters ask for. If your equipment is no longer manufactured, we specify current code-compliant replacements and explain why the substitution is needed.",
    },
    {
      q: `My adjuster's estimate says "detach and reset." Is that what you do?`,
      a: "Yes — detach and reset and removal and reinstall are the same job. Adjusters use the first term because that's how the line item reads in their estimating software; roofers and homeowners usually say the second. Either way, this is the work.",
    },
    {
      q: `What else do you do in ${city.city}?`,
      a: "Solar installation is the other half of our work — new residential rooftop and ground-mount systems, and commercial arrays. We also fit critter guard to keep squirrels and birds out from under an array, and handle repairs including module and microinverter replacement, on systems we installed and on systems we didn't.",
    },
  ];
  return faqs;
}

export default function CityPage({ params }: Params) {
  const city = getCity(params.city);
  if (!city) notFound();

  const path = cityPath(city.slug);
  const where = `${city.city}, ${city.state}`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Service Areas", path: "/service-areas" },
    { name: city.city, path },
  ];
  const faqs = cityFaqs(city);
  const nearby = nearbyCities(city.slug);
  const note = getCityNote(city.slug);

  const rr = getService("solar-panel-removal-reinstall");
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${rr?.name ?? "Solar Removal & Reinstall"} in ${where}`,
    ...(rr?.alternateNames
      ? { alternateName: rr.alternateNames.map((n) => `${n} in ${where}`) }
      : {}),
    description: metaDescription(city),
    url: absoluteUrl(path),
    serviceType: rr?.name ?? "Solar Removal & Reinstall",
    provider: providerSchema,
    areaServed: {
      "@type": "City",
      name: city.city,
      address: {
        "@type": "PostalAddress",
        addressLocality: city.city,
        addressRegion: city.state,
        addressCountry: "US",
      },
    },
  };

  const intro = city.hasCompletedWork
    ? `When a roof in ${city.city} needs replacing, the solar has to come off first — and go back on properly afterwards. We do that work here, and we install new systems here too.`
    : `${city.city} is in our service area for both halves of the job: taking an array off before the roofers start and resetting it afterwards, and installing new systems from scratch. We haven't finished a job here yet — but it's well inside the radius we work.`;

  return (
    <>
      <JsonLd
        schema={[serviceSchema, breadcrumbSchema(crumbs), faqSchema(faqs)]}
      />
      <Header />
      <main>
        <PageHero
          eyebrow={`${stateName(city.state)} service area`}
          title={`Solar Removal & Reinstall in ${where}`}
          intro={intro}
          crumbs={crumbs}
        >
          <p className="mt-5 text-ink/60">
            Also called <strong className="font-semibold text-ink/80">solar
            detach &amp; reset</strong> — the term on most insurance estimates.
          </p>
          {city.hasCompletedWork ? (
            <dl className="mt-8 flex flex-wrap gap-4">
              <div className="rounded-2xl border border-ink/10 bg-white/70 px-6 py-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-ocean">
                  Completed projects
                </dt>
                <dd className="mt-1 font-display text-3xl font-bold text-ink">
                  {city.projects}
                </dd>
              </div>
              <div className="rounded-2xl border border-ink/10 bg-white/70 px-6 py-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-ocean">
                  Panels installed
                </dt>
                <dd className="mt-1 font-display text-3xl font-bold text-ink">
                  {city.panels}
                </dd>
              </div>
            </dl>
          ) : (
            <p className="mt-8 rounded-2xl border border-ink/10 bg-white/70 px-6 py-4 text-sm leading-relaxed text-ink/70">
              {city.city} is inside our service area, but we haven&apos;t
              completed a job here yet — so there are no local numbers to show
              you. Our finished work across the metro is on the{" "}
              <a
                href="/completed-projects"
                className="font-semibold text-ocean underline-offset-2 hover:underline"
              >
                completed projects
              </a>{" "}
              page.
            </p>
          )}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="/#contact" className="btn-primary">
              Get a free quote
            </a>
            <a href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`} className="btn-secondary">
              Call {siteConfig.phone}
            </a>
          </div>
        </PageHero>

        <section className="bg-cream py-16 sm:py-20">
          <div className="container-px">
            <div className="mx-auto max-w-3xl space-y-12">
              {note && (
                <div>
                  <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                    Solar in {city.city}, specifically
                  </h2>
                  {note.local.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 40)}
                      className="mt-4 leading-relaxed text-ink/75"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {note.utility && (
                    <div className="mt-6 rounded-2xl border border-ocean/25 bg-sky-soft/50 px-6 py-5">
                      <h3 className="font-display text-base font-bold text-ink">
                        Your utility and net metering
                      </h3>
                      <p className="mt-2 leading-relaxed text-ink/75">
                        {note.utility}
                      </p>
                    </div>
                  )}
                </div>
              )}

              <div>
                <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                  Roof replacements in {city.city}
                </h2>
                <p className="mt-4 leading-relaxed text-ink/75">
                  {stateName(city.state)} roofs take a beating — hail in spring,
                  wind through the summer, and the freeze-thaw cycle the rest of
                  the year. When the roof under an array reaches the end of its
                  life, the panels, racking, flashing and conduit all have to come
                  off before a roofer can start.
                </p>
                <p className="mt-4 leading-relaxed text-ink/75">
                  We schedule the removal around the roofing crew, label and store
                  the components, then reinstall onto the new roof with fresh
                  flashing at every penetration. The array is documented before we
                  touch it and after it&apos;s back up, so there&apos;s a dated record of its
                  condition either way.
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                  New solar installation in {city.city}
                </h2>
                <p className="mt-4 leading-relaxed text-ink/75">
                  The other half of what we do is putting systems up in the first
                  place — residential rooftop and ground mount, and commercial
                  arrays on low-slope and flat roofs. Design starts with your
                  actual roof and your actual power bills, not a package tier off
                  a price sheet.
                </p>
                <p className="mt-4 leading-relaxed text-ink/75">
                  If your roof is near the end of its life, we&apos;ll say so
                  before quoting an install. Putting a twenty-five year array on a
                  roof with five years left means paying us twice.{" "}
                  <a
                    href="/services/solar-panel-installation"
                    className="font-semibold text-ocean underline-offset-2 hover:underline"
                  >
                    More on solar installation
                  </a>
                  .
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                  Insurance claims
                </h2>
                <p className="mt-4 leading-relaxed text-ink/75">
                  If the roof damage is a covered loss, the cost of detaching and
                  resetting the solar is often part of the claim. Adjusters need
                  photo evidence and an itemized quote; we provide both as a matter
                  of course. Whether it&apos;s covered is your carrier&apos;s decision, but
                  the documentation shouldn&apos;t be the reason it isn&apos;t.
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                  Everything we do in {city.city}
                </h2>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {services.map((service) => (
                    <li key={service.slug}>
                      <a
                        href={`/services/${service.slug}`}
                        className={`card block h-full hover:-translate-y-1 hover:shadow-card-hover ${
                          service.core ? "ring-2 ring-sun" : ""
                        }`}
                      >
                        <h3 className="font-display text-lg font-bold text-ink">
                          {service.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink/70">
                          {service.summary}
                        </p>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                  Why homeowners here call us
                </h2>
                <ul className="mt-5 space-y-3">
                  {[
                    `Local to the metro — based in ${siteConfig.baseCity}, not dispatched from out of state`,
                    "Removal and reinstall is our core work, not a sideline",
                    "Documentation built for insurance adjusters",
                    "We work on obsolete systems other installers turn down",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-ink/80">
                      <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-ocean" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <FaqSection
          faqs={faqs}
          heading={`Solar questions from ${city.city}`}
        />

        {nearby.length > 0 && (
          <section className="sky-bg py-16 sm:py-20">
            <div className="container-px">
              <h2 className="text-center font-display text-2xl font-bold text-ink">
                Nearby service areas
              </h2>
              <ul className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-2.5">
                {nearby.map((other) => (
                  <li key={other.slug}>
                    <a
                      href={cityPath(other.slug)}
                      className="inline-block rounded-full border border-ink/15 bg-white/70 px-4 py-2 text-sm font-medium text-ink/80 transition-colors hover:border-ocean hover:text-ocean"
                    >
                      {other.city}, {other.state}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-center text-sm text-ink/60">
                <a
                  href="/service-areas"
                  className="font-semibold text-ocean underline-offset-2 hover:underline"
                >
                  See every city we serve
                </a>
              </p>
            </div>
          </section>
        )}

        <CtaBand
          heading={`Solar work in ${city.city}?`}
          body="Tell us what's going on with your roof or your array and we'll give you a clear, itemized quote."
        />
      </main>
      <Footer />
    </>
  );
}
