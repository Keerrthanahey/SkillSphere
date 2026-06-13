'use client';
import React, { useRef, useCallback } from 'react';

const kpis = [
  {
    id: 'kpi-streak',
    label: 'Learning Streak',
    value: '14',
    unit: 'days',
    icon: '🔥',
    trend: '+3 days',
    trendUp: true,
    accent: '#F59E0B',
    bg: 'rgba(245,158,11,0.08)',
    border: 'rgba(245,158,11,0.2)',
    glow: 'rgba(245,158,11,0.5)',
  },
  {
    id: 'kpi-matches',
    label: 'Active Matches',
    value: '23',
    unit: 'internships',
    icon: '🤖',
    trend: '+5 new today',
    trendUp: true,
    accent: '#6C63FF',
    bg: 'rgba(108,99,255,0.08)',
    border: 'rgba(108,99,255,0.2)',
    glow: 'rgba(108,99,255,0.5)',
  },
  {
    id: 'kpi-ats',
    label: 'ATS Resume Score',
    value: '88',
    unit: '/ 100',
    icon: '📄',
    trend: '+12 last edit',
    trendUp: true,
    accent: '#10B981',
    bg: 'rgba(16,185,129,0.08)',
    border: 'rgba(16,185,129,0.2)',
    glow: 'rgba(16,185,129,0.5)',
  },
  {
    id: 'kpi-applications',
    label: 'Applications',
    value: '7',
    unit: 'in pipeline',
    icon: '📬',
    trend: '2 under review',
    trendUp: null,
    accent: '#00D4FF',
    bg: 'rgba(0,212,255,0.08)',
    border: 'rgba(0,212,255,0.2)',
    glow: 'rgba(0,212,255,0.5)',
  },
  {
    id: 'kpi-interview',
    label: 'Mock Interview',
    value: '63',
    unit: '/ 100',
    icon: '🎤',
    trend: '-4 vs last attempt',
    trendUp: false,
    accent: '#F43F5E',
    bg: 'rgba(244,63,94,0.08)',
    border: 'rgba(244,63,94,0.25)',
    glow: 'rgba(244,63,94,0.5)',
  },
  {
    id: 'kpi-badges',
    label: 'Badges Earned',
    value: '9',
    unit: 'of 24',
    icon: '🏆',
    trend: '1 new this week',
    trendUp: true,
    accent: '#8B5CF6',
    bg: 'rgba(139,92,246,0.08)',
    border: 'rgba(139,92,246,0.2)',
    glow: 'rgba(139,92,246,0.5)',
  },
];

function KPICard({ kpi }: { kpi: typeof kpis[0] }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const dist = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2);
    const maxDist = Math.sqrt(cx ** 2 + cy ** 2);
    const proximity = 1 - Math.min(dist / maxDist, 1);
    const glowSize = 20 + proximity * 40;
    const glowOpacity = 0.15 + proximity * 0.45;
    card.style.boxShadow = `0 0 ${glowSize}px ${kpi.glow.replace('0.5', String(glowOpacity))}, inset 0 0 ${glowSize / 2}px ${kpi.glow.replace('0.5', String(glowOpacity * 0.3))}`;
    card.style.borderColor = kpi.border.replace('0.2', String(0.2 + proximity * 0.5));
    card.style.transform = `translateY(${-proximity * 4}px)`;
  }, [kpi]);

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.boxShadow = '';
    card.style.borderColor = kpi.border;
    card.style.transform = '';
  }, [kpi]);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass-card rounded-2xl p-4 flex flex-col justify-between cursor-default"
      style={{
        background: kpi?.bg,
        borderColor: kpi?.border,
        transition: 'box-shadow 0.15s ease, border-color 0.15s ease, transform 0.2s ease',
      }}
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-xl">{kpi?.icon}</span>
        {kpi?.trendUp !== null && (
          <span className="text-xs font-500" style={{ color: kpi?.trendUp ? '#10B981' : '#F43F5E' }}>
            {kpi?.trendUp ? '↑' : '↓'}
          </span>
        )}
      </div>
      <div>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-800 tabular-nums" style={{ color: kpi?.accent }}>{kpi?.value}</span>
          <span className="text-xs text-muted-foreground">{kpi?.unit}</span>
        </div>
        <p className="text-xs font-600 text-foreground mt-0.5">{kpi?.label}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{kpi?.trend}</p>
      </div>
    </div>
  );
}

export default function KPICardsRow() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-6 gap-4 h-full">
      {kpis?.map((kpi) => (
        <KPICard key={kpi?.id} kpi={kpi} />
      ))}
    </div>
  );
}