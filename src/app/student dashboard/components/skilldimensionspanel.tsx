'use client';
import React, { useEffect, useState } from 'react';

const skills = [
  { id: 'skill-coding', label: 'Coding & DSA', score: 82, target: 90, color: '#6C63FF', icon: '💻', delta: '+6' },
  { id: 'skill-aptitude', label: 'Aptitude', score: 71, target: 85, color: '#00D4FF', icon: '🧮', delta: '+4' },
  { id: 'skill-communication', label: 'Communication', score: 65, target: 80, color: '#8B5CF6', icon: '🗣️', delta: '+2' },
  { id: 'skill-technical', label: 'Technical Knowledge', score: 78, target: 88, color: '#10B981', icon: '⚙️', delta: '+8' },
  { id: 'skill-interview', label: 'Interview Performance', score: 58, target: 80, color: '#F59E0B', icon: '🎤', delta: '-4', alert: true },
];

export default function SkillDimensionsPanel() {
  const [animated, setAnimated] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimated(true), 400); return () => clearTimeout(t); }, []);

  return (
    <div className="glass-card rounded-2xl p-5 h-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base font-700 text-foreground">Skill Dimensions</h3>
          <p className="text-xs text-muted-foreground mt-0.5">5 core placement areas</p>
        </div>
        <button className="text-xs font-600 px-3 py-1.5 rounded-xl transition-all hover:opacity-80"
          style={{ background: 'rgba(108,99,255,0.1)', color: 'var(--primary)', border: '1px solid rgba(108,99,255,0.2)' }}>
          Take Assessment
        </button>
      </div>
      <div className="space-y-4">
        {skills?.map((skill, i) => (
          <div key={skill?.id}>
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <span className="text-base">{skill?.icon}</span>
                <span className="text-sm font-500 text-foreground">{skill?.label}</span>
                {skill?.alert && (
                  <span className="text-xs px-1.5 py-0.5 rounded font-600" style={{ background: 'rgba(244,63,94,0.15)', color: '#F43F5E' }}>
                    Gap
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-500" style={{ color: skill?.delta?.startsWith('+') ? '#10B981' : '#F43F5E' }}>
                  {skill?.delta}
                </span>
                <span className="text-sm font-700 tabular-nums" style={{ color: skill?.color }}>{skill?.score}</span>
                <span className="text-xs text-muted-foreground">/ {skill?.target}</span>
              </div>
            </div>
            {/* Track */}
            <div className="relative h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
              {/* Target marker */}
              <div
                className="absolute top-0 bottom-0 w-0.5 z-10 rounded"
                style={{ left: `${skill?.target}%`, background: 'rgba(255,255,255,0.2)' }}
              />
              {/* Fill */}
              <div
                className="h-full rounded-full transition-all duration-1000"
                style={{
                  width: animated ? `${skill?.score}%` : '0%',
                  background: skill?.alert
                    ? 'linear-gradient(90deg, #F59E0B, #F43F5E)'
                    : skill?.color,
                  transitionDelay: `${i * 120}ms`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
      {/* Insight */}
      <div className="mt-5 p-3 rounded-xl" style={{ background: 'rgba(244,63,94,0.08)', border: '1px solid rgba(244,63,94,0.2)' }}>
        <p className="text-xs font-600 text-rose mb-0.5">⚠ Skill Gap Alert</p>
        <p className="text-xs text-muted-foreground">Interview Performance is 22 points below your target. Practice 2 mock interviews this week.</p>
      </div>
    </div>
  );
}