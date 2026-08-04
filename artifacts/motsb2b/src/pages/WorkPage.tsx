import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ConsultationModal } from '@/components/ui/ConsultationModal';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { caseStudies } from '@/data/caseStudies';
import { images } from '@/data/images';

export default function WorkPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex flex-col">
      <Helmet>
        <title>Our Work | MOTSB2B Execution Case Studies</title>
        <meta name="description" content="Case studies demonstrating how MOTSB2B builds commercial pipeline for complex EPC, manufacturing, and automation companies." />
      </Helmet>

      <Navbar />

      <main className="flex-1 pt-32 pb-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="relative rounded-3xl overflow-hidden border border-[var(--color-border)] mb-24 h-[500px]">
            <ImageWithFallback src={images.workHero} alt="Industrial port aerial view" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-[var(--color-bg)] opacity-70"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
              <span className="text-xs tracking-[0.2em] uppercase text-[var(--color-accent)] font-semibold mb-4 block">Proven Execution</span>
              <h1 className="font-display font-bold text-white text-[clamp(2.5rem,5vw,4.5rem)] tracking-tight max-w-4xl leading-tight">
                Our Work in the Market
              </h1>
              <p className="mt-6 text-xl text-[var(--color-muted)] max-w-2xl">
                We do not invent metrics. We execute structured commercial processes. Here is how we address actual B2B sales challenges.
              </p>
            </div>
          </div>

          {/* Case Studies */}
          <div className="space-y-32">
            {caseStudies.map((study, index) => (
              <div key={study.id} className="relative">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
                  
                  {/* Content Side */}
                  <div className={`lg:col-span-5 ${index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="sticky top-32">
                      <span className="inline-block px-4 py-1.5 rounded-full border border-[var(--color-border-strong)] text-[var(--color-accent)] text-xs font-semibold uppercase tracking-wider mb-6 bg-[rgba(6,106,171,0.05)]">
                        {study.engagementType}
                      </span>
                      <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-8">
                        {study.clientType}
                      </h2>

                      <div className="space-y-8">
                        <div>
                          <h3 className="text-lg font-bold text-white mb-3">The Commercial Challenge</h3>
                          <div className="p-6 rounded-2xl bg-[rgba(255,255,255,0.02)] border border-[var(--color-border)]">
                            <p className="text-[var(--color-muted)] leading-relaxed">
                              {study.challenge}
                            </p>
                          </div>
                        </div>

                        <div>
                          <h3 className="text-lg font-bold text-white mb-3">The MOTSB2B Approach</h3>
                          <div className="p-6 rounded-2xl bg-[rgba(6,106,171,0.05)] border border-[var(--color-accent)]">
                            <p className="text-[var(--color-text)] leading-relaxed">
                              {study.approach}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Image Side */}
                  <div className={`lg:col-span-7 h-[500px] lg:h-[700px] rounded-2xl overflow-hidden border border-[var(--color-border)] ${index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'}`}>
                    <ImageWithFallback src={study.image} alt={study.clientType} className="w-full h-full object-cover" />
                  </div>

                </div>
                
                {/* Divider between case studies except last */}
                {index < caseStudies.length - 1 && (
                  <div className="hidden lg:block absolute left-[41%] top-[800px] bottom-[-100px] w-px bg-gradient-to-b from-[var(--color-border)] to-transparent"></div>
                )}
              </div>
            ))}
          </div>

          {/* Capabilities Showcase Block */}
          <div className="mt-32 p-10 md:p-16 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl bg-texture-panel">
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-display font-bold text-3xl text-white mb-6">Execution requires a team, not just a tool.</h2>
                <p className="text-[var(--color-muted)] mb-8 leading-relaxed">
                  A successful engagement like the ones above isn't the result of buying an email tool. It requires a dedicated, cross-functional pod working in unison on your account.
                </p>
                <button 
                  onClick={() => setModalOpen(true)}
                  className="bg-[var(--color-accent)] text-white px-8 py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity"
                >
                  Discuss Your Pipeline Requirements
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 rounded-xl border border-[var(--color-border-strong)] bg-[rgba(255,255,255,0.02)]">
                  <strong className="block text-white mb-1">Market Researchers</strong>
                  <span className="text-sm text-[var(--color-muted)]">Building the exact TAM database.</span>
                </div>
                <div className="p-6 rounded-xl border border-[var(--color-border-strong)] bg-[rgba(255,255,255,0.02)]">
                  <strong className="block text-white mb-1">Strategists</strong>
                  <span className="text-sm text-[var(--color-muted)]">Defining the messaging and ICP.</span>
                </div>
                <div className="p-6 rounded-xl border border-[var(--color-border-strong)] bg-[rgba(255,255,255,0.02)]">
                  <strong className="block text-white mb-1">Outbound Specialists</strong>
                  <span className="text-sm text-[var(--color-muted)]">Executing calls and emails.</span>
                </div>
                <div className="p-6 rounded-xl border border-[var(--color-border-strong)] bg-[rgba(255,255,255,0.02)]">
                  <strong className="block text-white mb-1">Data Analysts</strong>
                  <span className="text-sm text-[var(--color-muted)]">Reviewing MIS and optimising.</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>

      <Footer />
      <ConsultationModal isOpen={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}
