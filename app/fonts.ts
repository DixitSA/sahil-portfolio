import localFont from "next/font/local";

/*
 * Self-hosted from npm (@fontsource). No request to Google at build time or
 * at runtime, so the build works offline and the first paint never waits on
 * a third-party origin.
 */

export const hubot = localFont({
  src: "../node_modules/@fontsource-variable/hubot-sans/files/hubot-sans-latin-standard-normal.woff2",
  weight: "200 900",
  style: "normal",
  variable: "--font-hubot",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

export const mona = localFont({
  src: "../node_modules/@fontsource-variable/mona-sans/files/mona-sans-latin-wght-normal.woff2",
  weight: "200 900",
  style: "normal",
  variable: "--font-mona",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});
