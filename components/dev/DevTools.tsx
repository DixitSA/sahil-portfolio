"use client";
import dynamic from "next/dynamic";

const T = dynamic(() => import("./TweakBar"), { ssr: false });

export default function DevTools() {
  return process.env.NODE_ENV === "production" ? null : <T />;
}
