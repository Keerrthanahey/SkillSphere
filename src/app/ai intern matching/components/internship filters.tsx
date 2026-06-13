'use client';
import React, { useState } from 'react';

interface InternshipFiltersProps {
  mobile?: boolean;
}

const roles = ['Frontend Engineer', 'Backend Engineer', 'Data Analyst', 'Product Design', 'ML Engineer', 'DevOps', 'Content Writer', 'Marketing'];
const modes = ['Remote', 'Hybrid', 'Onsite'];
const durations = ['1-2 months', '3 months', '4-6 months', '6+ months'];
const sectors = ['Fintech', 'E-commerce', 'SaaS', 'Gaming', 'HealthTech', 'EdTech', 'DeepTech'];

export default function InternshipFilters({ mobile }: InternshipFiltersProps) {
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [selectedModes, setSelectedModes] = useState<string[]>(['Remote', 'Hybrid']);
  const [selectedDurations, setSelectedDurations] = useState<string[]>([]);
  const [selectedSectors, setSelectedSectors] = useState<string[]>([]);
  const [stipendMin, setStipendMin] = useState(15000);
  const [matchMin, setMatchMin] = useState(70);

  const toggle = (arr: string[], val: string, set: (a: string[]) => void) => {
    set(arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val]);
  };

  const activeCount = selectedRoles.length + selectedModes.length + selectedDurations.length + selectedSectors.length;

  return (
    <aside
      className={`glass-card rounded-2xl p-4 scrollbar-thin overflow-y-auto ${
        mobile
          ? 'w-full' :'w-56 xl:w-64 shrink-0 sticky top-4'
      }`}
      style={{ maxHeight: mobile ? 'none' : 'calc(100vh - 200px)' }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <p className="text-sm font-700 text-foreground">Filters</p>
          {activeCount > 0 && (
            <span className="text-xs font-600 px-1.5 py-0.5 rounded-full"
              style={{ background: 'var(--primary)', color: 'white' }}>
              {activeCount}
            </span>
          )}
        </div>
        <button className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          onClick={() => { setSelectedRoles([]); setSelectedModes([]); setSelectedDurations([]); setSelectedSectors([]); }}>
          Clear all
        </button>
      </div>

      {/* AI Match Minimum */}
      <div className="mb-5">
        <div className="flex justify-between mb-2">
          <p className="text-xs font-600 text-foreground">Min Match Score</p>
          <span className="text-xs font-700 tabular-nums" style={{ color: 'var(--primary)' }}>{matchMin}%</span>
        </div>
        <input
          type="range" min={50} max={95} step={5} value={matchMin}
          onChange={(e) => setMatchMin(Number(e.target.value))}
          className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
          style={{ accentColor: 'var(--primary)' }}
        />
        <div className="flex justify-between mt-1">
          <span className="text-xs text-muted-foreground">50%</span>
          <span className="text-xs text-muted-foreground">95%</span>
        </div>
      </div>

      {/* Stipend */}
      <div className="mb-5">
        <div className="flex justify-between mb-2">
          <p className="text-xs font-600 text-foreground">Min Stipend</p>
          <span className="text-xs font-700 tabular-nums" style={{ color: 'var(--accent)' }}>₹{(stipendMin / 1000).toFixed(0)}K/mo</span>
        </div>
        <input
          type="range" min={5000} max={80000} step={5000} value={stipendMin}
          onChange={(e) => setStipendMin(Number(e.target.value))}
          className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
          style={{ accentColor: 'var(--accent)' }}
        />
        <div className="flex justify-between mt-1">
          <span className="text-xs text-muted-foreground">₹5K</span>
          <span className="text-xs text-muted-foreground">₹80K</span>
        </div>
      </div>

      {/* Work Mode */}
      <div className="mb-5">
        <p className="text-xs font-600 text-foreground mb-2">Work Mode</p>
        <div className="space-y-1.5">
          {modes.map((m) => (
            <label key={`mode-${m}`} className="flex items-center gap-2.5 cursor-pointer group">
              <div
                className="w-4 h-4 rounded flex items-center justify-center transition-all"
                style={{
                  background: selectedModes.includes(m) ? 'var(--primary)' : 'transparent',
                  border: `1.5px solid ${selectedModes.includes(m) ? 'var(--primary)' : 'var(--border)'}`,
                }}
                onClick={() => toggle(selectedModes, m, setSelectedModes)}
              >
                {selectedModes.includes(m) && (
                  <svg width="10" height="10" fill="none" stroke="white" strokeWidth="2.5">
                    <path d="M2 5l2.5 2.5L8 2" />
                  </svg>
                )}
              </div>
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">{m}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Duration */}
      <div className="mb-5">
        <p className="text-xs font-600 text-foreground mb-2">Duration</p>
        <div className="space-y-1.5">
          {durations.map((d) => (
            <label key={`dur-${d}`} className="flex items-center gap-2.5 cursor-pointer group">
              <div
                className="w-4 h-4 rounded flex items-center justify-center transition-all"
                style={{
                  background: selectedDurations.includes(d) ? 'var(--primary)' : 'transparent',
                  border: `1.5px solid ${selectedDurations.includes(d) ? 'var(--primary)' : 'var(--border)'}`,
                }}
                onClick={() => toggle(selectedDurations, d, setSelectedDurations)}
              >
                {selectedDurations.includes(d) && (
                  <svg width="10" height="10" fill="none" stroke="white" strokeWidth="2.5">
                    <path d="M2 5l2.5 2.5L8 2" />
                  </svg>
                )}
              </div>
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">{d}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Sector */}
      <div className="mb-5">
        <p className="text-xs font-600 text-foreground mb-2">Sector</p>
        <div className="flex flex-wrap gap-1.5">
          {sectors.map((s) => (
            <button
              key={`sector-${s}`}
              onClick={() => toggle(selectedSectors, s, setSelectedSectors)}
              className="px-2.5 py-1 rounded-lg text-xs font-500 transition-all"
              style={{
                background: selectedSectors.includes(s) ? 'var(--primary)' : 'rgba(255,255,255,0.04)',
                color: selectedSectors.includes(s) ? 'white' : 'var(--muted-foreground)',
                border: `1px solid ${selectedSectors.includes(s) ? 'var(--primary)' : 'var(--border)'}`,
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Role */}
      <div className="mb-2">
        <p className="text-xs font-600 text-foreground mb-2">Role</p>
        <div className="space-y-1.5">
          {roles.map((r) => (
            <label key={`role-${r}`} className="flex items-center gap-2.5 cursor-pointer group">
              <div
                className="w-4 h-4 rounded flex items-center justify-center transition-all shrink-0"
                style={{
                  background: selectedRoles.includes(r) ? 'var(--primary)' : 'transparent',
                  border: `1.5px solid ${selectedRoles.includes(r) ? 'var(--primary)' : 'var(--border)'}`,
                }}
                onClick={() => toggle(selectedRoles, r, setSelectedRoles)}
              >
                {selectedRoles.includes(r) && (
                  <svg width="10" height="10" fill="none" stroke="white" strokeWidth="2.5">
                    <path d="M2 5l2.5 2.5L8 2" />
                  </svg>
                )}
              </div>
              <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors truncate">{r}</span>
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}