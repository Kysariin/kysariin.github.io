import { useEffect, useState } from "react";

// "now" lines shown in the sidebar and on the about page.
//  - hearing: live from Last.fm in the browser
//  - reading: /now.json, refreshed from Goodreads by scripts/fetch-now.mjs on each deploy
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

async function fetchHearing(): Promise<Now["hearing"] | null> {
  if (!LASTFM_KEY) return null;
  const params = new URLSearchParams({
    method: "user.getrecenttracks",
    user: LASTFM_USER,
    limit: "1",
    format: "json",
    api_key: LASTFM_KEY,
  });
  const res = await fetch(`https://ws.audioscrobbler.com/2.0/?${params}`);
  if (!res.ok) return null;
  const data = await res.json();
  const t = data?.recenttracks?.track?.[0];
  if (!t?.name) return null;
  return {
    text: `${t.name} by ${t.artist?.["#text"] ?? "unknown"}`,
    live: t["@attr"]?.nowplaying === "true",
  };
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
