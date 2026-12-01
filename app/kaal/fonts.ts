import localFont from "next/font/local";

/* Kaal's own faces. The live demo renders in the product's identity. */
export const playfair = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-normal.woff2",
      style: "normal",
      weight: "400 900",
    },
    {
      path: "../../node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-italic.woff2",
      style: "italic",
      weight: "400 900",
    },
  ],
  variable: "--font-kaal-serif",
  display: "swap",
});

export const quattrocento = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/quattrocento-sans/files/quattrocento-sans-latin-400-normal.woff2",
      weight: "400",
    },
    {
      path: "../../node_modules/@fontsource/quattrocento-sans/files/quattrocento-sans-latin-700-normal.woff2",
      weight: "700",
    },
  ],
  variable: "--font-kaal-sans",
  display: "swap",
});
