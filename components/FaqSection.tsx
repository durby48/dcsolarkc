export type Faq = { q: string; a: string };

/** schema.org FAQPage for a set of questions. Pair with <FaqSection>. */
export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export function FaqSection({
  faqs,
  heading = "Frequently asked questions",
}: {
  faqs: Faq[];
  heading?: string;
}) {
  return (
    <section className="bg-cream py-16 sm:py-20">
      <div className="container-px">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Questions</span>
          <h2 className="section-heading mt-3">{heading}</h2>
        </div>

        <div className="mx-auto mt-10 max-w-3xl divide-y divide-ink/10 overflow-hidden rounded-2xl border border-ink/10 bg-white/70">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold text-ink">
                {faq.q}
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-cream transition-transform duration-200 group-open:rotate-45">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-ink/70">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
