'use client';
import React, { useRef, useCallback, useState } from 'react';

const badges = [
  { id: 'badge-code-warrior', emoji: '⚔️', name: 'Code Warrior', desc: 'Solved 50 DSA problems', earned: true, date: 'Jun 10' },
  { id: 'badge-streak-14', emoji: '🔥', name: 'On Fire', desc: '14-day learning streak', earned: true, date: 'Jun 13' },
  { id: 'badge-ats-master', emoji: '📄', name: 'ATS Master', desc: 'Resume score above 85', earned: true, date: 'Jun 8' },
  { id: 'badge-first-apply', emoji: '🚀', name: 'First Launch', desc: 'Submitted first application', earned: true, date: 'May 28' },
  { id: 'badge-top-scorer', emoji: '🏆', name: 'Top 10%', desc: 'Aptitude score top 10%', earned: true, date: 'May 20' },
  { id: 'badge-communicator', emoji: '🎙️', name: 'Communicator', desc: 'Communication score 75+', earned: false, date: null },
  { id: 'badge-interview-ace', emoji: '🎯', name: 'Interview Ace', desc: 'Mock interview score 80+', earned: false, date: null },
  { id: 'badge-placed', emoji: '🎓', name: 'Placed!', desc: 'Receive internship offer', earned: false, date: null },
  { id: 'badge-full-stack', emoji: '🧱', name: 'Full Stack', desc: 'All 5 skill areas above 75', earned: false, date: null },
];

export default function BadgesPanel() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = gridRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  }, []);

  return (
    <div className="glass-card rounded-2xl p-5 h-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base font-700 text-foreground">Achievement Badges</h3>
          <p className="text-xs text-muted-foreground mt-0.5">9 earned · 15 remaining</p>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-600"
          style={{ background: 'rgba(245,158,11,0.12)', color: 'var(--amber)' }}>
          🏆 Level 3 Scholar
        </div>
      </div>

      <div
        ref={gridRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5 gap-3"
        style={{ perspective: '800px' }}
      >
        {badges?.map((b, i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          const totalCols = 5;
          const totalRows = Math.ceil(badges.length / 5);
          const normalizedCol = col / Math.max(totalCols - 1, 1);
          const normalizedRow = row / Math.max(totalRows - 1, 1);
          const dx = isHovering ? (mousePos.x - normalizedCol) * 6 : 0;
          const dy = isHovering ? (mousePos.y - normalizedRow) * 6 : 0;
          const depth = isHovering ? (1 - Math.abs(mousePos.x - normalizedCol) - Math.abs(mousePos.y - normalizedRow) * 0.5) * 12 : 0;

          return (
            <div
              key={b?.id}
              className={`rounded-xl p-3 text-center transition-all cursor-pointer ${b?.earned ? 'badge-earned hover:scale-105' : 'badge-locked'}`}
              title={b?.desc}
              style={{
                transform: isHovering
                  ? `translate(${dx * 0.4}px, ${dy * 0.4}px) translateZ(${depth}px)`
                  : 'translate(0,0) translateZ(0)',
                transition: isHovering ? 'transform 0.1s ease-out' : 'transform 0.4s ease-out',
                transitionDelay: isHovering ? '0ms' : `${i * 20}ms`,
              }}
            >
              <div className="text-2xl mb-1">{b?.emoji}</div>
              <p className="text-xs font-600 text-foreground truncate">{b?.name}</p>
              {b?.earned && b?.date && (
                <p className="text-xs text-muted-foreground mt-0.5">{b?.date}</p>
              )}
              {!b?.earned && (
                <p className="text-xs text-muted-foreground mt-0.5">Locked</p>
              )}
            </div>
          );
        })}
      </div>

      {/* XP Bar */}
      <div className="mt-5">
        <div className="flex justify-between mb-1.5">
          <span className="text-xs font-600 text-foreground">Level 3 → Level 4</span>
          <span className="text-xs font-600 tabular-nums" style={{ color: 'var(--amber)' }}>1,240 / 2,000 XP</span>
        </div>
        <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
          <div className="h-full rounded-full" style={{ width: '62%', background: 'linear-gradient(90deg, #F59E0B, #F97316)' }} />
        </div>
      </div>
    </div>
  );
}