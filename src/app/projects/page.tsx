import type { Metadata } from "next";
import { Projects } from "@/components/Projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore the technologies and AI projects built by ORIGIN AI — including ORIGIN Mini and our flagship Agentic AI system designed to act on your goals autonomously.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects | ORIGIN AI",
    description:
      "Explore ORIGIN AI's products: ORIGIN Mini (multi-AI platform) and ORIGIN AI (agentic assistant that acts, not just talks).",
    url: "https://origin-corp.vercel.app/projects",
  },
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen pt-20">
      <Projects />
    </main>
  );
}
