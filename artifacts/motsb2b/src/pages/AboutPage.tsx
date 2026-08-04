import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ConsultationModal } from '@/components/ui/ConsultationModal';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { differentiators } from '@/data/caseStudies';
import { processSteps } from '@/data/services';
import { images } from '@/data/images';
import { CheckCircle2 } from 'lucide-react';

export default function AboutPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex flex-col">
      <Helmet>
        <title>About MOTSB2B | B2B Commercial Pipeline Engine</title>
        <meta name="description" content="MOTSB2B is a specialized B2B commercial execution brand, powered by MOTM Technologies, dedicated to building pipeline for industrial and technical companies." />
      </Helmet>

      <Navbar />

      <main className="flex-1 pt-32 pb-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-32">
            <div>
              <span className="text-xs tracking-[0.2em] uppercase text-[var(--color-accent)] font-semibold mb-4 block">About Us</span>
              <h1 className="font-display font-bold text-white text-[clamp(2.5rem,5vw,4.5rem)] tracking-tight mb-8 leading-tight">
                Engineering <br/>Commercial Growth
              </h1>
              <p className="text-xl text-[var(--color-muted)] mb-6 leading-relaxed">
                MOTSB2B is a specialised B2B pipeline execution brand, powered by MOTM Technologies. 
              </p>
              <p className="text-lg text-[var(--color-text)] leading-relaxed border-l-2 border-[var(--color-accent)] pl-6">
                We exist because building a predictable commercial engine for technical products is fundamentally different from selling generic software. It requires deep industrial understanding, mapped buying committees, and sustained, multi-channel execution.
              </p>
            </div>
            <div className="relative h-[400px] lg:h-[600px] rounded-3xl overflow-hidden border border-[var(--color-border)]">
              <ImageWithFallback src={images.aboutHero} alt="MOTSB2B Team" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)] via-transparent to-transparent opacity-60"></div>
            </div>
          </div>

          {/* Stats Band */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-32">
            <div className="p-8 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] text-center">
              <div className="font-display font-bold text-5xl text-white mb-2 tabular-nums">150+</div>
              <div className="text-sm font-semibold uppercase tracking-wider text-[var(--color-accent)]">B2B Companies Supported</div>
            </div>
            <div className="p-8 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] text-center">
              <div className="font-display font-bold text-5xl text-white mb-2 tabular-nums">100+</div>
              <div className="text-sm font-semibold uppercase tracking-wider text-[var(--color-accent)]">Cross-functional Team</div>
            </div>
            <div className="p-8 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] text-center bg-texture-panel">
              <div className="relative z-10">
                <div className="font-display font-bold text-3xl text-white mb-4 mt-2">MOTM</div>
                <div className="text-sm font-semibold uppercase tracking-wider text-[var(--color-muted)]">Powered by MOTM Technologies</div>
              </div>
            </div>
          </div>

          {/* Core Philosophy */}
          <div className="mb-32">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs tracking-[0.2em] uppercase text-[var(--color-accent)] font-semibold mb-4 block">Our Advantage</span>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-white tracking-tight">Why Industrial Companies Choose Us</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {differentiators.map((diff, i) => (
                <div key={i} className="p-8 rounded-2xl bg-[rgba(255,255,255,0.02)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] transition-colors">
                  <div className="w-12 h-12 rounded-full bg-[rgba(6,106,171,0.1)] flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-6 h-6 text-[var(--color-accent)]" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-white mb-3">{diff.title}</h3>
                  <p className="text-[var(--color-muted)] leading-relaxed">{diff.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Qualification Matrix */}
          <div className="mb-32 p-8 md:p-12 rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border)] overflow-hidden">
            <div className="max-w-3xl mb-12">
              <h2 className="font-display font-bold text-3xl text-white mb-4">How We Define Pipeline</h2>
              <p className="text-[var(--color-muted)]">We use a strict qualification taxonomy. We do not pass "leads" who simply downloaded a brochure. We deliver highly qualified Opportunity stages.</p>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-[var(--color-border-strong)]">
                    <th className="pb-4 font-semibold text-[var(--color-accent)] uppercase tracking-wider text-sm">Stage</th>
                    <th className="pb-4 font-semibold text-[var(--color-accent)] uppercase tracking-wider text-sm">Definition</th>
                    <th className="pb-4 font-semibold text-[var(--color-accent)] uppercase tracking-wider text-sm">Ownership</th>
                  </tr>
                </thead>
                <tbody className="text-[var(--color-text)]">
                  <tr className="border-b border-[var(--color-border)]">
                    <td className="py-6 font-display font-bold text-lg">Target Account</td>
                    <td className="py-6 text-[var(--color-muted)] pr-6">Matches ICP criteria, verified data, mapped buying committee. No intent yet.</td>
                    <td className="py-6"><span className="px-3 py-1 rounded-full bg-[rgba(255,255,255,0.05)] text-xs">MOTSB2B</span></td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)]">
                    <td className="py-6 font-display font-bold text-lg">Engaged Account</td>
                    <td className="py-6 text-[var(--color-muted)] pr-6">Responded to outreach, visited high-intent pages, or accepted connection.</td>
                    <td className="py-6"><span className="px-3 py-1 rounded-full bg-[rgba(255,255,255,0.05)] text-xs">MOTSB2B</span></td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)]">
                    <td className="py-6 font-display font-bold text-lg">Marketing Qualified</td>
                    <td className="py-6 text-[var(--color-muted)] pr-6">Expressed clear interest in learning more. Pain point identified.</td>
                    <td className="py-6"><span className="px-3 py-1 rounded-full bg-[rgba(255,255,255,0.05)] text-xs">MOTSB2B</span></td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)]">
                    <td className="py-6 font-display font-bold text-lg text-[var(--color-accent)]">Sales Accepted (SAL)</td>
                    <td className="py-6 text-[var(--color-text)] pr-6 font-semibold">Introductory meeting held. Authority and pain verified. Fit confirmed.</td>
                    <td className="py-6"><span className="px-3 py-1 rounded-full bg-[rgba(6,106,171,0.2)] text-[var(--color-accent)] text-xs font-bold border border-[var(--color-accent)]">Handover</span></td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)]">
                    <td className="py-6 font-display font-bold text-lg text-white">Sales Qualified (SQL)</td>
                    <td className="py-6 text-[var(--color-muted)] pr-6">Technical evaluation underway. Budget access confirmed.</td>
                    <td className="py-6"><span className="px-3 py-1 rounded-full bg-[rgba(255,255,255,0.1)] text-xs">Client Sales Team</span></td>
                  </tr>
                  <tr>
                    <td className="pt-6 font-display font-bold text-lg text-white">Opportunity</td>
                    <td className="pt-6 text-[var(--color-muted)] pr-6">Proposal submitted. Final commercial negotiation.</td>
                    <td className="pt-6"><span className="px-3 py-1 rounded-full bg-[rgba(255,255,255,0.1)] text-xs">Client Sales Team</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </main>

      {/* Footer CTA */}
      <section className="py-24 px-6 md:px-12 border-t border-[var(--color-border)] text-center">
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="font-display font-bold text-white text-3xl md:text-4xl tracking-tight mb-8">Outsource your pipeline generation to specialists.</h2>
          <button 
            onClick={() => setModalOpen(true)}
            className="bg-[var(--color-accent)] text-white px-10 py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity"
          >
            Speak with our Strategy Team
          </button>
        </div>
      </section>

      <Footer />
      <ConsultationModal isOpen={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}
