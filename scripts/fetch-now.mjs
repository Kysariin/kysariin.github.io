// Fetches what kate is currently reading from her public Goodreads profile
// and writes it to client/public/now.json, which the site reads at runtime.
//
// Goodreads retired its API and its RSS feed isn't available for this account,
// so this reads the "Currently Reading" box on the public profile page instead.
// If anything goes wrong, the existing now.json is left untouched and the
// script exits cleanly so the deploy still goes through.
//
// Run locally with: node scripts/fetch-now.mjs

import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const GOODREADS_USER = "167023879-kate";
const OUT = fileURLToPath(new URL("../client/public/now.json", import.meta.url));

const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&lrm;|&rlm;/g, "")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

async function fetchReading() {
  const res = await fetch(`https://www.goodreads.com/user/show/${GOODREADS_USER}`, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; kysariin.github.io now-feed)" },
  });
  if (!res.ok) throw new Error(`goodreads responded ${res.status}`);
  const html = await res.text();

  const start = html.indexOf('id="currentlyReadingReviews"');
  if (start === -1) throw new Error("no currently-reading section on profile");
  // The section ends where the next top-level box starts.
  const end = html.indexOf('class=" clearFloats bigBox"', start);
  const section = html.slice(start, end === -1 ? undefined : end);

  const books = [];
  const re =
    /class="bookTitle" href="[^"]+">([^<]+)<\/a>[\s\S]*?class="authorName"[^>]*>([^<]+)<\/a>/g;
  for (const m of section.matchAll(re)) {
    books.push({
      // Drop series suffixes like "(Sprawl, #1)".
      title: decode(m[1]).replace(/\s*\([^()]*#[\d.]+\)$/, ""),
      author: decode(m[2]),
    });
  }
  return books;
}

let previous = {};
try {
  previous = JSON.parse(await readFile(OUT, "utf8"));
} catch {}

try {
  const reading = await fetchReading();
  const next = { ...previous, reading, updated: new Date().toISOString() };
  await writeFile(OUT, JSON.stringify(next, null, 2) + "\n");
  console.log(`now.json: ${reading.length} book(s) currently reading`);
  for (const b of reading) console.log(`  - ${b.title} by ${b.author}`);
} catch (err) {
  console.warn(`now.json: kept previous data (${err.message})`);
}
