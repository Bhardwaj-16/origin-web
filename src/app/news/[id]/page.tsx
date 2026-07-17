import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw'; // <-- Import rehype-raw
import { newsItems } from "@/lib/data";

const BASE_URL = "https://origin-corp.vercel.app";

export async function generateStaticParams() {
  return newsItems.map((item) => ({ id: item.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const article = newsItems.find((item) => item.id === id) || newsItems[0];

  return {
    title: article.title,
    description: article.description,
    alternates: {
      canonical: `/news/${id}`,
    },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      url: `${BASE_URL}/news/${id}`,
      images: [
        {
          url: article.image.startsWith("/")
            ? `${BASE_URL}${article.image}`
            : article.image,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
      publishedTime: article.date,
      siteName: "ORIGIN AI",
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
    },
  };
}

export default async function NewsArticle({ params }: { params: Promise<{ id: string}> }) {
    const { id } = await params;
    const article = newsItems.find(item => item.id === id) || newsItems[0];

    return (
        <main className="min-h-screen pt-32 pb-20 px-6">
            <div className="max-w-4xl mx-auto">
                
                {/* Back Link */}
                <Link 
                    href="/news" 
                    className="group inline-flex items-center text-muted hover:text-accent transition-colors mb-8"
                >
                    <svg className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Back to News
                </Link>

                {/* Main Card Wrapper */}
                <article className="bg-surface border border-border rounded-[2rem] overflow-hidden shadow-2xl">
                    
                    {/* Hero Image with Bottom Gradient Blend */}
                    <div className="relative w-full aspect-[21/9] md:aspect-[2.5/1]">
                        <Image 
                            src={article.image} 
                            alt={article.title} 
                            fill 
                            className="object-cover" 
                            referrerPolicy="no-referrer"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent" />
                    </div>

                    {/* Content Container */}
                    <div className="px-6 py-8 md:px-12 md:py-12 -mt-16 relative z-10">
                        
                        {/* Date Pill */}
                        <div className="mb-6">
                            <span className="px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-mono">
                                {article.date}
                            </span>
                        </div>

                        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6 leading-tight">
                            {article.title}
                        </h1>
                        
                        <p className="text-xl text-muted mb-10 leading-relaxed font-light border-b border-border pb-10">
                            {article.description}
                        </p>

                        {/* 
                            Markdown rendering layer. 
                            We added:
                            - rehypeRaw plugin to render centered divs/badges
                            - prose-pre:bg-codeBlock/custom styling to handle the ASCII art safely
                            - Overflow rules on prose-pre to prevent layout breaking
                        */}
                        <div className="prose prose-invert prose-lg max-w-none 
                            prose-headings:font-medium 
                            prose-a:text-accent hover:prose-a:text-accent/80 
                            prose-img:rounded-2xl 
                            prose-pre:bg-zinc-900/50 prose-pre:border prose-pre:border-border prose-pre:overflow-x-auto
                            prose-table:border-collapse prose-th:border-b prose-th:border-border prose-td:border-b prose-td:border-border/50">
                            
                            <ReactMarkdown 
                                remarkPlugins={[remarkGfm]} 
                                rehypePlugins={[rehypeRaw]}
                            >
                                {article.news}
                            </ReactMarkdown>
                        </div>
                        
                    </div>
                </article>
            </div>
        </main>
    );
}