import { BrowserFrame, PhoneFrame } from "./Frames";

const DASH_ALT =
  "Kaal on iPhone, showing the current phase, today's guidance and a Wait decision for career.";
const LANDING_ALT =
  "Kaal on the web: the birth-details form under \"Know what's happening. Know what to do.\"";

/** Kaal: web and iPhone from one codebase, shown rather than captioned. The caller sets the height. */
export default function KaalVisual({ className = "" }: { className?: string }) {
  return (
    <div className={`stage ${className}`}>
      <BrowserFrame
        src="/previews/kaal-landing.png"
        w={1600}
        h={1280}
        alt={LANDING_ALT}
        url="getkaal.com"
        sizes="(min-width: 1440px) 800px, 58vw"
        className="absolute left-[6%] top-[9%] w-[60%]"
      />
      <PhoneFrame
        src="/previews/kaal-dashboard.png"
        alt={DASH_ALT}
        sizes="(min-width: 1440px) 300px, 36vw"
        className="absolute right-[7%] top-[16%] w-[26%]"
      />
    </div>
  );
}
