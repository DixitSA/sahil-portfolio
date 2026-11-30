import Link from "next/link";
import { ArrowUpRight, ArrowRight, ArrowLeft } from "lucide-react";
import { ViewTransition, type ReactNode } from "react";
import type { Project } from "@/content/types";
import { featuredProjects, profile } from "@/content";
import { BrowserFrame, PhoneFrame } from "@/components/site/Frames";
import AgentPipeline from "@/components/site/AgentPipeline";
import QuantPipeline from "@/components/site/QuantPipeline";
import VazaarPipeline from "@/components/site/VazaarPipeline";

/** Splits on backticks; odd segments render as inline code. */
function withCode(text: string): ReactNode[] {
  return text.split("`").map((seg, i) =>
    i % 2 === 1 ? (
      <code
        key={i}
        className="t-mono rounded-[4px] border border-rule bg-sheet px-1.5 py-0.5 text-[0.9em] text-ink"
      >
        {seg}
      </code>
    ) : (
      <span key={i}>{seg}</span>
    ),
  );
}

/** Wraps the project's result figure in a strong; falls back to plain text. */
function withAnswer(summary: string, answer?: string): ReactNode {
  const i = answer ? summary.indexOf(answer) : -1;
  if (!answer || i === -1) return summary;
  return (
    <>
      {summary.slice(0, i)}
      <strong className="font-semibold text-ink">{answer}</strong>
      {summary.slice(i + answer.length)}
    </>
  );
}

const fig = (line: string) => line.match(/^[^\d−$-]*([−-]?\$?\d[\d,.]*%?)/)?.[1];

function hostOf(href?: string) {
  if (!href) return "";
  try {
    return new URL(href).host;
  } catch {
    return "";
  }
}

/**
 * Server component. Long-form case study: readable with scripting disabled
 * and indexable by a crawler.
 */
