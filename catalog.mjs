import { readFileSync } from "node:fs";

const dataset = JSON.parse(readFileSync(new URL("./drills.json", import.meta.url), "utf8"));
const industries = new Map([
  ["SaaS", "saas"],
  ["Staffing", "staffing"],
  ["Freight", "freight"],
  ["Solar", "solar"],
  ["Medical device", "medical-device"],
  ["Financial services", "financial-services"],
]);

export const drills = dataset.drills;
export const industryNames = [...industries.keys()];
export const practiceOrigin = "https://roleplay-evaluation-worksheet.finalnarwhal.chatgpt.site";
export const drillById = new Map(drills.map(drill => [drill.id, drill]));

if (dataset.fictional !== true || drills.length === 0 || drillById.size !== drills.length ||
    drills.some(drill => !industries.has(drill.industry))) {
  throw new Error("Expected unique fictional drills in known industries.");
}

export function practiceUrl(drill) {
  return new URL("/practice-" + industries.get(drill.industry), practiceOrigin).href;
}
