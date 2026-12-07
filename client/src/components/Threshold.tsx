import React from "react";

export function Threshold({
  name = "kate harris",
  line,
  onEnter,
}: {
  name?: string;
  line?: string;
  onEnter?: (e: React.MouseEvent) => void;
}) {
  return (
    <section className="min-h-screen box-border px-s5 py-s9 min-[861px]:px-pad-x flex flex-col justify-between gap-s8">
      <span />

      <div className="flex flex-col gap-s5">
        <h1 className="text-threshold leading-none">{name}</h1>
        {line && <p className="m-0 max-w-[460px] text-body-md leading-body-tight text-muted">{line}</p>}
      </div>

      <div className="flex items-baseline justify-between border-t border-rule-soft pt-s4">
        <a
          href="#index"
          onClick={onEnter}
          className="font-mono text-mono-sm text-dim hover:text-ink transition-colors duration-150"
        >
          index ↓
        </a>
        <span className="font-mono text-mono-sm text-dim">© {new Date().getFullYear()}</span>
      </div>
    </section>
  );
}
