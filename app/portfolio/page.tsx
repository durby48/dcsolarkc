import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PortfolioCta, ProjectCard } from "@/components/Portfolio";
import { coverPhoto, portfolioProjects } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site";

const title = "Our Work: Solar Projects in the Kansas City Area";
const description =
  "Photos from recent DC Solar KC jobs: solar panel removal and reinstallation for roof replacements, and a 400 kW commercial rooftop installation.";

const shareImage = coverPhoto(portfolioProjects[0]);

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/portfolio" },
  // `openGraph` replaces the layout's object, so locale/siteName are repeated.
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${siteConfig.url}/portfolio`,
    siteName: siteConfig.name,
    title: `${title} | ${siteConfig.name}`,
    description,
    images: [{ url: shareImage.src, width: shareImage.width, height: shareImage.height, alt: shareImage.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${siteConfig.name}`,
    description,
    images: [shareImage.src],
  },
};

export default function PortfolioPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative overflow-hidden bg-gradient-to-b from-evergreen to-deep pb-20 pt-32 sm:pb-24 sm:pt-36">
          <div className="dot-bg pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(closest-side,rgba(201,165,92,0.2),transparent)]" />
          <div
            aria-hidden="true"
            className="truck-stripe pointer-events-none absolute -left-[10%] bottom-6 w-[120%] -rotate-1"
          />
          <div className="container-px relative max-w-4xl">
            <span className="eyebrow eyebrow-on-dark">Portfolio</span>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.08] text-cream sm:text-5xl">
              Recent work across the <span className="text-gold-light">Kansas City area</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/80">
              A look at real DC Solar KC jobs, photographed by our crew on the roof. Most of our work
              is taking solar down so a roof can be replaced and putting it back up afterward. We also
              build new systems, from homes to large commercial roofs.
            </p>
          </div>
        </section>

        <section className="tint-bg py-16 sm:py-24">
          <div className="container-px">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {portfolioProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
            <p className="mx-auto mt-12 max-w-2xl text-center text-sm leading-relaxed text-muted">
              To protect our customers&apos; privacy, we list the city or area only.
            </p>
          </div>
        </section>

        <PortfolioCta />
      </main>
      <Footer />
    </>
  );
}
