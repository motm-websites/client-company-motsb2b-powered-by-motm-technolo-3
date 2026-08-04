import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';
import { ConsultationModal } from '@/components/ui/ConsultationModal';

export function Navbar() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Industries', path: '/industries' },
    { label: 'Work', path: '/work' },
    { label: 'Insights', path: '/insights' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-[rgba(5,11,22,0.85)] backdrop-blur-md border-b border-[var(--color-border)] py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <Link href="/" className="flex items-center group">
            <div className="h-10 w-auto flex items-center">
              <img
                src="/logo.png"
                alt="MOTSB2B"
                className="h-10 w-auto object-contain block"
                style={{ maxWidth: '160px' }}
              />
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                href={link.path}
                className={`text-sm font-semibold transition-colors ${
                  location === link.path || (link.path !== '/' && location.startsWith(link.path))
                    ? 'text-[var(--color-accent)]'
                    : 'text-[var(--color-text)] hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <button 
              onClick={() => setModalOpen(true)}
              className="bg-[var(--color-accent)] text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-opacity-90 transition-opacity"
            >
              Get a Pipeline Plan
            </button>
          </div>

          <button 
            className="lg:hidden text-[var(--color-text)] hover:text-white"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div 
        className={`fixed inset-0 bg-[var(--color-bg)] z-[100] transition-transform duration-300 ease-in-out ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } lg:hidden flex flex-col`}
      >
        <div className="flex items-center justify-between p-6 border-b border-[var(--color-border)]">
          <div className="h-9 w-auto flex items-center">
            <img
              src="/logo.png"
              alt="MOTSB2B"
              className="h-9 w-auto object-contain block"
              style={{ maxWidth: '140px' }}
            />
          </div>
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="text-[var(--color-muted)] hover:text-white p-2"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="flex flex-col p-6 gap-6 overflow-y-auto">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              href={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`text-2xl font-display font-bold tracking-tight ${
                location === link.path || (link.path !== '/' && location.startsWith(link.path))
                  ? 'text-[var(--color-accent)]'
                  : 'text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-8">
            <button 
              onClick={() => {
                setMobileMenuOpen(false);
                setModalOpen(true);
              }}
              className="w-full bg-[var(--color-accent)] text-white px-6 py-4 rounded-xl font-semibold text-lg hover:bg-opacity-90 transition-opacity"
            >
              Get a Pipeline Plan
            </button>
          </div>
        </div>
      </div>

      <ConsultationModal isOpen={modalOpen} onOpenChange={setModalOpen} />
    </>
  );
}
