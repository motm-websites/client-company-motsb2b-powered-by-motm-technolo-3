import React, { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { ConsultationModal } from '@/components/ui/ConsultationModal';
import { images } from '@/data/images';
import { services, processSteps, painPoints } from '@/data/services';
import { industries } from '@/data/industries';
import { caseStudies } from '@/data/caseStudies';
import { posts } from '@/pages/InsightsPage'; // We will create this
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  
  // Pipeline Tracker Scroll Animation
  const [activeStep, setActiveStep] = useState(-1);
  const trackerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!trackerRef.current) return;
      const rect = trackerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      // Calculate how far through the component we've scrolled
      const scrollPercentage = Math.max(0, Math.min(1, (viewportHeight * 0.7 - rect.top) / rect.height));
      const newActiveStep = Math.floor(scrollPercentage * processSteps.length);
      setActiveStep(newActiveStep);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // init
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex flex-col">
      <Helmet>
        <title>MOTSB2B | B2B Pipeline Engine for Industrial & Manufacturing</title>
        <meta name="description" content="Build a qualified B2B sales pipeline without building a large internal team. Expert lead generation for Indian manufacturers and complex industrial companies." />
      </Helmet>

      <Navbar />

      {/* Announcement Bar */}
      <div className="bg-[var(--color-surface)] border-b border-[var(--color-border)] pt-24 pb-2 px-4 text-center">
        <p className="text-xs text-[var(--color-muted)] font-semibold tracking-wider uppercase">
          <span className="text-[var(--color-accent)]">MOTS B2B</span> is powered by MOTM Technologies — supporting B2B companies with market research, outreach, sales execution and digital visibility.
        </p>
      </div>

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative pt-16 pb-24 md:pt-24 md:pb-32 px-6 md:px-12 overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 z-10">
              <h1 className="font-display font-bold text-white leading-[1.1] tracking-[-0.02em] mb-6 text-[clamp(3rem,6vw,6rem)]">
                Build a Qualified B2B Sales Pipeline — Without Building a Large Internal Team
              </h1>
              <p className="text-lg md:text-xl text-[var(--color-muted)] mb-10 max-w-xl leading-relaxed">
                India's search-first B2B pipeline engine for manufacturers, engineers, and complex industrial companies who need qualified sales opportunities, not just contact databases.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => setModalOpen(true)}
                  className="bg-[var(--color-accent)] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity text-center"
                >
                  Get a B2B Pipeline Plan
                </button>
                <a 
                  href="#how-we-work"
                  className="border border-[var(--color-border-strong)] text-[var(--color-text)] px-8 py-4 rounded-xl font-semibold text-lg hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors text-center"
                >
                  View How We Work
                </a>
              </div>
            </div>
            
            <div className="lg:col-span-6 relative h-[400px] lg:h-[600px] rounded-2xl overflow-hidden border border-[var(--color-border)]">
              <ImageWithFallback 
                src={images.heroPoster} 
                alt="Precision manufacturing facility" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)] via-transparent to-transparent opacity-80" />
            </div>
          </div>
        </section>

        {/* TRUST STRIP */}
        <section className="border-y border-[var(--color-border)] bg-[var(--color-surface)] py-6 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="flex flex-wrap justify-center md:justify-between items-center gap-6 text-sm font-semibold tracking-wider uppercase text-[var(--color-muted)]">
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[var(--color-accent)]" /> 150+ B2B Companies Supported</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[var(--color-accent)]" /> Industrial & Engineering Expertise</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[var(--color-accent)]" /> Human + AI-Enabled Execution</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[var(--color-accent)]" /> Weekly MIS & Review</span>
            </div>
          </div>
        </section>

        {/* PAIN POINTS */}
        <section className="py-24 md:py-32 px-6 md:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-xs tracking-[0.2em] uppercase text-[var(--color-accent)] font-semibold mb-4 block">The Challenge</span>
              <h2 className="font-display font-bold text-white text-[clamp(2rem,4vw,3.5rem)] tracking-tight">Why Internal Commercial Teams Struggle</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {painPoints.map((point, i) => (
                <div key={i} className="bg-[rgba(255,255,255,0.02)] border border-[var(--color-border)] rounded-2xl p-8 hover:border-[var(--color-border-strong)] transition-colors">
                  <div className="w-12 h-12 rounded-full bg-[rgba(205,62,45,0.1)] flex items-center justify-center text-[var(--color-accent-red)] font-bold text-xl mb-6">
                    {i + 1}
                  </div>
                  <h3 className="font-display font-bold text-xl text-white mb-3">{point.title}</h3>
                  <p className="text-[var(--color-muted)] leading-relaxed">{point.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES PREVIEW */}
        <section className="py-24 md:py-32 px-6 md:px-12 bg-[var(--color-surface)] border-y border-[var(--color-border)] bg-texture-panel">
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
              <div>
                <span className="text-xs tracking-[0.2em] uppercase text-[var(--color-accent)] font-semibold mb-4 block">Our Capabilities</span>
                <h2 className="font-display font-bold text-white text-[clamp(2rem,4vw,3.5rem)] tracking-tight max-w-2xl">
                  End-to-End B2B Commercial Execution
                </h2>
              </div>
              <Link href="/services" className="inline-flex items-center gap-2 text-[var(--color-text)] hover:text-[var(--color-accent)] font-semibold transition-colors">
                View All Services <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, i) => (
                <Link key={service.id} href="/services" className="group block bg-[rgba(255,255,255,0.04)] border border-[var(--color-border)] rounded-2xl overflow-hidden hover:border-[var(--color-border-strong)] transition-colors">
                  <div className="h-48 relative border-b border-[var(--color-border)]">
                    <ImageWithFallback src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="p-8">
                    <h3 className="font-display font-bold text-xl text-white mb-3 group-hover:text-[var(--color-accent)] transition-colors">{service.title}</h3>
                    <p className="text-[var(--color-muted)] mb-6 line-clamp-2">{service.shortDescription}</p>
                    <span className="text-sm font-semibold text-[var(--color-accent)] flex items-center gap-1 group-hover:gap-2 transition-all">
                      Explore Service <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* SIGNATURE MOMENT: PIPELINE TRACKER */}
        <section id="how-we-work" className="py-32 px-6 md:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-24">
              <span className="text-xs tracking-[0.2em] uppercase text-[var(--color-accent)] font-semibold mb-4 block">Execution Model</span>
              <h2 className="font-display font-bold text-white text-[clamp(2rem,4vw,3.5rem)] tracking-tight max-w-3xl mx-auto">
                From Market Selection to Qualified Opportunity
              </h2>
            </div>

            <div ref={trackerRef} className="relative max-w-4xl mx-auto pb-20">
              {/* Vertical line connecting steps */}
              <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-[2px] bg-[var(--color-border)] -translate-x-1/2"></div>
              
              {/* Active animated line */}
              <div 
                className="absolute left-[27px] md:left-1/2 top-0 w-[2px] bg-[var(--color-accent)] -translate-x-1/2 transition-all duration-700 ease-out shadow-[0_0_15px_rgba(6,106,171,0.5)]"
                style={{ height: `${Math.max(0, Math.min(100, (activeStep + 0.5) / processSteps.length * 100))}%` }}
              ></div>

              <div className="space-y-16">
                {processSteps.map((step, i) => {
                  const isActive = i <= activeStep;
                  return (
                    <div key={i} className={`relative flex items-center gap-8 md:justify-between transition-all duration-700 ${isActive ? 'opacity-100 translate-y-0' : 'opacity-30 translate-y-8'}`}>
                      {/* Left content (desktop) */}
                      <div className={`hidden md:block w-[45%] text-right ${i % 2 === 0 ? 'order-1' : 'order-3 text-left'}`}>
                        <div className={`p-6 rounded-2xl border transition-colors ${isActive ? 'border-[var(--color-border-strong)] bg-[rgba(6,106,171,0.05)]' : 'border-[var(--color-border)] bg-[rgba(255,255,255,0.02)]'}`}>
                          <h3 className="font-display font-bold text-xl text-white mb-2">{step.title}</h3>
                          <p className="text-[var(--color-muted)]">{step.desc}</p>
                        </div>
                      </div>

                      {/* Center Node */}
                      <div className="order-2 relative z-10 w-14 h-14 rounded-full bg-[var(--color-bg)] border-2 border-[var(--color-border)] flex items-center justify-center shrink-0 mx-auto transition-colors duration-500 overflow-hidden">
                        {isActive && <div className="absolute inset-0 bg-[var(--color-accent)] opacity-20 animate-pulse"></div>}
                        <span className={`font-bold tabular-nums transition-colors duration-500 ${isActive ? 'text-[var(--color-accent)]' : 'text-[var(--color-muted)]'}`}>
                          {step.step}
                        </span>
                      </div>

                      {/* Right content (desktop) / Main content (mobile) */}
                      <div className={`w-full md:w-[45%] ${i % 2 === 0 ? 'order-3 text-left' : 'order-1 text-right max-md:text-left max-md:order-3'}`}>
                        <div className={`md:hidden p-6 rounded-2xl border transition-colors ${isActive ? 'border-[var(--color-border-strong)] bg-[rgba(6,106,171,0.05)]' : 'border-[var(--color-border)] bg-[rgba(255,255,255,0.02)]'}`}>
                          <h3 className="font-display font-bold text-xl text-white mb-2">{step.title}</h3>
                          <p className="text-[var(--color-muted)]">{step.desc}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Final CTA attached to tracker */}
              <div className={`relative mt-24 text-center transition-all duration-700 delay-300 ${activeStep >= processSteps.length - 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
                <div className="absolute left-[27px] md:left-1/2 top-[-6rem] bottom-full w-[2px] bg-[var(--color-accent)] -translate-x-1/2"></div>
                <button 
                  onClick={() => setModalOpen(true)}
                  className="bg-[var(--color-accent)] text-white px-10 py-5 rounded-2xl font-bold text-xl hover:opacity-90 transition-all shadow-[0_0_30px_rgba(6,106,171,0.3)] hover:shadow-[0_0_40px_rgba(6,106,171,0.5)] transform hover:-translate-y-1"
                >
                  Start Your Pipeline
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* INDUSTRIES GRID */}
        <section className="py-24 px-6 md:px-12 bg-[var(--color-surface)] border-y border-[var(--color-border)]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
              <div>
                <span className="text-xs tracking-[0.2em] uppercase text-[var(--color-accent)] font-semibold mb-4 block">Target Markets</span>
                <h2 className="font-display font-bold text-white text-[clamp(2rem,4vw,3.5rem)] tracking-tight">
                  Industries We Support
                </h2>
              </div>
              <Link href="/industries" className="inline-flex items-center gap-2 text-[var(--color-text)] hover:text-[var(--color-accent)] font-semibold transition-colors">
                View All Industries <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {industries.slice(0, 8).map((ind, i) => (
                <Link key={ind.id} href="/industries" className="group relative h-48 rounded-xl overflow-hidden border border-[var(--color-border)]">
                  <ImageWithFallback src={ind.image} alt={ind.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)] to-transparent opacity-90 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-[var(--color-accent)] transition-colors">{ind.name}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CAPABILITIES / CASE STUDIES */}
        <section className="py-24 md:py-32 px-6 md:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-xs tracking-[0.2em] uppercase text-[var(--color-accent)] font-semibold mb-4 block">Proven Execution</span>
              <h2 className="font-display font-bold text-white text-[clamp(2rem,4vw,3.5rem)] tracking-tight">Our Work in the Market</h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {caseStudies.map((study) => (
                <div key={study.id} className="bg-[rgba(255,255,255,0.02)] border border-[var(--color-border)] rounded-2xl overflow-hidden flex flex-col">
                  <div className="h-48 border-b border-[var(--color-border)] relative">
                    <ImageWithFallback src={study.image} alt={study.clientType} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-8 flex-1 flex flex-col">
                    <div className="text-xs font-semibold text-[var(--color-accent)] uppercase tracking-wider mb-2">{study.engagementType}</div>
                    <h3 className="font-display font-bold text-2xl text-white mb-4">{study.clientType}</h3>
                    <p className="text-[var(--color-muted)] text-sm leading-relaxed mb-6 flex-1">
                      {study.challenge}
                    </p>
                    <Link href="/work" className="inline-flex items-center gap-2 text-white font-semibold hover:text-[var(--color-accent)] transition-colors mt-auto pt-4 border-t border-[rgba(255,255,255,0.05)]">
                      Read Details <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INSIGHTS PREVIEW */}
        <section className="py-24 px-6 md:px-12 bg-[var(--color-surface)] border-y border-[var(--color-border)]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
              <div>
                <span className="text-xs tracking-[0.2em] uppercase text-[var(--color-accent)] font-semibold mb-4 block">Market Insights</span>
                <h2 className="font-display font-bold text-white text-[clamp(2rem,4vw,3.5rem)] tracking-tight">
                  Industrial B2B Perspectives
                </h2>
              </div>
              <Link href="/insights" className="inline-flex items-center gap-2 text-[var(--color-text)] hover:text-[var(--color-accent)] font-semibold transition-colors">
                View All Articles <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {posts.map((post) => (
                <Link key={post.slug} href={`/insights/${post.slug}`} className="group block bg-[rgba(255,255,255,0.02)] border border-[var(--color-border)] rounded-2xl overflow-hidden hover:border-[var(--color-border-strong)] transition-colors">
                  <div className="h-48 relative border-b border-[var(--color-border)]">
                    <ImageWithFallback src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-4 mb-4 text-xs font-semibold uppercase tracking-wider">
                      <span className="text-[var(--color-accent)]">{post.category}</span>
                      <span className="text-[var(--color-muted)]">{post.readTime}</span>
                    </div>
                    <h3 className="font-display font-bold text-xl text-white mb-3 group-hover:text-[var(--color-accent)] transition-colors leading-tight line-clamp-2">{post.title}</h3>
                    <p className="text-[var(--color-muted)] text-sm line-clamp-2">{post.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CLOSING CTA */}
        <section className="py-32 px-6 md:px-12 relative overflow-hidden bg-texture-panel text-center border-b border-[var(--color-border)]">
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="font-display font-bold text-white text-[clamp(2.5rem,5vw,4.5rem)] tracking-tight mb-8">
              Ready to Build Your Pipeline?
            </h2>
            <p className="text-xl text-[var(--color-muted)] mb-10">
              Schedule a technical evaluation of your current commercial process. Let's see if MOTSB2B is the right partner for your growth.
            </p>
            <button 
              onClick={() => setModalOpen(true)}
              className="bg-[var(--color-accent)] text-white px-10 py-5 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity"
            >
              Request a Lead Generation Assessment
            </button>
          </div>
        </section>
      </main>

      <Footer />
      <ConsultationModal isOpen={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}
