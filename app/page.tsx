import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Benefits } from "@/components/Benefits";
import { Process } from "@/components/Process";
import { About } from "@/components/About";
import { Faqs } from "@/components/Faqs";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/lib/site";
import { services, allNames } from "@/lib/services";
import { absoluteUrl, postalAddressSchema } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  // Title and description are inherited from the root layout defaults; the
  // homepage only needs to claim its own canonical.
  alternates: { canonical: siteConfig.url },
  openGraph: { url: siteConfig.url },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SolarInstallationBusiness",
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  description: siteConfig.description,
  url: siteConfig.url,
  email: siteConfig.email,
  telephone: siteConfig.phone,
  founder: siteConfig.owner,
  priceRange: "$$",
  areaServed: siteConfig.serviceArea,
  address: postalAddressSchema,
  // Extends the existing block rather than replacing it: the service catalog
  // carries every name each service goes by, so "solar detach and reset" and
  // "solar removal and reinstall" both resolve to the same offering.
  makesOffer: services.map((service) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: service.name,
      ...(service.alternateNames
        ? { alternateName: service.alternateNames }
        : {}),
      description: service.summary,
      url: absoluteUrl(`/services/${service.slug}`),
    },
  })),
  knowsAbout: services.flatMap(allNames),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        <Hero />
        <Services />
        <Benefits />
        <Process />
        <About />
        <Faqs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
