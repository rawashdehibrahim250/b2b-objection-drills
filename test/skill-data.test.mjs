import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

test("the standalone Agent Skill uses the same fictional scenarios as the MCP server", async () => {
  const root = new URL("../skills/repcabin-objection-drills/", import.meta.url);
  const installed = JSON.parse(await readFile(new URL("references/drills.json", root), "utf8"));
  const canonical = JSON.parse(await readFile(new URL("../drills.json", import.meta.url), "utf8"));
  const instructions = await readFile(new URL("SKILL.md", root), "utf8");
  assert.deepEqual(installed, canonical);
  assert.match(instructions, /^---\nname: repcabin-objection-drills\n/);
  assert.match(instructions, /\]\(references\/drills\.json\)/);
  assert.match(instructions, /license: MIT/);
});
