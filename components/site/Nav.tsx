import Link from "next/link";
import { profile } from "@/content";

const links = ["Work", "Experience", "About", "Contact"];
const item =
  "link flex min-h-[44px] items-center !font-medium !text-ink-2 hover:!text-ink";

export default function Nav() {
  return (
    <header
      className="fixed inset-x-0 top-0 z-50 h-16 border-b border-rule bg-paper"
      style={{ viewTransitionName: "site-nav" }}
    >
      <nav aria-label="Primary" className="wrap flex h-full items-center justify-between gap-4">
        <Link href="/" className="flex min-h-[44px] items-center font-display text-[17px] font-bold tracking-tight text-ink">
          {profile.name}
        </Link>
        <ul className="flex items-center gap-6 md:gap-8">
          {links.map((l) => (
            <li key={l} className={l === "Work" ? "" : "hidden md:block"}>
              <Link href={`/#${l.toLowerCase()}`} className={item}>
                {l}
              </Link>
            </li>
          ))}
        </ul>
        <a href="/Sahil_Dixit_Resume.pdf" target="_blank" rel="noopener" className="act flex min-h-[44px] items-center">
          Résumé
        </a>
      </nav>
    </header>
  );
}
