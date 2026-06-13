'use client';
import React, { useState } from 'react';
import dynamic from 'next/dynamic';

const SkillRadarChart = dynamic(() => import('./SkillRadarChart'), { ssr: false });

// Backend integration point: fetch internship details by ID
const detailData = {
  id: 'int-razorpay-fe',
  company: 'Razorpay',
  logo: 'R',
  logoColor: '#2563EB',
  role: 'Frontend Engineer Intern',
  match: 94,
  stipend: '₹40,000/mo',
  duration: '6 months',
  mode: 'Remote',
  sector: 'Fintech',
  location: 'Bangalore (Remote)',
  deadline: 'Jun 18, 2026',
  postedDays: 2,
  applicants: 142,
  about: 'Razorpay is India\'s leading payment solutions company, trusted by 10M+ businesses. As a Frontend Intern, you\'ll work directly with our product team to build interfaces for our payment dashboard, analytics tools, and merchant onboarding flows.',
  responsibilities: [
    'Build reusable React components for Razorpay\'s payment dashboard',
    'Collaborate with designers to implement pixel-perfect UIs',
    'Write unit and integration tests using Jest and React Testing Library',
    'Participate in code reviews and architecture discussions',
    'Optimize performance for high-traffic payment flows',
  ],
  requirements: [
    'Strong proficiency in React and TypeScript',
    'Understanding of REST APIs and GraphQL',
    'Experience with state management (Redux/Zustand)',
    'Basic knowledge of Node.js',
    'Familiarity with Git and CI/CD workflows',
  ],
  skillFit: [
    { skill: 'React', studentScore: 85, required: 80, match: true },
    { skill: 'TypeScript', studentScore: 78, required: 75, match: true },
    { skill: 'Node.js', studentScore: 62, required: 60, match: true },
    { skill: 'GraphQL', studentScore: 45, required: 55, match: false },
    { skill: 'Testing', studentScore: 55, required: 50, match: true },
  ],
  recruiter: {
    name: 'Kavya Reddy',
    title: 'Engineering Recruiter',
    avatar: 'K',
  },
  perks: ['MacBook Pro', 'Health Insurance', 'PPO Opportunity', 'Mentorship', 'Team Offsites'],
};