export default function CaseStudy({ project }: { project: Project }) {
  const cs = project.caseStudy;
  const idx = featuredProjects.findIndex((p) => p.slug === project.slug);
  const next =
    idx === -1
      ? featuredProjects[0]
      : featuredProjects[(idx + 1) % featuredProjects.length];
  const live = project.status === "LIVE";
  const pw = project.previewSize?.w ?? 1280;
  const ph = project.previewSize?.h ?? 800;
  const landscape = pw > ph;
  const isKaal = project.slug === "kaal";
  const facts = (
    [
      ["Outcome", project.result ? withAnswer(project.result, project.answer) : cs?.outcome[0]],
      ["Role", project.role],
      ["When", project.timeframe],
      ["Stack", project.tags.join(", ")],
      ["Status", live ? "Live" : "In build"],
    ] as [string, ReactNode][]
  ).filter(([, v]) => v);

  return (
    <div className="pt-[140px] pb-24 md:pt-[96px] lg:pt-[120px]">
      <article className="wrap">
        <Link href="/#work" className="link mb-10 inline-flex min-h-11 items-center gap-2">
          <ArrowLeft size={16} aria-hidden />
          All work
        </Link>

        <header>
          <ViewTransition name={`title-${project.slug}`} share="title-morph">
            <h1 className="t-hero-cs break-words">{project.name}</h1>
          </ViewTransition>
          <p className="t-lead mt-4 max-w-[52ch] text-ink-2">{project.summary}</p>
          <section aria-labelledby="tldr" className="mt-8 border-y border-rule py-6 lg:mt-12 lg:py-8">
            <h2 id="tldr" className="t-result">TL;DR</h2>
            <dl
              className="mt-4 grid gap-y-3 lg:mt-5 lg:grid-cols-[minmax(0,2fr)_repeat(var(--n),minmax(0,1fr))] lg:gap-x-8"
              style={{ "--n": facts.length - 1 } as React.CSSProperties}
            >
              {facts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[80px_1fr] items-baseline gap-x-3 lg:block">
                  <dt className="t-meta">{k}</dt>
                  <dd className={`lg:mt-1 ${k === "Outcome" ? "text-ink" : "text-ink-2"}`}>{v}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              {project.href && (
                <li className="max-sm:w-full">
                  <a href={project.href} target="_blank" rel="noopener noreferrer" className="btn max-sm:w-full">
                    Visit the live site
                    <ArrowUpRight size={16} aria-hidden />
                  </a>
                </li>
              )}
              {project.repo && (
                <li>
                  <a href={project.repo} target="_blank" rel="noopener noreferrer" className="act">
                    View the source ↗
                  </a>
                </li>
              )}
              {isKaal && (
                <li>
                  <Link href="/kaal" className="act">
                    Run the live engine
                  </Link>
                </li>
              )}
            </ul>
          </section>
        </header>

        {!project.preview && project.slug === "mixxx-mcp" && (
          <div className="stage bg-contours mt-16 flex items-center justify-center p-8 sm:p-12">
            <AgentPipeline />
          </div>
        )}

        {!project.preview && project.slug === "quant-lab" && (
          <div className="stage bg-contours mt-16 flex items-center justify-center p-8 sm:p-12">
            <QuantPipeline />
          </div>
        )}

        {project.preview &&
          (isKaal ? (
            <div className="stage mt-16 h-[clamp(300px,42vw,620px)]">
              <BrowserFrame
                src="/previews/kaal-landing.png"
                w={1600}
                h={1280}
                alt="Kaal on the web: the birth-details form under &quot;Know what's happening. Know what to do.&quot;"
                url="getkaal.com"
                sizes="(max-width: 1024px) 58vw, 780px"
                className="absolute top-[8%] left-[5%] w-[58%]"
              />
              <PhoneFrame
                src={project.preview}
                alt="Kaal interface"
                sizes="(max-width: 640px) 36vw, 22vw"
                className="absolute top-[10%] right-8 w-[36%] sm:w-[22%]"
              />
            </div>
          ) : (
            <div className="stage mt-16 p-6 md:p-12">
              {landscape ? (
                <BrowserFrame
                  src={project.preview}
                  w={pw}
                  h={ph}
                  alt={`${project.name} interface`}
                  url={hostOf(project.href)}
                  sizes="(max-width: 768px) 100vw, 960px"
                  eager={project.slug === "vazaar"}
                  className="mx-auto max-w-5xl"
                />
              ) : (
                <PhoneFrame
                  src={project.preview}
                  alt={`${project.name} interface`}
                  sizes="260px"
                  className="mx-auto w-[250px] max-w-full"
                />
              )}
            </div>
          ))}

        {cs ? (
          <>
            <div className="my-16 md:my-24">
              <h2 className="t-h2">The problem</h2>
              <p className="t-lead mt-6 max-w-[60ch] text-ink">{withCode(cs.problem)}</p>
            </div>

            <div>
              <h2 className="t-h2 mb-8">Decisions</h2>
              {cs.sections.map((s) => (
                <section
                  key={s.heading}
                  className="grid gap-8 border-t border-rule py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] md:gap-16 md:py-16"
                >
                  <h3 className="t-result self-start md:sticky md:top-24">{s.heading}</h3>
                  <div className="max-w-[60ch] space-y-5">
                    {s.body.map((para, j) => (
                      <p key={j} className="text-ink-2">
                        {withCode(para)}
                      </p>
                    ))}
                    {project.slug === "vazaar" && s.heading.startsWith("AI drafts.") && (
                      <div className="mt-8 flex items-center justify-center">
                        <VazaarPipeline />
                      </div>
                    )}
                  </div>
                </section>
              ))}
            </div>

            <section className="pt-12 md:pt-16">
              <h2 className="t-h2">Results</h2>
              <ul className="mt-8 border-t border-rule">
                {cs.outcome.map((line, i) => (
                  <li key={i} className="grid items-baseline gap-x-8 border-b border-rule py-5 text-ink lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
                    {fig(line) && <span className="t-plate-sm">{fig(line)}</span>}
                    <span className="max-w-[60ch] lg:col-start-2">{withCode(line)}</span>
                  </li>
                ))}
              </ul>
            </section>
          </>
        ) : (
          project.repo && <p className="mt-14 text-ink-2">Source and details are on GitHub.</p>
        )}

        <a href={`mailto:${profile.email}`} className="btn mt-16 inline-flex min-h-11 items-center">
          Email me about {project.name}
        </a>
        <nav aria-label="Next case study" className="mt-16 md:mt-24">
          {next && next.slug !== project.slug && (
            <Link
              href={`/work/${next.slug}`}
              className="group block min-h-11 border-t border-rule pt-10"
            >
              <span className="t-meta block">Next case study</span>
              <span className="mt-3 flex items-end justify-between gap-6">
                <span className="t-mega break-words underline decoration-transparent decoration-2 [text-underline-offset:.12em] transition-transform duration-[calc(280ms*var(--motion-scale))] group-hover:translate-x-1 group-hover:decoration-ink group-focus-visible:translate-x-1 motion-reduce:translate-x-0!">
                  {next.name}
                </span>
                <ArrowRight aria-hidden className="mb-2 h-8 w-8 shrink-0 text-ink transition-transform duration-[calc(280ms*var(--motion-scale))] group-hover:translate-x-2 group-focus-visible:translate-x-2 motion-reduce:translate-x-0!" />
              </span>
            </Link>
          )}
          <Link href="/" className="link mt-8 inline-flex min-h-11 items-center">
            Back to home
          </Link>
        </nav>
      </article>
    </div>
  );
}
