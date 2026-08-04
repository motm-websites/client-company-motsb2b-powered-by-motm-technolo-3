import React from 'react';

export function ImageFallback({ className }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center bg-[#0C1829] border border-[rgba(6,106,171,0.15)] ${className || ''}`}>
      <div className="w-8 h-8 rounded-full bg-[rgba(6,106,171,0.2)] flex items-center justify-center">
        <div className="w-2 h-2 rounded-full bg-[#066aab]"></div>
      </div>
    </div>
  );
}

function img(path: string) { return path; }

export const images = {
  heroPoster:        img('/images/hero-poster.png'),
  service1:          img('/images/service-lead-generation.png'),
  service2:          img('/images/service-appointment-setting.png'),
  service3:          img('/images/service-abm.png'),
  service4:          img('/images/service-sales-outsourcing.png'),
  service5:          img('/images/service-market-research.png'),
  service6:          img('/images/service-digital-visibility.png'),
  service7:          img('/images/service-sdr-outsourcing.png'),
  service8:          img('/images/service-demand-generation.png'),
  service9:          img('/images/service-inside-sales.png'),
  service10:         img('/images/service-lead-qualification.png'),
  service11:         img('/images/service-cold-calling.png'),
  service12:         img('/images/service-linkedin-outreach.png'),
  service13:         img('/images/service-email-outreach.png'),
  industry1:         img('/images/industry-manufacturing.png'),
  industry2:         img('/images/industry-engineering.png'),
  industry3:         img('/images/industry-automation.png'),
  industry4:         img('/images/industry-pumps-valves.png'),
  industry5:         img('/images/industry-energy-renewables.png'),
  industry6:         img('/images/industry-epc.png'),
  industry7:         img('/images/industry-b2b-tech.png'),
  industry8:         img('/images/industry-professional-services.png'),
  caseStudy1:        img('/images/case-study-epc.png'),
  caseStudy2:        img('/images/case-study-precision-mfg.png'),
  caseStudy3:        img('/images/case-study-automation.png'),
  insightPost1:      img('/images/insight-b2b-lead-gen.png'),
  insightPost2:      img('/images/insight-abm-industrial.png'),
  insightPost3:      img('/images/insight-sales-outsourcing.png'),
  ogImage:           img('/images/og-image.png'),
  aboutHero:         img('/images/about-hero.png'),
  workHero:          img('/images/work-hero.png'),
};
