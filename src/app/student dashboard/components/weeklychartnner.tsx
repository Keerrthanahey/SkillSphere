'use client';
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,  } from 'recharts';

const data = [
  { week: 'Apr 19', readiness: 58, coding: 62, interview: 45 },
  { week: 'Apr 26', readiness: 61, coding: 65, interview: 52 },
  { week: 'May 3', readiness: 59, coding: 64, interview: 48 },
  { week: 'May 10', readiness: 64, coding: 70, interview: 55 },
  { week: 'May 17', readiness: 67, coding: 74, interview: 58 },
  { week: 'May 24', readiness: 65, coding: 72, interview: 54 },
  { week: 'May 31', readiness: 70, coding: 78, interview: 60 },
  { week: 'Jun 7', readiness: 74, coding: 82, interview: 58 },
];

interface TooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: TooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card rounded-xl p-3 text-xs space-y-1.5 shadow-card" style={{ minWidth: '140px' }}>
      <p className="font-700 text-foreground mb-2">{label}</p>
      {payload.map((p) => (
        <div key={`tt-${p.name}`} className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
            <span className="text-muted-foreground capitalize">{p.name}</span>
          </div>
          <span className="font-700 tabular-nums" style={{ color: p.color }}>{p.value}</span>
        </div>
      ))}
    </div>
  );
}

export default function WeeklyChartInner() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="gradReadiness" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
            <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="gradCoding" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.2} />
            <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="gradInterview" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--amber)" stopOpacity={0.2} />
            <stop offset="95%" stopColor="var(--amber)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis dataKey="week" tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis domain={[40, 100]} tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }} axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <Area type="monotone" dataKey="readiness" stroke="var(--primary)" strokeWidth={2.5} fill="url(#gradReadiness)" name="readiness" />
        <Area type="monotone" dataKey="coding" stroke="var(--accent)" strokeWidth={2} fill="url(#gradCoding)" name="coding" />
        <Area type="monotone" dataKey="interview" stroke="var(--amber)" strokeWidth={2} fill="url(#gradInterview)" name="interview" />
      </AreaChart>
    </ResponsiveContainer>
  );
}