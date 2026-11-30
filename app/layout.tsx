import type { Metadata, Viewport } from "next";
import { SITE_URL } from "@/lib/site";
import "./globals.css";
import { hubot, mona } from "./fonts";

import JsonLd from "@/components/JsonLd";
import Nav from "@/components/site/Nav";

// Dev-only tweak bar. The literal NODE_ENV check lets the bundler drop it from production builds.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const DevTools: React.ComponentType | null = process.env.NODE_ENV === "production" ? null : require("@/components/dev/DevTools").default;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFFFFF",
};

const description =
  "I put AI models to work and build the checks that make them hold up. Builder of Vazaar, Kaal and Mixxx MCP; open to AI strategy roles.";
const title = "Sahil Dixit";

// Every route sets its own title, so the default only ever shows on the 404.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Page not found · Sahil Dixit", template: "%s · Sahil Dixit" },
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${hubot.variable} ${mona.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(d){d.classList.add('js');var m=null;try{m=localStorage.getItem('motion')}catch(e){}d.dataset.motion=m||(matchMedia('(prefers-reduced-motion: reduce)').matches?'off':'on');setTimeout(function(){d.classList.add('cf-safe')},4000)})(document.documentElement)",
          }}
        />
      </head>
      <body className="min-h-dvh antialiased">
        <JsonLd />
        <a href="#main" className="skip-to-content">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        {DevTools && <DevTools />}
      </body>
    </html>
  );
}
