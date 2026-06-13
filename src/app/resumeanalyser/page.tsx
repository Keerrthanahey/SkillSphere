'use client';
import React, { useState, useRef, useCallback } from 'react';
import AppLayout from '@/components/AppLayout';

// ─── Types ────────────────────────────────────────────────────────────────────
interface KeywordItem {
  word: string;
  found: boolean;
  importance: 'high' | 'medium' | 'low';
}

interface SuggestionItem {
  id: string;
  category: string;
  issue: string;
  fix: string;
  impact: 'high' | 'medium' | 'low';
  icon: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const atsScore = 84;
const recruiterScore = 78;
const keywordDensity = 72;
const formattingScore = 91;

const keywords: KeywordItem[] = [
  { word: 'React', found: true, importance: 'high' },
  { word: 'TypeScript', found: true, importance: 'high' },
  { word: 'Node.js', found: true, importance: 'high' },
  { word: 'REST API', found: true, importance: 'high' },
  { word: 'AWS', found: false, importance: 'high' },
  { word: 'Docker', found: false, importance: 'high' },
  { word: 'CI/CD', found: false, importance: 'medium' },
  { word: 'Agile', found: true, importance: 'medium' },
  { word: 'SQL', found: true, importance: 'medium' },
  { word: 'GraphQL', found: false, importance: 'medium' },
  { word: 'Python', found: true, importance: 'medium' },
  { word: 'Microservices', found: false, importance: 'low' },
  { word: 'Kubernetes', found: false, importance: 'low' },
  { word: 'Redis', found: false, importance: 'low' },
  { word: 'Git', found: true, importance: 'low' },
];

const suggestions: SuggestionItem[] = [
  {
    id: 'sug-1',
    category: 'Keywords',
    issue: 'Missing high-impact keywords: AWS, Docker, CI/CD',
    fix: 'Add cloud and DevOps skills to your skills section or project descriptions.',
    impact: 'high',
    icon: '🔑',
  },
  {
    id: 'sug-2',
    category: 'Summary',
    issue: 'Professional summary is too generic',
    fix: 'Quantify achievements: "Built React app serving 10K+ users" instead of "Built web apps".',
    impact: 'high',
    icon: '✍️',
  },
  {
    id: 'sug-3',
    category: 'Experience',
    issue: 'Action verbs are weak in 3 bullet points',
    fix: 'Replace "worked on" with "engineered", "architected", or "optimized".',
    impact: 'medium',
    icon: '💪',
  },
  {
    id: 'sug-4',
    category: 'Formatting',
    issue: 'Contact section missing LinkedIn URL',
    fix: 'Add your LinkedIn profile URL to the header contact section.',
    impact: 'medium',
    icon: '🔗',
  },
  {
    id: 'sug-5',
    category: 'Length',
    issue: 'Resume is 2 pages — ATS prefers 1 page for students',
    fix: 'Trim older or less relevant experiences to fit within one page.',
    impact: 'low',
    icon: '📏',
  },
  {
    id: 'sug-6',
    category: 'Projects',
    issue: 'Project descriptions lack metrics',
    fix: 'Add numbers: "Reduced load time by 40%", "Handled 500 concurrent users".',
    impact: 'medium',
    icon: '📊',
  },
];

const templates = [
  { id: 'tpl-1', name: 'Modern Tech', preview: '🖥️', color: '#6C63FF', desc: 'Clean, ATS-optimized for SWE roles', ats: 96 },
  { id: 'tpl-2', name: 'Minimal Pro', preview: '📄', color: '#00D4FF', desc: 'Minimalist design, maximum readability', ats: 94 },
  { id: 'tpl-3', name: 'Creative Edge', preview: '🎨', color: '#8B5CF6', desc: 'Bold layout for design & product roles', ats: 88 },
  { id: 'tpl-4', name: 'Executive', preview: '💼', color: '#10B981', desc: 'Professional tone for senior positions', ats: 97 },
  { id: 'tpl-5', name: 'Startup Ready', preview: '🚀', color: '#F59E0B', desc: 'Dynamic format for startup applications', ats: 91 },
  { id: 'tpl-6', name: 'Data Focused', preview: '📈', color: '#F43F5E', desc: 'Metrics-first layout for data roles', ats: 93 },
];

// ─── Sub-components ───────────────────────────────────────────────────────────
function ScoreRing({ score, label, color, size = 100 }: { score: number; label: string; color: string; size?: number }) {
  const r = size * 0.38;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  return (
    <div className="flex flex-col items-center gap-1">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <linearGradient id={`ring-grad-${label}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={color} />
            <stop offset="100%" stopColor={color + '99'} />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={size * 0.08} />
        <circle
          cx={size / 2} cy={size / 2} r={r}
          fill="none"
          stroke={`url(#ring-grad-${label})`}
          strokeWidth={size * 0.08}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ filter: `drop-shadow(0 0 6px ${color}80)` }}
        />
        <text x={size / 2} y={size / 2 + 5} textAnchor="middle" fill="#F1F5F9" fontSize={size * 0.2} fontWeight="800">{score}</text>
      </svg>
      <span className="text-xs text-muted-foreground font-500">{label}</span>
    </div>
  );
}

function ImpactBadge({ impact }: { impact: 'high' | 'medium' | 'low' }) {
  const map = {
    high: { bg: 'rgba(244,63,94,0.12)', color: '#F43F5E', label: 'High Impact' },
    medium: { bg: 'rgba(245,158,11,0.12)', color: '#F59E0B', label: 'Medium' },
    low: { bg: 'rgba(100,116,139,0.12)', color: '#64748B', label: 'Low' },
  };
  const s = map[impact];
  return (
    <span className="text-xs font-600 px-2 py-0.5 rounded-full" style={{ background: s.bg, color: s.color }}>
      {s.label}
    </span>
  );
}

function TemplateCard({ tpl, selected, onSelect }: { tpl: typeof templates[0]; selected: boolean; onSelect: () => void }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const gradRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    const grad = gradRef.current;
    if (!card || !grad) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rx = ((y - cy) / cy) * -6;
    const ry = ((x - cx) / cx) * 6;
    card.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(4px)`;
    grad.style.opacity = '1';
    grad.style.background = `radial-gradient(200px circle at ${x}px ${y}px, ${tpl.color}25, transparent 70%)`;
  }, [tpl.color]);

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    const grad = gradRef.current;
    if (card) card.style.transform = '';
    if (grad) grad.style.opacity = '0';
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onSelect}
      className="glass-card rounded-2xl p-4 cursor-pointer relative overflow-hidden"
      style={{
        transition: 'transform 0.15s ease, border-color 0.2s ease, box-shadow 0.2s ease',
        borderColor: selected ? tpl.color : undefined,
        boxShadow: selected ? `0 0 20px ${tpl.color}30` : undefined,
        transformStyle: 'preserve-3d',
      }}
    >
      <div ref={gradRef} className="absolute inset-0 pointer-events-none rounded-2xl" style={{ opacity: 0, transition: 'opacity 0.2s ease' }} />
      <div className="relative z-10">
        <div className="w-full h-24 rounded-xl mb-3 flex items-center justify-center text-4xl"
          style={{ background: `linear-gradient(135deg, ${tpl.color}20, ${tpl.color}08)`, border: `1px solid ${tpl.color}25` }}>
          {tpl.preview}
        </div>
        <p className="text-sm font-700 text-foreground">{tpl.name}</p>
        <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{tpl.desc}</p>
        <div className="flex items-center justify-between mt-3">
          <span className="text-xs font-600 px-2 py-0.5 rounded-full" style={{ background: 'rgba(16,185,129,0.12)', color: '#10B981' }}>
            ATS {tpl.ats}%
          </span>
          {selected && (
            <span className="text-xs font-600 px-2 py-0.5 rounded-full" style={{ background: `${tpl.color}20`, color: tpl.color }}>
              ✓ Selected
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
type TabType = 'analysis' | 'keywords' | 'suggestions' | 'builder';

export default function ResumeAnalyzerPage() {
  const [activeTab, setActiveTab] = useState<TabType>('analysis');
  const [uploaded, setUploaded] = useState(true); // default: show analysis
  const [selectedTemplate, setSelectedTemplate] = useState('tpl-1');
  const [isDragging, setIsDragging] = useState(false);

  const tabs: { id: TabType; label: string; icon: string }[] = [
    { id: 'analysis', label: 'ATS Analysis', icon: '📊' },
    { id: 'keywords', label: 'Keywords', icon: '🔑' },
    { id: 'suggestions', label: 'Suggestions', icon: '💡' },
    { id: 'builder', label: 'AI Builder', icon: '🤖' },
  ];

  const foundKeywords = keywords.filter(k => k.found).length;
  const missingHigh = keywords.filter(k => !k.found && k.importance === 'high').length;

  return (
    <AppLayout activeRoute="/resume-analyzer">
      <div className="max-w-screen-2xl mx-auto space-y-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-800 text-foreground">Resume Analyzer</h1>
            <p className="text-sm text-muted-foreground mt-0.5">AI-powered ATS optimization & resume builder</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-600 transition-all active:scale-95"
              style={{ background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.3)', color: 'var(--primary)' }}
            >
              <span>📤</span> Upload New
            </button>
            <button
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-600 transition-all active:scale-95"
              style={{ background: 'linear-gradient(135deg, #6C63FF, #8B5CF6)', color: 'white' }}
            >
              <span>📥</span> Export PDF
            </button>
          </div>
        </div>

        {!uploaded ? (
          /* Upload Zone */
          <div
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => { e.preventDefault(); setIsDragging(false); setUploaded(true); }}
            onClick={() => setUploaded(true)}
            className="glass-card rounded-2xl p-16 flex flex-col items-center justify-center cursor-pointer transition-all"
            style={{
              borderColor: isDragging ? 'var(--primary)' : undefined,
              boxShadow: isDragging ? '0 0 30px rgba(108,99,255,0.3)' : undefined,
              background: isDragging ? 'rgba(108,99,255,0.05)' : undefined,
            }}
          >
            <div className="text-6xl mb-4">📄</div>
            <p className="text-lg font-700 text-foreground mb-2">Drop your resume here</p>
            <p className="text-sm text-muted-foreground mb-6">Supports PDF, DOCX, DOC — max 5MB</p>
            <button className="px-6 py-3 rounded-xl text-sm font-600 btn-primary text-white">
              Browse Files
            </button>
          </div>
        ) : (
          <>
            {/* Score Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
              {/* Main ATS Score */}
              <div className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center glow-primary lg:col-span-1">
                <p className="text-xs font-600 tracking-widest uppercase text-muted-foreground mb-4">ATS Score</p>
                <ScoreRing score={atsScore} label="" color="#6C63FF" size={120} />
                <div className="mt-3 text-center">
                  <p className="text-sm font-700 text-foreground">Good Standing</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Top 30% of applicants</p>
                </div>
                <div className="mt-4 w-full grid grid-cols-3 gap-2">
                  {[
                    { label: 'Recruiter', score: recruiterScore, color: '#00D4FF' },
                    { label: 'Keywords', score: keywordDensity, color: '#8B5CF6' },
                    { label: 'Format', score: formattingScore, color: '#10B981' },
                  ].map(s => (
                    <div key={s.label} className="text-center">
                      <p className="text-lg font-800 tabular-nums" style={{ color: s.color }}>{s.score}</p>
                      <p className="text-xs text-muted-foreground">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Score breakdown bars */}
              <div className="glass-card rounded-2xl p-5 lg:col-span-3">
                <h3 className="text-sm font-700 text-foreground mb-4">Score Breakdown</h3>
                <div className="space-y-4">
                  {[
                    { label: 'ATS Compatibility', score: atsScore, color: '#6C63FF', desc: 'Passes major ATS systems' },
                    { label: 'Recruiter Visibility', score: recruiterScore, color: '#00D4FF', desc: 'Likely to be shortlisted' },
                    { label: 'Keyword Density', score: keywordDensity, color: '#8B5CF6', desc: '11/15 target keywords found' },
                    { label: 'Formatting Quality', score: formattingScore, color: '#10B981', desc: 'Clean, parseable structure' },
                    { label: 'Content Strength', score: 69, color: '#F59E0B', desc: 'Needs stronger action verbs' },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex items-center justify-between mb-1.5">
                        <div>
                          <span className="text-sm font-600 text-foreground">{item.label}</span>
                          <span className="text-xs text-muted-foreground ml-2">{item.desc}</span>
                        </div>
                        <span className="text-sm font-700 tabular-nums" style={{ color: item.color }}>{item.score}</span>
                      </div>
                      <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${item.score}%`, background: item.color, boxShadow: `0 0 8px ${item.color}60` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 p-1 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)' }}>
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-600 transition-all"
                  style={{
                    background: activeTab === tab.id ? 'linear-gradient(135deg, rgba(108,99,255,0.3), rgba(0,212,255,0.15))' : 'transparent',
                    color: activeTab === tab.id ? 'var(--foreground)' : 'var(--muted-foreground)',
                    border: activeTab === tab.id ? '1px solid rgba(108,99,255,0.3)' : '1px solid transparent',
                  }}
                >
                  <span>{tab.icon}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === 'analysis' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* AI Summary */}
                <div className="glass-card rounded-2xl p-5 lg:col-span-2">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-lg">🤖</span>
                    <h3 className="text-sm font-700 text-foreground">AI Resume Summary</h3>
                    <span className="text-xs px-2 py-0.5 rounded-full font-600 ml-auto"
                      style={{ background: 'rgba(108,99,255,0.12)', color: 'var(--primary)' }}>
                      AI Generated
                    </span>
                  </div>
                  <div className="p-4 rounded-xl mb-4" style={{ background: 'rgba(108,99,255,0.06)', border: '1px solid rgba(108,99,255,0.15)' }}>
                    <p className="text-sm text-foreground leading-relaxed">
                      "Results-driven Computer Science student at IIT Bombay with hands-on experience in full-stack development using React, TypeScript, and Node.js. Demonstrated ability to build scalable web applications with 3 production projects. Seeking a challenging internship to apply technical skills in a high-growth environment."
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: 'Experience Level', value: 'Student / Entry', icon: '🎓' },
                      { label: 'Primary Role', value: 'Full Stack Dev', icon: '💻' },
                      { label: 'Top Skill', value: 'React + TypeScript', icon: '⚡' },
                      { label: 'Resume Length', value: '2 pages (trim)', icon: '📏' },
                    ].map(item => (
                      <div key={item.label} className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-base">{item.icon}</span>
                          <span className="text-xs text-muted-foreground">{item.label}</span>
                        </div>
                        <p className="text-sm font-600 text-foreground">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="space-y-4">
                  <div className="glass-card rounded-2xl p-5">
                    <h3 className="text-sm font-700 text-foreground mb-4">Quick Stats</h3>
                    <div className="space-y-3">
                      {[
                        { label: 'Keywords Found', value: `${foundKeywords}/${keywords.length}`, color: '#10B981' },
                        { label: 'Missing High-Priority', value: `${missingHigh} keywords`, color: '#F43F5E' },
                        { label: 'Action Verbs', value: '14 detected', color: '#6C63FF' },
                        { label: 'Quantified Results', value: '3 of 8 bullets', color: '#F59E0B' },
                        { label: 'Sections Complete', value: '6 / 8', color: '#00D4FF' },
                      ].map(stat => (
                        <div key={stat.label} className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">{stat.label}</span>
                          <span className="text-xs font-700 tabular-nums" style={{ color: stat.color }}>{stat.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="glass-card rounded-2xl p-4" style={{ background: 'rgba(16,185,129,0.06)', borderColor: 'rgba(16,185,129,0.2)' }}>
                    <p className="text-xs font-700 text-emerald-400 mb-1" style={{ color: '#10B981' }}>✅ Strengths</p>
                    <ul className="space-y-1">
                      {['Clean formatting', 'Strong tech stack', 'Good project count', 'Relevant education'].map(s => (
                        <li key={s} className="text-xs text-muted-foreground flex items-center gap-1.5">
                          <span style={{ color: '#10B981' }}>•</span> {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'keywords' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="glass-card rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-700 text-foreground">Keyword Analysis</h3>
                    <span className="text-xs text-muted-foreground">{foundKeywords}/{keywords.length} found</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {keywords.map(kw => (
                      <div
                        key={kw.word}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-600"
                        style={{
                          background: kw.found
                            ? kw.importance === 'high' ? 'rgba(16,185,129,0.15)' : 'rgba(108,99,255,0.12)'
                            : 'rgba(244,63,94,0.1)',
                          color: kw.found
                            ? kw.importance === 'high' ? '#10B981' : '#6C63FF' :'#F43F5E',
                          border: `1px solid ${kw.found ? (kw.importance === 'high' ? 'rgba(16,185,129,0.25)' : 'rgba(108,99,255,0.2)') : 'rgba(244,63,94,0.2)'}`,
                        }}
                      >
                        <span>{kw.found ? '✓' : '✗'}</span>
                        {kw.word}
                        {kw.importance === 'high' && <span className="opacity-60">★</span>}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><span style={{ color: '#10B981' }}>✓</span> Found</span>
                    <span className="flex items-center gap-1"><span style={{ color: '#F43F5E' }}>✗</span> Missing</span>
                    <span className="flex items-center gap-1"><span style={{ color: '#F59E0B' }}>★</span> High priority</span>
                  </div>
                </div>
                <div className="glass-card rounded-2xl p-5">
                  <h3 className="text-sm font-700 text-foreground mb-4">Missing Keywords to Add</h3>
                  <div className="space-y-3">
                    {keywords.filter(k => !k.found).map(kw => (
                      <div key={kw.word} className="flex items-center justify-between p-3 rounded-xl"
                        style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
                        <div>
                          <p className="text-sm font-600 text-foreground">{kw.word}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {kw.importance === 'high' ? 'Critical for ATS matching' : kw.importance === 'medium' ? 'Improves match score' : 'Nice to have'}
                          </p>
                        </div>
                        <ImpactBadge impact={kw.importance} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'suggestions' && (
              <div className="space-y-3">
                <div className="flex items-center gap-3 mb-2">
                  <p className="text-sm text-muted-foreground">{suggestions.length} improvement suggestions found</p>
                  <span className="text-xs px-2 py-0.5 rounded-full font-600" style={{ background: 'rgba(244,63,94,0.12)', color: '#F43F5E' }}>
                    {suggestions.filter(s => s.impact === 'high').length} high priority
                  </span>
                </div>
                {suggestions.map((sug, i) => (
                  <div
                    key={sug.id}
                    className="glass-card rounded-2xl p-5 transition-all hover:border-primary/30"
                    style={{ animationDelay: `${i * 60}ms` }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0"
                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)' }}>
                        {sug.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span className="text-xs font-600 px-2 py-0.5 rounded-full"
                            style={{ background: 'rgba(108,99,255,0.12)', color: 'var(--primary)' }}>
                            {sug.category}
                          </span>
                          <ImpactBadge impact={sug.impact} />
                        </div>
                        <p className="text-sm font-600 text-foreground mb-1">{sug.issue}</p>
                        <p className="text-xs text-muted-foreground leading-relaxed">{sug.fix}</p>
                      </div>
                      <button className="shrink-0 text-xs font-600 px-3 py-1.5 rounded-xl transition-all active:scale-95"
                        style={{ background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.2)', color: 'var(--primary)' }}>
                        Apply Fix
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'builder' && (
              <div className="space-y-5">
                <div className="glass-card rounded-2xl p-5">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">🤖</span>
                    <h3 className="text-sm font-700 text-foreground">AI Resume Builder</h3>
                    <span className="text-xs px-2 py-0.5 rounded-full font-600 ml-auto"
                      style={{ background: 'rgba(16,185,129,0.12)', color: '#10B981' }}>
                      One-click optimize
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-5">Choose a template, customize your content, and export a polished PDF.</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                    {templates.map(tpl => (
                      <TemplateCard
                        key={tpl.id}
                        tpl={tpl}
                        selected={selectedTemplate === tpl.id}
                        onSelect={() => setSelectedTemplate(tpl.id)}
                      />
                    ))}
                  </div>
                </div>

                {/* Builder actions */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { icon: '⚡', label: 'One-Click Optimize', desc: 'AI rewrites your resume with the selected template', color: '#6C63FF', action: 'Optimize Now' },
                    { icon: '🔗', label: 'Public Share Link', desc: 'Generate a shareable link for recruiters', color: '#00D4FF', action: 'Generate Link' },
                    { icon: '📥', label: 'Export PDF', desc: 'Download your optimized resume as PDF', color: '#10B981', action: 'Download PDF' },
                  ].map(item => (
                    <div key={item.label} className="glass-card rounded-2xl p-5 flex flex-col gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                        style={{ background: `${item.color}18`, border: `1px solid ${item.color}30` }}>
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-sm font-700 text-foreground">{item.label}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                      </div>
                      <button
                        className="mt-auto py-2.5 rounded-xl text-sm font-600 transition-all active:scale-95"
                        style={{
                          background: `linear-gradient(135deg, ${item.color}30, ${item.color}15)`,
                          border: `1px solid ${item.color}40`,
                          color: item.color,
                        }}
                      >
                        {item.action}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </AppLayout>
  );
}
