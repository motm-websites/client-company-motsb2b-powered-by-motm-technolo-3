import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams, Link } from 'wouter';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ConsultationModal } from '@/components/ui/ConsultationModal';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { posts } from '@/pages/InsightsPage';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const articles: Record<string, React.ReactNode> = {
  "b2b-lead-generation-india-manufacturers": (
    <>
      <p className="lead text-xl text-[var(--color-muted)] mb-10 leading-relaxed font-semibold">
        For decades, Indian manufacturing growth was driven by personal networks, trade shows, and word-of-mouth. Today, waiting for referrals is a dangerous commercial strategy. Here is how modern industrial firms build predictable pipelines.
      </p>

      <h2 className="font-display text-2xl font-bold text-white mt-12 mb-6">The Shift from Passive to Active Pipeline Generation</h2>
      <p className="mb-6">
        Historically, highly specialised manufacturers didn't need to prospect. If you built a high-quality precision component or a reliable industrial machine, the market found you. But as the Indian manufacturing sector integrates deeper into global supply chains, competition has intensified.
      </p>
      <p className="mb-8">
        Relying exclusively on inbound RFQs and legacy relationships leads to unpredictable cash flow. Building a dedicated B2B lead generation engine allows a manufacturer to select their clients, rather than waiting to be selected.
      </p>

      <h2 className="font-display text-2xl font-bold text-white mt-12 mb-6">1. Defining the Ideal Customer Profile (ICP)</h2>
      <p className="mb-4">Before making a single phone call, you must define who actually buys your product. A generic ICP like "Manufacturing Companies in Europe" is a recipe for failure. A targeted ICP looks like:</p>
      <ul className="list-disc pl-6 space-y-2 mb-8 text-[var(--color-muted)]">
        <li><strong className="text-white">Vertical:</strong> Tier 1 Automotive Suppliers</li>
        <li><strong className="text-white">Geography:</strong> Germany, Poland, Czech Republic</li>
        <li><strong className="text-white">Size:</strong> €50M - €200M Revenue</li>
        <li><strong className="text-white">Pain Point:</strong> High defect rates in current supply chain, seeking precision machined parts with lower tolerances.</li>
      </ul>

      <h2 className="font-display text-2xl font-bold text-white mt-12 mb-6">2. Database Building: Beyond Generic Lists</h2>
      <p className="mb-6">
        Purchasing a generic contact list is no longer effective. Industrial B2B databases decay at roughly 30% per year. The most successful teams use intent data and manual research to map the buying committee. 
        You don't just need the "Plant Manager" — you need the Maintenance Head, the Procurement Director, and the Chief Engineer.
      </p>

      <div className="p-8 bg-[rgba(6,106,171,0.05)] border-l-4 border-[var(--color-accent)] rounded-r-xl my-10">
        <h4 className="font-bold text-white mb-2">The Golden Rule of Data</h4>
        <p className="text-[var(--color-muted)] text-sm">
          Spend 80% of your time ensuring you have the exact right person, and 20% on the outreach. A perfect email to the wrong person is a waste of effort.
        </p>
      </div>

      <h2 className="font-display text-2xl font-bold text-white mt-12 mb-6">3. Multi-Channel Outreach Execution</h2>
      <p className="mb-6">
        Complex B2B sales require multiple touches. A standard cadence for industrial lead generation should span 21-30 days and include:
      </p>
      <ul className="space-y-4 mb-8">
        <li className="flex gap-4"><div className="font-bold text-[var(--color-accent)] w-20 shrink-0">Day 1:</div><div className="text-[var(--color-muted)]">Highly researched, personalised introductory email highlighting a specific operational pain point.</div></li>
        <li className="flex gap-4"><div className="font-bold text-[var(--color-accent)] w-20 shrink-0">Day 3:</div><div className="text-[var(--color-muted)]">LinkedIn connection request (no pitch, just a connection).</div></li>
        <li className="flex gap-4"><div className="font-bold text-[var(--color-accent)] w-20 shrink-0">Day 5:</div><div className="text-[var(--color-muted)]">Value-add email sharing a relevant case study.</div></li>
        <li className="flex gap-4"><div className="font-bold text-[var(--color-accent)] w-20 shrink-0">Day 7:</div><div className="text-[var(--color-muted)]">First phone call attempt to qualify interest.</div></li>
        <li className="flex gap-4"><div className="font-bold text-[var(--color-accent)] w-20 shrink-0">Day 14:</div><div className="text-[var(--color-muted)]">Breakup email asking if this is a priority.</div></li>
      </ul>

      <h2 className="font-display text-2xl font-bold text-white mt-12 mb-6">Frequently Asked Questions</h2>
      <div className="space-y-6 mt-8 border-t border-[var(--color-border)] pt-8">
        <div>
          <h3 className="text-lg font-bold text-white mb-2">How long does it take to see results from B2B lead generation?</h3>
          <p className="text-[var(--color-muted)] text-sm">For complex industrial sales, a structured outbound campaign typically takes 60 to 90 days to begin yielding qualified introductory meetings, as it requires time to penetrate the buying committee.</p>
        </div>
        <div>
          <h3 className="text-lg font-bold text-white mb-2">Should we use our technical engineers for cold calling?</h3>
          <p className="text-[var(--color-muted)] text-sm">No. Technical engineers should be closing deals and advising on technical specifications. Prospecting and initial qualification should be handled by a dedicated inside sales or SDR team.</p>
        </div>
      </div>
    </>
  ),
  "account-based-marketing-industrial-b2b": (
    <>
      <p className="lead text-xl text-[var(--color-muted)] mb-10 leading-relaxed font-semibold">
        When your average deal size exceeds $100k and involves six different stakeholders, generic marketing fails. Enter Account-Based Marketing (ABM) — the strategy of treating individual high-value accounts as markets of one.
      </p>

      <h2 className="font-display text-2xl font-bold text-white mt-12 mb-6">The Flaw in the Traditional Funnel</h2>
      <p className="mb-6">
        Traditional B2B marketing focuses on volume: cast a wide net, capture 1,000 leads, nurture them, and hope 10 convert. In industrial sales, this model breaks down. If there are only 200 companies globally that can actually buy your multimillion-dollar custom machinery, capturing 1,000 generic leads is useless.
      </p>
      <p className="mb-8">
        ABM flips the funnel. You identify the exact accounts you want to win, map out every decision-maker inside those accounts, and deploy hyper-targeted campaigns designed exclusively for them.
      </p>

      <h2 className="font-display text-2xl font-bold text-white mt-12 mb-6">Mapping the Industrial Buying Committee</h2>
      <p className="mb-6">In a capital equipment purchase, you are never selling to one person. The buying committee usually consists of:</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        <div className="p-6 bg-[rgba(255,255,255,0.02)] border border-[var(--color-border)] rounded-xl">
          <strong className="text-[var(--color-accent)] block mb-2">The Champion</strong>
          <p className="text-sm text-[var(--color-muted)]">Usually the Plant Manager or Lead Engineer. They feel the pain of the current setup daily.</p>
        </div>
        <div className="p-6 bg-[rgba(255,255,255,0.02)] border border-[var(--color-border)] rounded-xl">
          <strong className="text-[var(--color-accent)] block mb-2">The Economic Buyer</strong>
          <p className="text-sm text-[var(--color-muted)]">CFO or VP Operations. They care about ROI, payback period, and CAPEX vs OPEX.</p>
        </div>
        <div className="p-6 bg-[rgba(255,255,255,0.02)] border border-[var(--color-border)] rounded-xl">
          <strong className="text-[var(--color-accent)] block mb-2">The Technical Buyer</strong>
          <p className="text-sm text-[var(--color-muted)]">IT or Compliance Head. They can say "no" if the solution doesn't meet security or regulatory standards.</p>
        </div>
        <div className="p-6 bg-[rgba(255,255,255,0.02)] border border-[var(--color-border)] rounded-xl">
          <strong className="text-[var(--color-accent)] block mb-2">The User</strong>
          <p className="text-sm text-[var(--color-muted)]">The floor operator. They care about usability and maintenance.</p>
        </div>
      </div>

      <h2 className="font-display text-2xl font-bold text-white mt-12 mb-6">Executing the ABM Play</h2>
      <p className="mb-6">
        Once mapped, your outreach must be synchronised. While your SDR is calling the Plant Manager about operational efficiency, your marketing team is serving LinkedIn ads about ROI to the CFO, and you are sending a direct mail technical spec sheet to the Lead Engineer.
      </p>
      <p className="mb-8">
        This creates an "omnipresence" effect within the target organisation. When the committee finally meets to discuss the project, your brand is already a known, trusted entity across all departments.
      </p>

      <h2 className="font-display text-2xl font-bold text-white mt-12 mb-6">Frequently Asked Questions</h2>
      <div className="space-y-6 mt-8 border-t border-[var(--color-border)] pt-8">
        <div>
          <h3 className="text-lg font-bold text-white mb-2">Is ABM only for enterprise companies?</h3>
          <p className="text-[var(--color-muted)] text-sm">Not necessarily. ABM is determined by deal size and complexity, not company size. If a single closed deal significantly impacts your annual revenue, ABM is the correct strategy.</p>
        </div>
        <div>
          <h3 className="text-lg font-bold text-white mb-2">How many accounts should be in an ABM tier?</h3>
          <p className="text-[var(--color-muted)] text-sm">A "One-to-One" Tier 1 ABM program usually contains 10-20 highly researched strategic accounts. A "One-to-Few" Tier 2 program might contain 50-100 accounts clustered by a specific industry pain point.</p>
        </div>
      </div>
    </>
  ),
  "sales-outsourcing-vs-hiring-inside-sales": (
    <>
      <p className="lead text-xl text-[var(--color-muted)] mb-10 leading-relaxed font-semibold">
        Every growing B2B company faces a critical decision: Do we build an internal business development team from scratch, or do we outsource our top-of-funnel pipeline generation to a specialist agency?
      </p>

      <h2 className="font-display text-2xl font-bold text-white mt-12 mb-6">The Hidden Costs of Building Internally</h2>
      <p className="mb-6">
        On paper, hiring an internal Sales Development Representative (SDR) seems cost-effective. However, the true cost of an internal team includes much more than base salary:
      </p>
      <ul className="list-disc pl-6 space-y-2 mb-10 text-[var(--color-muted)]">
        <li><strong className="text-white">Recruitment & Attrition:</strong> The average SDR tenure is just 14 months. You will spend constantly on recruitment.</li>
        <li><strong className="text-white">Tech Stack:</strong> CRM licenses, intent data platforms, email sequencing tools, and LinkedIn Sales Navigator can easily add $10k-$15k per rep annually.</li>
        <li><strong className="text-white">Management Bandwidth:</strong> SDRs require intense, daily coaching. If your VP of Sales is managing SDRs, they aren't closing deals.</li>
        <li><strong className="text-white">Ramp Time:</strong> It takes 3-4 months for a new internal hire to become productive.</li>
      </ul>

      <h2 className="font-display text-2xl font-bold text-white mt-12 mb-6">The Outsourced Advantage: Speed and Scale</h2>
      <p className="mb-6">
        Partnering with a B2B sales outsourcing agency like MOTSB2B provides immediate access to an established infrastructure.
      </p>
      <p className="mb-8">
        An outsourced partner brings a cross-functional pod from day one: a strategist who defines the ICP, a data researcher who builds the lists, a copywriter who crafts the sequences, and the SDRs who execute the calls. This infrastructure allows campaigns to go live in weeks rather than months.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
        <div className="bg-[rgba(205,62,45,0.05)] border border-[var(--color-accent-red)] p-8 rounded-2xl">
          <h3 className="font-display text-xl font-bold text-white mb-4">When to Build Internally</h3>
          <p className="text-sm text-[var(--color-muted)] mb-4">Internal teams make sense when you have a fully documented, highly predictable sales playbook, dedicated middle management, and a product with a low Average Contract Value (ACV) requiring massive transactional volume.</p>
        </div>
        <div className="bg-[rgba(6,106,171,0.05)] border border-[var(--color-accent)] p-8 rounded-2xl">
          <h3 className="font-display text-xl font-bold text-white mb-4">When to Outsource</h3>
          <p className="text-sm text-[var(--color-muted)] mb-4">Outsourcing is superior when entering new markets, selling complex industrial solutions with high ACV, lacking internal SDR management bandwidth, or needing to scale pipeline immediately without expanding headcount.</p>
        </div>
      </div>

      <h2 className="font-display text-2xl font-bold text-white mt-12 mb-6">The Hybrid Model</h2>
      <p className="mb-6">
        The most successful structure for complex industrial companies is often a hybrid approach. The technical "closing" is kept strictly in-house with highly experienced Sales Engineers. The "opening" — market research, data building, outbound execution, and appointment setting — is entirely outsourced to specialists.
      </p>

      <h2 className="font-display text-2xl font-bold text-white mt-12 mb-6">Frequently Asked Questions</h2>
      <div className="space-y-6 mt-8 border-t border-[var(--color-border)] pt-8">
        <div>
          <h3 className="text-lg font-bold text-white mb-2">Won't an outsourced agency fail to understand our technical product?</h3>
          <p className="text-[var(--color-muted)] text-sm">A premium B2B agency doesn't need to engineer your product; they need to understand the business pain it solves. Their job is to secure the introductory meeting by articulating commercial value, at which point your technical experts take over.</p>
        </div>
      </div>
    </>
  )
};

