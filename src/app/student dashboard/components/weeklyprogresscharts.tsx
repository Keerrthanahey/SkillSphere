'use client';
import React from 'react';
import dynamic from 'next/dynamic';

const WeeklyChartInner = dynamic(() => import('./WeeklyChartInner'), { ssr: false });

export default function WeeklyProgressChart() {
  return (
    <div className="glass-card rounded-2xl p-5 h-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base font-700 text-foreground">Readiness Progress</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Past 8 weeks · composite score</p>
        </div>
        <div className="flex gap-1 p-1 rounded-xl" style={{ background: 'var(--muted)' }}>
          {['8W', '3M', '6M']?.map((p) => (
            <button
              key={`period-${p}`}
              className={`px-3 py-1 rounded-lg text-xs font-600 transition-all ${p === '8W' ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
              style={p === '8W' ? { background: 'var(--card)' } : {}}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
      <WeeklyChartInner />
    </div>
  );
}