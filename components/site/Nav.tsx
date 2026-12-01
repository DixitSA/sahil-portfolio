import Link from "next/link";
import { profile } from "@/content";
import HeaderScroll from "./HeaderScroll";

const links = ["Work", "Experience", "About", "Contact"];
const rest = "!bg-[length:0_1.5px,0_1.5px] hover:!bg-[length:100%_1.5px,100%_1.5px] focus-visible:!bg-[length:100%_1.5px,100%_1.5px]";
const item =
  `${rest} link flex min-h-[44px] snap-start items-center whitespace-nowrap text-[15px] !font-medium !text-ink-2 hover:!text-ink`;

export default function Nav() {
  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-paper"
      style={{ viewTransitionName: "site-header" }}
    >
      <nav aria-label="Primary" className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className={`${rest} link flex h-16 items-center font-display text-[17px] font-bold tracking-tight`}>
          {profile.name}
        </Link>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l}>
              <Link href={`/#${l.toLowerCase()}`} className={item}>
                {l}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-4">
          <a href="/Sahil_Dixit_Resume.pdf" target="_blank" rel="noopener" className="act flex h-16 items-center">
            Résumé
          </a>
          <details className="md:hidden">
            <summary className="flex min-h-[44px] cursor-pointer list-none items-center text-[15px] font-medium [&::-webkit-details-marker]:hidden">Menu</summary>
            <ul className="absolute inset-x-0 top-full border-b border-rule bg-paper">
              {links.map((l) => (
                <li key={l} className="wrap">
                  <Link href={`/#${l.toLowerCase()}`} className="flex min-h-[44px] items-center text-[15px] font-medium text-ink-2">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </nav>
      <HeaderScroll />
    </header>
  );
}
