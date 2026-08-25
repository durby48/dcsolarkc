import { Logo } from "@/components/Logo";
import { navLinks, siteConfig } from "@/lib/site";

const services = [
  "Residential Solar",
  "Commercial Solar",
  "Removals & Reinstalls",
  "Insurance Claims",
];

// The header nav is already at capacity on desktop, so the "Areas we serve"
// section is linked from the footer instead — it still gives the section a
// real internal link, which is what crawlers follow.
const footerLinks = [
  ...navLinks,
  { label: "Areas We Serve", href: "#service-area" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink/10 bg-tan-deep text-ink/75">
      <div className="container-px py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Logo className="h-10" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink/70">
              {siteConfig.shortDescription} Locally owned and operated, licensed &amp; insured,
              based in {siteConfig.baseCity}.
            </p>
            <a
              href={`https://${siteConfig.domain}`}
              className="mt-4 inline-block text-sm font-semibold text-ocean hover:underline"
            >
              {siteConfig.domain}
            </a>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-ink">Explore</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  {/* Absolute so the links also work from /privacy and other sub-pages. */}
                  <a href={`/${link.href}`} className="transition-colors hover:text-ocean">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-ink">Get in touch</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`} className="transition-colors hover:text-ocean">
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="transition-colors hover:text-ocean">
                  {siteConfig.email}
                </a>
              </li>
              {services.map((service) => (
                <li key={service} className="text-ink/60">{service}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-ink/15 pt-6 text-xs text-ink/60 sm:flex-row">
          <p>&copy; {year} {siteConfig.legalName}. All rights reserved.</p>
          <p>
            <a href="/privacy" className="transition-colors hover:text-ocean">Privacy Policy</a>
            {" "}&middot;{" "}
            <a href="/sms-terms" className="transition-colors hover:text-ocean">SMS Terms</a>
            {" "}&middot; Kansas City solar &middot; {siteConfig.domain}
          </p>
        </div>
      </div>
    </footer>
  );
}
