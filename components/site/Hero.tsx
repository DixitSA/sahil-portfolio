import { Suspense } from "react";
import { ArrowRight } from "lucide-react";
import { profile, roles } from "@/content";
import ContourField from "./ContourField";
import DescentPath from "./DescentPath";
import ForCompany from "./ForCompany";
import MotionSwitch from "./MotionSwitch";

const now = roles.find((r) => r.current)!;

export default function Hero() {
  return (
    <section
      data-cf-host
      aria-labelledby="hero-name"
      className="cf-host relative overflow-hidden"
    >
      <ContourField className="cf-mask-hero" />
      <div className="wrap relative z-10 flex flex-col pt-[132px] pb-12 max-[359px]:pt-[120px] md:min-h-[max(100svh,640px)] md:pt-[112px] md:pb-16">
        <Suspense fallback={null}>
          <ForCompany />
        </Suspense>

        <h1 id="hero-name" className="t-name">
          <span className="hl"><span style={{ "--i": 0 } as React.CSSProperties}>Sahil</span></span>{" "}
          <span className="hl"><span style={{ "--i": 1 } as React.CSSProperties}>Dixit</span></span>
        </h1>

        <DescentPath className="absolute right-[calc(var(--gut)+8px)] top-[136px] h-[112px] w-[30%] md:top-auto md:bottom-[96px] md:h-[min(40svh,420px)] md:w-[36%] lg:w-[34%]" />

        <div className="mt-6 max-[359px]:mt-4 md:mt-auto md:max-w-[52%] md:pt-12 xl:max-w-[620px]">
          <p className="t-role enter-fade max-w-[30ch]" style={{ animationDelay: "360ms" }}>{profile.bio[0]}</p>
          <dl className="enter-fade mt-5 max-[359px]:mt-3 grid grid-cols-[64px_1fr] items-baseline gap-x-3 gap-y-2.5 max-[359px]:gap-y-1.5 md:mt-8 md:grid-cols-[80px_1fr] md:gap-y-3" style={{ animationDelay: "440ms" }}>
            <dt className="t-meta !text-ink-2">Now</dt>
            <dd className="text-ink">{now.title}, {now.company}</dd>
            <dt className="t-meta !text-ink-2">Result</dt>
            <dd className="text-ink">
              Cut slide turnaround from hours to <span className="answer" data-land>about 15 minutes</span> with a governed Copilot workflow.
            </dd>
            <dt className="t-meta !text-ink-2">Next</dt>
            <dd className="text-ink">An AI strategy role at a startup</dd>
          </dl>
          <div className="enter-fade mt-6 max-[359px]:mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 md:mt-10" style={{ animationDelay: "520ms" }}>
            <a href={`mailto:${profile.email}`} className="btn">
              Email me <ArrowRight aria-hidden className="nudge h-4 w-4" />
            </a>
            <a href="/Sahil_Dixit_Resume.pdf" target="_blank" rel="noopener" className="act">Get my résumé (PDF)</a>
          </div>
        </div>

        <div className="absolute right-[var(--gut)] bottom-6 hidden items-center gap-5 md:flex">
          <p className="t-meta halo bg-paper/85 px-2 py-1">
            A loss surface. The line is gradient descent.{" "}
            <span className="hint-fine">Move to bend the surface. Click to start a new descent.</span>
            <span className="hint-touch">Tap to start a new descent.</span>
          </p>
          <MotionSwitch />
        </div>
      </div>
    </section>
  );
}
