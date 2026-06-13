import React from 'react';

const suggestions = [
  {
    id: 'sug-interview',
    priority: 'high',
    icon: '🎤',
    title: 'Boost Interview Score',
    desc: 'Your interview score dropped 4 points. Schedule a mock interview session today.',
    action: 'Book Mock Interview',
    accentColor: '#F43F5E',
    bgColor: 'rgba(244,63,94,0.08)',
    borderColor: 'rgba(244,63,94,0.2)',
  },
  {
    id: 'sug-communication',
    priority: 'medium',
    icon: '🗣️',
    title: 'Communication Gap',
    desc: '3 of your top matches require strong communication skills. Watch 2 videos to close the gap.',
    action: 'Start Learning',
    accentColor: '#F59E0B',
    bgColor: 'rgba(245,158,11,0.08)',
    borderColor: 'rgba(245,158,11,0.2)',
  },
  {
    id: 'sug-resume',
    priority: 'low',
    icon: '📄',
    title: 'Add Projects to Resume',
    desc: 'Resumes with 3+ projects get 2.4x more recruiter views. You have 1 project listed.',
    action: 'Update Resume',
    accentColor: '#6C63FF',
    bgColor: 'rgba(108,99,255,0.08)',
    borderColor: 'rgba(108,99,255,0.2)',
  },
];

export default function AISuggestionsPanel() {
  return (
    <div className="glass-card rounded-2xl p-5 h-full flex flex-col">
      <div className="flex items-center gap-2 mb-5">
        <div className="w-7 h-7 rounded-lg flex items-center justify-center text-sm"
          style={{ background: 'rgba(108,99,255,0.15)' }}>
          🤖
        </div>
        <div>
          <h3 className="text-base font-700 text-foreground">AI Suggestions</h3>
          <p className="text-xs text-muted-foreground">Personalized for you</p>
        </div>
      </div>
      <div className="space-y-3 flex-1">
        {suggestions?.map((s) => (
          <div
            key={s?.id}
            className="rounded-xl p-3.5 transition-all hover:scale-[1.01]"
            style={{ background: s?.bgColor, border: `1px solid ${s?.borderColor}` }}
          >
            <div className="flex items-start gap-2.5">
              <span className="text-lg shrink-0">{s?.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-700 text-foreground mb-0.5">{s?.title}</p>
                <p className="text-xs text-muted-foreground leading-relaxed mb-2">{s?.desc}</p>
                <button
                  className="text-xs font-600 px-2.5 py-1 rounded-lg transition-all hover:opacity-80"
                  style={{ background: `${s?.accentColor}20`, color: s?.accentColor, border: `1px solid ${s?.accentColor}30` }}
                >
                  {s?.action} →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
        <p className="text-xs text-muted-foreground text-center">
          AI analyzes your profile daily · Last updated <span className="font-600 text-foreground">2h ago</span>
        </p>
      </div>
    </div>
  );
}