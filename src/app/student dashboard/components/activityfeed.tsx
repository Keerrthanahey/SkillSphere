import React from 'react';

const activities = [
  { id: 'act-badge', icon: '🏆', text: 'Earned "Code Warrior" badge', time: '2h ago', color: '#F59E0B' },
  { id: 'act-apply', icon: '📬', text: 'Applied to CRED — Product Design Intern', time: '5h ago', color: '#6C63FF' },
  { id: 'act-score', icon: '📈', text: 'Readiness score updated: 70 → 74', time: '7h ago', color: '#10B981' },
  { id: 'act-resume', icon: '📄', text: 'Resume ATS score improved to 88/100', time: '1d ago', color: '#00D4FF' },
  { id: 'act-match', icon: '🤖', text: '5 new internship matches found', time: '1d ago', color: '#8B5CF6' },
  { id: 'act-assessment', icon: '🧠', text: 'Completed Aptitude Assessment — scored 71', time: '2d ago', color: '#F43F5E' },
  { id: 'act-streak', icon: '🔥', text: 'Reached 14-day learning streak', time: '3d ago', color: '#F59E0B' },
];

export default function ActivityFeed() {
  return (
    <div className="glass-card rounded-2xl p-5 h-full flex flex-col">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-base font-700 text-foreground">Recent Activity</h3>
        <button className="text-xs font-500 text-muted-foreground hover:text-foreground transition-colors">
          View all
        </button>
      </div>
      <div className="space-y-3 flex-1 overflow-y-auto scrollbar-thin">
        {activities?.map((a, i) => (
          <div key={a?.id} className="flex items-start gap-3">
            {/* Timeline dot + line */}
            <div className="flex flex-col items-center shrink-0">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center text-sm"
                style={{ background: `${a?.color}15`, border: `1px solid ${a?.color}25` }}>
                {a?.icon}
              </div>
              {i < activities?.length - 1 && (
                <div className="w-px h-4 mt-1" style={{ background: 'var(--border)' }} />
              )}
            </div>
            <div className="flex-1 min-w-0 pb-1">
              <p className="text-sm text-foreground leading-snug">{a?.text}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{a?.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}