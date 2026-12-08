import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Logo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "SMS Terms & Conditions",
  description: `Text-messaging terms for ${siteConfig.name}: what we send, how often, message and data rates, and how to opt out by replying STOP.`,
  alternates: { canonical: `${siteConfig.url}/sms-terms` },
};

const EFFECTIVE_DATE = "August 23, 2026";

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="font-display text-xl font-bold text-evergreen">{children}</h2>;
}

export default function SmsTermsPage() {
  const phoneHref = `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`;

  return (
    <>
      <header className="bg-evergreen">
        <div className="container-px flex h-20 items-center justify-between">
          <a href="/" className="flex items-center" aria-label={`${siteConfig.name} home`}>
            <Logo onDark className="h-12" />
          </a>
          <a href="/" className="text-sm font-semibold text-gold-light hover:underline">
            &larr; Back to {siteConfig.domain}
          </a>
        </div>
      </header>

      <main className="bg-surface">
        <div className="container-px py-14 lg:py-20">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-gold-dark">Legal</p>
            <h1 className="mt-2 font-display text-4xl font-bold leading-tight text-evergreen sm:text-5xl">
              SMS Terms &amp; Conditions
            </h1>
            <p className="mt-4 text-ink-soft">
              Effective date: <strong className="text-ink">{EFFECTIVE_DATE}</strong>
            </p>

            <div className="mt-10 space-y-10 leading-relaxed text-ink-soft">
              <section className="space-y-4">
                <H2>Who is sending</H2>
                <p>
                  Text messages under this program are sent by <strong>{siteConfig.name}</strong>, a
                  trade name of {siteConfig.legalName}, a solar installation company based in{" "}
                  {siteConfig.baseCity}, serving the greater Kansas City metro. Messages are sent from
                  our business number, <strong>{siteConfig.phone}</strong>.
                </p>
                <p>
                  Contact us any time at{" "}
                  <a href={phoneHref} className="font-medium text-evergreen underline decoration-gold/50 underline-offset-2 hover:text-gold-dark">
                    {siteConfig.phone}
                  </a>{" "}
                  or{" "}
                  <a href={`mailto:${siteConfig.email}`} className="font-medium text-evergreen underline decoration-gold/50 underline-offset-2 hover:text-gold-dark">
                    {siteConfig.email}
                  </a>
                  .
                </p>
              </section>

              <section className="space-y-4">
                <H2>What we send</H2>
                <p>
                  These are customer-care and account messages about your solar project, such as:
                </p>
                <ul className="list-disc space-y-1.5 pl-6">
                  <li>Responses to your inquiry and quote requests</li>
                  <li>Appointment scheduling and reminders</li>
                  <li>&ldquo;On our way&rdquo; and &ldquo;arrived&rdquo; notices from our crew</li>
                  <li>Job status and project updates</li>
                  <li>Estimates, invoices, and receipts</li>
                  <li>Customer support and questions about your property</li>
                  <li>Occasional requests for feedback or a review after your project is complete</li>
                </ul>
                <p>We do not send marketing or promotional text campaigns under this program.</p>
              </section>

              <section className="space-y-4">
                <H2>Consent and how often</H2>
                <p>
                  Giving us your phone number by itself does not sign you up for texts. You receive
                  texts only after you affirmatively opt in — by selecting the SMS consent checkbox
                  on our quote form, through separately documented consent during onboarding, or by
                  texting us first. Consent to receive texts is <strong>not</strong> a condition of
                  purchasing anything from us. Message frequency varies; typically a handful of
                  messages per project.
                </p>
              </section>

              <section className="space-y-4">
                <H2>Cost</H2>
                <p>
                  We do not charge for texts, but <strong>message and data rates may apply</strong>{" "}
                  depending on your mobile carrier plan.
                </p>
              </section>

              <section className="space-y-4">
                <H2>How to stop, resume, or get help</H2>
                <ul className="list-disc space-y-1.5 pl-6">
                  <li>
                    <strong>Reply STOP</strong> to any message to stop receiving texts. You may receive
                    one final message confirming you have been unsubscribed.
                  </li>
                  <li>
                    <strong>Reply START</strong> to resume receiving texts.
                  </li>
                  <li>
                    <strong>Reply HELP</strong> for help, or call{" "}
                    <a href={phoneHref} className="font-medium text-evergreen underline decoration-gold/50 underline-offset-2 hover:text-gold-dark">
                      {siteConfig.phone}
                    </a>
                    .
                  </li>
                </ul>
              </section>

              <section className="space-y-4">
                <H2>Carriers</H2>
                <p>
                  Mobile carriers are not liable for delayed or undelivered messages. Supported carriers
                  include all major US carriers; delivery is subject to carrier network availability.
                </p>
              </section>

              <section className="space-y-4">
                <H2>Your information</H2>
                <p>
                  Mobile information will not be shared with third parties or affiliates for
                  marketing or promotional purposes. Text-messaging originator opt-in data and
                  consent will not be shared with any third parties, excluding aggregators and
                  providers of the text-messaging services. See our{" "}
                  <a href="/privacy" className="font-medium text-evergreen underline decoration-gold/50 underline-offset-2 hover:text-gold-dark">
                    Privacy Policy
                  </a>{" "}
                  for full details on how we handle personal information.
                </p>
              </section>

              <section className="space-y-4">
                <H2>Changes</H2>
                <p>
                  We may update these terms as our services or the law change; the effective date above
                  shows the latest revision. Questions? Contact{" "}
                  <a href={`mailto:${siteConfig.email}`} className="font-medium text-evergreen underline decoration-gold/50 underline-offset-2 hover:text-gold-dark">
                    {siteConfig.email}
                  </a>
                  .
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
