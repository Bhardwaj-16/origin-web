import type { Metadata } from "next";
import { Team } from "@/components/Team";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Meet the team behind ORIGIN AI — led by Bhardwaj Prasad Sutara, CEO & Founder. A young, driven team building the next generation of Agentic AI and AGI from India.",
  alternates: {
    canonical: "/team",
  },
  openGraph: {
    title: "Team | ORIGIN AI",
    description:
      "Meet the team behind ORIGIN AI — young founders building the next generation of Agentic AI from India.",
    url: "https://origin-corp.vercel.app/team",
  },
};

export default function TeamPage() {
  return (
    <main className="min-h-screen pt-20">
      <Team />
    </main>
  );
}
