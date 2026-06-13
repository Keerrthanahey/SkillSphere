'use client';
import React, { useEffect, useState } from 'react';

export default function ReadinessHeroCard() {
  const [animated, setAnimated] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimated(true), 200); return () => clearTimeout(t); }, []);

  const score = 74;
  const circumference = 2 * Math.PI * 58;
  const offset = circumference - (score / 100) * circumference;

  const trend = +4.2;

  return (
    <div className="glass-card rounded-2xl p-6 h-full flex flex-col glow-primary">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs font-600 tracking-widest uppercase text-muted-foreground">Readiness Score</p>
          <p className="text-xs text-muted-foreground mt-0.5">Updated 2 hrs ago</p>
        </div>
        <span className="text-xs font-600 px-2.5 py-1 rounded-full" style={{ background: 'rgba(16,185,129,0.12)', color: '#10B981' }}>
          Good Progress
        </span>
      </div>
      {/* Ring */}
      <div className="flex flex-col items-center flex-1 justify-center py-4">
        <div className="relative">
          <svg width="140" height="140" viewBox="0 0 140 140">
            <defs>
              <linearGradient id="dashRing" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6C63FF" />
                <stop offset="50%" stopColor="#00D4FF" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
            <circle cx="70" cy="70" r="58" fill="none" stroke="rgba(108,99,255,0.1)" strokeWidth="10" />
            <circle
              cx="70" cy="70" r="58"
              fill="none"
              stroke="url(#dashRing)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={animated ? offset : circumference}
              transform="rotate(-90 70 70)"
              style={{ transition: 'stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)' }}
            />
            <text x="70" y="64" textAnchor="middle" fill="#F1F5F9" fontSize="28" fontWeight="800" fontFamily="var(--font-plus-jakarta-sans)">
              {score}
            </text>
            <text x="70" y="80" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="var(--font-plus-jakarta-sans)">
              / 100
            </text>
          </svg>
        </div>

        <div className="flex items-center gap-1.5 mt-3">
          <svg width="14" height="14" fill="none" stroke="#10B981" strokeWidth="2.5">
            <path d="M2 10l4-4 3 3 5-6" />
          </svg>
          <span className="text-sm font-600 tabular-nums" style={{ color: '#10B981' }}>+{trend}%</span>
          <span className="text-xs text-muted-foreground">this week</span>
        </div>
      </div>
      {/* Mini breakdown */}
      <div className="grid grid-cols-2 gap-2 mt-2">
        {[
          { label: 'Coding', val: 82, color: '#6C63FF' },
          { label: 'Aptitude', val: 71, color: '#00D4FF' },
          { label: 'Technical', val: 78, color: '#10B981' },
          { label: 'Interview', val: 58, color: '#F59E0B' },
        ]?.map((s) => (
          <div key={`mini-skill-${s?.label}`} className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: s?.color }} />
            <span className="text-xs text-muted-foreground flex-1 truncate">{s?.label}</span>
            <span className="text-xs font-600 tabular-nums" style={{ color: s?.color }}>{s?.val}</span>
          </div>
        ))}
      </div>
      <button className="mt-4 w-full py-2.5 rounded-xl text-sm font-600 transition-all hover:opacity-90"
        style={{ background: 'linear-gradient(135deg, rgba(108,99,255,0.2), rgba(0,212,255,0.1))', border: '1px solid rgba(108,99,255,0.3)', color: 'var(--primary)' }}>
        View Full Report
      </button>
    </div>
  );
}