import Link from "next/link";
import { profile } from "@/content";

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
      <nav aria-label="Primary" className="wrap flex flex-wrap items-center justify-between md:h-16 md:flex-nowrap md:gap-4">
        <Link href="/" className={`${rest} link flex h-16 items-center font-display text-[17px] font-bold tracking-tight`}>
          {profile.name}
        </Link>
        <ul className="order-3 flex w-full snap-x snap-proximity items-center gap-6 overflow-x-auto [scrollbar-width:none] md:order-2 md:w-auto md:gap-8 md:overflow-visible [&::-webkit-scrollbar]:hidden">
          {links.map((l) => (
            <li key={l}>
              <Link href={`/#${l.toLowerCase()}`} className={item}>
                {l}
              </Link>
            </li>
          ))}
        </ul>
        <a href="/Sahil_Dixit_Resume.pdf" target="_blank" rel="noopener" className="act order-2 flex h-16 items-center md:order-3">
          Résumé
        </a>
      </nav>
    </header>
  );
}
