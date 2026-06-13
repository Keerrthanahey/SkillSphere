import React from 'react';
import Link from 'next/link';

export default function CTASection() {
  return (
    <section className="py-24">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8">
        <div className="relative glass-card rounded-3xl p-12 lg:p-16 text-center overflow-hidden glow-primary">
          {/* BG blobs */}
          <div className="blob-primary absolute -top-20 left-1/4 w-80 h-80 pointer-events-none" />
          <div className="blob-cyan absolute -bottom-20 right-1/4 w-64 h-64 pointer-events-none" />

          <div className="relative z-10">
            <p className="text-sm font-600 tracking-widest uppercase mb-4" style={{ color: 'var(--accent)' }}>
              Start today — it&apos;s free
            </p>
            <h2 className="text-hero-md font-800 text-foreground mb-4">
              Ready to <span className="gradient-text">own your placement?</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-10 mx-auto" style={{ maxWidth: '500px' }}>
              Join 48,000+ students who use SkillSphere to track readiness, land internships, and build careers — not just resumes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/student-dashboard"
                className="btn-primary px-8 py-4 rounded-2xl font-700 text-white text-base inline-flex items-center justify-center gap-2"
              >
                Check My Readiness Score
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M4 8h8M10 5l3 3-3 3" />
                </svg>
              </Link>
              <Link
                href="/ai-internship-matching-screen"
                className="btn-secondary px-8 py-4 rounded-2xl font-700 text-foreground text-base inline-flex items-center justify-center"
              >
                Browse Internships
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}