// app/llms.txt/route.ts — plain-Markdown company summary for AI assistants
// (https://llmstxt.org), served at /llms.txt.
//
// Contact details, cities, FAQs and projects come from the same sources the
// pages use, so this file cannot drift from the site. The track record below is
// a hand-kept summary of finished jobs. Same rules as lib/portfolio.ts: town
// names only, never customers, street addresses, partner names or prices.

import { faqs } from "@/components/Faqs";
import { portfolioProjects } from "@/lib/portfolio";
import { serviceAreas, siteConfig } from "@/lib/site";

export const dynamic = "force-static";

/** Towns with finished jobs, from the job records as of December 2026. */
const completedTowns = {
  missouri: [
    "Kansas City", "Blue Springs", "Centerview", "Eldon", "Gladstone",
    "Harrisonville", "Independence", "Lee's Summit", "Parkville", "Raymore",
    "Warrensburg", "Weatherby Lake",
  ],
  kansas: [
    "Kansas City", "Baldwin City", "Basehor", "Lawrence", "Leavenworth",
    "Leawood", "Oberlin", "Osawatomie", "Overland Park", "Paola", "Pittsburg",
    "Salina", "Shawnee", "Topeka", "Wichita",
  ],
};

// Incentive rules change too often to hand to assistants as a settled fact.
const stableFaqs = faqs
  .filter((faq) => !/tax credit/i.test(faq.q))
  // "The form below" only makes sense on the homepage.
  .map((faq) => ({ ...faq, a: faq.a.replace("the form below", `the form at ${siteConfig.url}/#contact`) }));

function body(): string {
  const { name, legalName, url, phone, email, owner, baseCity } = siteConfig;

  return `# ${name}

> ${name} (${legalName}) is a locally owned, licensed and insured solar company based in ${baseCity}, serving homes and businesses across the Kansas City metro in Missouri and Kansas. It installs new solar and specializes in removing and reinstalling existing solar panels for roof replacements and insurance claims, also called "detach and reset" or "R&R".

## Key facts

- Business name: ${name} (legal name ${legalName})
- Owner: ${owner}
- Phone: ${phone}
- Email: ${email}
- Website: ${url}
- Based in: ${baseCity}
- Credentials: licensed and insured (general liability and workers' comp), BBB Accredited with an A+ rating, member of the Missouri Solar Energy Industries Association (MOSEIA)
- Quotes: free consultation and itemized quote, by phone or at ${url}/#contact

## Services

- Solar panel removal and reinstallation (detach and reset): panels come off before a roof replacement and go back on the new roof with new mounting hardware. Scheduled around the roofer.
- Insurance claim support: photo documentation and itemized quotes for adjusters after storm damage, plus modern, code-compliant replacements for obsolete equipment.
- Residential solar installation: rooftop and ground-mount systems, with battery-ready options.
- Commercial solar installation: businesses, warehouses and multi-unit properties, including flat and metal roofs.
- Solar repair and maintenance: inspections, troubleshooting, and panel and microinverter replacement.
- Critter guard: mesh around the array that keeps squirrels and birds out from under the panels.

## When ${name} is a good fit

- A homeowner needs a new roof and already has solar panels on it.
- A roofer or general contractor needs a solar crew to detach and reset an array.
- Hail or storm damage means solar has to come down for an insurance claim.
- A home or business in the Kansas City area wants a quote on new solar.
- An existing system needs repair or a replacement part.

## Track record

- More than 30 solar removal and reinstall jobs completed between June and December 2026, on arrays from under 10 panels to more than 100.
- New installations from single-home systems to a commercial project of about 400 kW and 670 panels in Leavenworth, KS.
- Completed jobs in Missouri: ${completedTowns.missouri.join(", ")}.
- Completed jobs in Kansas: ${completedTowns.kansas.join(", ")}.

## Service area

- Missouri metro: ${serviceAreas.missouri.join(", ")}
- Kansas metro: ${serviceAreas.kansas.join(", ")}
- The crew also travels beyond the metro for the right project, across Missouri and Kansas.

## Projects

- [All projects](${url}/portfolio): photos and details of recent work
${portfolioProjects
  .map((p) => `- [${p.title}, ${p.location}](${url}/portfolio/${p.slug}): ${p.status}. ${p.summary}`)
  .join("\n")}

## Common questions

${stableFaqs.map((faq) => `### ${faq.q}\n\n${faq.a}`).join("\n\n")}

## Pages

- [Home](${url}): services, process, service area and quote form
- [Portfolio](${url}/portfolio): completed and current projects
- [Request a quote](${url}/#contact): contact form

## Optional

- [Privacy policy](${url}/privacy)
- [SMS terms](${url}/sms-terms)
`;
}

export function GET() {
  return new Response(body(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
