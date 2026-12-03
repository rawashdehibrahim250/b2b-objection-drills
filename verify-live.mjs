import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { drills, practiceOrigin, practiceUrl } from "./catalog.mjs";

const practices = [...new Set(drills.map(practiceUrl))];
const editorialPages = [
  practiceOrigin + "/",
  practiceOrigin + "/pricing",
  practiceOrigin + "/trial-access",
  practiceOrigin + "/practice-feedback-comparison",
  practiceOrigin + "/objection-script-grader",
  practiceOrigin + "/cold-call-opening-teardown",
  practiceOrigin + "/sdr-ramp-cost-calculator",
  practiceOrigin + "/drill-library",
  ...practices,
];
const repo = "https://github.com/rawashdehibrahim250/b2b-objection-drills";
const checked = [...editorialPages, "https://repcabin.com/try", "https://repcabin.com/pricing", repo];
const sha256 = value => createHash("sha256").update(value).digest("hex");

async function publicResponse(url) {
  const response = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(15000) });
  if (response.status !== 200) throw new Error(url + " returned HTTP " + response.status);
  return response;
}

const results = await Promise.allSettled(checked.map(async url => {
  const response = await publicResponse(url);
  if (!editorialPages.includes(url)) {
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
  if (!/<script type="application\/ld\+json">/.test(html)) {
    throw new Error(url + " has no JSON-LD");
  }
}));

for (const [index, result] of results.entries()) {
  if (result.status === "fulfilled") console.log("PASS " + checked[index]);
  else {
    console.error("FAIL " + result.reason);
    process.exitCode = 1;
  }
}

const sitemap = await (await publicResponse(practiceOrigin + "/sitemap.xml")).text();
for (const page of editorialPages) {
  if (!sitemap.includes("<loc>" + page + "</loc>")) throw new Error("Missing sitemap entry: " + page);
}
const raw = await (await publicResponse(practiceOrigin + "/drills.json")).arrayBuffer();
const local = await readFile(new URL("./drills.json", import.meta.url));
if (sha256(Buffer.from(raw)) !== sha256(local)) throw new Error("Published drill data differs from this repository.");
console.log("PASS " + editorialPages.length + " sitemap entries and matching drill data");
