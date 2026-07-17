import type { Metadata } from "next";
import { About } from "@/components/About";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about ORIGIN AI — an Indian AI company founded in 2024, on a mission to build safe, proactive, and highly capable AGI systems that augment human potential and make intelligence accessible to everyone.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About | ORIGIN AI",
    description:
      "Founded in 2024 by Indian founders, ORIGIN AI is building safe AGI systems to make intelligence accessible, affordable, and beneficial for all of humanity.",
    url: "https://origin-corp.vercel.app/about",
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-20">
      <About />
    </main>
  );
}
