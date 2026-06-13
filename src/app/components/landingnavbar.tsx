'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

export default function LandingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const navLinks = [
    { label: 'Features', href: '#features' },
    { label: 'How it works', href: '#how-it-works' },
    { label: 'For Recruiters', href: '#recruiters' },
    { label: 'Pricing', href: '#pricing' },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(10, 14, 26, 0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      }}
    >
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <AppLogo size={36} />
          <span className="text-lg font-800 tracking-tight text-foreground group-hover:text-primary transition-colors">
            SkillSphere
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks?.map((link) => (
            <a
              key={`nav-${link?.label}`}
              href={link?.href}
              className="px-4 py-2 rounded-xl text-sm font-500 text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all"
            >
              {link?.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/student-dashboard"
            className="px-4 py-2 rounded-xl text-sm font-600 text-foreground transition-all hover:bg-white/5"
            style={{ border: '1px solid var(--border)' }}
          >
            Sign in
          </Link>
          <Link
            href="/student-dashboard"
            className="btn-primary px-5 py-2 rounded-xl text-sm font-600 text-white"
          >
            Get Started Free
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-white/5"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? (
              <path d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>
      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t px-6 py-4 space-y-2" style={{ background: 'rgba(10, 14, 26, 0.98)', borderColor: 'var(--border)' }}>
          {navLinks?.map((link) => (
            <a
              key={`mobile-nav-${link?.label}`}
              href={link?.href}
              className="block px-4 py-3 rounded-xl text-sm font-500 text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all"
              onClick={() => setMobileOpen(false)}
            >
              {link?.label}
            </a>
          ))}
          <div className="pt-3 flex flex-col gap-2 border-t" style={{ borderColor: 'var(--border)' }}>
            <Link href="/student-dashboard" className="px-4 py-3 rounded-xl text-sm font-600 text-center text-foreground" style={{ border: '1px solid var(--border)' }}>
              Sign in
            </Link>
            <Link href="/student-dashboard" className="btn-primary px-4 py-3 rounded-xl text-sm font-600 text-center text-white">
              Get Started Free
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}