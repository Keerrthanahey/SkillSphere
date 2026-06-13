'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';

type TabType = 'applications' | 'pipeline' | 'offers';

interface Application {
  id: string;
  company: string;
  role: string;
  appliedDate: string;
  status: 'selected' | 'rejected' | 'under-review' | 'interview-scheduled' | 'offer';
  stipend: string;
  location: string;
  logo: string;
  stage: string;
  nextStep?: string;
  feedback?: string;
}

const applications: Application[] = [
  {
    id: '1',
    company: 'Razorpay',
    role: 'Frontend Engineer Intern',
    appliedDate: 'Jun 1, 2026',
    status: 'interview-scheduled',
    stipend: '₹50K/mo',
    location: 'Bangalore · Remote',
    logo: '💳',
    stage: 'Technical Round 2',
    nextStep: 'Interview on Jun 18, 2026 at 11:00 AM',
  },
  {
    id: '2',
    company: 'Swiggy',
    role: 'Backend Developer Intern',
    appliedDate: 'May 28, 2026',
    status: 'selected',
    stipend: '₹45K/mo',
    location: 'Bangalore · Hybrid',
    logo: '🍔',
    stage: 'Offer Extended',
    nextStep: 'Accept by Jun 20, 2026',
  },
  {
    id: '3',
    company: 'CRED',
    role: 'Product Design Intern',
    appliedDate: 'May 20, 2026',
    status: 'under-review',
    stipend: '₹40K/mo',
    location: 'Bangalore · Onsite',
    logo: '💎',
    stage: 'Application Review',
    nextStep: 'Expected response by Jun 25',
  },
  {
    id: '4',
    company: 'Meesho',
    role: 'Data Analyst Intern',
    appliedDate: 'May 15, 2026',
    status: 'rejected',
    stipend: '₹35K/mo',
    location: 'Remote',
    logo: '🛍️',
    stage: 'Rejected after Round 1',
    feedback: 'Strong profile but role required more SQL experience.',
  },
  {
    id: '5',
    company: 'PhonePe',
    role: 'ML Engineer Intern',
    appliedDate: 'May 10, 2026',
    status: 'offer',
    stipend: '₹55K/mo',
    location: 'Pune · Hybrid',
    logo: '📱',
    stage: 'Offer Accepted',
    nextStep: 'Joining: Jul 1, 2026',
  },
  {
    id: '6',
    company: 'Zepto',
    role: 'Full Stack Intern',
    appliedDate: 'Jun 5, 2026',
    status: 'under-review',
    stipend: '₹42K/mo',
    location: 'Mumbai · Remote',
    logo: '⚡',
    stage: 'Resume Screening',
  },
];

const statusConfig: Record<Application['status'], { label: string; color: string; bg: string; icon: string }> = {
  selected: { label: 'Selected', color: '#10B981', bg: 'rgba(16,185,129,0.12)', icon: '✅' },
  rejected: { label: 'Rejected', color: 'var(--rose)', bg: 'rgba(244,63,94,0.12)', icon: '❌' },
  'under-review': { label: 'Under Review', color: 'var(--amber)', bg: 'rgba(245,158,11,0.12)', icon: '🔍' },
  'interview-scheduled': { label: 'Interview Scheduled', color: 'var(--accent)', bg: 'rgba(0,212,255,0.12)', icon: '📅' },
  offer: { label: 'Offer Accepted', color: 'var(--purple)', bg: 'rgba(139,92,246,0.12)', icon: '🎉' },
};

const pipelineStages = [
  { label: 'Applied', count: 6, color: 'var(--muted-foreground)' },
  { label: 'Screening', count: 4, color: 'var(--amber)' },
  { label: 'Interview', count: 2, color: 'var(--accent)' },
  { label: 'Selected', count: 2, color: '#10B981' },
  { label: 'Offer', count: 1, color: 'var(--purple)' },
];

