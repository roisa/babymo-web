/**
 * Exports the picture books for the Baby Mo app's bookshelf (babymo-app www/rak/):
 * one JSON per book with the text, the parent card and each page's scene
 * pre-rendered to SVG by <StoryArt page>, the cover as a 4:5 thumbnail SVG,
 * a shelf index, the story-art animation CSS and the list of images used.
 * Image links point at rak/img/<folder>-<name>.webp; the app's
 * tools/rak/build-rak.sh runs this, then shrinks and copies those images.
 *
 *   npx tsx --tsconfig scripts/tsconfig.export.json scripts/export-app-books.tsx <out-dir>
 */
import fs from "node:fs";
import path from "node:path";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { StoryArt } from "../components/story-art/StoryArt";
import { getBookPages } from "../lib/cerita/picture-books";
import { getAllCatatan } from "../lib/content/catatan";
import { SERIES } from "../lib/cerita/series";
import { TAP_NAMES } from "../lib/cerita/find-it";

const out = process.argv[2] ?? "../babymo-app/www/rak";
const only = process.argv[3];
fs.mkdirSync(out, { recursive: true });
const stories = getAllCatatan().filter((c) => c.kind === "story");
const svg = (scene: any, title: string) =>
  renderToStaticMarkup(React.createElement(StoryArt, { scene: { ...scene, at: 0, alt: { id: title, en: title } }, title, page: true }));
const imgs = new Set<string>();
const local = (p: string) => "rak/img/" + p.slice(1).replace(/\//g, "-").replace(/\.(png|jpg|webp)$/, ".webp");
const fixHref = (s: string) =>
  s
    .replace(/href="(?:\/babymo-web)?(\/[^"]+\.(?:webp|png|jpg))"/g, (_m, p) => { imgs.add(p); return `href="${local(p)}"`; })
    .replace(/(\d+\.\d{2})\d+/g, "$1")
    .replace(/ aria-label="[^"]*"| role="img"/g, "");
const thumb = (scene: any, title: string) =>
  fixHref(renderToStaticMarkup(React.createElement(StoryArt, { scene: { ...scene, at: 0, alt: { id: title, en: title } }, title, portrait: true })));

const shelf: any[] = [];
const seen = new Set<string>();
const order = [...SERIES.flatMap((s) => s.books.map((b) => [s.key, b] as const)), ...stories.map((s) => ["", s.slug] as const)];
for (const [series, slug] of order) {
  if (seen.has(slug)) continue;
  const st = stories.find((s) => s.slug === slug);
  const bp = getBookPages(slug);
  if (!st || !bp) continue;
  seen.add(slug);
  if (only && slug !== only) continue;
  const book = {
    slug, series,
    title: st.title, hook: st.hook, takeaway: st.takeaway,
    cover: fixHref(svg(bp.cover, st.title.id)),
    thumb: thumb(bp.cover, st.title.id),
    pages: bp.pages.map((p) => ({ t: p.text, q: p.quote, svg: fixHref(svg(p.scene, p.text.id.slice(0, 60))) })),
    card: bp.card,
  };
  fs.writeFileSync(path.join(out, `${slug}.json`), JSON.stringify(book));
  shelf.push({ slug, series, title: st.title, pose: st.pose, n: bp.pages.length });
}
if (!only) {
  fs.writeFileSync(path.join(out, "shelf.json"), JSON.stringify({ series: SERIES.map((s) => ({ key: s.key, emoji: s.emoji, title: s.title, age: s.age })), books: shelf, tap: TAP_NAMES }));
}
fs.writeFileSync(path.join(out, "_images.txt"), [...imgs].sort().map((p) => p + " " + local(p)).join("\n"));
// the story-art rules from globals.css (top-level blocks that mention sa- / story-art)
const css = fs.readFileSync(path.join(__dirname, "../app/globals.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const blocks: string[] = [];
for (let i = 0, d = 0, st = 0; i < css.length; i++) {
  if (css[i] === "{") d++;
  else if (css[i] === "}" && --d === 0) { blocks.push(css.slice(st, i + 1).trim()); st = i + 1; }
}
fs.writeFileSync(path.join(out, "story-art.css"), blocks.filter((b) => /\bsa-|story-art/.test(b) && !/^(html|body|:root)\b/.test(b)).join("\n") + "\n");
console.log(`${shelf.length} books, ${imgs.size} images`);
