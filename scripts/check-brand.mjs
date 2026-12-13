import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(dirname(fileURLToPath(import.meta.url)));

const version = readFileSync(join(root, ".octarq-version"), "utf8").trim();
if (!version) {
  console.error("[brand] .octarq-version is empty. Pin the core release tag.");
  process.exit(1);
}

const url = `https://raw.githubusercontent.com/octarq-org/octarq/${version}/packages/plugin-sdk/src/brand/index.tsx`;
const res = await fetch(url);
if (!res.ok) {
  console.error(`[brand] Cannot download ${url}: HTTP ${res.status}`);
  process.exit(1);
}

const source = await res.text();
const match = source.match(/ARCH_PATH\s*=\s*\n?\s*"([^"]+)"/);
if (!match) {
  console.error(`[brand] No ARCH_PATH in ${url}. The glyph moved?`);
  process.exit(1);
}

const header = readFileSync(join(root, "src", "components", "Header.astro"), "utf8");
if (!header.includes(match[1])) {
  console.error(
    `[brand] src/components/Header.astro does not use the ARCH_PATH from core ${version}.`
  );
  process.exit(1);
}

console.log(`[brand] Header.astro matches core ${version}`);
