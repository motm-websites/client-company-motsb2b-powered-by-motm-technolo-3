import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ConsultationModal } from '@/components/ui/ConsultationModal';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { industries } from '@/data/industries';
import { ArrowRight } from 'lucide-react';

export default function IndustriesPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [prefillIndustry, setPrefillIndustry] = useState<string | undefined>();

  const handleConsultation = (industryName?: string) => {
    setPrefillIndustry(industryName);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex flex-col">
      <Helmet>
        <title>Industries | MOTSB2B Target Markets</title>
        <meta name="description" content="Purpose-built B2B pipeline execution for complex industries: Manufacturing, Engineering, EPC, Automation, and B2B Tech." />
      </Helmet>

      <Navbar />

      <main className="flex-1 pt-32 pb-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <header className="mb-20 text-center max-w-3xl mx-auto">
            <span className="text-xs tracking-[0.2em] uppercase text-[var(--color-accent)] font-semibold mb-4 block">Target Markets</span>
            <h1 className="font-display font-bold text-white text-[clamp(2.5rem,5vw,4rem)] tracking-tight mb-6">
              Built for Complex B2B Sales
            </h1>
            <p className="text-xl text-[var(--color-muted)]">
              We do not sell generic software or office supplies. Our expertise is in navigating long sales cycles, large buying committees, and highly technical value propositions.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {industries.map((industry) => (
              <div key={industry.id} className="bg-[rgba(255,255,255,0.02)] border border-[var(--color-border)] rounded-2xl overflow-hidden flex flex-col hover:border-[var(--color-border-strong)] transition-colors">
                <div className="h-64 relative border-b border-[var(--color-border)]">
                  <ImageWithFallback src={industry.image} alt={industry.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)] to-transparent opacity-80"></div>
                  <div className="absolute bottom-6 left-6">
                    <h2 className="font-display font-bold text-2xl text-white">{industry.name}</h2>
                  </div>
                </div>
                
                <div className="p-8 flex-1 flex flex-col">
                  <p className="text-[var(--color-text)] mb-8 leading-relaxed">
                    {industry.description}
                  </p>
                  
                  <div className="space-y-6 mb-8 flex-1">
                    <div>
                      <h4 className="text-xs font-semibold text-[var(--color-accent-red)] uppercase tracking-wider mb-2">The Challenge</h4>
                      <p className="text-sm text-[var(--color-muted)]">{industry.challenge}</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-[var(--color-accent)] uppercase tracking-wider mb-2">Our Execution</h4>
                      <p className="text-sm text-[var(--color-muted)]">{industry.solution}</p>
                    </div>
                  </div>

                  <button 
                    onClick={() => handleConsultation(industry.name)}
                    className="w-full bg-[rgba(255,255,255,0.05)] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[rgba(255,255,255,0.1)] transition-colors inline-flex justify-center items-center gap-2"
                  >
                    Discuss {industry.name} Growth <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer CTA */}
      <section className="py-24 px-6 md:px-12 bg-[var(--color-surface)] border-t border-[var(--color-border)] text-center bg-texture-panel">
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="font-display font-bold text-white text-3xl md:text-4xl tracking-tight mb-8">Ready to penetrate your target market?</h2>
          <button 
            onClick={() => handleConsultation()}
            className="bg-[var(--color-accent)] text-white px-10 py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity"
          >
            Schedule a Strategy Call
          </button>
        </div>
      </section>

      <Footer />
      <ConsultationModal 
        isOpen={modalOpen} 
        onOpenChange={setModalOpen} 
        prefill={{ industry: prefillIndustry }} 
      />
    </div>
  );
}
