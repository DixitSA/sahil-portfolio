"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { RotateCw } from "lucide-react";

export interface PipelineNode {
  name: string;
  sub: string;
  gate?: boolean;
}

interface PipelineProps {
  nodes: PipelineNode[];
  sequence?: number[];
  loop?: { from: number; to: number; label: string };
  label: string;
}

const STEP_MS = 700;

/**
 * Rows on a rail, no boxed nodes. Plays through `sequence` once when it scrolls into view,
 * then rests on the last step.
 * Server render and reduced motion: static, last node active.
 */
export default function Pipeline({ nodes, sequence: seq, loop, label }: PipelineProps) {
  const sequence = useMemo(() => seq ?? nodes.map((_, i) => i), [seq, nodes]);
  const ref = useRef<HTMLOListElement>(null);
  const [pos, setPos] = useState(sequence.length - 1); // index into sequence
  const active = sequence[pos];
  const backward = pos > 0 && sequence[pos] < sequence[pos - 1];

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (document.documentElement.dataset.motion === "off") return;
    let timer = 0;
    const advance = (i: number) => {
      setPos(i);
      if (i < sequence.length - 1) timer = window.setTimeout(() => advance(i + 1), STEP_MS);
    };
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      timer = window.setTimeout(() => advance(0), 0);
    }, { threshold: 0.2 });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(timer); };
  }, [sequence]);

  return (
    <ol ref={ref} aria-label={label} className="relative w-fit max-w-full">
      {nodes.map((node, i) => {
        const on = active === i;
        const inLoop = !!loop && i >= loop.from && i <= loop.to;
        const isFirst = !!loop && i === loop.from;
        const isLast = !!loop && i === loop.to;
        const railSegment = i === 0 ? "top-[24px] bottom-0" : i === nodes.length - 1 ? "top-0 h-[24px]" : "top-0 bottom-0";
        return (
          <li
            key={node.name}
            className={`relative grid grid-cols-[20px_1fr] gap-x-4 py-3 ${
              inLoop ? "pr-7" : ""
            }`}
          >
            {nodes.length > 1 && (
              <span aria-hidden className={`absolute w-px bg-rule-strong left-[9.5px] ${railSegment}`} />
            )}
            {on && node.gate && (
              <span aria-hidden className="absolute -inset-x-3 inset-y-0 rounded-[6px] bg-[rgba(184,54,15,.06)]" />
            )}
            <div className={`relative z-10 flex items-center justify-center h-6`}>
              <span
                aria-hidden
                className={`block h-2.5 w-2.5 transition-colors duration-200 ${
                  node.gate ? "rounded-full border-2 border-mark" : "border-[1.5px] border-ink-3"
                } ${on ? (node.gate ? "bg-mark" : "bg-ink border-ink") : "bg-sheet"}`}
              />
            </div>
            <div className="relative -mx-2 min-w-0 max-w-[520px] rounded-[4px] bg-[var(--color-sheet)] px-2">
              <p className={`text-[17px] leading-6 font-semibold text-ink`}>{node.name}</p>
              <p className={`mt-0.5 text-[15px] leading-[22px] text-ink-2`}>{node.sub}</p>
              {isLast && loop && (
                <p className="t-meta mt-1 flex items-center gap-1.5 text-ink-2">
                  <RotateCw aria-hidden className="h-3.5 w-3.5 shrink-0" />
                  {loop.label}
                </p>
              )}
            </div>
            {inLoop && (
              <span
                aria-hidden
                className={`absolute right-1 w-3 border-r-[1.5px] transition-colors duration-200 ${
                  backward ? "border-ink" : "border-ink-3"
                } ${isFirst ? `top-6 bottom-0 border-t-[1.5px] rounded-tr-[4px]` : "top-0"} ${
                  isLast ? `h-6 border-b-[1.5px] rounded-br-[4px]` : isFirst ? "" : "bottom-0"
                }`}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