export default function RecruiterPortalPage() {
  const [activeTab, setActiveTab] = useState<TabType>('applications');
  const [filterStatus, setFilterStatus] = useState<Application['status'] | 'all'>('all');

  const filtered = filterStatus === 'all' ? applications : applications.filter(a => a.status === filterStatus);

  const stats = {
    total: applications.length,
    selected: applications.filter(a => a.status === 'selected' || a.status === 'offer').length,
    interviews: applications.filter(a => a.status === 'interview-scheduled').length,
    rejected: applications.filter(a => a.status === 'rejected').length,
  };

  return (
    <AppLayout activeRoute="/recruiter-portal">
      <div className="max-w-screen-xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-800 text-foreground">Recruiter Portal</h1>
            <p className="text-muted-foreground mt-1 text-sm sm:text-base">
              Track your internship applications and hiring pipeline status.
            </p>
          </div>
          <button className="btn-primary px-5 py-2.5 rounded-xl text-sm font-600 text-white self-start sm:self-auto active:scale-95">
            + Apply to New Internship
          </button>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {[
            { label: 'Total Applied', value: stats.total, icon: '📋', color: 'var(--primary)' },
            { label: 'Selected / Offer', value: stats.selected, icon: '🎉', color: '#10B981' },
            { label: 'Interviews', value: stats.interviews, icon: '📅', color: 'var(--accent)' },
            { label: 'Rejected', value: stats.rejected, icon: '❌', color: 'var(--rose)' },
          ].map((stat, i) => (
            <div key={`stat-${i}`} className="glass-card rounded-2xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xl">{stat.icon}</span>
                <span className="text-2xl font-800 tabular-nums" style={{ color: stat.color }}>{stat.value}</span>
              </div>
              <p className="text-xs text-muted-foreground font-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b" style={{ borderColor: 'var(--border)' }}>
          {([
            { id: 'applications', label: 'My Applications' },
            { id: 'pipeline', label: 'Hiring Pipeline' },
            { id: 'offers', label: 'Offers & Decisions' },
          ] as { id: TabType; label: string }[]).map((tab) => (
            <button
              key={`tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className="px-4 py-2.5 text-sm font-600 transition-all border-b-2 -mb-px"
              style={{
                color: activeTab === tab.id ? 'var(--primary)' : 'var(--muted-foreground)',
                borderColor: activeTab === tab.id ? 'var(--primary)' : 'transparent',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Applications tab */}
        {activeTab === 'applications' && (
          <div className="space-y-4">
            {/* Filter chips */}
            <div className="flex flex-wrap gap-2">
              {(['all', 'under-review', 'interview-scheduled', 'selected', 'offer', 'rejected'] as const).map((s) => (
                <button
                  key={`filter-${s}`}
                  onClick={() => setFilterStatus(s)}
                  className="px-3 py-1.5 rounded-xl text-xs font-600 transition-all active:scale-95"
                  style={{
                    background: filterStatus === s ? 'var(--primary)' : 'rgba(255,255,255,0.04)',
                    color: filterStatus === s ? 'white' : 'var(--muted-foreground)',
                    border: `1px solid ${filterStatus === s ? 'var(--primary)' : 'var(--border)'}`,
                  }}
                >
                  {s === 'all' ? 'All' : statusConfig[s].label}
                </button>
              ))}
            </div>

            {/* Application cards */}
            <div className="space-y-3">
              {filtered.map((app) => {
                const cfg = statusConfig[app.status];
                return (
                  <div key={`app-${app.id}`} className="glass-card rounded-2xl p-4 sm:p-5 transition-all hover:border-primary/30">
                    <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                      {/* Logo + info */}
                      <div className="flex items-start gap-3 flex-1">
                        <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid var(--border)' }}>
                          {app.logo}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-0.5">
                            <h3 className="text-sm font-700 text-foreground">{app.company}</h3>
                            <span
                              className="text-xs font-600 px-2 py-0.5 rounded-full"
                              style={{ background: cfg.bg, color: cfg.color }}
                            >
                              {cfg.icon} {cfg.label}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground">{app.role}</p>
                          <div className="flex flex-wrap gap-3 mt-2 text-xs text-muted-foreground">
                            <span>💰 {app.stipend}</span>
                            <span>📍 {app.location}</span>
                            <span>📅 Applied {app.appliedDate}</span>
                          </div>
                        </div>
                      </div>

                      {/* Stage info */}
                      <div className="sm:text-right sm:shrink-0 sm:max-w-xs">
                        <p className="text-xs font-600 text-foreground mb-1">{app.stage}</p>
                        {app.nextStep && (
                          <p className="text-xs text-muted-foreground leading-relaxed">{app.nextStep}</p>
                        )}
                        {app.feedback && (
                          <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--rose)' }}>
                            💬 {app.feedback}
                          </p>
                        )}
                        {(app.status === 'selected' || app.status === 'offer') && (
                          <button className="mt-2 px-4 py-1.5 rounded-xl text-xs font-600 transition-all active:scale-95 btn-primary text-white">
                            {app.status === 'offer' ? 'View Offer Letter' : 'Accept Offer →'}
                          </button>
                        )}
                        {app.status === 'interview-scheduled' && (
                          <button className="mt-2 px-4 py-1.5 rounded-xl text-xs font-600 transition-all active:scale-95" style={{ background: 'rgba(0,212,255,0.1)', color: 'var(--accent)', border: '1px solid rgba(0,212,255,0.3)' }}>
                            Join Interview →
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Pipeline tab */}
        {activeTab === 'pipeline' && (
          <div className="space-y-5">
            <h2 className="text-lg font-700 text-foreground">Your Hiring Pipeline</h2>
            {/* Funnel */}
            <div className="glass-card rounded-2xl p-5 sm:p-7">
              <div className="space-y-3">
                {pipelineStages.map((stage, i) => (
                  <div key={`stage-${i}`} className="flex items-center gap-4">
                    <div className="w-28 sm:w-36 text-xs font-600 text-right shrink-0" style={{ color: stage.color }}>{stage.label}</div>
                    <div className="flex-1 h-8 rounded-xl relative overflow-hidden" style={{ background: 'rgba(255,255,255,0.04)' }}>
                      <div
                        className="h-full rounded-xl flex items-center justify-end pr-3 transition-all"
                        style={{
                          width: `${(stage.count / 6) * 100}%`,
                          background: `${stage.color}25`,
                          border: `1px solid ${stage.color}40`,
                        }}
                      >
                        <span className="text-xs font-700 tabular-nums" style={{ color: stage.color }}>{stage.count}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 pt-4 border-t flex flex-wrap gap-4 text-xs text-muted-foreground" style={{ borderColor: 'var(--border)' }}>
                <span>📊 Overall selection rate: <span className="font-700 text-foreground">33%</span></span>
                <span>⚡ Avg response time: <span className="font-700 text-foreground">8 days</span></span>
                <span>🎯 Best match: <span className="font-700" style={{ color: '#10B981' }}>Swiggy (92%)</span></span>
              </div>
            </div>

            {/* Timeline */}
            <h3 className="text-sm font-700 text-foreground">Recent Activity</h3>
            <div className="space-y-3">
              {[
                { event: 'Swiggy sent you an offer letter', time: '2 hours ago', icon: '🎉', color: '#10B981' },
                { event: 'Razorpay scheduled Technical Round 2', time: '1 day ago', icon: '📅', color: 'var(--accent)' },
                { event: 'CRED is reviewing your application', time: '3 days ago', icon: '🔍', color: 'var(--amber)' },
                { event: 'Meesho rejected your application', time: '5 days ago', icon: '❌', color: 'var(--rose)' },
                { event: 'PhonePe offer accepted — joining Jul 1', time: '1 week ago', icon: '✅', color: 'var(--purple)' },
              ].map((item, i) => (
                <div key={`timeline-${i}`} className="flex items-center gap-3 glass-card rounded-xl p-3 sm:p-4">
                  <span className="text-lg shrink-0">{item.icon}</span>
                  <p className="text-sm text-foreground flex-1">{item.event}</p>
                  <span className="text-xs text-muted-foreground shrink-0">{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Offers tab */}
        {activeTab === 'offers' && (
          <div className="space-y-4">
            <h2 className="text-lg font-700 text-foreground">Offers & Decisions</h2>
            {applications.filter(a => a.status === 'selected' || a.status === 'offer').map((app) => {
              const cfg = statusConfig[app.status];
              return (
                <div key={`offer-${app.id}`} className="glass-card rounded-2xl p-5 sm:p-6" style={{ border: `1px solid ${cfg.color}30` }}>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ background: 'rgba(255,255,255,0.06)' }}>
                        {app.logo}
                      </div>
                      <div>
                        <h3 className="text-base font-700 text-foreground">{app.company}</h3>
                        <p className="text-sm text-muted-foreground">{app.role}</p>
                        <p className="text-sm font-600 mt-1" style={{ color: cfg.color }}>{app.stipend} · {app.location}</p>
                      </div>
                    </div>
                    <div className="flex flex-col sm:items-end gap-2">
                      <span className="text-sm font-600 px-3 py-1 rounded-full" style={{ background: cfg.bg, color: cfg.color }}>
                        {cfg.icon} {cfg.label}
                      </span>
                      {app.nextStep && <p className="text-xs text-muted-foreground">{app.nextStep}</p>}
                      {app.status === 'selected' && (
                        <div className="flex gap-2">
                          <button className="px-4 py-2 rounded-xl text-xs font-600 btn-primary text-white active:scale-95">Accept Offer</button>
                          <button className="px-4 py-2 rounded-xl text-xs font-600 transition-all active:scale-95" style={{ background: 'rgba(244,63,94,0.1)', color: 'var(--rose)', border: '1px solid rgba(244,63,94,0.3)' }}>Decline</button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
