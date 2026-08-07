import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { CheckIcon } from "@/components/icons";

import { services } from "@/lib/services";
import { absoluteUrl, breadcrumbSchema, pageMetadata } from "@/lib/seo";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
];

export const metadata = pageMetadata({
  title: "Solar Services — Installation, Removal & Reinstall, Repair",
  description:
    "Solar panel removal and reinstall, new residential and commercial installation, critter guard, and repair across the Kansas City metro. See what DC Solar KC does.",
  path: "/services",
});

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "DC Solar KC services",
  itemListElement: services.map((service, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: service.name,
    url: absoluteUrl(`/services/${service.slug}`),
  })),
};

export default function ServicesIndexPage() {
  return (
    <>
      <JsonLd schema={[itemListSchema, breadcrumbSchema(crumbs)]} />
      <Header />
      <main>
        <PageHero
          eyebrow="What we do"
          title="Solar services for every stage of your system"
          intro="Two things we do most — putting solar up, and taking it off and back on when a roof needs replacing — plus the repair and critter-guard work that comes with keeping an array running."
          crumbs={crumbs}
        />

        <section className="bg-cream py-16 sm:py-20">
          <div className="container-px">
            <div className="grid gap-6 sm:grid-cols-2">
              {services.map((service) => (
                <div
                  key={service.slug}
                  className={`card flex flex-col hover:-translate-y-1 hover:shadow-card-hover ${
                    service.core ? "ring-2 ring-sun" : ""
                  }`}
                >
                  {service.core && (
                    <span className="mb-4 inline-block self-start rounded-full bg-sun/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-ink">
                      Core Service
                    </span>
                  )}
                  <h2 className="font-display text-xl font-bold text-ink">
                    <a
                      href={`/services/${service.slug}`}
                      className="transition-colors hover:text-ocean"
                    >
                      {service.name}
                    </a>
                  </h2>
                  {service.alternateNames && (
                    <p className="mt-1.5 text-sm text-ink/55">
                      Also called {service.alternateNames.join(" · ")}
                    </p>
                  )}
                  <p className="mt-3 leading-relaxed text-ink/70">{service.summary}</p>
                  <ul className="mt-5 space-y-2">
                    {service.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2.5 text-sm text-ink/80"
                      >
                        <CheckIcon className="h-4 w-4 shrink-0 text-ocean" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`/services/${service.slug}`}
                    className="mt-6 inline-block font-semibold text-ocean underline-offset-2 hover:underline"
                  >
                    Read about {service.shortName.toLowerCase()} →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CtaBand
          heading="Not sure which one you need?"
          body="Describe the situation and we'll tell you straight — including when the answer is that you don't need us yet."
        />
      </main>
      <Footer />
    </>
  );
}
