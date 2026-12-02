import { useEffect, useState } from "react";

// "now" lines shown in the sidebar and on the about page.
//  - hearing: live from Last.fm in the browser
//  - reading: /now.json, refreshed from Goodreads by scripts/fetch-now.mjs on each deploy (daily + on push)
//  - watching: set by hand below

const LASTFM_USER = "kysariin";
const LASTFM_KEY = import.meta.env.VITE_LASTFM_API_KEY as string | undefined;

export const WATCHING = "Blade Runner 2099";

const FALLBACK = {
  hearing: "everything. but probably Radiohead",
  reading: "The Dispossessed by Ursula K Le Guin",
};

export type NowItem = { text: string };

export type Now = {
  hearing: NowItem & { live?: boolean };
  reading: NowItem[];
  watching: NowItem;
};

const initial: Now = {
  hearing: { text: FALLBACK.hearing },
  reading: [{ text: FALLBACK.reading }],
  watching: { text: WATCHING },
};

// Shared across components so the sidebar and about page only fetch once per visit.
let cache: Now = initial;
let pending: Promise<Now> | null = null;

async function lastfm(method: string, extra: Record<string, string>) {
  const params = new URLSearchParams({
    method,
    user: LASTFM_USER,
    format: "json",
    api_key: LASTFM_KEY!,
    ...extra,
  });
  const res = await fetch(`https://ws.audioscrobbler.com/2.0/?${params}`);
  if (!res.ok) throw new Error(`last.fm ${method} ${res.status}`);
  return res.json();
}

// While something is playing, show that track. Otherwise show one of this
// week's top 5 artists, a different pick on each page load.
async function fetchHearing(): Promise<Now["hearing"] | null> {
  if (!LASTFM_KEY) return null;
  const [recent, top] = await Promise.all([
    lastfm("user.getrecenttracks", { limit: "1" }).catch(() => null),
    lastfm("user.gettopartists", { period: "7day", limit: "5" }).catch(() => null),
  ]);

  const t = recent?.recenttracks?.track?.[0];
  const track = t?.name ? `${t.name} by ${t.artist?.["#text"] ?? "unknown"}` : null;
  if (track && t["@attr"]?.nowplaying === "true") return { text: track, live: true };

  const artists: string[] = (top?.topartists?.artist ?? [])
    .map((a: { name?: string }) => a.name)
    .filter(Boolean);
  if (artists.length) return { text: artists[Math.floor(Math.random() * artists.length)] };

  return track ? { text: track } : null;
}

async function fetchReading(): Promise<NowItem[] | null> {
  const res = await fetch(`${import.meta.env.BASE_URL}now.json`, { cache: "no-cache" });
  if (!res.ok) return null;
  const data = await res.json();
  const books: Array<{ title: string; author: string }> = data?.reading ?? [];
  if (!books.length) return null;
  return books.map((b) => ({ text: `${b.title} by ${b.author}` }));
}

function load(): Promise<Now> {
  pending ??= Promise.all([
    fetchHearing().catch(() => null),
    fetchReading().catch(() => null),
  ]).then(([hearing, reading]) => {
    cache = {
      ...cache,
      hearing: hearing ?? cache.hearing,
      reading: reading ?? cache.reading,
    };
    return cache;
  });
  return pending;
}

export function useNow(): Now {
  const [now, setNow] = useState(cache);
  useEffect(() => {
    let alive = true;
    load().then((n) => alive && setNow(n));
    return () => {
      alive = false;
    };
  }, []);
  return now;
}
