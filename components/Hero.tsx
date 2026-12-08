import { SunIcon, MapPinIcon, ShieldIcon, CheckIcon } from "@/components/icons";
import { siteConfig } from "@/lib/site";

const highlights = [
  "Residential & commercial",
  "Insurance claim specialists",
  "Locally owned in KC",
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-24 sm:pt-32 sm:pb-36"
    >
      {/* Evergreen ground (the truck body) + soft gold sun glow */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-evergreen via-evergreen to-deep" />
      <div className="dot-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(closest-side,rgba(201,165,92,0.22),transparent)]" />
      <div className="pointer-events-none absolute -bottom-48 -left-40 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(closest-side,rgba(110,143,88,0.22),transparent)]" />
      {/* Diagonal sage + gold double stripe, echoing the truck-bed stripe */}
      <div
        aria-hidden="true"
        className="truck-stripe pointer-events-none absolute -left-[10%] bottom-10 w-[120%] -rotate-2 sm:bottom-12"
      />

      <div className="container-px relative grid items-center gap-12 lg:grid-cols-2">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-cream">
            <SunIcon className="h-4 w-4 text-gold-light" />
            Powered by the Kansas City sun
          </span>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] text-cream sm:text-5xl lg:text-6xl">
            Go Solar with
            <br />
            <span className="text-gold-light">Kansas City&apos;s</span> Solar Pros
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/80">
            {siteConfig.description}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="btn-gold text-base">
              Get a Free Quote
            </a>
            <a href="#services" className="btn-outline-light text-base">
              View Services
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-cream/85">
            {highlights.map((h) => (
              <li key={h} className="inline-flex items-center gap-2">
                <CheckIcon className="h-5 w-5 text-gold-light" />
                {h}
              </li>
            ))}
          </ul>

          <p className="mt-6 inline-flex items-center gap-2 text-sm text-cream/75">
            <MapPinIcon className="h-5 w-5 text-gold-light" />
            {siteConfig.serviceArea}
          </p>
        </div>

        <div className="relative animate-fade-up [animation-delay:120ms]">
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold-light/30 to-sage/30 blur-2xl" />
            {/* Stylized sun + panel scene */}
            <div className="relative flex h-full w-full flex-col items-center justify-center gap-8 rounded-[2rem] border border-cream/30 bg-gradient-to-br from-surface to-cream p-10 shadow-card">
              <div className="relative">
                <div className="absolute inset-0 animate-spin-slow">
                  <SunIcon className="h-40 w-40 text-gold-light/50" />
                </div>
                <SunIcon className="h-40 w-40 text-gold drop-shadow-[0_0_25px_rgba(201,165,92,0.55)]" />
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {Array.from({ length: 9 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-9 w-9 rounded-sm border border-sage/60 bg-gradient-to-br from-evergreen to-deep shadow-inner"
                  />
                ))}
              </div>
            </div>
            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-hairline bg-surface px-6 py-2.5 text-center shadow-card backdrop-blur">
              <p className="inline-flex items-center gap-2 whitespace-nowrap text-xs uppercase tracking-[0.2em] text-evergreen">
                <ShieldIcon className="h-4 w-4 text-gold" />
                Licensed &amp; insured
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
