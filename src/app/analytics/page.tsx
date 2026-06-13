'use client';
import React from 'react';
import AppLayout from '@/components/AppLayout';


const analyticsData = [
  { label: 'Readiness Score', value: 74, unit: '%', color: '#6C63FF', trend: '+4.2%', icon: '🎯' },
  { label: 'Skills Assessed', value: 5, unit: 'areas', color: '#00D4FF', trend: '+1 new', icon: '⚡' },
  { label: 'Applications Sent', value: 7, unit: 'total', color: '#10B981', trend: '+2 this week', icon: '📬' },
  { label: 'Interview Score', value: 63, unit: '/ 100', color: '#F59E0B', trend: '-4 pts', icon: '🎤' },
];

const weeklyData = [
  { day: 'Mon', coding: 75, aptitude: 60, communication: 55 },
  { day: 'Tue', coding: 78, aptitude: 65, communication: 58 },
  { day: 'Wed', coding: 80, aptitude: 68, communication: 62 },
  { day: 'Thu', coding: 79, aptitude: 70, communication: 60 },
  { day: 'Fri', coding: 82, aptitude: 71, communication: 65 },
  { day: 'Sat', coding: 81, aptitude: 72, communication: 64 },
  { day: 'Sun', coding: 84, aptitude: 73, communication: 67 },
];

const maxVal = 100;
const chartH = 120;

export default function AnalyticsPage() {
  return (
    <AppLayout activeRoute="/analytics">
      <div className="max-w-screen-2xl mx-auto space-y-5">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-800 text-foreground">Analytics</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Track your career growth and placement readiness over time</p>
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {analyticsData?.map(item => (
            <div key={item?.label} className="glass-card rounded-2xl p-5"
              style={{ borderColor: `${item?.color}30` }}>
              <div className="flex items-start justify-between mb-3">
                <span className="text-2xl">{item?.icon}</span>
                <span className="text-xs font-600" style={{ color: item?.trend?.startsWith('+') ? '#10B981' : '#F43F5E' }}>
                  {item?.trend}
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-800 tabular-nums" style={{ color: item?.color }}>{item?.value}</span>
                <span className="text-xs text-muted-foreground">{item?.unit}</span>
              </div>
              <p className="text-xs font-600 text-foreground mt-1">{item?.label}</p>
            </div>
          ))}
        </div>

        {/* Weekly Chart */}
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-700 text-foreground">Weekly Skill Progress</h3>
            <div className="flex items-center gap-4 text-xs">
              {[{ label: 'Coding', color: '#6C63FF' }, { label: 'Aptitude', color: '#00D4FF' }, { label: 'Communication', color: '#8B5CF6' }]?.map(l => (
                <span key={l?.label} className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ background: l?.color }} />
                  <span className="text-muted-foreground">{l?.label}</span>
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-end gap-3" style={{ height: `${chartH + 24}px` }}>
            {weeklyData?.map((d) => (
              <div key={d?.day} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex items-end gap-0.5" style={{ height: `${chartH}px` }}>
                  {[
                    { val: d?.coding, color: '#6C63FF' },
                    { val: d?.aptitude, color: '#00D4FF' },
                    { val: d?.communication, color: '#8B5CF6' },
                  ]?.map((bar, bi) => (
                    <div
                      key={bi}
                      className="flex-1 rounded-t-lg transition-all"
                      style={{
                        height: `${(bar?.val / maxVal) * chartH}px`,
                        background: `linear-gradient(180deg, ${bar?.color}, ${bar?.color}60)`,
                        boxShadow: `0 0 8px ${bar?.color}40`,
                      }}
                    />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">{d?.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Placement Prediction */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="glass-card rounded-2xl p-5">
            <h3 className="text-sm font-700 text-foreground mb-4">Placement Probability</h3>
            <div className="flex items-center gap-6">
              <div className="relative">
                <svg width="100" height="100" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#6C63FF" strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 38}`}
                    strokeDashoffset={`${2 * Math.PI * 38 * (1 - 0.68)}`}
                    transform="rotate(-90 50 50)"
                    style={{ filter: 'drop-shadow(0 0 6px rgba(108,99,255,0.6))' }}
                  />
                  <text x="50" y="54" textAnchor="middle" fill="#F1F5F9" fontSize="18" fontWeight="800">68%</text>
                </svg>
              </div>
              <div className="flex-1 space-y-2">
                {[
                  { label: 'Top 25 companies', prob: '42%', color: '#6C63FF' },
                  { label: 'Mid-tier startups', prob: '78%', color: '#10B981' },
                  { label: 'Remote roles', prob: '85%', color: '#00D4FF' },
                ]?.map(p => (
                  <div key={p?.label} className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{p?.label}</span>
                    <span className="text-xs font-700" style={{ color: p?.color }}>{p?.prob}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="glass-card rounded-2xl p-5">
            <h3 className="text-sm font-700 text-foreground mb-4">AI Recommendations</h3>
            <div className="space-y-3">
              {[
                { icon: '📚', text: 'Complete AWS Cloud Practitioner certification', priority: 'High' },
                { icon: '💻', text: 'Solve 10 more LeetCode medium problems', priority: 'High' },
                { icon: '🎤', text: 'Practice 2 mock interviews this week', priority: 'Medium' },
                { icon: '📄', text: 'Add Docker & CI/CD to resume skills', priority: 'Medium' },
              ]?.map((rec, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
                  <span className="text-base">{rec?.icon}</span>
                  <div className="flex-1">
                    <p className="text-xs text-foreground">{rec?.text}</p>
                  </div>
                  <span className="text-xs font-600 px-2 py-0.5 rounded-full shrink-0"
                    style={{
                      background: rec?.priority === 'High' ? 'rgba(244,63,94,0.12)' : 'rgba(245,158,11,0.12)',
                      color: rec?.priority === 'High' ? '#F43F5E' : '#F59E0B',
                    }}>
                    {rec?.priority}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}