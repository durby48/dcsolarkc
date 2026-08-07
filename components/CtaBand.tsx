import { siteConfig } from "@/lib/site";
import { PhoneIcon } from "@/components/icons";

const telHref = `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`;

/** Closing call-to-action for interior pages. */
export function CtaBand({
  heading,
  body,
}: {
  heading: string;
  body: string;
}) {
  return (
    <section className="bg-tan py-16 sm:py-20">
      <div className="container-px">
        <div className="mx-auto max-w-3xl rounded-2xl border border-ink/10 bg-white/70 px-7 py-10 text-center shadow-card sm:px-12">
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            {heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-ink/70">{body}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="/#contact" className="btn-primary w-full sm:w-auto">
              Get a free quote
            </a>
            <a href={telHref} className="btn-secondary w-full sm:w-auto">
              <PhoneIcon className="h-4 w-4" />
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
