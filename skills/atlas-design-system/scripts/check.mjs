#!/usr/bin/env node
// Atlas rule checker. Run from the project root: node <skill folder>/scripts/check.mjs [project-root]
// Prints each violation as file:line: [rule] text and exits 1; prints OK and exits 0 when clean.
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.argv[2] || ".";
const skip = new Set(["node_modules", ".next", ".git", ".agents", ".claude", "dist", "out", "atlas", "coverage"]);
const exts = /\.(tsx|ts|jsx|css|html)$/;
const files = [];
(function walk(d) {
  for (const e of readdirSync(d, { withFileTypes: true })) {
    if (e.isDirectory()) { if (!skip.has(e.name)) walk(join(d, e.name)); }
    else if (exts.test(e.name) && !e.name.endsWith(".d.ts")) files.push(join(d, e.name));
  }
})(root);

const palette = "white|black|slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const rules = [
  ["color-hex", /#[0-9A-Fa-f]{3,8}(?![0-9A-Za-z_-])/],
  ["color-fn", /(rgba?|hsla?|oklch|oklab)\(/],
  ["color-palette", new RegExp(`(^|[^A-Za-z0-9_-])(bg|text|border|ring|fill|stroke|from|to|via|divide|outline|decoration|accent|caret)-(${palette})([-/][0-9]+)?`)],
  ["emoji-icon", /[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}]/u],
];
const rawControl = /<(button|input|textarea|select)([\s>/]|$)/;

const out = new Set();
const isVite = existsSync(join(root, "vite.config.ts")) || existsSync(join(root, "vite.config.js"));
const cssFiles = [];
// Token names that exist: the skill's own CSS plus any custom property the project defines itself.
const styles = new URL("../assets/atlas/styles/", import.meta.url).pathname;
const known = new Set(["tokens", "theme", "semantic"].flatMap((n) => readFileSync(styles + n + ".css", "utf8").match(/--[\w-]+(?=\s*:)/g)));
const checkTokens = true;
for (const f of files) {
  for (const m of readFileSync(f, "utf8").matchAll(/(--[\w-]+)\s*:/g)) known.add(m[1]);
}
for (const f of files) {
  const rel = relative(root, f);
  if (f.endsWith(".html") && !(isVite && rel === "index.html")) out.add(`${rel}: [static-html] deliverable must be a real page (Next.js or Vite route), not a static HTML file`);
  const text = readFileSync(f, "utf8");
  if (f.endsWith(".css")) cssFiles.push(text);
  const lines = text.split("\n");
  lines.forEach((raw, i) => {
    if (raw.includes("atlas-ignore") || (lines[i - 1] ?? "").includes("atlas-ignore")) return;
    const line = raw.replace(/href=\{?["'][^"']*["']/g, ""); // "#section" anchors are not colors
    const hit = (rule) => out.add(`${rel}:${i + 1}: [${rule}] ${raw.trim().slice(0, 160)}`);
    for (const [name, re] of rules) if (re.test(line)) hit(name);
    if (checkTokens) for (const m of line.matchAll(/var\((--[\w-]+)/g))
      if (!known.has(m[1]) && !m[1].startsWith("--tw-")) hit(`unknown-token ${m[1]}`);
    if (/\.(tsx|jsx|html)$/.test(f) && rawControl.test(line)) hit("raw-control");
  });
}

const pkgPath = join(root, "package.json");
if (!existsSync(pkgPath)) {
  out.add("package.json: [setup] not found here; run from the project root (the folder with package.json)");
} else {
  const pkg = readFileSync(pkgPath, "utf8");
  for (const dep of [isVite ? "vite" : "next", "tailwindcss", "tailwind-merge", "clsx"])
    if (!pkg.includes(`"${dep}"`)) out.add(`package.json: [setup] dependency ${dep} missing (see SKILL.md)`);
}
if (cssFiles.length && !cssFiles.some((t) => /@import[^;]*atlas\/styles\/atlas\.css/.test(t)))
  out.add('global css: [setup] missing @import ".../atlas/styles/atlas.css" (before tailwindcss)');

if (out.size) {
  console.log([...out].sort().join("\n") + `\n\n${out.size} violation(s). Fix them and run this check again.`);
  process.exit(1);
}
console.log("OK");
