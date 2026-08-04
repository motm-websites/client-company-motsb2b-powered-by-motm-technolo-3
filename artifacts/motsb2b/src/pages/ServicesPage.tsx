import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ConsultationModal } from '@/components/ui/ConsultationModal';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { services } from '@/data/services';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function ServicesPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [prefillService, setPrefillService] = useState<string | undefined>();

  const handleConsultation = (serviceName?: string) => {
    setPrefillService(serviceName);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex flex-col">
      <Helmet>
        <title>Services | MOTSB2B Lead Generation & Pipeline Development</title>
        <meta name="description" content="End-to-end B2B commercial execution services: Lead Generation, Appointment Setting, ABM, and Full-Cycle Sales Outsourcing." />
      </Helmet>

      <Navbar />

      <main className="flex-1 pt-32 pb-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <header className="mb-24 text-center max-w-3xl mx-auto">
            <span className="text-xs tracking-[0.2em] uppercase text-[var(--color-accent)] font-semibold mb-4 block">Our Capabilities</span>
            <h1 className="font-display font-bold text-white text-[clamp(2.5rem,5vw,4rem)] tracking-tight mb-6">
              End-to-End B2B Pipeline Services
            </h1>
            <p className="text-xl text-[var(--color-muted)]">
              From market mapping to qualified appointments, we provide the infrastructure and talent to build a predictable commercial engine.
            </p>
          </header>

          <div className="space-y-32">
            {services.map((service, index) => (
              <section key={service.id} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                <div className={`order-2 ${index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}`}>
                  <h2 className="font-display font-bold text-[clamp(2rem,3vw,2.5rem)] text-white mb-6 leading-tight">
                    {service.title}
                  </h2>
                  <p className="text-lg text-[var(--color-muted)] mb-8 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="bg-[rgba(255,255,255,0.02)] border border-[var(--color-border)] rounded-2xl p-6 mb-8">
                    <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Core Deliverables</h4>
                    <ul className="space-y-3">
                      {service.includes.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-[var(--color-muted)]">
                          <CheckCircle2 className="w-5 h-5 text-[var(--color-accent)] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-8">
                    <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-2">Best For</h4>
                    <p className="text-[var(--color-muted)]">{service.targetAudience}</p>
                  </div>

                  <button 
                    onClick={() => handleConsultation(service.title)}
                    className="inline-flex items-center gap-2 bg-[var(--color-surface)] border border-[var(--color-border)] text-white px-8 py-4 rounded-xl font-semibold hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
                  >
                    Discuss {service.title} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                
                <div className={`order-1 relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden border border-[var(--color-border)] ${index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'}`}>
                  <ImageWithFallback src={service.image} alt={service.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-bg)] via-transparent to-transparent opacity-60"></div>
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>

      {/* Footer CTA */}
      <section className="py-24 px-6 md:px-12 bg-[var(--color-surface)] border-t border-[var(--color-border)] text-center bg-texture-panel">
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="font-display font-bold text-white text-3xl md:text-4xl tracking-tight mb-8">Unsure where to start?</h2>
          <p className="text-[var(--color-muted)] text-lg mb-8">Let us evaluate your current commercial setup and recommend the right execution strategy.</p>
          <button 
            onClick={() => handleConsultation()}
            className="bg-[var(--color-accent)] text-white px-10 py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity"
          >
            Request an Evaluation
          </button>
        </div>
      </section>

      <Footer />
      <ConsultationModal 
        isOpen={modalOpen} 
        onOpenChange={setModalOpen} 
        prefill={{ service: prefillService }} 
      />
    </div>
  );
}
