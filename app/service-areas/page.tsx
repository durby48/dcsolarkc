import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";

import { cityPath, servedCities } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site";
import { absoluteUrl, breadcrumbSchema, pageMetadata } from "@/lib/seo";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Service Areas", path: "/service-areas" },
];

export const metadata = pageMetadata({
  title: "Service Areas — Solar Across the Kansas City Metro",
  description:
    "Cities DC Solar KC serves across Missouri and Kansas, from Kansas City and Overland Park to Lawrence, Wichita and Salina. Solar removal and reinstall, installation and repair.",
  path: "/service-areas",
});

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "DC Solar KC service areas",
  itemListElement: servedCities.map((city, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: `${city.city}, ${city.state}`,
    url: absoluteUrl(cityPath(city.slug)),
  })),
};

export default function ServiceAreasPage() {
  const missouri = servedCities.filter((c) => c.state === "MO");
  const kansas = servedCities.filter((c) => c.state === "KS");
  const groups = [
    { state: "Missouri", cities: missouri },
    { state: "Kansas", cities: kansas },
  ].filter((g) => g.cities.length > 0);

  return (
    <>
      <JsonLd schema={[itemListSchema, breadcrumbSchema(crumbs)]} />
      <Header />
      <main>
        <PageHero
          eyebrow="Where we work"
          title="Solar service areas across Missouri and Kansas"
          intro={`We're based in ${siteConfig.baseCity} and cover the greater Kansas City metro on both sides of the state line — plus the wider Kansas markets we travel for. Pick your city for local detail.`}
          crumbs={crumbs}
        />

        <section className="bg-cream py-16 sm:py-20">
          <div className="container-px space-y-14">
            {groups.map((group) => (
              <div key={group.state}>
                <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                  {group.state}
                </h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {group.cities.map((city) => (
                    <a
                      key={city.slug}
                      href={cityPath(city.slug)}
                      className="card flex flex-col hover:-translate-y-1 hover:shadow-card-hover"
                    >
                      <h3 className="font-display text-lg font-bold text-ink">
                        {city.city}, {city.state}
                      </h3>
                      {city.hasCompletedWork ? (
                        <p className="mt-3 text-sm text-ink/70">
                          <strong className="font-semibold text-ink">
                            {city.projects}
                          </strong>{" "}
                          completed {city.projects === 1 ? "project" : "projects"} ·{" "}
                          <strong className="font-semibold text-ink">
                            {city.panels}
                          </strong>{" "}
                          panels installed
                        </p>
                      ) : (
                        // Deliberately makes no claim about active jobs — this
                        // list includes markets we cover but haven't worked in.
                        <p className="mt-3 text-sm text-ink/60">
                          In our service area
                        </p>
                      )}
                      <span className="mt-4 text-sm font-semibold text-ocean">
                        Solar in {city.city} →
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            ))}

            <p className="rounded-2xl border border-ink/10 bg-white/70 px-6 py-5 text-sm leading-relaxed text-ink/70">
              Cities showing counts are places we&apos;ve completed work. The
              rest are inside our service area — we cover them, we just
              haven&apos;t finished a job there yet. Either way the list
              isn&apos;t a boundary: if you&apos;re in the metro or within
              reasonable driving distance of it, get in touch and we&apos;ll tell
              you straight whether we can take the job.
            </p>
          </div>
        </section>

        <CtaBand
          heading="Working in your area"
          body="Tell us where you are and what you need, and we'll come out and take a look."
        />
      </main>
      <Footer />
    </>
  );
}
