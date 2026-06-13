import React from 'react';

const stages = [
  { id: 'stage-saved', label: 'Saved', count: 8, color: '#64748B', bg: 'rgba(100,116,139,0.1)' },
  { id: 'stage-applied', label: 'Applied', count: 7, color: '#6C63FF', bg: 'rgba(108,99,255,0.1)' },
  { id: 'stage-review', label: 'Under Review', count: 2, color: '#00D4FF', bg: 'rgba(0,212,255,0.1)' },
  { id: 'stage-interview', label: 'Interview', count: 1, color: '#F59E0B', bg: 'rgba(245,158,11,0.1)' },
  { id: 'stage-offer', label: 'Offer', count: 0, color: '#10B981', bg: 'rgba(16,185,129,0.1)' },
  { id: 'stage-rejected', label: 'Rejected', count: 1, color: '#F43F5E', bg: 'rgba(244,63,94,0.1)' },
];

export default function ApplicationPipelineBar() {
  return (
    <div className="glass-card rounded-2xl p-4">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-700 text-foreground">Application Pipeline</p>
        <p className="text-xs text-muted-foreground">19 total applications</p>
      </div>
      <div className="flex gap-2 flex-wrap">
        {stages?.map((stage) => (
          <button
            key={stage?.id}
            className="flex items-center gap-2 px-3 py-2 rounded-xl transition-all hover:scale-105"
            style={{ background: stage?.bg, border: `1px solid ${stage?.color}25` }}
          >
            <span className="text-xs font-600" style={{ color: stage?.color }}>{stage?.label}</span>
            <span
              className="text-xs font-800 tabular-nums w-5 h-5 rounded-full flex items-center justify-center"
              style={{ background: stage?.color, color: 'white', fontSize: '10px' }}
            >
              {stage?.count}
            </span>
          </button>
        ))}
      </div>
      {/* Progress bar */}
      <div className="mt-3 h-1.5 rounded-full overflow-hidden flex" style={{ background: 'rgba(255,255,255,0.05)' }}>
        {stages?.filter(s => s?.count > 0)?.map((stage) => (
          <div
            key={`bar-${stage?.id}`}
            className="h-full transition-all"
            style={{ width: `${(stage?.count / 19) * 100}%`, background: stage?.color }}
          />
        ))}
      </div>
    </div>
  );
}