import { MapPinIcon } from "@/components/icons";
import { serviceAreas, siteConfig } from "@/lib/site";

/**
 * "Areas we serve" — a plain, honest list of the Kansas City metro cities the
 * crew covers, split by state. The same data drives `areaServed` in the JSON-LD
 * (see components/StructuredData.tsx), so the page and the structured data
 * always agree.
 */
export function ServiceAreas() {
  return (
    <section id="service-area" className="tint-bg py-20 sm:py-28">
      <div className="container-px">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Where We Work</span>
          <h2 className="section-heading mt-3">Areas we serve</h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            We&apos;re based in {siteConfig.baseCity} and cover the greater Kansas City
            metro on both sides of the state line. Don&apos;t see your town? Reach out
            anyway — if we can get there, we will.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl gap-6 sm:grid-cols-2">
          <AreaCard state="Missouri" cities={serviceAreas.missouri} />
          <AreaCard state="Kansas" cities={serviceAreas.kansas} />
        </div>

        <p className="mt-10 text-center text-ink-soft">
          Installing new solar or need panels removed and reinstalled for a roof
          replacement?{" "}
          <a
            href="#contact"
            className="font-semibold text-evergreen underline underline-offset-2 hover:text-gold-dark"
          >
            Get a free quote
          </a>{" "}
          — or call{" "}
          <a
            href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}
            className="font-semibold text-evergreen underline underline-offset-2 hover:text-gold-dark"
          >
            {siteConfig.phone}
          </a>
          .
        </p>
      </div>
    </section>
  );
}

function AreaCard({
  state,
  cities,
}: {
  state: string;
  cities: readonly string[];
}) {
  return (
    <div className="card">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-evergreen text-gold-light">
          <MapPinIcon className="h-5 w-5" />
        </span>
        <h3 className="font-display text-xl font-bold text-evergreen">{state}</h3>
      </div>
      <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-ink-soft">
        {cities.map((city) => (
          <li key={city}>{city}</li>
        ))}
      </ul>
    </div>
  );
}