export default function InternshipDetailPanel() {
  const [activeTab, setActiveTab] = useState<'overview' | 'skills' | 'company'>('overview');
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);

  const handleApply = () => {
    setApplying(true);
    setTimeout(() => {
      setApplying(false);
      setApplied(true);
    }, 1800);
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'skills', label: 'Skill Fit' },
    { id: 'company', label: 'Company' },
  ] as const;

  return (
    <aside
      className="w-72 xl:w-80 2xl:w-96 shrink-0 glass-card rounded-2xl overflow-hidden flex flex-col sticky top-4"
      style={{ maxHeight: 'calc(100vh - 200px)' }}
    >
      {/* Header */}
      <div className="p-5 border-b" style={{ borderColor: 'var(--border)', background: 'rgba(108,99,255,0.05)' }}>
        <div className="flex items-start gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center font-800 text-lg text-white shrink-0"
            style={{ background: detailData.logoColor }}>
            {detailData.logo}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-base font-700 text-foreground">{detailData.company}</p>
            <p className="text-sm text-muted-foreground truncate">{detailData.role}</p>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="text-xs px-2 py-0.5 rounded-full font-500"
                style={{ background: 'rgba(16,185,129,0.12)', color: '#10B981' }}>
                {detailData.mode}
              </span>
              <span className="text-xs text-muted-foreground">{detailData.sector}</span>
            </div>
          </div>
        </div>

        {/* Match score hero */}
        <div className="flex items-center justify-between p-3 rounded-xl mb-3"
          style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)' }}>
          <div>
            <p className="text-xs text-muted-foreground">AI Match Score</p>
            <p className="text-2xl font-800 tabular-nums" style={{ color: '#10B981' }}>{detailData.match}%</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Stipend</p>
            <p className="text-base font-700 text-foreground">{detailData.stipend}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Duration</p>
            <p className="text-sm font-600 text-foreground">{detailData.duration}</p>
          </div>
        </div>

        {/* Deadline warning */}
        <div className="flex items-center gap-2 p-2.5 rounded-xl"
          style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)' }}>
          <span className="text-sm">⏰</span>
          <p className="text-xs text-muted-foreground">
            Deadline: <span className="font-600" style={{ color: 'var(--amber)' }}>{detailData.deadline}</span> ·{' '}
            {detailData.applicants} applicants
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b" style={{ borderColor: 'var(--border)' }}>
        {tabs.map((tab) => (
          <button
            key={`detail-tab-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            className="flex-1 py-3 text-xs font-600 transition-all"
            style={{
              color: activeTab === tab.id ? 'var(--primary)' : 'var(--muted-foreground)',
              borderBottom: activeTab === tab.id ? '2px solid var(--primary)' : '2px solid transparent',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="flex-1 overflow-y-auto scrollbar-thin p-5 space-y-4">
        {activeTab === 'overview' && (
          <>
            <div>
              <p className="text-xs font-600 tracking-widest uppercase text-muted-foreground mb-2">About the Role</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{detailData.about}</p>
            </div>

            <div>
              <p className="text-xs font-600 tracking-widest uppercase text-muted-foreground mb-2">Responsibilities</p>
              <ul className="space-y-1.5">
                {detailData.responsibilities.map((r, i) => (
                  <li key={`resp-${i}`} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: 'var(--primary)' }} />
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-600 tracking-widest uppercase text-muted-foreground mb-2">Requirements</p>
              <ul className="space-y-1.5">
                {detailData.requirements.map((r, i) => (
                  <li key={`req-${i}`} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: 'var(--accent)' }} />
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-600 tracking-widest uppercase text-muted-foreground mb-2">Perks</p>
              <div className="flex flex-wrap gap-2">
                {detailData.perks.map((perk) => (
                  <span key={`perk-${perk}`} className="text-xs font-500 px-2.5 py-1 rounded-full"
                    style={{ background: 'rgba(0,212,255,0.08)', color: 'var(--accent)', border: '1px solid rgba(0,212,255,0.2)' }}>
                    {perk}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === 'skills' && (
          <>
            <div>
              <p className="text-xs font-600 tracking-widest uppercase text-muted-foreground mb-3">Skill Compatibility</p>
              <SkillRadarChart />
            </div>

            <div className="space-y-3">
              {detailData.skillFit.map((s) => (
                <div key={`fit-${s.skill}`}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-500 text-foreground">{s.skill}</span>
                      {!s.match && (
                        <span className="text-xs px-1.5 py-0.5 rounded font-600"
                          style={{ background: 'rgba(244,63,94,0.12)', color: '#F43F5E' }}>
                          Gap
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-muted-foreground">You: <span className="font-700 tabular-nums text-foreground">{s.studentScore}</span></span>
                      <span className="text-muted-foreground">Need: <span className="font-700 tabular-nums" style={{ color: s.match ? '#10B981' : '#F43F5E' }}>{s.required}</span></span>
                    </div>
                  </div>
                  <div className="relative h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                    <div className="absolute h-full rounded-full opacity-30"
                      style={{ width: `${s.required}%`, background: s.match ? '#10B981' : '#F43F5E' }} />
                    <div className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${s.studentScore}%`, background: s.match ? '#6C63FF' : '#F59E0B' }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 rounded-xl" style={{ background: 'rgba(108,99,255,0.08)', border: '1px solid rgba(108,99,255,0.2)' }}>
              <p className="text-xs font-700 text-foreground mb-1">🤖 AI Recommendation</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                You meet 4 of 5 skill requirements. Learning <span className="font-600 text-foreground">GraphQL basics</span> (est. 4 hours) would push your match score to <span className="font-600" style={{ color: '#10B981' }}>97%</span>.
              </p>
              <button className="mt-2 text-xs font-600 px-2.5 py-1 rounded-lg transition-all"
                style={{ background: 'rgba(108,99,255,0.15)', color: 'var(--primary)' }}>
                Start GraphQL Course →
              </button>
            </div>
          </>
        )}

        {activeTab === 'company' && (
          <>
            <div className="flex items-center gap-3 p-3 rounded-xl"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center font-800 text-white"
                style={{ background: detailData.logoColor }}>
                {detailData.logo}
              </div>
              <div>
                <p className="text-sm font-700 text-foreground">{detailData.company}</p>
                <p className="text-xs text-muted-foreground">Fintech · Series F · 3,000+ employees</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Founded', value: '2014' },
                { label: 'HQ', value: 'Bangalore' },
                { label: 'Funding', value: '$741M' },
                { label: 'Glassdoor', value: '4.4 ★' },
              ].map((item) => (
                <div key={`company-${item.label}`} className="p-2.5 rounded-xl text-center"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
                  <p className="text-base font-700 text-foreground">{item.value}</p>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                </div>
              ))}
            </div>

            <div>
              <p className="text-xs font-600 tracking-widest uppercase text-muted-foreground mb-2">Your Recruiter</p>
              <div className="flex items-center gap-3 p-3 rounded-xl"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
                <div className="w-9 h-9 rounded-full flex items-center justify-center font-700 text-white text-sm"
                  style={{ background: 'linear-gradient(135deg, var(--primary), var(--purple))' }}>
                  {detailData.recruiter.avatar}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-600 text-foreground">{detailData.recruiter.name}</p>
                  <p className="text-xs text-muted-foreground">{detailData.recruiter.title}</p>
                </div>
                <button className="text-xs font-600 px-2.5 py-1.5 rounded-lg transition-all hover:opacity-80"
                  style={{ background: 'rgba(108,99,255,0.1)', color: 'var(--primary)', border: '1px solid rgba(108,99,255,0.2)' }}>
                  Message
                </button>
              </div>
            </div>

            <div>
              <p className="text-xs font-600 tracking-widest uppercase text-muted-foreground mb-2">Alumni at Razorpay</p>
              <div className="space-y-2">
                {[
                  { name: 'Ananya Krishnan', role: 'SDE-2', college: 'IIT Bombay', year: '2023' },
                  { name: 'Vikram Nair', role: 'SDE-1', college: 'NIT Trichy', year: '2024' },
                ].map((alum) => (
                  <div key={`alum-${alum.name}`} className="flex items-center gap-2.5 p-2.5 rounded-xl"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-700 text-white"
                      style={{ background: 'var(--primary)' }}>
                      {alum.name[0]}
                    </div>
                    <div>
                      <p className="text-xs font-600 text-foreground">{alum.name}</p>
                      <p className="text-xs text-muted-foreground">{alum.role} · {alum.college} · {alum.year}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Apply footer */}
      <div className="p-4 border-t" style={{ borderColor: 'var(--border)' }}>
        {applied ? (
          <div className="w-full py-3 rounded-xl text-center font-600 text-sm"
            style={{ background: 'rgba(16,185,129,0.12)', color: '#10B981', border: '1px solid rgba(16,185,129,0.3)' }}>
            ✓ Application Submitted!
          </div>
        ) : (
          <button
            onClick={handleApply}
            disabled={applying}
            className="w-full py-3 rounded-xl font-700 text-white text-sm transition-all flex items-center justify-center gap-2"
            style={{
              background: applying ? 'rgba(108,99,255,0.5)' : 'linear-gradient(135deg, #6C63FF, #8B5CF6)',
              cursor: applying ? 'not-allowed' : 'pointer',
            }}
          >
            {applying ? (
              <>
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.4 0 0 5.4 0 12h4z" />
                </svg>
                Submitting...
              </>
            ) : (
              <>
                Apply with SkillSphere Profile
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M3 7h8M9 4l3 3-3 3" />
                </svg>
              </>
            )}
          </button>
        )}
        <p className="text-xs text-muted-foreground text-center mt-2">
          Your AI-optimized resume will be auto-attached
        </p>
      </div>
    </aside>
  );
}