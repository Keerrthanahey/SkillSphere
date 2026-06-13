'use client';
import React from 'react';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip,
} from 'recharts';

const data = [
  { skill: 'React', you: 85, required: 80 },
  { skill: 'TypeScript', you: 78, required: 75 },
  { skill: 'Node.js', you: 62, required: 60 },
  { skill: 'GraphQL', you: 45, required: 55 },
  { skill: 'Testing', you: 55, required: 50 },
];

interface TooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: TooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card rounded-xl p-2.5 text-xs shadow-card">
      <p className="font-700 text-foreground mb-1">{label}</p>
      {payload.map((p) => (
        <div key={`radar-tt-${p.name}`} className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-muted-foreground capitalize">{p.name}:</span>
          <span className="font-700 tabular-nums" style={{ color: p.color }}>{p.value}</span>
        </div>
      ))}
    </div>
  );
}

export default function SkillRadarChart() {
  return (
    <ResponsiveContainer width="100%" height={180}>
      <RadarChart data={data}>
        <PolarGrid stroke="var(--border)" />
        <PolarAngleAxis dataKey="skill" tick={{ fill: 'var(--muted-foreground)', fontSize: 10 }} />
        <Tooltip content={<CustomTooltip />} />
        <Radar name="required" dataKey="required" stroke="rgba(244,63,94,0.5)" fill="rgba(244,63,94,0.08)" strokeWidth={1.5} />
        <Radar name="you" dataKey="you" stroke="var(--primary)" fill="rgba(108,99,255,0.15)" strokeWidth={2} />
      </RadarChart>
    </ResponsiveContainer>
  );
}