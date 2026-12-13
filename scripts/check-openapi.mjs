import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(dirname(fileURLToPath(import.meta.url)));

const version = readFileSync(join(root, ".octarq-version"), "utf8").trim();
if (!version) {
  console.error("[openapi] .octarq-version is empty. Pin the core release tag.");
  process.exit(1);
}

const url = `https://github.com/octarq-org/octarq/releases/download/${version}/openapi.json`;
const res = await fetch(url);
if (!res.ok) {
  console.error(`[openapi] Cannot download ${url}: HTTP ${res.status}`);
  process.exit(1);
}

const upstream = (await res.text()).trim();
const local = readFileSync(join(root, "public", "openapi.json"), "utf8").trim();

if (upstream !== local) {
  console.error(
    `[openapi] public/openapi.json does not match the pinned release ${version}.\n` +
      "[openapi] Download the asset and replace the local snapshot."
  );
  process.exit(1);
}

console.log(`[openapi] public/openapi.json matches ${version}`);
