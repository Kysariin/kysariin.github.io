import React from "react";
import { Link } from "wouter";
import { COUNTS } from "@/data/entries";
import { useNow, type NowItem } from "@/data/now";

const LINKS = [
  { label: "github", href: "https://github.com/kysariin" },
  { label: "linkedin", href: "https://www.linkedin.com/in/kate-harris-/" },
  { label: "instagram", href: "https://www.instagram.com/accio.kate" },
  { label: "spotify", href: "https://open.spotify.com/user/qwrr744ji1ksssoqcw60wyb39" },
];

export function Shell({
  active,
  meta,
  children,
}: {
  active?: "all" | "project" | "writing";
  meta?: React.ReactNode;
  children: React.ReactNode;
}) {
  const now = useNow();
  const NOW = [
    { label: "hearing", item: now.hearing },
    { label: "reading", item: now.reading[0] },
    { label: "watching", item: now.watching },
  ];

  return (
    <div className="min-h-screen bg-bg text-ink flex flex-wrap items-start">
      <aside className="w-full border-b border-rule-soft box-border px-s5 py-s7 flex flex-col justify-between gap-s8 min-[861px]:w-rail min-[861px]:flex-none min-[861px]:border-b-0 min-[861px]:border-r min-[861px]:px-rail-pad min-[861px]:py-s9 min-[861px]:min-h-screen min-[861px]:sticky min-[861px]:top-0">
        <div className="flex flex-col gap-s7">
          <Link href="/" className="font-serif font-display text-rail-name leading-display text-ink lowercase w-fit">
            kate
            <br />
            harris
          </Link>

          {meta ?? (
            <nav className="flex flex-col gap-s2 font-mono text-mono-sm">
              <span className="text-dim">show</span>
              <FilterLink href="/" label="everything" count={COUNTS.all} active={!active || active === "all"} />
              <FilterLink href="/?kind=project" label="projects" count={COUNTS.project} active={active === "project"} />
              <FilterLink href="/?kind=writing" label="writing" count={COUNTS.writing} active={active === "writing"} />
            </nav>
          )}

          <div className="border-t border-rule-soft pt-s5 flex flex-col gap-s3">
            <span className="font-mono text-mono-sm text-dim">now</span>
            <div className="flex flex-col gap-s1 text-body-xs leading-body-tight text-muted">
              {NOW.map((line) => (
                <span key={line.label}>
                  <span className="text-dim">{line.label} · </span>
                  <NowValue item={line.item} />
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-rule-soft pt-s5 font-mono text-mono-sm">
            <Link href="/about" className="text-dim hover:text-ink transition-colors duration-150 w-fit">
              about
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-s2 font-mono text-mono-sm text-dim pt-s8">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-iris transition-colors duration-150 w-fit"
            >
              {l.label}
            </a>
          ))}
          <span className="pt-s1 text-dim">© {new Date().getFullYear()}</span>
        </div>
      </aside>

      <main className="flex-1 w-full min-w-0 box-border px-s5 pt-s7 pb-s9 max-w-content min-[861px]:px-pad-x min-[861px]:pt-pad-top min-[861px]:pb-pad-bottom">
        {children}
      </main>
    </div>
  );
}

function FilterLink({ href, label, count, active }: { href: string; label: string; count: number; active?: boolean }) {
  return (
    <Link
      href={href}
      className={active ? "text-ink w-fit" : "text-dim hover:text-ink transition-colors duration-150 w-fit"}
    >
      {label} · {count}
    </Link>
  );
}

export function RailMeta({ rows }: { rows: Array<{ label: string; value: React.ReactNode }> }) {
  return (
    <div className="flex flex-col gap-s4 font-mono text-mono-sm text-dim">
      <Link href="/" className="text-iris w-fit">
        ← index
      </Link>
      {rows.map(({ label, value }) => (
        <div key={label} className="flex flex-col gap-s1">
          <span className="text-dim tracking-label uppercase">{label}</span>
          <span className="leading-body-tight">{value}</span>
        </div>
      ))}
    </div>
  );
}

export function NowValue({ item }: { item: NowItem }) {
  return <>{item.text}</>;
}
