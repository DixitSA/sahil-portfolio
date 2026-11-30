import { ArrowDown } from "lucide-react";
import { profile, roles } from "@/content";

function Result({ result, answer }: { result: string; answer: string }) {
  if (!result.includes(answer)) {
    throw new Error(`Evidence result "${result}" does not contain answer "${answer}"`);
  }
  const i = result.indexOf(answer);
  return (
    <>
      {result.slice(0, i)}
      <span className="answer">{answer}</span>
      {result.slice(i + answer.length)}
    </>
  );
}

export default function Experience() {
  const { education } = profile;
  const header = "grid gap-1 border-t border-rule-field pt-5 lg:grid-cols-12 lg:gap-x-6";

  return (
    <section id="experience" aria-labelledby="experience-title" className="on-field py-[var(--section-y)]">
      <div className="wrap">
        <h2 id="experience-title" className="t-mega">
          Experience
        </h2>

        {roles.map((r) => (
          <div key={r.id} className="mt-16 first-of-type:mt-12">
            <div className={header}>
              <h3 className="t-h3 lg:col-span-5">{r.company}</h3>
              <p className="lg:col-span-4">{r.title}</p>
              <p className="t-meta lg:col-span-3 lg:text-right">
                {r.period} · {r.location}
              </p>
            </div>
            <ol className="mt-5">
              {profile.evidence
                .filter((e) => e.role === r.id)
                .map((e) => (
                  <li
                    key={e.result}
                    className="grid gap-3 border-t border-rule-field py-6 first:border-t-0 lg:grid-cols-12 lg:gap-6 lg:py-8"
                  >
                    <p className="t-ledger lg:col-span-6">
                      <Result result={e.result} answer={e.answer} />
                    </p>
                    <div className="max-w-[44ch] lg:col-span-5 lg:col-start-8">
                      <p className="text-on-field-2">{e.method}</p>
                      {e.program && <p className="t-meta mt-2">{e.program}</p>}
                    </div>
                  </li>
                ))}
            </ol>
          </div>
        ))}

        <div className={`${header} mt-16`}>
          <h3 className="t-h3 lg:col-span-5">{education.school}</h3>
          <p className="lg:col-span-4">
            {education.degree}. {education.detail}
          </p>
          <p className="t-meta lg:col-span-3 lg:text-right">{education.graduated}</p>
        </div>

        <a
          href="/Sahil_Dixit_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="act mt-12 inline-flex min-h-[44px] items-center gap-2"
        >
          Get the full résumé (PDF)
          <ArrowDown size={16} aria-hidden className="nudge" />
        </a>
      </div>
    </section>
  );
}
