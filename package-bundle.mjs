import { copyFile, cp, mkdir, mkdtemp, readFile, writeFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const target = resolve(process.argv[2] ?? "release");
const staged = await mkdtemp(join(tmpdir(), "repcabin-mcpb-"));
const manifest = JSON.parse(await readFile(join(root, "manifest.json"), "utf8"));
const version = JSON.parse(await readFile(join(root, "package.json"), "utf8")).version;
if (manifest.version !== version) throw new Error("Package and bundle versions do not match.");

await mkdir(target, { recursive: true });
for (const file of ["LICENSE", "README.md", "catalog.mjs", "drill-mcp.mjs", "drills.json", "roleplay-evidence.json", "manifest.json", "package.json", "package-lock.json"]) {
  await copyFile(join(root, file), join(staged, file));
}
await cp(join(root, "node_modules"), join(staged, "node_modules"), { recursive: true });

const bundleName = "repcabin-b2b-objection-drills.mcpb";
const bundle = join(target, bundleName);
const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const tool = ["exec", "--yes", "--ignore-scripts", "--package=@anthropic-ai/mcpb@2.1.2", "--", "mcpb"];
execFileSync(npm, [...tool, "validate", join(staged, "manifest.json")], { stdio: "inherit" });
execFileSync(npm, [...tool, "pack", staged, bundle], { stdio: "inherit" });

const repo = "https://github.com/rawashdehibrahim250/b2b-objection-drills";
const descriptor = {
  $schema: "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",
  name: "io.github.rawashdehibrahim250/b2b-objection-drills",
  title: "RepCabin B2B Objection Drills",
  description: "Practice 12 fictional sales objections and compare sourced AI roleplay workflows offline.",
  repository: { url: repo, source: "github" },
  version,
  packages: [{
    registryType: "mcpb",
    identifier: repo + "/releases/download/v" + version + "/" + bundleName,
    fileSha256: createHash("sha256").update(await readFile(bundle)).digest("hex"),
    transport: { type: "stdio" },
  }],
};
await writeFile(join(target, "server.json"), JSON.stringify(descriptor, null, 2) + "\n");
