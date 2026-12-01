import { profile } from "@/content";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-[var(--section-y)]">
      <div className="wrap border-t border-rule pt-16">
        <h2 id="about-title" className="t-mega">
          About
        </h2>

        <div className="mt-12 grid gap-16 lg:grid-cols-12 lg:gap-x-6">
          <p className="t-lead text-ink lg:col-span-6">{profile.bio[1]}</p>

          <div className="lg:col-span-5 lg:col-start-8">
            <h3 className="t-result">Tools</h3>
            <dl>
              {profile.skills.map((g) => (
                <div key={g.group}>
                  <dt className="mt-5 text-[15px] font-semibold text-ink">{g.group}</dt>
                  <dd className="text-ink-2">{g.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
