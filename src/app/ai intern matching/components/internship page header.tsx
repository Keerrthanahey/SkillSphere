'use client';
import React, { useRef, useCallback } from 'react';

export default function InternshipPageHeader() {
  const headerRef = useRef<HTMLDivElement>(null);
  const gradientRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = headerRef.current;
    const grad = gradientRef.current;
    if (!el || !grad) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    grad.style.background = `radial-gradient(600px circle at ${x}px ${y}px, rgba(108,99,255,0.12), rgba(0,212,255,0.06) 40%, transparent 70%)`;
    grad.style.opacity = '1';
  }, []);

  const handleMouseLeave = useCallback(() => {
    const grad = gradientRef.current;
    if (grad) grad.style.opacity = '0';
  }, []);

  return (
    <div
      ref={headerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass-card rounded-2xl p-5 sm:p-6 relative overflow-hidden"
    >
      {/* Mouse-follow gradient */}
      <div
        ref={gradientRef}
        className="absolute inset-0 pointer-events-none rounded-2xl transition-opacity duration-300"
        style={{ opacity: 0 }}
      />

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl">🤖</span>
            <h1 className="text-xl sm:text-2xl font-800 text-foreground">AI Internship Matching</h1>
          </div>
          <p className="text-sm text-muted-foreground">
            Personalized matches based on your profile · <span style={{ color: 'var(--primary)' }}>23 new matches today</span>
          </p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-600"
            style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)', color: '#10B981' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            AI Active
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-600 btn-primary text-white">
            <span>✨</span> Refresh Matches
          </button>
        </div>
      </div>

      {/* Stats row */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
        {[
          { label: 'Total Matches', value: '47', color: '#6C63FF' },
          { label: 'High Fit (90%+)', value: '8', color: '#10B981' },
          { label: 'Applied', value: '7', color: '#00D4FF' },
          { label: 'Avg Match Score', value: '84%', color: '#8B5CF6' },
        ].map(stat => (
          <div key={stat.label} className="text-center p-3 rounded-xl"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
            <p className="text-xl font-800 tabular-nums" style={{ color: stat.color }}>{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}