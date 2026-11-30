import type { Profile } from "./types";

export const profile: Profile = {
  name: "Sahil Dixit",
  title: "Strategy & Management Analyst",
  location: "Charlotte, NC",
  email: "sahild1230@gmail.com",
  github: "https://github.com/DixitSA",
  linkedin: "https://www.linkedin.com/in/sahildixit1230",
  available: true,
  /**
   * A thesis, not a second copy of the resume.
   *
   * The resume already lists what was done. This says what the work is for and
   * why the combination is unusual, which is the thing a hiring manager cannot
   * get from a bullet list. Every claim still resolves to something on the
   * resume, so the two never contradict each other.
   */
  bio: [
    "I put AI models to work and build the checks that make them hold up.",
    "I came to AI through analysis and experiments: A/B tests at Capital One and 10,000+ complaint logs mined in SQL. At Bank of America I work on AI model governance and AI enablement. Next I want an AI strategy role at a startup, where the person who decides how to use AI also builds it.",
  ],
  education: {
    school: "Virginia Commonwealth University",
    degree: "B.S. Financial Technology, Minor in Statistics",
    detail: "GPA 3.7. Dean's List every semester.",
    graduated: "May 2025",
  },
  evidence: [
    { result: "Slide turnaround from hours to about 15 minutes", answer: "about 15 minutes", method: "Designed a governed Copilot workflow. The whole team adopted it, and it grew into a department prompt library.", role: "bank-of-america", program: "Consumer Strategy & AI Enablement" },
    { result: "Weekly completion from 45% to nearly 100%", answer: "nearly 100%", method: "Re-engineered the accuracy calibration process for an AI call-summarization model, adding data and reconciliation controls.", role: "bank-of-america", program: "Customer Complaints AI Program" },
    { result: "30 model submissions and 8 regulatory responses, 80% ahead of deadline", answer: "80% ahead", method: "AI model risk review, plus the business logic for a daily Tableau report that evaluates AI model performance.", role: "bank-of-america", program: "Customer Complaints AI Program" },
    { result: "22 detection gaps found across 12 signals and 10 fraud types", answer: "22 detection gaps", method: "Built a fraud signal inventory from expert interviews across 9 product groups. The team adopted it to widen fraud visibility.", role: "bank-of-america", program: "Cross-Product Fraud Detection Strategy" },
    { result: "10,000+ complaint logs and call records mined in SQL", answer: "10,000+", method: "Pinpointed the friction in external account linking, working in SQL and Excel.", role: "capital-one" },
    { result: "A/B tests with a measurable effect on retention", answer: "measurable effect", method: "Ran the tests on account-linking flows with the Retail Bank Fraud team, comparing specific linking policies.", role: "capital-one" },
    { result: "Premiums cut by about 10% on average across 7 employer clients", answer: "about 10%", method: "Analyzed healthcare claims in Excel pricing models, and modeled pricing, census and vendor-disruption scenarios for renewal decisions.", role: "alliant" },
  ],
  skills: [
    { group: "Analysis", items: ["SQL", "Python", "R", "SAS", "Advanced Excel", "Tableau", "Power BI"] },
    { group: "Experiments and strategy", items: ["A/B testing", "Fraud analytics", "Financial modeling", "Strategic planning"] },
    { group: "Building", items: ["TypeScript", "Next.js", "Astro", "Supabase", "Stripe", "Capacitor", "Git", "MCP", "LLM workflows", "Microsoft Copilot"] },
  ],
};

/**
 * The GitHub profile as a link, normalized once.
 *
 * `profile.github` already carries a protocol, but three surfaces wrapped it in
 * another `https://` of their own. The contact card and the structured data
 * both pointed at `https://https://github.com/...`, which is a dead link on the
 * one row a recruiter is most likely to click. Everything that renders the
 * profile link reads this instead.
 */
export const githubUrl: string = profile.github.startsWith("http")
  ? profile.github
  : `https://github.com/${profile.github.replace(/^@/, "")}`;

/** Same value without the scheme, for display. */
export const githubHandle: string = githubUrl.replace(/^https?:\/\//, "");

/** LinkedIn without scheme or "www.", for display. */
export const linkedinHandle: string = profile.linkedin.replace(/^https?:\/\/(www\.)?/, "");
