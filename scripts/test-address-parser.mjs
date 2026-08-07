#!/usr/bin/env node
/**
 * Tests for the job-address parser.
 *
 * This exists because the parser was quietly wrong: it only handled
 * "<street>, <city>, <ST> <zip>", so two completed jobs entered as
 * "<street> <city> Missouri <zip>" fell out of the portfolio entirely and their
 * city never got a page. Silent data loss, discovered only by asking a human.
 *
 * EVERY ADDRESS BELOW IS INVENTED. Real job addresses are customer home
 * addresses — they belong in the database and nowhere else, least of all in a
 * public repo. Use fake street numbers and street names when adding cases.
 *
 *   npm run test:parser
 */

import { parseCityState, citySlug } from "./parse-address.mjs";

const PARSES = [
  // [input, expected city, expected state]
  ["100 N Example Ave, Kansas City, MO 64151", "Kansas City", "MO"],
  ["101 Example St, Kansas City, MO", "Kansas City", "MO"],
  // City and state share a segment, state spelled out.
  ["200 NW Sample Drive, Parkville Missouri", "Parkville", "MO"],
  // No commas anywhere, trailing ZIP.
  ["300 NW Test Road Parkville Missouri 64152", "Parkville", "MO"],
  // Two-word city names must survive both strategies.
  ["400 Sample Rd, Blue Springs, MO 64014", "Blue Springs", "MO"],
  ["401 Sample Rd Blue Springs Missouri", "Blue Springs", "MO"],
  ["402 Example Ln Grain Valley Missouri 64029", "Grain Valley", "MO"],
  // Apostrophes and lowercase state codes.
  ["500 Example Street, Lee's Summit, MO", "Lee's Summit", "MO"],
  ["501 Example Street, Osawatomie, ks", "Osawatomie", "KS"],
  // Kansas, ZIP+4, and a trailing unit segment.
  ["600 Example Pkwy, Overland Park, KS 66210-1234", "Overland Park", "KS"],
  ["700 Example Ave Lawrence Kansas 66044", "Lawrence", "KS"],
  // Directionals in the street name must not be mistaken for the city.
  ["800 SW Example Terrace, Grandview, MO", "Grandview", "MO"],
];

const REJECTS = [
  "",
  "   ",
  "no address on file",
  "1234 Example Blvd", // street only, no city or state
  "TBD",
];

const SLUGS = [
  ["Kansas City", "kansas-city"],
  ["Lee's Summit", "lees-summit"],
  ["Blue Springs", "blue-springs"],
  ["O'Fallon", "ofallon"],
  // Curly apostrophe, in case a record was pasted from a word processor.
  ["Lee’s Summit", "lees-summit"],
];

let failures = 0;
const check = (ok, label) => {
  if (!ok) failures++;
  console.log(`  ${ok ? "ok  " : "FAIL"}  ${label}`);
};

console.log("parseCityState — must parse:");
for (const [input, city, state] of PARSES) {
  const got = parseCityState(input);
  check(
    got?.city === city && got?.state === state,
    `${JSON.stringify(input)} -> ${JSON.stringify(got)}`,
  );
}

console.log("\nparseCityState — must reject rather than guess:");
for (const input of REJECTS) {
  const got = parseCityState(input);
  check(got === null, `${JSON.stringify(input)} -> ${JSON.stringify(got)}`);
}

console.log("\ncitySlug:");
for (const [city, slug] of SLUGS) {
  const got = citySlug(city);
  check(got === slug, `${JSON.stringify(city)} -> ${JSON.stringify(got)}`);
}

console.log(
  failures === 0
    ? "\n[parser] All address-parsing tests passed."
    : `\n[parser] ${failures} test(s) failed.`,
);
process.exit(failures === 0 ? 0 : 1);
