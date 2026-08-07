import { Logo } from "@/components/Logo";
import { footerLinkGroups, siteConfig } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink/10 bg-tan-deep text-ink/75">
      <div className="container-px py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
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

          {footerLinkGroups.map((group) => (
            <div key={group.heading}>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-ink">
                {group.heading}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {/* Keyed by label, not href — "Removal & Reinstall" and
                    "Detach & Reset" deliberately point at the same page. */}
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="transition-colors hover:text-ocean">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Canonical NAP. These values must match the Google Business Profile
              and every directory listing exactly — see siteConfig.address. */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-ink">Get in touch</h3>
            <address className="mt-4 space-y-2.5 text-sm not-italic">
              <p className="font-semibold text-ink">{siteConfig.name}</p>
              <p className="text-ink/60">
                {siteConfig.address.locality}, {siteConfig.address.region}{" "}
                {siteConfig.address.postalCode}
              </p>
              <p>
                <a
                  href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}
                  className="transition-colors hover:text-ocean"
                >
                  {siteConfig.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition-colors hover:text-ocean"
                >
                  {siteConfig.email}
                </a>
              </p>
              <p className="pt-1 text-ink/60">{siteConfig.serviceArea}</p>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-ink/15 pt-6 text-xs text-ink/60 sm:flex-row">
          <p>
            &copy; {year} {siteConfig.legalLine}. All rights reserved.
          </p>
          <p>Kansas City solar &middot; {siteConfig.domain}</p>
        </div>
      </div>
    </footer>
  );
}
