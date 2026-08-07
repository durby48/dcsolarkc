import type { ComponentType, SVGProps } from "react";
import {
  HomeIcon,
  BuildingIcon,
  PanelIcon,
  ShieldIcon,
  WrenchIcon,
  CheckIcon,
} from "@/components/icons";

type Service = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  /** Other names the same work goes by — shown under the title. */
  alsoCalled?: string;
  description: string;
  points: string[];
  href: string;
  /** The two headline services. Both carry equal billing (Devon 2026-08-07). */
  featured?: boolean;
};

// Order matches lib/services.ts so the homepage and /services agree. The two
// `featured` entries are co-equal — the order between them is not a ranking.
const services: Service[] = [
  {
    icon: ShieldIcon,
    title: "Solar Removal & Reinstall",
    alsoCalled: "Also called solar detach & reset",
    description:
      "Safely removing and reinstalling solar for roof replacements and storm or insurance claims — with the documentation adjusters need.",
    points: ["Roofing-coordinated R&R", "Claim documentation & photos", "Obsolete-system restoration"],
    href: "/services/solar-panel-removal-reinstall",
    featured: true,
  },
  {
    icon: HomeIcon,
    title: "Solar Installation",
    alsoCalled: "Residential & commercial",
    description:
      "Custom rooftop and ground-mount solar for homes and businesses — designed around your roof and your usage to cut energy bills for decades.",
    points: ["Custom system design", "Rooftop & ground mount", "Battery-ready options"],
    href: "/services/solar-panel-installation",
    featured: true,
  },
  {
    icon: BuildingIcon,
    title: "Critter Guard Installation",
    description:
      "Mesh fitted around the array perimeter to keep squirrels and nesting birds out from under your panels — without new roof penetrations.",
    points: ["Squirrel & bird exclusion", "Protects wiring & conduit", "No new roof penetrations"],
    href: "/services/critter-guard-installation",
  },
  {
    icon: WrenchIcon,
    title: "Repairs & Maintenance",
    description:
      "Keep your system producing at its peak with inspections, troubleshooting, component replacement, and performance tune-ups.",
    points: ["System inspections", "Component replacement", "Performance checkups"],
    href: "/services/solar-panel-repair",
  },
];

export function Services() {
  return (
    <section id="services" className="sky-bg py-20 sm:py-28">
      <div className="container-px">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">What We Do</span>
          <h2 className="section-heading mt-3">Solar services for every property</h2>
          <p className="mt-5 text-lg leading-relaxed text-ink/70">
            From brand-new installs to the tricky removal-and-reinstall work other companies
            avoid, DC Solar KC handles the full lifecycle of your solar system.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={`card hover:-translate-y-1 hover:shadow-card-hover ${
                  service.featured ? "ring-2 ring-sun" : ""
                }`}
              >
                {service.featured && (
                  <span className="mb-4 inline-block rounded-full bg-sun/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-ink">
                    Core Service
                  </span>
                )}
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-sun">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-ink">
                  <a href={service.href} className="transition-colors hover:text-ocean">
                    {service.title}
                  </a>
                </h3>
                {service.alsoCalled && (
                  <p className="mt-1.5 text-sm text-ink/55">{service.alsoCalled}</p>
                )}
                <p className="mt-3 leading-relaxed text-ink/70">{service.description}</p>
                <ul className="mt-5 space-y-2">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-center gap-2.5 text-sm text-ink/80">
                      <CheckIcon className="h-4 w-4 shrink-0 text-ocean" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex items-center justify-center gap-3 rounded-2xl border border-ink/10 bg-white/70 px-6 py-5 text-center">
          <PanelIcon className="hidden h-8 w-8 shrink-0 text-ocean sm:block" />
          <p className="text-ink/80">
            Need solar taken down for a roof replacement or storm claim?{" "}
            <a
              href="/services/solar-panel-removal-reinstall"
              className="font-semibold text-ocean underline-offset-2 hover:underline"
            >
              We handle removal &amp; reinstall
            </a>{" "}
            — detach and reset on your adjuster&apos;s estimate — including
            obsolete systems no longer supported by the manufacturer.
          </p>
        </div>
      </div>
    </section>
  );
}
