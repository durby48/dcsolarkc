import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Benefits } from "@/components/Benefits";
import { Process } from "@/components/Process";
import { About } from "@/components/About";
import { ServiceAreas } from "@/components/ServiceAreas";
import { Faqs } from "@/components/Faqs";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { StructuredData } from "@/components/StructuredData";
import { siteConfig } from "@/lib/site";

const title = `${siteConfig.name} — Kansas City Solar Installation & Panel Removal`;
// 155 characters — Google truncates the SERP snippet around 155-160, so this
// is written to land complete rather than cut mid-sentence. Leads with the
// city + both core services, and ends on the call to action.
const description =
  "Kansas City solar installation for homes & businesses, plus solar panel removal and reinstallation for roof replacements and insurance claims. Free quotes.";

export const metadata: Metadata = {
  // Overrides the layout default; the template is not applied to `absolute`.
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  // NOTE: `openGraph` REPLACES the layout's object rather than deep-merging,
  // so every field we still want (locale, siteName) must be repeated here.
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <Header />
      <main>
        <Hero />
        <Services />
        <Benefits />
        <Process />
        <About />
        <ServiceAreas />
        <Faqs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
