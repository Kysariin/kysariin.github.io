import React from "react";
import { Shell, RailMeta, NowValue } from "@/components/Shell";
import { useNow, type NowItem } from "@/data/now";

export default function About() {
  const now = useNow();
  const CARDS: Array<{ label: string; items: NowItem[] }> = [
    { label: "reading", items: now.reading },
    { label: "watching", items: [now.watching] },
    { label: now.hearing.live ? "hearing · live" : "hearing", items: [now.hearing] },
    { label: "working on", items: [{ text: "palette town!" }] },
  ];

  return (
    <Shell meta={<RailMeta rows={[{ label: "elsewhere", value: "github · linkedin · instagram · spotify" }]} />}>
      <div className="flex flex-col gap-s8">
        <h1 className="text-hero leading-display">about</h1>

        <div className="prose-site">
          <p>
            hi! i'm kate, and i studied computer science at columbia. i currently am a full-stack developer for work. academically related 
            projects are from barnard college's creative embedded systems and computational sound classes.
          </p>
          <p>
            here's some things i'm engaging with recently:
          </p>
        </div>

        <div className="flex flex-col gap-s4 max-w-[760px]">
          <span className="font-mono text-mono-sm text-dim">currently</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-s3">
            {CARDS.map((card) => (
              <div key={card.label} className="border border-rule bg-panel p-s4 flex flex-col gap-s2">
                <span className="font-mono text-mono-xs tracking-label uppercase text-dim">{card.label}</span>
                <div className="flex flex-col gap-s1 text-body-xs leading-body-tight text-body">
                  {card.items.map((item) => (
                    <span key={item.text}>
                      <NowValue item={item} />
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  );
}
