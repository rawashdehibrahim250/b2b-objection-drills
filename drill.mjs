import {readFileSync} from "node:fs";

const {drills} = JSON.parse(readFileSync(new URL("./drills.json", import.meta.url), "utf8"));
const [argument, view = "rep", ...extra] = process.argv.slice(2);

if ((!argument || argument === "list") && view === "rep" && extra.length === 0) {
  for (const drill of drills) console.log(`${drill.id}\t${drill.industry}`);
} else {
  const drill = drills.find(item => item.id === argument);
  if (!drill || !["rep", "manager"].includes(view) || extra.length > 0) {
    console.error("Usage: node drill.mjs list | <drill-id> [rep|manager]");
    process.exitCode = 1;
  } else if (view === "rep") {
    console.log(`Fictional practice · ${drill.industry}\n\n${drill.brief}`);
  } else {
    const sections = [
      ["Brief", drill.brief],
      ["Read aloud", drill.objection],
      ["Keep to yourself", drill.buyerContext],
      ["Illustrative weak reply", drill.weakAnswer],
      ["Question to try on the replay", drill.followUpQuestion],
      ["Illustrative buyer follow-up", drill.buyerFollowUp],
      ["Listen for", drill.listenFor],
    ];
    console.log(`Fictional practice · ${drill.industry}\n\n${sections.map(([label, line]) => `${label}: ${line}`).join("\n\n")}`);
  }
}
