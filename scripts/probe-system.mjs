#!/usr/bin/env node
// Design-system probe: finds what breaks the scale in a website's code.
// Usage:
//   node probe-system.mjs <src-dir> [--banned=kv,konvo] [--base=base.json] [--save=base.json] [--detail]
// What it counts (each category separately):
//   type       text-[17px], text-[clamp(...)], leading-[..], tracking-[..]          → belongs in a --text-* token
//   spacing    p-[..], px-[..], m-[..], gap-[..], space-y-[..], inset/top-[..] in px/rem → a --spacing-* token
//   color      text-[#..], bg-[#..], border-[#..], fill-[#..], from-[#..]            → a --color-* token
//   shape      rounded-[..], shadow-[..]                                             → --radius-* / --shadow-*
//   style      inline style={{ fontSize | color | padding | margin ... }}
//   css        in a project .css file (not a token file): font-size, line-height, letter-spacing, color,
//              background, border, radius, shadow, padding, margin or gap with a px/rem number or a raw color
//              instead of var(--token). Allowed: 0, 1px and 2px (border widths), percentages and em.
//   prefix     classes with a banned prefix (an old brand name): kv-*, konvo-*
//   looseHex   hex colors written in .tsx/.ts outside a class
// Exit 1 when: there are banned prefixes, or with --base any category goes UP against the base (ratchet).
// Without --base, the goal for a new project is 0 in type, spacing, color, shape, style and css.
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const root = args.find((a) => !a.startsWith('--'));
if (!root) { console.error('Missing the source folder (e.g. src/)'); process.exit(2); }
const opt = (k) => (args.find((a) => a.startsWith(`--${k}=`)) || '').split('=')[1];
const banned = (opt('banned') || '').split(',').map((s) => s.trim()).filter(Boolean);
const detail = args.includes('--detail');

const EXT = /\.(tsx|ts|jsx|js|mdx|css|html|astro|vue|svelte)$/;
const IGNORE = /(node_modules|\.next|\.next-build|dist|build|\.turbo|__tests__|\.test\.|\.spec\.|__invariants__)/;
// Files where raw values ARE the token definitions (allowed).
const TOKENS = /(globals\.css|tokens?\.(css|ts)|theme\.css|tailwind\.config)/;

const R = {
  type: /\b(?:text|leading|tracking)-\[(?!#|rgb|hsl|var\()[^\]]+\]/g,
  spacing: /\b-?(?:p|px|py|pt|pb|pl|pr|ps|pe|m|mx|my|mt|mb|ml|mr|ms|me|gap|gap-x|gap-y|space-x|space-y|inset|top|bottom|left|right|scroll-m[trblxy]?|scroll-p[trblxy]?)-\[[0-9.]+(?:px|rem|em)\]/g,
  color: /\b(?:text|bg|border|fill|stroke|from|via|to|ring|outline|decoration|shadow|divide|placeholder|caret|accent)-\[(?:#|rgb|hsl)[^\]]*\]/g,
  shape: /\b(?:rounded(?:-[trbl]{1,2})?|shadow)-\[(?!var\()[^\]]+\]/g,
  style: /style=\{\{[^}]*\b(?:fontSize|color|padding|margin|lineHeight|letterSpacing|borderRadius|background(?:Color)?)\s*:/g,
};
const HEX = /(?<![\w&-])#[0-9a-fA-F]{6}\b|(?<![\w&-])#[0-9a-fA-F]{3}\b(?![0-9a-fA-F])/g;

const res = { type: [], spacing: [], color: [], shape: [], style: [], css: [], prefix: [], looseHex: [] };
const CSS_PROP = /^\s*(font-size|line-height|letter-spacing|color|background(?:-color)?|border(?:-[a-z]+)*|outline(?:-color)?|box-shadow|border-radius|padding(?:-[a-z]+)*|margin(?:-[a-z]+)*|gap|row-gap|column-gap|text-decoration-color)\s*:\s*([^;]+);/;
// A raw value: a number with a unit (other than 0, 1px or 2px), a hex, or rgb()/hsl() with numbers.
const RAW = /(?<![\w-])(?!(?:0|1px|2px)(?![\w.]))-?\d*\.?\d+(?:px|rem)\b|#[0-9a-f]{3,8}\b|\b(?:rgb|hsl)a?\(\s*\d/i;
function* files(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (IGNORE.test(p)) continue;
    if (e.isDirectory()) yield* files(p);
    else if (EXT.test(e.name)) yield p;
  }
}
for (const f of files(root)) {
  const text = fs.readFileSync(f, 'utf8');
  const rel = path.relative(root, f);
  const isTokens = TOKENS.test(f);
  const isCss = f.endsWith('.css');
  text.split('\n').forEach((line, i) => {
    const where = `${rel}:${i + 1}`;
    if (!isTokens) for (const [k, re] of Object.entries(R)) for (const m of line.matchAll(re)) res[k].push([where, m[0]]);
    if (!isTokens && isCss) {
      const m = line.match(CSS_PROP);
      if (m && !/^--/.test(m[1])) {
        const withoutVars = m[2].replace(/var\([^()]*(?:\([^()]*\)[^()]*)*\)/g, '');
        const raw = withoutVars.match(RAW);
        if (raw) res.css.push([where, `${m[1]}: ${raw[0]}`]);
      }
    }
    if (!isTokens && !isCss && /\.(tsx|jsx|ts|js)$/.test(f) && !/^\s*(\/\/|\*)/.test(line))
      for (const m of line.matchAll(HEX)) if (!/\[#/.test(line.slice(Math.max(0, m.index - 2), m.index + 1))) res.looseHex.push([where, m[0]]);
    for (const p of banned) for (const m of line.matchAll(new RegExp(`(?<![\\w-])${p}-[a-z0-9-]+`, 'gi'))) res.prefix.push([where, m[0]]);
  });
}

const count = Object.fromEntries(Object.entries(res).map(([k, v]) => [k, v.length]));
const distinct = Object.fromEntries(Object.entries(res).map(([k, v]) => [k, new Set(v.map((x) => x[1])).size]));
console.log(`Design system · ${root}`);
for (const k of Object.keys(res)) {
  const times = {};
  for (const [, v] of res[k]) times[v] = (times[v] || 0) + 1;
  const top = Object.entries(times).sort((a, b) => b[1] - a[1]).slice(0, 6);
  console.log(`  ${k.padEnd(9)} ${String(count[k]).padStart(4)} uses, ${String(distinct[k]).padStart(3)} distinct  ${top.map(([v, n]) => `${v}×${n}`).join('  ')}`);
  if (detail) for (const [d, v] of res[k]) console.log(`      ${d}  ${v}`);
}
let fail = count.prefix > 0;
const base = opt('base');
if (base && fs.existsSync(base)) {
  const b = JSON.parse(fs.readFileSync(base, 'utf8'));
  for (const k of Object.keys(count)) if ((count[k] || 0) > (b[k] || 0)) { console.log(`  ✗ ${k} went up: ${b[k] || 0} → ${count[k]}`); fail = true; }
  if (!fail) console.log('  ✓ no category went up against the base');
}
if (opt('save')) fs.writeFileSync(opt('save'), JSON.stringify(count, null, 2));
let total = 0;
for (const k of ['type', 'spacing', 'color', 'shape', 'style', 'css']) total += count[k];
console.log(`Total off-scale: ${total}${count.prefix ? ` · banned prefixes: ${count.prefix}` : ''}`);
process.exit(fail ? 1 : 0);
