import { ViewTransition } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { featuredProjects, listedProjects } from "@/content";
import type { Project } from "@/content";
import AgentPipeline from "./AgentPipeline";
import { BrowserFrame } from "./Frames";
import KaalVisual from "./KaalVisual";
import QuantPipeline from "./QuantPipeline";
import VazaarPipeline from "./VazaarPipeline";

const bySlug = (slug: string) => {
  const p = featuredProjects.find((x) => x.slug === slug);
  if (!p) throw new Error(`Missing featured project: ${slug}`);
  return p;
};

function Facts({ project, className = "" }: { project: Project; className?: string }) {
  const rows = [
    ["Role", project.role],
    ["When", project.timeframe],
    ["Stack", project.tags.join(", ")],
    ["Status", project.status === "LIVE" ? "Live" : "In build"],
  ].filter(([, v]) => v);
  return (
    <dl className={`grid grid-cols-[64px_1fr] items-baseline gap-x-3 gap-y-2 ${className}`}>
      {rows.map(([k, v]) => (
        <div key={k} className="contents">
          <dt className="t-meta">{k}</dt>
          <dd className="text-ink-2">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The result sentence with its figure in bold. */
function Result({ project }: { project: Project }) {
  const { result = "", answer = "" } = project;
  const at = result.indexOf(answer);
  if (!answer || at < 0) throw new Error(`Project ${project.slug}: result must contain its answer`);
  return (
    <p className="t-lead max-w-[46ch] text-ink">
      {result.slice(0, at)}
      <strong className="font-semibold">{answer}</strong>
      {result.slice(at + answer.length)}
    </p>
  );
}

function Links({ project, className = "" }: { project: Project; className?: string }) {
  const ext = { target: "_blank", rel: "noopener noreferrer" };
  const arrow = <ArrowUpRight aria-hidden className="ml-1 inline h-4 w-4" />;
  return (
    <div className={`flex flex-wrap items-center gap-x-6 gap-y-3 ${className}`}>
      {project.caseStudy && (
        <Link href={`/work/${project.slug}`} className="btn w-full sm:w-auto">
          Read the case study
          <ArrowRight aria-hidden className="nudge h-4 w-4" />
        </Link>
      )}
      {project.href && (
        <a href={project.href} {...ext} className="act">
          Visit the live site{arrow}
        </a>
      )}
      {project.slug === "kaal" ? (
        <Link href="/kaal" className="act">
          Run the live engine
        </Link>
      ) : (
        project.repo && (
          <a href={project.repo} {...ext} className="act">
            View the source{arrow}
          </a>
        )
      )}
    </div>
  );
}

function Title({ project, className, morph }: { project: Project; className: string; morph?: boolean }) {
  const h = <h3 className={className}>{project.name}</h3>;
  return morph ? <ViewTransition name={`title-${project.slug}`} share="title-morph">{h}</ViewTransition> : h;
}

function MoreRow({ project }: { project: Project }) {
  const arrow = project.caseStudy ? "right" : project.href ? "up" : null;
  const label = project.caseStudy ? "Read the case study" : project.href ? "Visit the live site" : "In build";
  const name = (
    <span
      className={`font-display text-[clamp(22px,1.4vw+12px,32px)] font-[650] leading-tight text-ink underline decoration-1 underline-offset-[6px] ${
        arrow ? "decoration-transparent group-hover:decoration-ink" : "decoration-transparent"
      } transition-[text-decoration-color] duration-150`}
    >
      {project.name}
    </span>
  );
  const body = (
    <>
      {name}
      <span className="max-w-[60ch] text-ink-2">{project.summary}</span>
      <span className="t-meta flex items-center gap-1.5 text-ink! md:justify-end">
        {label}
        {arrow === "right" && <ArrowRight aria-hidden className="nudge h-4 w-4" />}
        {arrow === "up" && <ArrowUpRight aria-hidden className="nudge h-4 w-4" />}
      </span>
    </>
  );
  const cls = "grid gap-x-6 gap-y-1 py-7 md:grid-cols-[3fr_6fr_3fr] md:items-baseline";

  if (project.caseStudy) {
    return (
      <Link href={`/work/${project.slug}`} className={`group ${cls}`}>
        {body}
      </Link>
    );
  }
  if (project.href) {
    return (
      <a href={project.href} target="_blank" rel="noopener noreferrer" className={`group ${cls}`}>
        {body}
      </a>
    );
  }
  return <div className={cls}>{body}</div>;
}

export default function Work() {
  const vazaar = bySlug("vazaar");
  const quant = bySlug("quant-lab");
  const kaal = bySlug("kaal");
  const mixxx = bySlug("mixxx-mcp");

  return (
    <section id="work" aria-labelledby="work-title" className="py-[var(--section-y)]">
      <div className="wrap">
        <h2 id="work-title" className="t-mega">
          Products I built
        </h2>

        <article className="mt-12 border-t border-rule pt-8 lg:mt-20 lg:pt-10">
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <Title project={vazaar} className="t-plate lg:col-span-7" morph />
            <Facts project={vazaar} className="lg:col-span-4 lg:col-start-9" />
          </div>
          <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-x-6">
            <BrowserFrame
              src="/previews/vazaar-catalog.jpg"
              w={1920}
              h={1200}
              alt="Vazaar catalog: 174 underwriting solutions with search, workflow and type filters."
              url="vazaar-site.vercel.app"
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="-mx-4 border-x-0! sm:mx-0 sm:border-x! lg:col-span-8"
            />
            <div className="flex flex-col gap-8 lg:col-span-4">
              <Result project={vazaar} />
              <div>
                <h4 className="t-result">How the research gets published</h4>
                <VazaarPipeline className="mt-3" />
              </div>
              <Links project={vazaar} className="lg:mt-auto" />
            </div>
          </div>
        </article>

        <article className="mt-20 grid gap-10 lg:mt-28 lg:grid-cols-12 lg:gap-x-6">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <Title project={quant} className="t-plate-sm" />
            <Facts project={quant} />
            <Result project={quant} />
            <Links project={quant} />
          </div>
          <div className="stage bg-contours grid place-items-center p-8 sm:p-12 lg:col-span-7">
            <QuantPipeline />
          </div>
        </article>

        <div className="mt-20 grid gap-20 lg:mt-28 lg:grid-cols-2 lg:gap-x-6">
          <article className="flex flex-col gap-6">
            <Title project={kaal} className="t-plate-sm" />
            <Facts project={kaal} className="lg:min-h-[100px]" />
            <KaalVisual className="h-[280px] sm:h-[440px]" />
            <Result project={kaal} />
            <Links project={kaal} />
          </article>
          <article className="flex flex-col gap-6">
            <Title project={mixxx} className="t-plate-sm" />
            <Facts project={mixxx} className="lg:min-h-[100px]" />
            <div className="stage bg-contours grid place-items-center p-8 sm:p-12">
              <AgentPipeline />
            </div>
            <Result project={mixxx} />
            <Links project={mixxx} />
          </article>
        </div>

        <h3 className="t-result mt-24">More projects</h3>
        <ul className="mt-6 border-b border-rule">
          {listedProjects.map((project) => (
            <li key={project.slug} className="border-t border-rule">
              <MoreRow project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
