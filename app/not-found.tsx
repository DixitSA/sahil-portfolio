import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-contours wrap flex min-h-svh flex-col items-center justify-center py-24 text-center">
      <h1 className="t-mega max-w-[18ch]">No page at this address</h1>
      <p className="mt-5 text-ink-2">The link may be old or mistyped.</p>
      <span className="relative isolate mt-20 inline-block">
        <span aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[calc(100%+48px)] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-[var(--color-mark)]" />
        <Link href="/#work" className="btn">
          See the work
        </Link>
      </span>
    </section>
  );
}
