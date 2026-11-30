import type { Metadata } from "next";
import Hero from "@/components/site/Hero";
import Work from "@/components/site/Work";
import Experience from "@/components/site/Experience";
import About from "@/components/site/About";
import Contact from "@/components/site/Contact";

export const metadata: Metadata = {
  title: { absolute: "Sahil Dixit · Applied AI strategy" },
  openGraph: { title: "Sahil Dixit · Applied AI strategy" },
  twitter: { title: "Sahil Dixit · Applied AI strategy" },
};

export default function Page() {
  return (
    <>
      <Hero />
      <Work />
      <Experience />
      <About />
      <Contact />
    </>
  );
}
