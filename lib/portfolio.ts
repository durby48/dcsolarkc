// lib/portfolio.ts — the projects shown on /portfolio.
//
// Adding a project = one entry below + its photos in public/portfolio/<slug>/.
//
// Rules for anything published here (owner-approved, Dec 2026):
//   - Devon approves each project before it goes on the site.
//   - No customer names, street names/numbers or full addresses: city or area only.
//   - No photos with faces, licence plates, house numbers or personal items.
//   - Name a roofer or general contractor only generically ("a local roofing partner").
//   - Only facts from the job record: no invented savings, output or quotes.
//   - Photos: longest side <= 1600px, JPEG ~80%, EXIF/GPS stripped.

export type PortfolioPhoto = {
  /** Path under /public, e.g. "/portfolio/<slug>/after.jpg". */
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type PortfolioProject = {
  slug: string;
  /** CRM job number. Internal reference only; never rendered on the page. */
  jobNumber: string;
  title: string;
  category: "Residential remove & reinstall" | "Commercial installation";
  /** City or area only. */
  location: string;
  status: "Completed" | "In progress";
  /** Human-readable date line, e.g. "Completed December 2026". */
  dateLabel: string;
  /** ISO date used for the sitemap and sorting. */
  date: string;
  /** One or two sentences for the card and meta description. */
  summary: string;
  stats: { label: string; value: string }[];
  /** Longer write-up, one string per paragraph. */
  story: string[];
  /** What DC Solar KC did, as a checklist. */
  scope: string[];
  /** Index into `photos` used for the card and share image. */
  coverIndex: number;
  photos: PortfolioPhoto[];
};

const photo = (
  slug: string,
  file: string,
  width: number,
  height: number,
  alt: string,
  caption: string,
): PortfolioPhoto => ({ src: `/portfolio/${slug}/${file}`, width, height, alt, caption });

const LEAVENWORTH = "leavenworth-commercial-rooftop-solar";
const WEATHERBY = "weatherby-lake-solar-reinstall";
const SOUTH_KC = "south-kansas-city-solar-reinstall";

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: LEAVENWORTH,
    jobNumber: "DC-26042",
    title: "400 kW Commercial Rooftop Solar",
    category: "Commercial installation",
    location: "Leavenworth, KS",
    status: "In progress",
    dateLabel: "Finishing up, December 2026",
    date: "2026-12-14",
    summary:
      "A new commercial solar installation of about 400 kW: 670 modules across the metal roofs of several buildings, built with a commercial general contractor.",
    stats: [
      { label: "System size", value: "~400 kW" },
      { label: "Modules", value: "670" },
      { label: "Roofs", value: "Multiple buildings" },
      { label: "Roof type", value: "Metal" },
    ],
    story: [
      "Roughly 400 kilowatts of new solar spread across the metal roofs of several commercial buildings in Leavenworth, Kansas. DC Solar KC is the solar installer on the project, working with a commercial general contractor.",
      "Our crew set the 670 modules in rows on the metal roofs, ran the string wiring back to rooftop junction boxes and carried it across the roofs in conduit. The photos below are from the build, which is in its final stretch now.",
    ],
    scope: [
      "Installed 670 modules across multiple roofs",
      "Wired module strings and managed wire runs along the arrays",
      "Installed rooftop junction boxes",
      "Ran conduit across the roofs",
    ],
    coverIndex: 0,
    photos: [
      photo(LEAVENWORTH, "array-wide.jpg", 1600, 1200, "Long rows of solar modules covering a commercial metal roof under a clear sky", "Rows of modules on one of the main roofs."),
      photo(LEAVENWORTH, "array-and-wire-run.jpg", 1600, 1200, "Large commercial solar array on a metal roof with bundled string wiring along the edge", "String wiring bundled along the edge of an array before it goes into conduit."),
      photo(LEAVENWORTH, "module-rows.jpg", 1200, 1600, "Close view down rows of commercial solar modules on a metal roof", "Module rows set on the metal roof."),
      photo(LEAVENWORTH, "second-building-array.jpg", 1600, 1200, "A solar array on the metal roof of a second commercial building, trees behind", "The array on a second building."),
      photo(LEAVENWORTH, "conduit-runs.jpg", 1200, 1600, "Silver conduit runs crossing a commercial metal roof", "Conduit runs carried across the roof."),
      photo(LEAVENWORTH, "junction-boxes.jpg", 1200, 1600, "Two rooftop junction boxes joined by parallel conduit runs", "Rooftop junction boxes where the conduit runs meet."),
    ],
  },
  {
    slug: WEATHERBY,
    jobNumber: "DC-26058",
    title: "31-Panel Remove & Reinstall for a Re-Roof",
    category: "Residential remove & reinstall",
    location: "Weatherby Lake, MO",
    status: "Completed",
    dateLabel: "Completed December 2026",
    date: "2026-12-07",
    summary:
      "We took down a 31-module home solar system so a local roofing partner could replace the roof, then put it back up on the new shingles.",
    stats: [
      { label: "Modules", value: "31" },
      { label: "Work", value: "Detach & reset" },
      { label: "Property", value: "Residential" },
      { label: "Area", value: "Northland" },
    ],
    story: [
      "A homeowner in Weatherby Lake, in the Northland, needed a new roof under an existing 31-module solar system. A local roofing partner brought us in to handle the solar so their crew could tear off and re-shingle without working around live equipment.",
      "We shut the system down, removed and protected the modules, and cleared the roof for the roofers. Once the new shingles were on, we reinstalled the array with new mounting hardware and brought the system back online.",
    ],
    scope: [
      "Shut down and disconnected the system",
      "Removed and protected all 31 modules during the re-roof",
      "Cleared the roof planes so the roofers could work freely",
      "Reinstalled the array on the new roof with new mounting hardware",
      "Reconnected the system and brought it back online",
    ],
    coverIndex: 3,
    photos: [
      photo(WEATHERBY, "before-array.jpg", 1200, 1600, "Solar modules on the old shingle roof of a home before the re-roof", "Before: the array on the old roof."),
      photo(WEATHERBY, "before-around-vents.jpg", 1200, 1600, "Solar modules arranged around roof vents on the old shingles", "Before: modules set around the roof vents."),
      photo(WEATHERBY, "inverter.jpg", 1200, 1600, "The home's solar inverter mounted on an exterior wall", "The system's inverter on the outside wall."),
      photo(WEATHERBY, "after-new-roof.jpg", 1200, 1600, "Solar modules reinstalled on a new charcoal shingle roof, wooded backyard behind", "After: the array back up on the new roof."),
      photo(WEATHERBY, "after-array-long.jpg", 1600, 1323, "A long row of solar modules reinstalled on new charcoal shingles", "After: a full row reinstalled on fresh shingles."),
    ],
  },
  {
    slug: SOUTH_KC,
    jobNumber: "DC-26053",
    title: "19-Panel Remove & Reinstall During a Roof Replacement",
    category: "Residential remove & reinstall",
    location: "South Kansas City, MO",
    status: "Completed",
    dateLabel: "Completed December 2026",
    date: "2026-12-07",
    summary:
      "A 19-module home solar system removed for a roof replacement and reinstalled on the new roof.",
    stats: [
      { label: "Modules", value: "19" },
      { label: "Work", value: "Detach & reset" },
      { label: "Property", value: "Residential" },
      { label: "Area", value: "South KC" },
    ],
    story: [
      "This south Kansas City homeowner was replacing an aging roof under a 19-module solar system. The panels had to come off before the old shingles could, and go back on once the new roof was down.",
      "We disconnected the system, took the modules down and protected them and the wiring through the re-roof. After the new shingles went on, we reinstalled the array with new mounting hardware, reconnected the wiring and brought the system back online.",
    ],
    scope: [
      "Disconnected the system and removed all 19 modules",
      "Protected the modules and wiring through the roof replacement",
      "Reinstalled the array on the new roof with new mounting hardware",
      "Reconnected the rooftop wiring",
      "Brought the system back online",
    ],
    coverIndex: 5,
    photos: [
      photo(SOUTH_KC, "before-array-wide.jpg", 1600, 1200, "Solar modules on a worn, weathered shingle roof in a Kansas City neighborhood", "Before: the array on the worn original roof."),
      photo(SOUTH_KC, "before-ridge-array.jpg", 1200, 1600, "Solar modules near the ridge of the old roof on a fall morning", "Before: modules near the ridge of the old roof."),
      photo(SOUTH_KC, "modules-detached-racking.jpg", 1600, 1080, "Mounting rails left on the old roof after the solar modules were removed", "Modules down: the racking exposed, ready for the roofers."),
      photo(SOUTH_KC, "reinstall-wiring.jpg", 1200, 1600, "A DC Solar KC technician's hands reconnecting rooftop wiring beside a reinstalled module", "Reconnecting the rooftop wiring during the reinstall."),
      photo(SOUTH_KC, "after-new-roof.jpg", 1200, 1600, "Solar modules reinstalled on new grey shingles", "After: modules back on the new shingles."),
      photo(SOUTH_KC, "after-array-wide.jpg", 1200, 1600, "Wide view of the reinstalled solar array on the new roof under a blue sky", "After: the full array reinstalled."),
    ],
  },
];

export function getPortfolioProject(slug: string): PortfolioProject | undefined {
  return portfolioProjects.find((p) => p.slug === slug);
}

export function coverPhoto(project: PortfolioProject): PortfolioPhoto {
  return project.photos[project.coverIndex] ?? project.photos[0];
}
