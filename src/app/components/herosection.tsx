'use client';
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import ReadinessRingPreview from './ReadinessRingPreview';

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      setMousePos({
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      });
    };
    const el = heroRef.current;
    el?.addEventListener('mousemove', handleMouseMove);
    return () => el?.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const parallaxX = mounted ? (mousePos.x - 0.5) * 30 : 0;
  const parallaxY = mounted ? (mousePos.y - 0.5) * 20 : 0;

  return (
    <section ref={heroRef} className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-40 lg:pb-28 overflow-hidden cursor-default">
      {/* Parallax blobs */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          transform: `translate(${parallaxX * 0.4}px, ${parallaxY * 0.4}px)`,
          transition: 'transform 0.1s ease-out',
        }}
      >
        <div className="blob-primary absolute w-96 h-96 rounded-full -top-20 -left-20 opacity-60" />
        <div className="blob-cyan absolute w-80 h-80 rounded-full top-1/3 right-0 opacity-40" />
        <div className="blob-purple absolute w-72 h-72 rounded-full bottom-0 left-1/3 opacity-30" />
      </div>

      <div className="max-w-screen-xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left copy */}
          <div className="space-y-6 sm:space-y-8 animate-fade-in-up text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-600"
              style={{ background: 'rgba(108, 99, 255, 0.12)', border: '1px solid rgba(108, 99, 255, 0.3)', color: 'var(--primary)' }}>
              <span className="w-2 h-2 rounded-full animate-pulse-glow" style={{ background: 'var(--accent)' }} />
              AI-Powered Career Ecosystem · 2026
            </div>

            <div>
              <h1 className="text-hero-xl font-800 text-foreground leading-tight">
                Your entire career
                <br />
                <span className="gradient-text">journey, unified.</span>
              </h1>
              <p className="mt-5 sm:mt-6 text-base sm:text-lg text-muted-foreground leading-relaxed mx-auto lg:mx-0" style={{ maxWidth: '520px' }}>
                Track placement readiness, get AI-matched internships, build ATS-optimized resumes, and find freelance work — all in one intelligent platform built for ambitious students.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
              <Link
                href="/student-dashboard"
                className="btn-primary px-7 py-3.5 rounded-2xl font-600 text-white text-base inline-flex items-center justify-center gap-2 active:scale-95 touch-manipulation"
              >
                Check My Readiness
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M4 8h8M10 5l3 3-3 3" />
                </svg>
              </Link>
              <Link
                href="/ai-internship-matching-screen"
                className="btn-secondary px-7 py-3.5 rounded-2xl font-600 text-foreground text-base inline-flex items-center justify-center gap-2 active:scale-95 touch-manipulation"
              >
                Browse Internships
              </Link>
            </div>

            {/* Social proof row */}
            <div className="flex items-center gap-4 sm:gap-6 pt-2 justify-center lg:justify-start">
              <div className="flex -space-x-2">
                {['A', 'P', 'S', 'R', 'N']?.map((initial, i) => (
                  <div
                    key={`avatar-${initial}-${i}`}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-700 border-2"
                    style={{
                      background: `hsl(${i * 60 + 200}, 70%, 45%)`,
                      borderColor: 'var(--background)',
                    }}
                  >
                    {initial}
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                <span className="font-700 text-foreground">48,000+</span> students placed this semester
              </p>
            </div>
          </div>

          {/* Right — visual preview with parallax */}
          <div
            className="relative animate-fade-in-up delay-300 hidden sm:block"
            style={{
              transform: `translate(${-parallaxX * 0.6}px, ${-parallaxY * 0.6}px)`,
              transition: 'transform 0.15s ease-out',
            }}
          >
            <ReadinessRingPreview />
          </div>
        </div>
      </div>
    </section>
  );
}