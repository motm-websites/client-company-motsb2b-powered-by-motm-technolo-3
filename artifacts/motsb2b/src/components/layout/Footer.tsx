import React from 'react';
import { Link } from 'wouter';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-surface)] border-t border-[var(--color-border)] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6 group inline-flex">
              <div className="w-8 h-8 bg-[var(--color-accent)] rounded flex items-center justify-center font-display font-bold text-white text-lg">
                M
              </div>
              <span className="font-display font-bold text-2xl tracking-tight text-white group-hover:text-[var(--color-accent)] transition-colors">
                MOTSB2B
              </span>
            </Link>
            <p className="text-[var(--color-muted)] mb-6 max-w-sm">
              India's search-first B2B pipeline engine for complex industrial, engineering, and manufacturing companies.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-6">Company</h4>
            <ul className="space-y-4 text-[var(--color-muted)]">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/work" className="hover:text-white transition-colors">Our Work</Link></li>
              <li><Link href="/insights" className="hover:text-white transition-colors">Insights</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-6">Core Services</h4>
            <ul className="space-y-4 text-[var(--color-muted)]">
              <li><Link href="/services" className="hover:text-white transition-colors">B2B Lead Generation</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Appointment Setting</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Account-Based Marketing</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Sales Outsourcing</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-6">Headquarters</h4>
            <address className="not-italic text-[var(--color-muted)] space-y-2">
              <p>Beside Mahindra Showroom, First Floor</p>
              <p>Reality Warehousing Pvt Ltd</p>
              <p>Gat No.-1337/1, Pune-Nagar Road</p>
              <p>Wagholi, Pune - 412207</p>
              <p>Maharashtra, India</p>
            </address>
          </div>
        </div>

        <div className="pt-8 border-t border-[var(--color-border)] flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[var(--color-muted)]">
          <p>&copy; {currentYear} MOTM Technologies. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse"></span>
            <span>Powered by MOTM Technologies</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
