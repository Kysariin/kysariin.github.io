import React from "react";
import { Link, useSearch } from "wouter";
import { Shell } from "@/components/Shell";
import { Threshold } from "@/components/Threshold";
import { ENTRIES, shortDate, type Entry } from "@/data/entries";

export default function Index() {
  const search = useSearch();
  const kind = new URLSearchParams(search).get("kind");

  const shown = ENTRIES.filter((e) => (kind ? e.kind === kind : true));

  const enter = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById("index")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      <Threshold
        line="columbia engineering 2026, working as a full-stack developer. the showcased physical projects were for school, but i'm in the process of adding my own personal side projects to this page."
        onEnter={enter}
      />

      <div id="index">
        <Shell active={(kind as "project" | "writing" | null) ?? "all"}>
          <div className="flex items-baseline justify-between border-b border-rule pb-s3">
            <span className="font-mono text-mono-sm text-dim">index · newest first</span>
            <span className="font-jp text-jp tracking-jp text-dim">全部</span>
          </div>

          <div className="flex flex-col">
            {shown.map((entry) => (
              <IndexRow key={entry.slug} entry={entry} />
            ))}
          </div>

          {shown.length === 0 && (
            <p className="py-s8 font-mono text-mono-sm text-dim">nothing here yet</p>
          )}
        </Shell>
      </div>
    </div>
  );
}

const KIND_LABEL: Record<Entry["kind"], string> = {
  project: "project",
  writing: "writing",
  note: "note",
};

const KIND_COLOR: Record<Entry["kind"], string> = {
  project: "text-iris",
  writing: "text-moss",
  note: "text-dim",
};

function IndexRow({ entry }: { entry: Entry }) {
  const href = `/${entry.kind === "project" ? "work" : "writing"}/${entry.slug}`;
  const thumbSrc = entry.imageUrl?.endsWith(".mp4") ? entry.thumbnailUrl : entry.imageUrl;

  return (
    <Link
      href={href}
      className="grid grid-cols-[88px_1fr_68px] gap-s5 items-start py-row-y border-b border-rule-soft hover:bg-panel transition-colors duration-150"
    >
      {/* plain concat: tailwind-merge would read text-mono-xs and the kind color as one group and drop the size */}
      <span className={`font-mono text-mono-xs tracking-label uppercase pt-row-label ${KIND_COLOR[entry.kind]}`}>
        {KIND_LABEL[entry.kind]}
      </span>

      <span className="flex gap-s4">
        {thumbSrc && (
          <img
            src={thumbSrc}
            alt=""
            loading="lazy"
            className="w-[104px] h-16 object-cover grayscale contrast-[1.05] brightness-75 flex-none"
          />
        )}
        <span className="flex flex-col gap-s1">
          <span className="font-serif font-title text-entry leading-title text-ink">{entry.title}</span>
          <span className="text-body-xs leading-body-tight text-muted line-clamp-2">{entry.short}</span>
        </span>
      </span>

      <span className="font-mono text-mono-sm text-dim text-right pt-row-label">{shortDate(entry.date)}</span>
    </Link>
  );
}
