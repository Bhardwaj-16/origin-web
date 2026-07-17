import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const BASE_URL = "https://origin-corp.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  // ── Title ──────────────────────────────────────────────────────────────────
  title: {
    default: "ORIGIN AI | Building the Future with Artificial Intelligence",
    template: "%s | ORIGIN AI",
  },

  // ── Description ────────────────────────────────────────────────────────────
  description:
    "ORIGIN AI is an Indian AI company building safe, agentic, and highly capable Artificial Intelligence systems — including multi-agent AGI — to augment human potential and automate complex tasks.",

  // ── Keywords ───────────────────────────────────────────────────────────────
  keywords: [
    "ORIGIN AI",
    "Agentic AI",
    "AGI",
    "Artificial General Intelligence",
    "AI startup India",
    "multi-agent AI",
    "AI company",
    "ORIGIN Mini",
    "autonomous AI assistant",
    "Indian AI startup",
    "machine learning",
    "AI research",
  ],

  // ── Authors & Creator ──────────────────────────────────────────────────────
  authors: [{ name: "Bhardwaj Prasad Sutara", url: BASE_URL }],
  creator: "ORIGIN AI",
  publisher: "ORIGIN AI",

  // ── Canonical & Robots ─────────────────────────────────────────────────────
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // ── Open Graph ─────────────────────────────────────────────────────────────
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BASE_URL,
    siteName: "ORIGIN AI",
    title: "ORIGIN AI | Building the Future with Artificial Intelligence",
    description:
      "ORIGIN AI is an Indian AI company building safe, agentic, and highly capable Artificial Intelligence systems — including multi-agent AGI — to augment human potential.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ORIGIN AI — Building the Future with Agentic AI & AGI",
        type: "image/jpeg",
      },
    ],
  },

  // ── Twitter / X Cards ──────────────────────────────────────────────────────
  twitter: {
    card: "summary_large_image",
    title: "ORIGIN AI | Building the Future with Artificial Intelligence",
    description:
      "ORIGIN AI is an Indian AI company building safe, agentic, and highly capable Artificial Intelligence systems — including multi-agent AGI.",
    images: ["/og-image.jpg"],
    creator: "@origin_ai",
    site: "@origin_ai",
  },

  // ── Icons ──────────────────────────────────────────────────────────────────
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.ico",
  },

  // ── Verification (add your GSC token here when ready) ─────────────────────
  // verification: {
  //   google: "YOUR_GOOGLE_SITE_VERIFICATION_TOKEN",
  // },
};

// ── JSON-LD Structured Data ─────────────────────────────────────────────────
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ORIGIN AI",
  url: BASE_URL,
  logo: `${BASE_URL}/logo.png`,
  description:
    "ORIGIN AI is an Indian AI startup building safe, agentic, and highly capable artificial intelligence systems including multi-agent AGI to augment human potential.",
  foundingDate: "2024",
  foundingLocation: {
    "@type": "Place",
    addressCountry: "IN",
  },
  founder: {
    "@type": "Person",
    name: "Bhardwaj Prasad Sutara",
    jobTitle: "Chief Executive Officer & Founder",
  },
  sameAs: [
    "https://www.instagram.com/orig.in_in/",
    "https://www.linkedin.com/company/origin-ind/",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    availableLanguage: ["English", "Hindi"],
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "ORIGIN AI",
  url: BASE_URL,
  description:
    "Building safe, agentic Artificial Intelligence and AGI for the betterment of humanity.",
  inLanguage: "en-IN",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${BASE_URL}/news?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* Preconnect for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body
        className="font-sans bg-background text-text selection:bg-accent selection:text-white"
        suppressHydrationWarning
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
