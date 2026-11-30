import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-contours wrap flex min-h-svh flex-col items-center justify-center py-24 text-center">
      {/* React 19 hoists <title> into <head>; not-found.js can't export metadata. */}
      <title>Page not found · Sahil Dixit</title>
      <h1 className="t-mega max-w-[18ch]">No page at this address</h1>
      <p className="mt-5 text-ink-2">The link may be old or mistyped.</p>
      <Link href="/#work" className="btn mt-10">
        See the work
      </Link>
    </section>
  );
}
