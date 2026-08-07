import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { FaqSection, faqSchema } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { CheckIcon } from "@/components/icons";

import { getService, services } from "@/lib/services";
import { cityPath, servedCities } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site";
import {
  absoluteUrl,
  breadcrumbSchema,
  pageMetadata,
  providerSchema,
} from "@/lib/seo";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const service = getService(params.slug);
  if (!service) return {};
  return pageMetadata({
    title: service.title,
    description: service.description,
    path: `/services/${service.slug}`,
  });
}

export default function ServicePage({ params }: Params) {
  const service = getService(params.slug);
  if (!service) notFound();

  const path = `/services/${service.slug}`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.shortName, path },
  ];

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    ...(service.alternateNames
      ? { alternateName: service.alternateNames }
      : {}),
    description: service.description,
    url: absoluteUrl(path),
    serviceType: service.name,
    provider: providerSchema,
    areaServed: servedCities.map((city) => ({
      "@type": "City",
      name: `${city.city}, ${city.state}`,
    })),
  };

  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <JsonLd
        schema={[
          serviceSchema,
          breadcrumbSchema(crumbs),
          faqSchema(service.faqs),
        ]}
      />
      <Header />
      <main>
        <PageHero
          eyebrow="Service"
          title={service.name}
          intro={service.summary}
          crumbs={crumbs}
        >
          {service.alternateNames && (
            <p className="mt-5 text-ink/60">
              Also called{" "}
              {service.alternateNames.map((name, i) => (
                <span key={name}>
                  {i > 0 && " or "}
                  <strong className="font-semibold text-ink/80">{name}</strong>
                </span>
              ))}
              .
            </p>
          )}
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {service.highlights.map((point) => (
              <li key={point} className="flex items-center gap-2.5 text-ink/80">
                <CheckIcon className="h-4 w-4 shrink-0 text-ocean" />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="/#contact" className="btn-primary">
              Get a free quote
            </a>
            <a href="/service-areas" className="btn-secondary">
              See where we work
            </a>
          </div>
        </PageHero>

        <section className="bg-cream py-16 sm:py-20">
          <div className="container-px">
            <div className="mx-auto max-w-3xl space-y-14">
              {service.sections.map((section) => (
                <div key={section.heading}>
                  <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                    {section.heading}
                  </h2>
                  {section.body.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 40)}
                      className="mt-4 leading-relaxed text-ink/75"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sky-bg py-16 sm:py-20">
          <div className="container-px">
            <div className="mx-auto max-w-2xl text-center">
              <span className="eyebrow">Where we work</span>
              <h2 className="section-heading mt-3">
                {service.name} across the Kansas City metro
              </h2>
              <p className="mt-5 leading-relaxed text-ink/70">
                We cover Missouri and Kansas from our base in {siteConfig.baseCity}.
                Pick your city for local detail.
              </p>
            </div>
            <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-2.5">
              {servedCities.map((city) => (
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

        <FaqSection faqs={service.faqs} />

        <section className="bg-cream pb-16 sm:pb-20">
          <div className="container-px">
            <h2 className="text-center font-display text-2xl font-bold text-ink">
              Other services
            </h2>
            <div className="mx-auto mt-8 grid max-w-5xl gap-5 sm:grid-cols-3">
              {others.map((other) => (
                <a
                  key={other.slug}
                  href={`/services/${other.slug}`}
                  className="card hover:-translate-y-1 hover:shadow-card-hover"
                >
                  <h3 className="font-display text-lg font-bold text-ink">
                    {other.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">
                    {other.summary}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <CtaBand
          heading={`Need ${service.areaPhrase}?`}
          body="Tell us about your property and we'll give you a clear, itemized quote — no pressure."
        />
      </main>
      <Footer />
    </>
  );
}
