import Pipeline from "./Pipeline";

const NODES = [
  { name: "Capture", sub: "Hourly Kraken candles, frozen and hashed" },
  { name: "Backtest", sub: "Same engine, run twice, same trade digest" },
  { name: "Benchmark", sub: "Against cash and passive BTC, after fees" },
  { name: "Gate", sub: "Preregistered criteria accept or reject", gate: true },
  { name: "Paper wallets", sub: "Simulated $1,000 each, no exchange keys" },
];
const SEQUENCE = [0, 1, 2, 3, 4];

/** The Quant Lab research pipeline. The parent provides the stage. */
export default function QuantPipeline({ className = "" }: { className?: string }) {
  return (
    <div className={`w-fit max-w-full ${className}`}>
      <Pipeline nodes={NODES} sequence={SEQUENCE} label="How Quant Lab decides what to trust" />
      <p className="t-meta ml-9 mt-4 text-ink-2 lg:ml-[42px] lg:mt-5">
        AI can propose a research rule. It can&apos;t place an order.
      </p>
    </div>
  );
}
