#!/usr/bin/env node
// forge design lint: catches the design mistakes a beginner can't see.
// Zero dependencies; Windows/Linux. Usage: node design-lint.mjs <folder or files...>
// Errors fail (exit 1). Warnings are printed for judgment (exit 0).
// Token files (where raw colors and fonts belong): names containing
// "token", "theme", "globals.css", "tailwind.config", and :root { } blocks.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, basename, extname } from "node:path";

const EXT = new Set([".tsx", ".jsx", ".ts", ".js", ".vue", ".svelte", ".html", ".css", ".scss"]);
const SKIP = new Set(["node_modules", ".next", "dist", "build", ".git", "out", "coverage", ".vercel"]);
const args = process.argv.slice(2);
if (!args.length) { console.error("Usage: node design-lint.mjs <folder or files...>"); process.exit(2); }

function walk(p, out) {
  let st;
  try { st = statSync(p); } catch { console.error(`ERROR: cannot read ${p}`); process.exit(2); }
  if (st.isDirectory()) {
    for (const e of readdirSync(p)) if (!SKIP.has(e)) walk(join(p, e), out);
  } else if (EXT.has(extname(p).toLowerCase())) out.push(p);
  return out;
}
const files = args.flatMap((a) => walk(a, []));
const isTokenFile = (f) => /token|theme|globals\.css$|tailwind\.config/i.test(basename(f));

const errors = [];
const warns = [];
const lineOf = (text, idx) => text.slice(0, idx).split("\n").length;

// Blank out :root { ... } blocks and @theme blocks so tokens declared there are allowed.
function maskTokenBlocks(text) {
  return text.replace(/(:root|@theme|\[data-theme[^\]]*\])\s*\{[^}]*\}/g, (m) => m.replace(/[^\n]/g, " "));
}

const COLOR = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\(/g;
const DEFAULT_FONTS = /\b(Inter|Roboto|Arial|Helvetica Neue|Open Sans)\b/;

for (const f of files) {
  const raw = readFileSync(f, "utf8").replace(/\r\n/g, "\n");
  const token = isTokenFile(f);
  let text = token ? raw : maskTokenBlocks(raw);
  // In HTML, colors are only checked where they style something: <style>
  // blocks and style="" attributes. Hex codes written as visible text
  // (a palette legend in a mockup) are fine.
  if (/\.html?$/i.test(f) && !token) {
    const keep = /<style\b[^>]*>[\s\S]*?<\/style>|\sstyle\s*=\s*("[^"]*"|'[^']*')/gi;
    let out = text.replace(/[^\n]/g, " ");
    let k;
    while ((k = keep.exec(text))) out = out.slice(0, k.index) + k[0] + out.slice(k.index + k[0].length);
    text = out;
  }
  const add = (list, idx, msg) => list.push(`${f}:${lineOf(raw, idx)}  ${msg}`);
  let m;

  if (!token) {
    COLOR.lastIndex = 0;
    while ((m = COLOR.exec(text))) {
      const before = text.slice(Math.max(0, m.index - 12), m.index);
      if (/url\([^)]*$|href=["'][^"']*$|&#?$/.test(before)) continue; // URLs, HTML entities
      if (/^#[0-9]{3,8}\b/.test(m[0]) && !/[a-f]/i.test(m[0]) && /id=|#\d/.test(before)) continue;
      add(errors, m.index, `hard-coded color ${m[0]} outside tokens; use a token`);
    }
    const ff = /font-family\s*:\s*(?!\s*(var\(|inherit|initial|unset))[^;"'}]*/gi;
    while ((m = ff.exec(text))) add(errors, m.index, `font-family set outside tokens; use a token`);
    const ffj = /fontFamily\s*:\s*["'`](?!var\()/g;
    while ((m = ffj.exec(text))) add(errors, m.index, `fontFamily set outside tokens; use a token`);
  }
  for (const re of [/transition\s*:\s*all\b/gi, /\btransition-all\b/g])
    while ((m = re.exec(raw))) add(errors, m.index, `transition on "all"; animate only transform/opacity`);
  for (const re of [/<(div|span|li)\b[^>]*\sonClick=/g])
    while ((m = re.exec(raw))) add(errors, m.index, `<${m[1]} onClick>: use <button> or <a>`);
  for (const re of [/<img\b(?![^>]*\balt=)[^>]*>/g, /<Image\b(?![^>]*\balt=)[^>]*>/g])
    while ((m = re.exec(raw))) add(errors, m.index, `image without alt`);
  if (/outline\s*:\s*(none|0)\b|\boutline-none\b/.test(raw) && !/focus-visible/.test(raw)) {
    const i = raw.search(/outline\s*:\s*(none|0)\b|\boutline-none\b/);
    add(errors, i, `outline removed with no :focus-visible style in this file`);
  }
  for (const re of [/<img\b(?![^>]*\bwidth=)[^>]*>/g])
    while ((m = re.exec(raw))) add(warns, m.index, `image without width/height (layout shift)`);
  for (const re of [/\banimate-bounce\b|cubic-bezier\([^)]*-?[1-9]\.\d+/g])
    while ((m = re.exec(raw))) add(warns, m.index, `bounce/elastic motion; usually feels dated`);
  for (const re of [/[\wа-яё]\.\.\.(?=["'<\s])/gi])
    while ((m = re.exec(raw))) add(warns, m.index, `"..." in text; use the ellipsis character …`);
  if (token || /:root|@theme/.test(raw)) {
    const fm = raw.match(DEFAULT_FONTS);
    if (fm) add(warns, raw.indexOf(fm[0]), `default font "${fm[1]}" in tokens; fine only if chosen on purpose (say why in DESIGN.md)`);
  }
}

console.log(`Scanned ${files.length} file(s).`);
if (warns.length) { console.log(`\nWarnings (${warns.length}):`); for (const w of warns) console.log(`- ${w}`); }
if (errors.length) {
  console.log(`\nDESIGN LINT FAILED (${errors.length}):`);
  for (const e of errors) console.log(`- ${e}`);
  process.exit(1);
}
console.log("DESIGN LINT PASSED");
