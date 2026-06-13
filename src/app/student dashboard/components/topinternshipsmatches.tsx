import React from 'react';
import Link from 'next/link';

const matches = [
  {
    id: 'match-razorpay',
    company: 'Razorpay',
    logo: 'R',
    logoColor: '#2563EB',
    role: 'Frontend Engineer Intern',
    match: 94,
    stipend: '₹40,000/mo',
    duration: '6 months',
    mode: 'Remote',
    modeColor: '#10B981',
    skills: ['React', 'TypeScript', 'Node.js'],
    deadline: '18 Jun 2026',
    status: 'New',
    statusColor: '#6C63FF',
  },
  {
    id: 'match-groww',
    company: 'Groww',
    logo: 'G',
    logoColor: '#10B981',
    role: 'Data Analyst Intern',
    match: 87,
    stipend: '₹30,000/mo',
    duration: '3 months',
    mode: 'Hybrid',
    modeColor: '#F59E0B',
    skills: ['Python', 'SQL', 'Tableau'],
    deadline: '22 Jun 2026',
    status: 'Recommended',
    statusColor: '#00D4FF',
  },
  {
    id: 'match-cred',
    company: 'CRED',
    logo: 'C',
    logoColor: '#8B5CF6',
    role: 'Product Design Intern',
    match: 81,
    stipend: '₹35,000/mo',
    duration: '4 months',
    mode: 'Onsite · Bangalore',
    modeColor: '#6C63FF',
    skills: ['Figma', 'User Research', 'Prototyping'],
    deadline: '25 Jun 2026',
    status: 'Applied',
    statusColor: '#F59E0B',
  },
  {
    id: 'match-zepto',
    company: 'Zepto',
    logo: 'Z',
    logoColor: '#F43F5E',
    role: 'Backend Engineer Intern',
    match: 76,
    stipend: '₹45,000/mo',
    duration: '6 months',
    mode: 'Hybrid · Mumbai',
    modeColor: '#F59E0B',
    skills: ['Go', 'PostgreSQL', 'Redis'],
    deadline: '30 Jun 2026',
    status: 'New',
    statusColor: '#6C63FF',
  },
];

function MatchRing({ pct }: { pct: number }) {
  const r = 18;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  const color = pct >= 90 ? '#10B981' : pct >= 80 ? '#6C63FF' : '#F59E0B';
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" className="shrink-0">
      <circle cx="22" cy="22" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4" />
      <circle
        cx="22" cy="22" r={r}
        fill="none"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        transform="rotate(-90 22 22)"
        style={{ filter: `drop-shadow(0 0 4px ${color}60)` }}
      />
      <text x="22" y="26" textAnchor="middle" fill={color} fontSize="9" fontWeight="800" fontFamily="var(--font-plus-jakarta-sans)">
        {pct}%
      </text>
    </svg>
  );
}

export default function TopInternshipMatches() {
  return (
    <div className="glass-card rounded-2xl p-5 h-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base font-700 text-foreground">AI Internship Matches</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Ranked by compatibility · 23 total matches</p>
        </div>
        <Link
          href="/ai-internship-matching-screen"
          className="text-xs font-600 px-3 py-1.5 rounded-xl transition-all hover:opacity-80 inline-flex items-center gap-1"
          style={{ background: 'rgba(108,99,255,0.1)', color: 'var(--primary)', border: '1px solid rgba(108,99,255,0.2)' }}
        >
          View All
          <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M2 6h8M8 3l3 3-3 3" />
          </svg>
        </Link>
      </div>

      <div className="space-y-3">
        {matches.map((m) => (
          <div
            key={m.id}
            className="flex items-center gap-3 p-3 rounded-xl transition-all hover:bg-white/5 cursor-pointer group"
            style={{ border: '1px solid var(--border)' }}
          >
            {/* Logo */}
            <div className="w-9 h-9 rounded-xl flex items-center justify-center font-800 text-sm text-white shrink-0"
              style={{ background: m.logoColor }}>
              {m.logo}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <p className="text-sm font-700 text-foreground truncate">{m.company}</p>
                <span className="text-xs font-500 px-1.5 py-0.5 rounded shrink-0"
                  style={{ background: `${m.statusColor}15`, color: m.statusColor }}>
                  {m.status}
                </span>
              </div>
              <p className="text-xs text-muted-foreground truncate">{m.role}</p>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <span className="text-xs font-600 text-foreground">{m.stipend}</span>
                <span className="text-xs text-muted-foreground">·</span>
                <span className="text-xs text-muted-foreground">{m.duration}</span>
                <span className="text-xs text-muted-foreground">·</span>
                <span className="text-xs font-500" style={{ color: m.modeColor }}>{m.mode}</span>
              </div>
            </div>

            {/* Match ring */}
            <MatchRing pct={m.match} />

            {/* Apply btn (hover) */}
            <button className="opacity-0 group-hover:opacity-100 transition-all btn-primary px-3 py-1.5 rounded-lg text-xs font-600 text-white shrink-0">
              Apply
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}