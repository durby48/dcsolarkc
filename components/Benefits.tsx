import type { ComponentType, SVGProps } from "react";
import {
  SavingsIcon,
  HouseValueIcon,
  LeafIcon,
  BoltIcon,
} from "@/components/icons";

type Benefit = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
};

const benefits: Benefit[] = [
  {
    icon: SavingsIcon,
    title: "Lower Energy Bills",
    description:
      "Generate your own power and protect yourself from rising utility rates — many homeowners see savings from day one.",
  },
  {
    icon: HouseValueIcon,
    title: "Increase Property Value",
    description:
      "Solar is a sought-after upgrade that can boost resale value and make your home or building stand out.",
  },
  {
    icon: BoltIcon,
    title: "Energy Independence",
    description:
      "Pair panels with battery storage to keep the lights on and reduce reliance on the grid during outages.",
  },
  {
    icon: LeafIcon,
    title: "Clean, Renewable Energy",
    description:
      "Cut your carbon footprint with decades of quiet, maintenance-light power straight from the Kansas City sun.",
  },
];

export function Benefits() {
  return (
    <section id="why-solar" className="relative overflow-hidden bg-evergreen py-20 sm:py-28">
      <div className="dot-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-40 -top-10 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(closest-side,rgba(201,165,92,0.16),transparent)]" />
      {/* Short diagonal truck stripe cutting the top-left corner */}
      <div
        aria-hidden="true"
        className="truck-stripe pointer-events-none absolute -left-24 top-14 w-80 -rotate-[24deg] opacity-90 sm:w-96"
      />
      <div className="container-px relative">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow eyebrow-on-dark">Why Go Solar</span>
          <h2 className="section-heading mt-3 text-cream">The bright side of going solar</h2>
          <p className="mt-5 text-lg leading-relaxed text-cream/80">
            Switching to solar is one of the smartest long-term investments you can make for your
            property — here&apos;s what it delivers.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="rounded-2xl border border-cream/10 bg-surface p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-evergreen text-gold-light">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-evergreen">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{benefit.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 rounded-2xl border border-gold-light/40 bg-deep/40 p-6 text-center">
          <p className="text-cream/85">
            <span className="font-semibold text-gold-light">Federal &amp; local incentives</span> can
            significantly reduce the cost of going solar. We&apos;ll help you understand what you
            qualify for during your free consultation.
          </p>
        </div>
      </div>
    </section>
  );
}
