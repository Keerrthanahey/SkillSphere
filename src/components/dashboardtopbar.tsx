'use client';
import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface DashboardTopbarProps {
  onMenuClick?: () => void;
}

export default function DashboardTopbar({ onMenuClick }: DashboardTopbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header
      className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3 sm:py-4 border-b shrink-0"
      style={{
        background: 'rgba(10, 14, 26, 0.9)',
        borderColor: 'var(--border)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Left: hamburger (mobile) + search */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Mobile hamburger */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all active:scale-95"
          style={{ border: '1px solid var(--border)' }}
          aria-label="Open menu"
        >
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h12M3 10h12M3 14h12" />
          </svg>
        </button>

        {/* Search */}
        <button
          onClick={() => setSearchOpen(!searchOpen)}
          className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-muted-foreground transition-all hover:bg-white/5 hover:text-foreground active:scale-95"
          style={{ border: '1px solid var(--border)' }}
        >
          <Icon name="MagnifyingGlass" size={15} />
          <span className="hidden sm:inline text-sm">Search anything...</span>
          <span className="hidden md:flex items-center gap-1 ml-2 px-1.5 py-0.5 rounded text-xs" style={{ background: 'var(--muted)', color: 'var(--muted-foreground)' }}>
            ⌘K
          </span>
        </button>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Streak */}
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl" style={{ background: 'rgba(245, 158, 11, 0.1)', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
          <span className="text-base">🔥</span>
          <span className="text-sm font-600 tabular-nums" style={{ color: 'var(--amber)' }}>14</span>
          <span className="hidden md:inline text-xs text-muted-foreground">day streak</span>
        </div>

        {/* Notifications */}
        <button className="relative p-2 rounded-xl transition-all hover:bg-white/5 active:scale-95" style={{ border: '1px solid var(--border)' }}>
          <Icon name="Bell" size={18} className="text-muted-foreground" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style={{ background: 'var(--rose)' }} />
        </button>

        {/* Profile */}
        <div className="flex items-center gap-2 pl-2 sm:pl-3 border-l" style={{ borderColor: 'var(--border)' }}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-700 cursor-pointer hover:opacity-80 transition-opacity" style={{ background: 'linear-gradient(135deg, var(--primary), var(--purple))' }}>
            A
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-600 text-foreground">Arjun Mehta</p>
            <p className="text-xs text-muted-foreground">B.Tech CSE · Year 3</p>
          </div>
        </div>
      </div>
    </header>
  );
}