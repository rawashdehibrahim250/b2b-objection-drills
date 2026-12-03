import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { drills, practiceOrigin, practiceUrl } from "./catalog.mjs";

const practices = [...new Set(drills.map(practiceUrl))];
const requiredEditorialPages = [
  practiceOrigin + "/",
  practiceOrigin + "/pricing",
  practiceOrigin + "/trial-access",
  practiceOrigin + "/practice-feedback-comparison",
  practiceOrigin + "/roleplay-pilot-without-customer-data",
  practiceOrigin + "/objection-script-grader",
  practiceOrigin + "/cold-call-opening-teardown",
  practiceOrigin + "/sdr-ramp-cost-calculator",
  practiceOrigin + "/drill-library",
  ...practices,
];
const repo = "https://github.com/rawashdehibrahim250/b2b-objection-drills";
const sha256 = value => createHash("sha256").update(value).digest("hex");

async function publicResponse(url) {
  const response = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(15000) });
  if (response.status !== 200) throw new Error(url + " returned HTTP " + response.status);
  return response;
}

const sitemap = await (await publicResponse(practiceOrigin + "/sitemap.xml")).text();
const editorialPages = [...sitemap.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map(match => match[1]);
const editorialSet = new Set(editorialPages);
if (editorialSet.size !== editorialPages.length) throw new Error("The editorial sitemap contains duplicate URLs.");
for (const page of requiredEditorialPages) {
  if (!editorialSet.has(page)) throw new Error("Missing required sitemap entry: " + page);
}
for (const page of editorialPages) {
  if (new URL(page).origin !== practiceOrigin) throw new Error("Unexpected editorial sitemap origin: " + page);
}
const checked = [...editorialPages, "https://repcabin.com/try", "https://repcabin.com/pricing", repo];
const results = await Promise.allSettled(checked.map(async url => {
  const response = await publicResponse(url);
  if (!editorialSet.has(url)) {
    await response.body.cancel();
    return;
  }
  if (/noindex|nofollow/i.test(response.headers.get("x-robots-tag") ?? "")) {
    throw new Error(url + " sent a restrictive robots header");
  }
  const html = await response.text();
  if (!html.includes('<link rel="canonical" href="' + url + '">')) {
    throw new Error(url + " has a different canonical URL");
  }
  const schema = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!schema) throw new Error(url + " has no JSON-LD");
  try {
    JSON.parse(schema[1]);
  } catch (error) {
    throw new Error(url + " has invalid JSON-LD", { cause: error });
  }
}));

for (const [index, result] of results.entries()) {
  if (result.status === "fulfilled") console.log("PASS " + checked[index]);
  else {
    console.error("FAIL " + result.reason);
    process.exitCode = 1;
  }
}

const raw = await (await publicResponse(practiceOrigin + "/drills.json")).arrayBuffer();
const local = await readFile(new URL("./drills.json", import.meta.url));
if (sha256(Buffer.from(raw)) !== sha256(local)) throw new Error("Published drill data differs from this repository.");
console.log("PASS " + editorialPages.length + " sitemap entries and matching drill data");
