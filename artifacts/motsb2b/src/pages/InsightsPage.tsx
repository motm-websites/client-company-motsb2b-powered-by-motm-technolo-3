import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { images } from '@/data/images';
import { BarChart2, Target, Users } from 'lucide-react';

export const posts = [
  {
    slug: "b2b-lead-generation-india-manufacturers",
    title: "B2B Lead Generation for Indian Manufacturers: A Practical Guide",
    excerpt: "How Indian manufacturers can build a predictable pipeline beyond referrals — from ICP definition to qualified appointment setting.",
    date: "2026-07-15",
    category: "Lead Generation",
    readTime: "8 min read",
    image: images.insightPost1,
    icon: BarChart2,
  },
  {
    slug: "account-based-marketing-industrial-b2b",
    title: "Why ABM Works Better for Industrial B2B Sales Than Generic Outreach",
    excerpt: "Account-based marketing helps complex B2B companies focus sales effort on high-value accounts and reach the full buying committee.",
    date: "2026-06-28",
    category: "ABM",
    readTime: "7 min read",
    image: images.insightPost2,
    icon: Target,
  },
  {
    slug: "sales-outsourcing-vs-hiring-inside-sales",
    title: "Sales Outsourcing vs. Hiring: What Indian B2B Companies Should Know",
    excerpt: "A structured comparison of outsourced sales execution versus building an internal inside sales team — cost, speed, and pipeline quality.",
    date: "2026-06-10",
    category: "Sales Outsourcing",
    readTime: "9 min read",
    image: images.insightPost3,
    icon: Users,
  }
];

export default function InsightsPage() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex flex-col">
      <Helmet>
        <title>Insights | MOTSB2B B2B Commercial Perspectives</title>
        <meta name="description" content="Perspectives and practical guides on B2B lead generation, account-based marketing, and sales outsourcing for Indian industrial and engineering firms." />
      </Helmet>

      <Navbar />

      <main className="flex-1 pt-32 pb-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <header className="mb-20 text-center max-w-3xl mx-auto">
            <h1 className="font-display font-bold text-white text-[clamp(2.5rem,5vw,4rem)] tracking-tight mb-6">
              Industrial B2B Perspectives
            </h1>
            <p className="text-xl text-[var(--color-muted)]">
              Actionable insights on building a predictable commercial engine for technical products and complex sales cycles.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <Link 
                key={post.slug} 
                href={`/insights/${post.slug}`} 
                className="group flex flex-col bg-[rgba(255,255,255,0.02)] border border-[var(--color-border)] rounded-2xl overflow-hidden hover:border-[var(--color-border-strong)] transition-all"
              >
                <div className="h-56 relative border-b border-[var(--color-border)]">
                  <ImageWithFallback 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                </div>
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
                      <post.icon className="w-4 h-4" /> {post.category}
                    </span>
                    <span className="text-xs text-[var(--color-muted)] font-semibold">{post.readTime}</span>
                  </div>
                  <h2 className="font-display font-bold text-2xl text-white mb-4 group-hover:text-[var(--color-accent)] transition-colors leading-tight">
                    {post.title}
                  </h2>
                  <p className="text-[var(--color-muted)] leading-relaxed mb-6 flex-1">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-[rgba(255,255,255,0.05)] text-sm font-semibold">
                    <span className="text-[var(--color-muted)]">{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    <span className="text-white group-hover:text-[var(--color-accent)] transition-colors">Read Article →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
