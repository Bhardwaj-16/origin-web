import type { Metadata } from "next";
import { News } from "@/components/News";

export const metadata: Metadata = {
  title: "News",
  description:
    "Stay updated with the latest announcements, product releases, and milestones from ORIGIN AI — India's leading Agentic AI startup.",
  alternates: {
    canonical: "/news",
  },
  openGraph: {
    title: "News | ORIGIN AI",
    description:
      "Latest news, product announcements and milestones from ORIGIN AI.",
    url: "https://origin-corp.vercel.app/news",
  },
};

export default function NewsPage() {
  return (
    <main className="min-h-screen pt-20">
      <News />
    </main>
  );
}