export default function InsightsPostPage() {
  const params = useParams<{ slug: string }>();
  const [modalOpen, setModalOpen] = React.useState(false);

  const post = posts.find(p => p.slug === params.slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-[var(--color-bg)] flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-white mb-4">Article Not Found</h1>
            <Link href="/insights" className="text-[var(--color-accent)] hover:underline">Return to Insights</Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const content = articles[post.slug];

  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex flex-col">
      <Helmet>
        <title>{post.title} | MOTSB2B Insights</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>

      <Navbar />

      <main className="flex-1 pt-32 pb-24 px-6 md:px-12">
        <article className="max-w-4xl mx-auto">
          {/* Post Header */}
          <header className="mb-12 text-center">
            <Link href="/insights" className="inline-flex items-center gap-2 text-[var(--color-muted)] hover:text-[var(--color-accent)] transition-colors text-sm font-semibold uppercase tracking-wider mb-8">
              <ArrowLeft className="w-4 h-4" /> Back to Insights
            </Link>
            
            <h1 className="font-display font-bold text-white text-[clamp(2rem,4vw,3.5rem)] tracking-tight mb-8 leading-[1.1]">
              {post.title}
            </h1>
            
            <div className="flex items-center justify-center gap-6 text-sm font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              <span className="flex items-center gap-2 text-[var(--color-accent)]">
                <post.icon className="w-4 h-4" /> {post.category}
              </span>
              <span>•</span>
              <span>{post.readTime}</span>
              <span>•</span>
              <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </div>
          </header>

          {/* Featured Image */}
          <div className="h-[400px] md:h-[500px] rounded-2xl overflow-hidden border border-[var(--color-border)] mb-16 relative">
            <ImageWithFallback src={post.image} alt={post.title} className="w-full h-full object-cover" />
          </div>

          {/* Article Content */}
          <div className="prose prose-invert prose-lg max-w-3xl mx-auto text-[var(--color-text)] prose-headings:font-display prose-headings:tracking-tight prose-a:text-[var(--color-accent)]">
            {content}
          </div>

          {/* Post Footer CTA */}
          <div className="max-w-3xl mx-auto mt-20 p-10 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl text-center bg-texture-panel">
            <div className="relative z-10">
              <h3 className="font-display font-bold text-2xl text-white mb-4">Apply these insights to your business</h3>
              <p className="text-[var(--color-muted)] mb-8">Discuss how our dedicated B2B execution team can implement these strategies for your pipeline.</p>
              <button 
                onClick={() => setModalOpen(true)}
                className="bg-[var(--color-accent)] text-white px-8 py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity inline-flex items-center gap-2"
              >
                Request a Consultation <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </article>
      </main>

      <Footer />
      <ConsultationModal isOpen={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}
