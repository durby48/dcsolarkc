import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Logo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.legalName} collects, uses, and protects personal information across ${siteConfig.domain}, the DC Solar KC customer portal, and the DC Solar KC mobile app.`,
  alternates: { canonical: `${siteConfig.url}/privacy` },
};

const EFFECTIVE_DATE = "December 16, 2026";

const sections = [
  { id: "scope", title: "1. Who we are and what this policy covers" },
  { id: "collect", title: "2. Information we collect" },
  { id: "use", title: "3. How we use information" },
  { id: "sms", title: "4. Text messages and phone calls" },
  { id: "share", title: "5. When we share information" },
  { id: "cookies", title: "6. Cookies, analytics, and tracking" },
  { id: "security", title: "7. How we protect information" },
  { id: "retention", title: "8. How long we keep information" },
  { id: "rights", title: "9. Your choices and rights" },
  { id: "children", title: "10. Children's privacy" },
  { id: "links", title: "11. Third-party sites and services" },
  { id: "changes", title: "12. Changes to this policy" },
  { id: "contact", title: "13. How to contact us" },
];

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-28 font-display text-2xl font-bold text-evergreen">
      {children}
    </h2>
  );
}

function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="mt-6 font-display text-lg font-semibold text-evergreen">{children}</h3>;
}

export default function PrivacyPage() {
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
              Privacy Policy
            </h1>
            <p className="mt-4 text-ink-soft">
              Effective date: <strong className="text-ink">{EFFECTIVE_DATE}</strong>
            </p>
            <p className="mt-6 leading-relaxed text-ink-soft">
              {siteConfig.legalName} (doing business as {siteConfig.name}) respects your privacy. This
              policy explains what personal information we collect, why we collect it, how we use and
              share it, and the choices you have. It is written in plain language on purpose — if
              anything here is unclear, contact us using the details in section 13.
            </p>

            <nav aria-label="Contents" className="mt-10 rounded-2xl border border-hairline bg-cream p-6">
              <p className="text-sm font-semibold uppercase tracking-wide text-evergreen">Contents</p>
              <ol className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="font-medium text-evergreen underline decoration-gold/50 underline-offset-2 hover:text-gold-dark">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="mt-12 space-y-12 leading-relaxed text-ink-soft">
              {/* 1 */}
              <section className="space-y-4">
                <H2 id="scope">1. Who we are and what this policy covers</H2>
                <p>
                  {siteConfig.legalName} is a solar installation company based in {siteConfig.baseCity},
                  serving the greater Kansas City metro in Missouri and Kansas. We provide residential and
                  commercial solar installation, and solar panel removal and reinstallation for roofing
                  work and insurance claims.
                </p>
                <p>This policy applies to personal information we collect through:</p>
                <ul className="list-disc space-y-1.5 pl-6">
                  <li>
                    <strong>Our website</strong> at{" "}
                    <a href={siteConfig.url} className="font-medium text-evergreen underline decoration-gold/50 underline-offset-2 hover:text-gold-dark">
                      {siteConfig.domain}
                    </a>
                    , including the quote request form.
                  </li>
                  <li>
                    <strong>The DC Solar KC customer portal and mobile app</strong> (available on the
                    web at app.dcsolarkc.com and through Apple TestFlight / the App Store), where
                    customers can view their projects, estimates, invoices, and messages.
                  </li>
                  <li>
                    <strong>Direct contact</strong> — phone calls, text messages, email, in-person site
                    visits, and paperwork related to your project.
                  </li>
                </ul>
                <p>
                  The same app is also used by our employees to run the business (scheduling, time
                  tracking, job photos, and similar). Employee data is handled under our internal
                  employment policies; the parts of this policy about security, retention, and contact
                  still apply.
                </p>
              </section>

              {/* 2 */}
              <section className="space-y-4">
                <H2 id="collect">2. Information we collect</H2>
                <H3>Information you give us</H3>
                <ul className="list-disc space-y-1.5 pl-6">
                  <li>
                    <strong>Quote requests:</strong> your name, email address, phone number, property
                    address, the type of service you are interested in, the type of property, whether the
                    work relates to an insurance claim, and any message you write.
                  </li>
                  <li>
                    <strong>Customer accounts:</strong> your email address and a password you choose, or
                    the name and email address shared with us when you sign in with Google or Apple. We
                    never see or store your Google or Apple password.
                  </li>
                  <li>
                    <strong>Project information:</strong> details needed to design, permit, install, and
                    invoice your system — property address, roof and electrical details, utility account
                    information you provide, photos of the property, system size and equipment, and
                    insurance claim numbers when a claim is involved.
                  </li>
                  <li>
                    <strong>Payment and billing:</strong> estimates, invoices, payment amounts and dates,
                    and signatures on estimates or invoices. If you pay by card or bank transfer, the
                    payment itself is processed by the payment provider named on the invoice; we do not
                    store full card numbers or bank account numbers.
                  </li>
                  <li>
                    <strong>Communications:</strong> the content of messages, emails, and calls you
                    exchange with us, and call or text records (phone number, time, duration).
                  </li>
                </ul>

                <H3>Information collected automatically</H3>
                <ul className="list-disc space-y-1.5 pl-6">
                  <li>
                    <strong>Technical data:</strong> IP address, browser and device type, operating
                    system, app version, and the pages or screens you view. Our hosting providers log
                    this for security and to keep the site running.
                  </li>
                  <li>
                    <strong>Push notification tokens:</strong> if you turn on notifications in the mobile
                    app, your device gives us a token so we can deliver them. It does not identify you
                    personally and is deleted when you sign out or uninstall the app.
                  </li>
                  <li>
                    <strong>Photos and camera:</strong> the app asks for camera and photo library access
                    only when you choose to upload a photo (for example, a picture of your roof or
                    electrical panel). We only receive the photos you pick.
                  </li>
                </ul>
                <p>
                  We do <strong>not</strong> collect precise location in the background, and we do not
                  sell personal information of any kind.
                </p>

                <H3>Information from other sources</H3>
                <p>
                  When a roofing contractor, insurance adjuster, or public adjuster refers you to us for
                  a removal and reinstall, they may share your name, contact details, property address,
                  and claim information with us so we can coordinate the work. We may also receive basic
                  account details from Google or Apple when you use them to sign in.
                </p>
              </section>

              {/* 3 */}
              <section className="space-y-4">
                <H2 id="use">3. How we use information</H2>
                <p>We use personal information to:</p>
                <ul className="list-disc space-y-1.5 pl-6">
                  <li>Respond to your quote request and prepare a proposal.</li>
                  <li>
                    Design, permit, schedule, install, inspect, and service your solar system, and
                    coordinate with your roofer, insurer, utility, and local permitting office where
                    needed.
                  </li>
                  <li>Create and deliver estimates, invoices, receipts, and project updates.</li>
                  <li>Provide the customer portal and mobile app, including sign-in and notifications.</li>
                  <li>
                    Communicate with you by phone, text message, email, or in-app messaging about your
                    project (see section 4 for texting rules).
                  </li>
                  <li>Ask for feedback or a review after your project is complete.</li>
                  <li>
                    Keep our website, app, and systems secure, prevent fraud and abuse, and enforce
                    rate limits.
                  </li>
                  <li>Meet legal, tax, licensing, warranty, and insurance obligations.</li>
                  <li>
                    With your permission, show photos of completed installations in our marketing. We
                    will always ask before using a photo that identifies your home or you.
                  </li>
                </ul>
                <p>
                  We do not use your information for automated decision-making that has a legal or
                  similarly significant effect on you, and we do not use it to train AI models.
                </p>
              </section>

              {/* 4 */}
              <section className="space-y-4">
                <H2 id="sms">4. Text messages and phone calls</H2>
                <p>
                  {siteConfig.name} sends conversational and transactional text messages only to
                  individuals who have provided appropriate consent. Providing a phone number by
                  itself does not constitute consent to receive SMS messages. Where applicable,
                  customers may opt in by voluntarily selecting the SMS consent checkbox on our
                  quote form, providing separately documented consent during customer onboarding,
                  or initiating a text-message conversation with us. Consent to receive text
                  messages is not a condition of purchasing goods or services.
                </p>
                <p>
                  Once you have consented, these are transactional and customer-care messages, such
                  as appointment confirmations, scheduling updates, questions about your property,
                  and invoice notices. Message frequency varies with the needs of your project.
                </p>
                <ul className="list-disc space-y-1.5 pl-6">
                  <li>
                    <strong>We do not send marketing texts</strong> without your separate, explicit
                    consent, and we never share your phone number or texting consent with third parties
                    for their own marketing.
                  </li>
                  <li>
                    <strong>Opt out at any time</strong> by replying <strong>STOP</strong> to any text.
                    You may receive one final message confirming that you have been unsubscribed. Reply{" "}
                    <strong>HELP</strong> for assistance, or contact us using section 13.
                  </li>
                  <li>Message and data rates may apply depending on your carrier plan.</li>
                  <li>
                    Carriers are not liable for delayed or undelivered messages.
                  </li>
                </ul>
                <p>
                  Mobile information will not be shared with third parties or affiliates for
                  marketing or promotional purposes. Text-messaging originator opt-in data and
                  consent will not be shared with any third parties, excluding aggregators and
                  providers of the text-messaging services.
                </p>
                <p>
                  Full texting terms, including STOP/HELP keywords, are in our{" "}
                  <a href="/sms-terms" className="font-medium text-evergreen underline decoration-gold/50 underline-offset-2 hover:text-gold-dark">
                    SMS Terms &amp; Conditions
                  </a>
                  .
                </p>
                <p>
                  Our calls and texts are delivered through a telecommunications provider (currently
                  Twilio). Calls placed through the app may be connected through our business number
                  rather than an employee&apos;s personal phone. We may keep call logs and message
                  history as part of your project record.
                </p>
              </section>

              {/* 5 */}
              <section className="space-y-4">
                <H2 id="share">5. When we share information</H2>
                <p>
                  We share personal information only as needed to run the business and deliver your
                  project. We <strong>never sell</strong> personal information and we do not share it
                  with data brokers.
                </p>
                <H3>Service providers that work for us</H3>
                <p>
                  These companies process information on our behalf under contracts that limit what
                  they can do with it:
                </p>
                <ul className="list-disc space-y-1.5 pl-6">
                  <li>
                    <strong>Supabase</strong> — database, authentication, and file storage for the
                    website and app (hosted in the United States).
                  </li>
                  <li>
                    <strong>Vercel</strong> — website and portal hosting.
                  </li>
                  <li>
                    <strong>Expo and Apple</strong> — mobile app delivery and push notifications.
                  </li>
                  <li>
                    <strong>Google and Apple</strong> — optional sign-in for customer accounts, and
                    Google Workspace for our business email and calendar.
                  </li>
                  <li>
                    <strong>Google Ads and Google Tag Manager</strong> — advertising measurement on our
                    public website, including hashed contact details from the quote form (see section
                    6).
                  </li>
                  <li>
                    <strong>Resend</strong> — transactional email delivery (quote confirmations, invoices,
                    password resets).
                  </li>
                  <li>
                    <strong>Twilio</strong> — text messaging and call bridging.
                  </li>
                  <li>
                    <strong>Dropbox</strong> — storage of project and marketing photos.
                  </li>
                  <li>
                    <strong>Document rendering providers</strong> — generating PDF estimates and invoices
                    from the information on them.
                  </li>
                </ul>

                <H3>Parties involved in your project</H3>
                <ul className="list-disc space-y-1.5 pl-6">
                  <li>
                    <strong>Roofing contractors, insurance companies, and adjusters</strong> when your
                    work is part of a roofing job or insurance claim — limited to what is needed to
                    coordinate and document the work.
                  </li>
                  <li>
                    <strong>Utilities and permitting authorities</strong> for interconnection
                    applications, permits, and inspections.
                  </li>
                  <li>
                    <strong>Equipment manufacturers and financing partners</strong> for warranty
                    registration or financing you choose to apply for.
                  </li>
                  <li>
                    <strong>Subcontractors and electricians</strong> who help perform the installation.
                  </li>
                </ul>

                <H3>Legal and business reasons</H3>
                <p>
                  We may disclose information when required by law, subpoena, or court order; to protect
                  the rights, property, or safety of our customers, employees, or the public; to
                  enforce our agreements; or as part of a merger, sale, or transfer of the business, in
                  which case this policy will continue to apply to your information.
                </p>
              </section>

              {/* 6 */}
              <section className="space-y-4">
                <H2 id="cookies">6. Cookies, analytics, and tracking</H2>
                <p>
                  The public pages of our website use <strong>Google Tag Manager</strong> and{" "}
                  <strong>Google Ads</strong> to measure how well our advertising works. When you
                  visit, Google may set or read cookies and receive your IP address, browser and
                  device details, the pages you view, and actions such as clicking a link or starting
                  or submitting a form. Google may use this to tell us which ads led to a visit or a
                  quote request, and to show or limit ads. See{" "}
                  <a
                    href="https://policies.google.com/technologies/partner-sites"
                    className="font-medium text-evergreen underline decoration-gold/50 underline-offset-2 hover:text-gold-dark"
                  >
                    how Google uses information from sites that use its services
                  </a>
                  .
                </p>
                <p>
                  When you use our quote form, we may also share the <strong>name, email address, and
                  property address</strong> you enter with Google. Your name, email address, and street
                  address are converted into a scrambled code (hashed) before they are sent; your city,
                  state, and ZIP code may be sent as is. Google uses them to match your request to an ad
                  you saw or clicked. We do not send Google your <strong>phone number</strong> or
                  your text-message consent for advertising. If you would rather not have your details
                  used this way, call or email us for a quote instead of using the form (section 13).
                </p>
                <p>
                  We also keep one cookie of our own, for up to 90 days, that records how you first
                  reached our site: the ad or campaign tags in the link you followed, the page you
                  landed on, and the website that sent you. If you request a quote, we save this with
                  your request so we can tell which advertising brings us customers. It is not shared
                  with Google or anyone else.
                </p>
                <p>
                  We do not load these tools on our employee sign-in or operations pages.
                </p>
                <p>
                  You can block or delete cookies in your browser, and manage ad personalization in{" "}
                  <a
                    href="https://myadcenter.google.com/"
                    className="font-medium text-evergreen underline decoration-gold/50 underline-offset-2 hover:text-gold-dark"
                  >
                    Google My Ad Center
                  </a>
                  . The site works without advertising cookies. We also use strictly necessary cookies
                  to keep you signed in and to protect forms from abuse. We do not currently respond to
                  &ldquo;Do Not Track&rdquo; signals.
                </p>
                <p>
                  Our hosting providers keep standard server logs (IP address, request time, pages
                  requested) for security and troubleshooting; these are retained for a short period
                  and are not used to build profiles.
                </p>
              </section>

              {/* 7 */}
              <section className="space-y-4">
                <H2 id="security">7. How we protect information</H2>
                <p>We take reasonable technical and organizational measures to protect your data:</p>
                <ul className="list-disc space-y-1.5 pl-6">
                  <li>All traffic to our website, portal, and app is encrypted with HTTPS/TLS.</li>
                  <li>
                    Data is stored with row-level access controls so each customer can only see their
                    own projects, documents, and messages, and employees only see what their role
                    requires.
                  </li>
                  <li>
                    Employee accounts use strong passwords and two-factor authentication; access to
                    financial and personnel records is limited to the owner and operators.
                  </li>
                  <li>
                    Sensitive employee records are encrypted at rest and restricted to the business
                    owner.
                  </li>
                  <li>
                    Public forms are rate-limited and validated to reduce spam and abuse.
                  </li>
                </ul>
                <p>
                  No system is perfectly secure. If we learn of a breach that affects your personal
                  information, we will notify you and any regulators as required by Missouri, Kansas,
                  and other applicable law.
                </p>
              </section>

              {/* 8 */}
              <section className="space-y-4">
                <H2 id="retention">8. How long we keep information</H2>
                <ul className="list-disc space-y-1.5 pl-6">
                  <li>
                    <strong>Quote requests</strong> that do not become projects are kept for up to 2
                    years so we can follow up and respond if you come back, then deleted.
                  </li>
                  <li>
                    <strong>Project, estimate, invoice, and payment records</strong> are kept for the
                    life of the system warranty and as long as required for tax, licensing, and
                    insurance purposes (generally at least 7 years).
                  </li>
                  <li>
                    <strong>Customer portal accounts</strong> stay active until you delete them (see
                    section 9) or until they have been inactive for an extended period.
                  </li>
                  <li>
                    <strong>Messages and call records</strong> are kept with the related project
                    record.
                  </li>
                  <li>
                    <strong>Server logs and push tokens</strong> are kept only for a short period.
                  </li>
                </ul>
              </section>

              {/* 9 */}
              <section className="space-y-4">
                <H2 id="rights">9. Your choices and rights</H2>
                <p>Regardless of where you live, you can:</p>
                <ul className="list-disc space-y-1.5 pl-6">
                  <li>
                    <strong>Access and update</strong> your contact details and view your documents in
                    the customer portal, or ask us for a copy of the personal information we hold about
                    you.
                  </li>
                  <li>
                    <strong>Delete your account</strong> at any time from the app or portal
                    (Account &rarr; Delete my account). This permanently removes your login. We keep the
                    underlying project, invoice, and warranty records described in section 8 because we
                    are required to, but they are no longer linked to an online account.
                  </li>
                  <li>
                    <strong>Stop texts</strong> by replying STOP (section 4), and{" "}
                    <strong>turn off push notifications</strong> in your device settings.
                  </li>
                  <li>
                    <strong>Ask us to correct or delete</strong> other personal information, or to
                    restrict how we use it, subject to our legal obligations.
                  </li>
                  <li>
                    <strong>Decline to have photos of your home used in marketing</strong> — just tell
                    us, at any time.
                  </li>
                </ul>
                <p>
                  Residents of states with consumer privacy laws (such as California, Colorado,
                  Connecticut, Virginia, Utah, Texas, Oregon, and others) may have additional rights,
                  including the right to know, correct, delete, and opt out of the sale or sharing of
                  personal information or targeted advertising. We do not sell personal information
                  for money. Our use of Google Ads (section 6) may count as sharing or targeted
                  advertising under some of these laws; section 6 explains how to limit it. You can
                  exercise any of these rights by contacting us (section 13). We will verify your identity
                  before acting on a request, respond within the time required by law, and will never
                  discriminate against you for exercising your rights. If we deny a request, you may
                  appeal by replying to our response.
                </p>
              </section>

              {/* 10 */}
              <section className="space-y-4">
                <H2 id="children">10. Children&apos;s privacy</H2>
                <p>
                  Our services are for adults who own or manage property. We do not knowingly collect
                  personal information from anyone under 16. If you believe a child has provided us
                  information, contact us and we will delete it.
                </p>
              </section>

              {/* 11 */}
              <section className="space-y-4">
                <H2 id="links">11. Third-party sites and services</H2>
                <p>
                  Our website and app may link to other sites (for example, utility incentive programs,
                  equipment manufacturers, financing partners, or Google review pages) and may let you
                  sign in with Google or Apple. Those services have their own privacy policies, and we
                  encourage you to read them. We are not responsible for their practices.
                </p>
              </section>

              {/* 12 */}
              <section className="space-y-4">
                <H2 id="changes">12. Changes to this policy</H2>
                <p>
                  We may update this policy as our services or the law change. The effective date at
                  the top shows when it was last revised. For significant changes we will notify
                  customers with an account by email or in the app before the changes take effect.
                  Continued use of our services after that date means you accept the updated policy.
                </p>
              </section>

              {/* 13 */}
              <section className="space-y-4">
                <H2 id="contact">13. How to contact us</H2>
                <p>Questions, requests, or concerns about this policy or your information:</p>
                <address className="not-italic">
                  <p className="font-semibold text-ink">{siteConfig.legalName} (DC Solar KC)</p>
                  <p>Attn: Privacy — {siteConfig.owner}</p>
                  <p>{siteConfig.baseCity}</p>
                  <p>
                    Email:{" "}
                    <a href={`mailto:${siteConfig.email}`} className="font-medium text-evergreen underline decoration-gold/50 underline-offset-2 hover:text-gold-dark">
                      {siteConfig.email}
                    </a>
                  </p>
                  <p>
                    Phone:{" "}
                    <a href={phoneHref} className="font-medium text-evergreen underline decoration-gold/50 underline-offset-2 hover:text-gold-dark">
                      {siteConfig.phone}
                    </a>
                  </p>
                </address>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
