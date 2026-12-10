#!/usr/bin/env node
/**
 * Enforces the vanilla-CSS contract:
 *  - every static class used in a TSX file must be defined in src/styles/*.css
 *  - no Tailwind directives or imports anywhere
 *
 * Dynamic class fragments (template literals with ${...}) are reported
 * separately so they can be checked by hand.
 *
 * Usage: node scripts/check-classes.mjs
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();
const srcDir = join(root, "src");
const stylesDir = join(srcDir, "styles");

function walk(dir, filter, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, filter, out);
    else if (filter(full)) out.push(full);
  }
  return out;
}

const cssFiles = walk(stylesDir, (file) => file.endsWith(".css"));
const tsxFiles = walk(srcDir, (file) => file.endsWith(".tsx"));

const defined = new Set();
for (const file of cssFiles) {
  const css = readFileSync(file, "utf8");
  for (const match of css.matchAll(/\.(-?[a-zA-Z_][\w-]*)/g)) {
    defined.add(match[1]);
  }
}

const ignore = new Set([""]);
const missing = new Map();
const dynamic = [];
let tailwindRefs = [];

for (const file of tsxFiles) {
  const source = readFileSync(file, "utf8");
  const rel = relative(root, file);
  if (/@tailwind|tailwindcss|from ["']tailwind-merge["']/.test(source)) {
    tailwindRefs.push(rel);
  }
  for (const match of source.matchAll(/className=(?:"([^"]*)"|'([^']*)'|{`([^`]*)`})/g)) {
    const raw = match[1] ?? match[2] ?? match[3] ?? "";
    if (raw.includes("${")) {
      dynamic.push({ file: rel, raw: raw.slice(0, 120) });
      continue;
    }
    for (const token of raw.split(/\s+/)) {
      if (ignore.has(token)) continue;
      if (!defined.has(token)) {
        const key = `${token} (${rel})`;
        missing.set(key, true);
      }
    }
  }
}

if (missing.size) {
  console.log("Undefined classes used in TSX:");
  for (const key of [...missing.keys()].sort()) console.log("  -", key);
}
if (dynamic.length) {
  console.log(`\nDynamic class strings to review manually (${dynamic.length}):`);
  for (const item of dynamic.slice(0, 60)) console.log(`  - ${item.file}: ${item.raw}`);
}
if (tailwindRefs.length) {
  console.log("\nTailwind references still present:");
  for (const file of tailwindRefs) console.log("  -", file);
}
if (!missing.size && !dynamic.length && !tailwindRefs.length) {
  console.log("OK: every class is defined in vanilla CSS and no Tailwind remains.");
}
process.exitCode = missing.size || tailwindRefs.length ? 1 : 0;
