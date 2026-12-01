"use client";
import { useState } from "react";

type Vars = Record<string, string>;

const PALETTES: Record<string, Vars> = {
  White: { "--color-paper": "#ffffff", "--color-sheet": "#f6f6f4", "--color-ink": "#0f0f0e" },
  Paper: { "--color-paper": "#F4F3EF", "--color-sheet": "#ebeae4", "--color-ink": "#0f0f0e" },
  Graphite: { "--color-paper": "#2b2b29", "--color-sheet": "#1f1f1d", "--color-ink": "#f2f1ed" },
};

const SLIDERS = [
  { name: "--name-scale", label: "Name scale", min: 0.7, max: 1.3, step: 0.01, def: 1, unit: "" },
  { name: "--track-display", label: "Name tracking", min: -0.06, max: 0, step: 0.005, def: -0.04, unit: "em" },
  { name: "--body-size", label: "Body size", min: 15, max: 19, step: 0.5, def: 16, unit: "px" },
  { name: "--section-y", label: "Section spacing", min: 48, max: 192, step: 4, def: 80, unit: "px" },
  { name: "--motion-scale", label: "Motion scale", min: 0, max: 2, step: 0.05, def: 1, unit: "" },
  { name: "--cf-alpha", label: "Contour alpha", min: 0, max: 2, step: 0.05, def: 1, unit: "" },
];

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current";
const row = "flex min-h-11 flex-col justify-center gap-1";
const ctl = `min-h-11 w-full accent-[var(--color-mark)] ${focus}`;
const root = () => document.documentElement;

export default function TweakBar() {
  const [vals, setVals] = useState<Vars>({});
  const [pal, setPal] = useState("White");
  const [motion, setMotion] = useState(() => root().dataset.motion ?? "on");
  const [copied, setCopied] = useState("");
  if (!location.search.includes("tweak")) return null;

  const setMany = (o: Vars) => {
    for (const [k, v] of Object.entries(o)) root().style.setProperty(k, v);
    setVals((p) => ({ ...p, ...o }));
  };
  const set = (k: string, v: string) => setMany({ [k]: v });
  const css = `:root{${Object.entries(vals).map(([k, v]) => `${k}:${v}`).join(";")}}`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(css);
      setCopied("Copied");
    } catch {
      setCopied("Copy failed");
    }
  };

  return (
    <details className="fixed right-3 bottom-3 z-50 max-h-[80vh] w-72 overflow-auto border border-[var(--color-rule-strong)] bg-[var(--color-paper)] p-3 text-[13px] text-[var(--color-ink)] shadow-lg">
      <summary className={`min-h-11 cursor-pointer font-medium ${focus}`}>Tweak</summary>
      <div className="flex flex-col gap-2">
        <label className={row}>
          Palette
          <select
            value={pal}
            className={`min-h-11 ${focus}`}
            onChange={(e) => { setPal(e.target.value); setMany(PALETTES[e.target.value]); }}
          >
            {Object.keys(PALETTES).map((p) => <option key={p}>{p}</option>)}
          </select>
        </label>
        <label className={row}>
          Accent hue
          <input type="range" min={0} max={360} defaultValue={35} className={ctl}
            onChange={(e) => set("--color-mark", `oklch(0.52 0.19 ${e.target.value})`)} />
        </label>
        <label className={row}>
          Motion
          <select
            value={motion}
            className={`min-h-11 ${focus}`}
            onChange={(e) => {
              setMotion(e.target.value);
              root().dataset.motion = e.target.value;
              window.dispatchEvent(new Event("motionchange"));
            }}
          >
            <option value="on">On</option>
            <option value="off">Off</option>
          </select>
        </label>
        {SLIDERS.map((s) => (
          <label key={s.name} className={row}>
            {s.label}
            <input type="range" min={s.min} max={s.max} step={s.step} defaultValue={s.def} className={ctl}
              onChange={(e) => {
                set(s.name, `${e.target.value}${s.unit}`);
                if (s.name === "--cf-alpha") window.dispatchEvent(new Event("tweak"));
              }} />
          </label>
        ))}
        <button type="button" onClick={copy} className={`min-h-11 border border-[var(--color-ink)] px-3 ${focus}`}>
          Copy values
        </button>
        {copied && <span role="status">{copied}</span>}
        <pre className="overflow-auto break-all whitespace-pre-wrap bg-[var(--color-sheet)] p-2 text-[11px]">{css}</pre>
      </div>
    </details>
  );
}
