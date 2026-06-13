'use client';
import React, { useEffect, useState } from 'react';

const skills = [
  { label: 'Coding', pct: 82, color: '#6C63FF' },
  { label: 'Aptitude', pct: 71, color: '#00D4FF' },
  { label: 'Communication', pct: 65, color: '#8B5CF6' },
  { label: 'Technical', pct: 78, color: '#10B981' },
  { label: 'Interview', pct: 58, color: '#F59E0B' },
];

const internshipMatches = [
  { company: 'Razorpay', role: 'Frontend Intern', match: 94, mode: 'Remote' },
  { company: 'Groww', role: 'Data Analyst Intern', match: 87, mode: 'Hybrid' },
  { company: 'CRED', role: 'Product Design Intern', match: 81, mode: 'Onsite' },
];

export default function ReadinessRingPreview() {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const score = 74;
  const circumference = 2 * Math.PI * 70;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative">
      {/* Main card */}
      <div className="glass-card rounded-3xl p-6 glow-primary animate-float">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs font-600 tracking-widest uppercase text-muted-foreground">Placement Readiness</p>
            <p className="text-sm font-500 text-foreground mt-0.5">Arjun Mehta · B.Tech CSE</p>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-600"
            style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10B981' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald" />
            Active
          </div>
        </div>

        {/* Ring + Score */}
        <div className="flex items-center gap-8 mb-6">
          <div className="relative shrink-0">
            <svg width="160" height="160" viewBox="0 0 160 160">
              <defs>
                <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6C63FF" />
                  <stop offset="50%" stopColor="#00D4FF" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
              </defs>
              {/* Track */}
              <circle cx="80" cy="80" r="70" fill="none" stroke="rgba(108,99,255,0.12)" strokeWidth="12" />
              {/* Fill */}
              <circle
                cx="80" cy="80" r="70"
                fill="none"
                stroke="url(#ringGrad)"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={animated ? offset : circumference}
                transform="rotate(-90 80 80)"
                style={{ transition: 'stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)' }}
              />
              {/* Score text */}
              <text x="80" y="74" textAnchor="middle" fill="#F1F5F9" fontSize="32" fontWeight="800" fontFamily="var(--font-plus-jakarta-sans)">
                {score}
              </text>
              <text x="80" y="94" textAnchor="middle" fill="#64748B" fontSize="12" fontFamily="var(--font-plus-jakarta-sans)">
                / 100
              </text>
              <text x="80" y="112" textAnchor="middle" fill="#6C63FF" fontSize="11" fontWeight="600" fontFamily="var(--font-plus-jakarta-sans)">
                Good Progress
              </text>
            </svg>
          </div>

          {/* Skill bars */}
          <div className="flex-1 space-y-3">
            {skills?.map((skill) => (
              <div key={`skill-preview-${skill?.label}`}>
                <div className="flex justify-between mb-1">
                  <span className="text-xs font-500 text-muted-foreground">{skill?.label}</span>
                  <span className="text-xs font-700 tabular-nums" style={{ color: skill?.color }}>{skill?.pct}%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{
                      width: animated ? `${skill?.pct}%` : '0%',
                      background: skill?.color,
                      transitionDelay: `${skills?.indexOf(skill) * 150}ms`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Internship matches */}
        <div className="space-y-2">
          <p className="text-xs font-600 tracking-widest uppercase text-muted-foreground mb-3">Top AI Matches</p>
          {internshipMatches?.map((m) => (
            <div key={`match-${m?.company}`} className="flex items-center justify-between px-3 py-2.5 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)' }}>
              <div>
                <p className="text-sm font-600 text-foreground">{m?.company}</p>
                <p className="text-xs text-muted-foreground">{m?.role}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-500 px-2 py-0.5 rounded-full" style={{ background: 'rgba(108,99,255,0.1)', color: 'var(--primary)' }}>
                  {m?.mode}
                </span>
                <span className="text-sm font-700 tabular-nums" style={{ color: m?.match >= 90 ? '#10B981' : '#6C63FF' }}>
                  {m?.match}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Floating badge */}
      <div className="absolute -top-4 -right-4 glass-card rounded-2xl px-3 py-2 animate-float" style={{ animationDelay: '1s' }}>
        <div className="flex items-center gap-2">
          <span className="text-lg">🏆</span>
          <div>
            <p className="text-xs font-700 text-foreground">New Badge!</p>
            <p className="text-xs text-muted-foreground">Code Warrior</p>
          </div>
        </div>
      </div>
      {/* Floating ATS card */}
      <div className="absolute -bottom-4 -left-4 glass-card rounded-2xl px-3 py-2 animate-float" style={{ animationDelay: '2s' }}>
        <p className="text-xs text-muted-foreground">ATS Score</p>
        <p className="text-lg font-800 tabular-nums" style={{ color: '#10B981' }}>88/100</p>
      </div>
    </div>
  );
}