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
      <div className="flex flex-col gap-10">
        <h1 className="text-[52px] leading-[1.05]">about</h1>

        <div className="prose-site">
          <p>
            hi! i'm kate, and i studied computer science at columbia. i currently am a full-stack developer for work. academically related 
            projects are from barnard college's creative embedded systems and computational sound classes.
          </p>
          <p>
            here's some things i'm engaging with recently:
          </p>
        </div>

        <div className="flex flex-col gap-[18px] max-w-[760px]">
          <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-label">currently</span>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-[18px]">
            {CARDS.map((card) => (
              <div key={card.label} className="border border-rule bg-panel p-[18px] flex flex-col gap-2.5">
                <span className="font-mono text-[9px] tracking-[0.18em] uppercase text-label">{card.label}</span>
                <div className="flex flex-col gap-1.5 text-[14px] leading-[1.7] text-body">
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
