import type { Project } from "./types";

/**
 * Featured projects get a large card and a case study. Listed projects are
 * rows; a listed project may still carry a case study, in which case its row
 * links to it.
 *
 * Featured set matches the 2026 resume: Vazaar and the MCP server, plus Kaal,
 * which has a live engine demo on this site.
 */
export const projects: Project[] = [
  {
    slug: "vazaar",
    name: "Vazaar",
    tier: "featured",
    status: "LIVE",
    summary:
      "Research platform for commercial P&C underwriting software, researched with AI and checked before anything is published.",
    result:
      "A research corpus of 174 underwriting solutions from 153 companies, where AI drafts, a second model reviews and code decides what ships.",
    answer: "174 underwriting solutions",
    role: "Built the whole funnel: free catalog, paid tier, accounts and analytics",
    tags: ["TypeScript", "Astro", "Supabase", "Stripe"],
    href: "https://vazaar-site.vercel.app",
    // Repository is private, so no source link is shown.
    preview: "/previews/vazaar-product.jpg",
    previewSize: { w: 1920, h: 1200 },
    caseStudy: {
      problem:
        "Insurers buying underwriting software (submission intake, triage, document extraction, decision support) face a crowded market where every vendor page says roughly the same thing. A research product only helps if a buyer can tell which claims rest on evidence and which rest on marketing. AI makes the research faster, and it also makes it easy to publish confident claims that nobody checked.",
      sections: [
        {
          heading: "Evidence and capability are scored separately",
          body: [
            "Each product carries separate capability, evidence and readiness scores, and there is deliberately no overall rating or buyer-fit ranking.",
            "Collapsing them into one number would hide the thing a buyer most needs to know: whether a strong capability score is backed by independent sources or only by the vendor's own description.",
          ],
        },
        {
          heading: "AI drafts. A deterministic gate publishes.",
          body: [
            "Research drafting is AI-assisted and runs offline. A separate, lower-cost model reviews each draft as an independent judge, with at most two revision rounds, and a deterministic publication gate checks the recorded judgment before anything ships.",
            "Agent approval is explicitly not treated as independent verification of a vendor's claims, and the shipped product makes no runtime model calls. It runs without an AI API key.",
          ],
        },
        {
          heading: "Static where possible, private where it pays",
          body: [
            "The public catalog is a static Astro site with Pagefind search, built from data in Git. Five serverless endpoints handle assessment intake, analytics, the paid tier, Stripe webhooks and launch notifications.",
            "Paid research (reports, scores, source lists) is served by an entitlement-checked API inside product pages and never shipped in static HTML or search data, so it cannot be scraped from the free site.",
          ],
        },
        {
          heading: "A three-tier business model",
          body: [
            "Free: a searchable catalog with product overviews and vendor links. Intelligence: $49 a month introductory access to reports and scores, with email-code accounts, Supabase entitlements and Stripe checkout. Enterprise: a manual assessment request.",
            "Contracts are typed with Zod, and scoring lives in a pure, deterministic rules package that can be tested in isolation.",
          ],
        },
      ],
      outcome: [
        "Free research catalog live in production.",
        "Research corpus of 174 underwriting solutions across 153 companies, each with source-linked evidence states.",
        "Paid tier built end to end: accounts, entitlements, Stripe checkout and signed webhooks. Paid checkout opens after launch checks.",
        "No runtime model dependency. The shipped product runs without an AI API key.",
      ],
    },
  },
  {
    slug: "kaal",
    name: "Kaal",
    tier: "featured",
    status: "LIVE",
    summary:
      "Vedic astrology decision app with a deterministic chart engine, live on the web and iOS.",
    result:
      "Shipped to the web and iOS from one codebase in 277 commits; identical inputs always produce identical output, verified by fixture-backed tests.",
    answer: "277 commits",
    tags: ["Next.js", "TypeScript", "Python", "Capacitor"],
    href: "https://getkaal.com",
    repo: "https://github.com/DixitSA/kaal",
    preview: "/previews/kaal-dashboard.png",
    previewSize: { w: 826, h: 1600 },
    caseStudy: {
      problem:
        "Astrology apps are the easy case for an LLM and the wrong one. Ask a model for a reading and it produces something fluent, unfalsifiable, and different every time you ask. That is fatal for a product people are supposed to return to: if today's guidance contradicts yesterday's for the same birth chart, there is no product, only a slot machine. The hard requirement was that identical inputs must always produce identical output, while the actual astronomy stayed correct across timezones and birth times.",
      sections: [
        {
          heading: "Deterministic engine, not an LLM",
          body: [
            "The core is a pure computation layer with no model in the path. An `astro` layer computes chart primitives. An `engine` layer turns those into identity, phase, daily, and decision outputs.",
            "Phrase selection runs through a hash of the input rather than a random draw, so the same chart and the same date always resolve to the same words. Scoring runs on 9 explicit signal dimensions including clarity, support, pressure, stability, and timing, each with per-category weights.",
            "The tradeoff is range. A deterministic phrase bank cannot say anything it was not written to say. In exchange every output is reproducible, testable, and defensible.",
          ],
        },
        {
          heading: "A three-tier ephemeris fallback",
          body: [
            "Accurate sidereal positions want the Swiss Ephemeris, which is a native binding that does not install cleanly everywhere. Making it a hard dependency would have made the project unbuildable on a clean checkout.",
            "The adapter resolves a provider at runtime in order: native `swisseph`, then `astronomia`, then a deterministic approximation. The seam is kept honest rather than silently active, so the current build reports which provider produced a chart instead of implying precision it does not have.",
            "The adapter is also server-only by construction. It throws if `window` is defined, which stops a bundler from ever shipping the compute path to the browser.",
          ],
        },
        {
          heading: "Timezones are the actual bug surface",
          body: [
            "Every date-sensitive path normalizes explicitly through UTC or a resolved timezone rather than trusting the host clock. Birth time is resolved to a UTC instant before any Julian day math runs.",
            "Birthplace lookup goes through a server route rather than a client call to a geocoding provider. That keeps the provider key server-side, gives one place to normalize the display name, coordinates, and timezone, and makes the whole thing switchable behind an environment flag.",
          ],
        },
        {
          heading: "Tests as the reproducibility contract",
          body: [
            "The suite covers four layers: astro computation, engine logic, API route contracts, and the deterministic utilities that everything else depends on. Validation is schema-enforced at the route boundary, so a malformed request fails at transport rather than deep in a chart calculation.",
            "This is the part that made the determinism claim real. Without fixed fixtures proving that a given chart resolves to a given output, determinism is an intention rather than a property.",
          ],
        },
        {
          heading: "One codebase, web and iOS",
          body: [
            "iOS ships through Capacitor against the same web build rather than a separate native client. One build command produces the web bundle and syncs it into the iOS project.",
            "That rules out native-only interaction patterns and platform-specific UI. For a product whose value is the computation rather than the chrome, shipping two platforms from one source was worth more than a native feel on one.",
            "Production surface beyond the engine: passwordless magic-link auth, Stripe checkout with webhook-driven entitlement, and Redis sliding-window rate limits tiered by risk at 5 per 15 minutes on auth, 20 per minute on mutations, and 30 per minute on the CPU-bound compute routes.",
          ],
        },
      ],
      outcome: [
        "Shipped to production on web and iOS from a single codebase. 277 commits.",
        "Identical inputs produce identical output. Verified by a fixture-backed suite across the astro, engine, API, and utility layers.",
        "Three-tier ephemeris fallback keeps the project buildable on a clean checkout with no native toolchain.",
        "Full commercial path live: magic-link auth, Stripe checkout and webhooks, tiered rate limiting.",
        "Went to market through a niche community rather than paid acquisition.",
      ],
    },
  },
  {
    slug: "mixxx-mcp",
    name: "Mixxx MCP",
    tier: "featured",
    status: "BUILD",
    summary:
      "An MCP server that lets an LLM agent run multi-step DJ work in Mixxx, with job queuing and automated tests.",
    result:
      "33 narrow MCP tools let an LLM agent plan and run beat-timed transitions, and an evaluator checks each recording for clipping and harmonic clashes.",
    answer: "33 narrow MCP tools",
    role: "Created the MCP server",
    tags: ["Python", "Model Context Protocol", "MIDI", "Audio analysis"],
    // Repository is private, so no source link is shown.
    caseStudy: {
      problem:
        "Letting a language model operate a live system is easy to demo and hard to trust. In a DJ set the cost of a wrong action is immediate and audible: a deck that loads, pauses or seeks while it is playing to a room. The agent has to plan and execute multi-step work, and the system has to make the dangerous actions hard to take by accident.",
      sections: [
        {
          heading: "Many narrow tools, not one generic one",
          body: [
            "The server exposes 33 tools grouped by job: deck control, library and loading, analysis and matching, mashup and set planning, stems and lyrics, performance, audition and rating, and a single cancel.",
            "A generic 'send a MIDI message' tool would have been smaller. Narrow tools make every call inspectable and every failure legible, which is what lets a person supervise an agent in real time.",
          ],
        },
        {
          heading: "A beat-timed job queue",
          body: [
            "The agent sends commands over a virtual MIDI port to a custom Mixxx controller mapping. Mixxx runs the resulting jobs against the deck playhead, so a transition lands on the beat rather than whenever the model's response happens to arrive.",
            "The hardware controller keeps its stock mapping alongside, so the human never loses manual control.",
          ],
        },
        {
          heading: "Evaluate a plan before trusting it",
          body: [
            "A record-and-evaluate tool captures a transition and flags clipping, level jumps, silence, misaligned kicks, stacked bass, mud and harmonic smear.",
            "Operating rules sit in the tool contract: never load, pause or seek an audible deck unless asked, and audition only on request.",
          ],
        },
        {
          heading: "Tested without the real application",
          body: [
            "Scheduler and bridge tests run against a fake Mixxx engine, and the evaluator is tested on synthetic audio, so the timing logic is verified without a DJ setup attached.",
          ],
        },
      ],
      outcome: [
        "33 MCP tools covering deck control, analysis, mashup planning, stems, performance and evaluation.",
        "Beat-timed job queue that executes multi-step transitions against the live playhead.",
        "Automated recording evaluation for clipping, level jumps, kick alignment and harmonic clashes.",
        "Test suite against a fake Mixxx engine and synthetic audio.",
      ],
    },
  },
  {
    slug: "quant-lab",
    name: "Quant Lab",
    tier: "featured",
    status: "BUILD",
    summary:
      "A self-hosted research and paper-trading system for Kraken BTC/USD that only trusts a strategy after it beats cash and passive BTC on frozen, hashed data, after costs.",
    result: "Replayed 720 frozen candles twice and got the same trade digest both times.",
    answer: "same trade digest",
    role: "Built the research pipeline, the paper-trading guards and the evidence ledger",
    tags: ["Python", "Freqtrade", "SQLite", "Docker Compose", "systemd"],
    repo: "https://github.com/DixitSA/quant-lab",
    caseStudy: {
      problem:
        "Most trading backtests can't be trusted twice: inputs drift, costs get left out, and failed ideas quietly disappear. A strategy that looks good once has usually just been fitted to one window. The system had to make every result reproducible, compare it against doing nothing, and keep the losers on the record.",
      sections: [
        {
          heading: "Freeze the inputs, then replay them",
          body: [
            "Each capture validates hourly Kraken candles, drops the candle still forming, and hashes both the raw response and the normalized data.",
            "The first smoke test replayed 720 frozen candles twice with caching disabled. Both runs produced the same trade digest and nine closed trades, with a simulated loss of $20.49 after 0.80% fees per side.",
          ],
        },
        {
          heading: "Beat cash and passive BTC, after costs",
          body: [
            "Experiments are preregistered with their acceptance criteria before they run, and every result is measured against cash and a stake-matched passive BTC position, under modeled fees and adverse execution.",
            "In the 2025 Donchian validation, widening the entry window from 20 to 72 hours cut trades from 108 to 48. The challenger returned −2.19% against −5.30% for the control and −0.13% for passive BTC plus cash, so it was rejected. The final holdout stayed unused.",
          ],
        },
        {
          heading: "AI proposes, a second model judges, neither trades",
          body: [
            "The backtests and forward research run without an LLM or API credentials. Only when the research library is exhausted does a bounded model call propose a declarative research rule, and a second model independently judges the proposal.",
            "Review has no authority to place orders. Paper workers require dry-run mode with empty exchange credentials, and each strategy trades from its own simulated $1,000 wallet.",
          ],
        },
        {
          heading: "Rejected experiments stay on the record",
          body: [
            "A research ledger links lessons to experiment records by SHA-256 and checks new proposals against inputs that were already evaluated, so a failed idea can't be quietly retried as new.",
            "48 automated tests cover the paper guards, the strategies and the research state machine, and they run from a fresh clone without market data or credentials.",
          ],
        },
      ],
      outcome: [
        "Same frozen inputs, same trade digest: 720 candles replayed twice, nine trades each run.",
        "A preregistered challenger rejected on the evidence: −2.19% versus −0.13% for passive BTC plus cash, after costs.",
        "Three strategies paper-trading from independent simulated $1,000 wallets, with heartbeat checks.",
        "48 automated tests that run from a fresh clone with no credentials.",
      ],
    },
  },
  {
    slug: "vibequeue",
    name: "VibeQueue",
    tier: "listed",
    status: "LIVE",
    summary:
      "Bar patrons queue songs to a venue's Spotify from their own phone. No app install.",
    tags: ["Next.js", "Firebase", "Spotify API"],
    href: "https://vibequeue-one.vercel.app",
    repo: "https://github.com/DixitSA/VibeQueue",
  },
  {
    slug: "manifest",
    name: "MANIFEST",
    tier: "listed",
    status: "LIVE",
    summary:
      "Fleet management with real-time vehicle tracking and driver compliance monitoring.",
    tags: ["Next.js", "Fastify", "PostgreSQL", "WebSocket"],
    href: "https://manifest-omega-eight.vercel.app",
    repo: "https://github.com/DixitSA/MANIFEST",
  },
  {
    slug: "polymarket-copytrader",
    name: "Polymarket Copytrader",
    tier: "listed",
    status: "BUILD",
    summary:
      "Mirrors positions from top-ranked Polymarket traders into a tracked portfolio.",
    tags: ["Python", "Polymarket API"],
  },
];

const FEATURED_ORDER = ["vazaar", "quant-lab", "kaal", "mixxx-mcp"];

export const featuredProjects: Project[] = projects
  .filter((project) => project.tier === "featured")
  .sort((a, b) => FEATURED_ORDER.indexOf(a.slug) - FEATURED_ORDER.indexOf(b.slug));

/** Projects that have a case study page under /work/[slug]. */
export const caseStudyProjects: Project[] = projects.filter((project) => project.caseStudy);

const LISTED_ORDER = ["vibequeue", "manifest", "polymarket-copytrader"];

export const listedProjects: Project[] = projects
  .filter((project) => project.tier === "listed")
  .sort((a, b) => LISTED_ORDER.indexOf(a.slug) - LISTED_ORDER.indexOf(b.slug));

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
