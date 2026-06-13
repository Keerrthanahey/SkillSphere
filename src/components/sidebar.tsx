'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

interface NavItem {
  label: string;
  icon: string;
  href: string;
  badge?: number;
  group: string;
}

const navItems: NavItem[] = [
  { label: 'Dashboard', icon: 'SquaresFour', href: '/student-dashboard', group: 'main' },
  { label: 'Profile Builder', icon: 'IdentificationCard', href: '/profile-builder', group: 'main' },
  { label: 'Internships', icon: 'Briefcase', href: '/ai-internship-matching-screen', badge: 12, group: 'core' },
  { label: 'Resume Analyzer', icon: 'DocumentText', href: '/resume-analyzer', group: 'core' },
  { label: 'Freelancers', icon: 'Users', href: '/freelancers', group: 'core' },
  { label: 'Analytics', icon: 'ChartBar', href: '/analytics', group: 'insights' },
  { label: 'Interview Portal', icon: 'VideoCamera', href: '/interview-portal', badge: 3, group: 'insights' },
  { label: 'Recruiter Portal', icon: 'UserGroup', href: '/recruiter-portal', group: 'portal' },
  { label: 'Settings', icon: 'Cog6Tooth', href: '/settings', group: 'account' },
];

const groupLabels: Record<string, string> = {
  main: 'Home',
  core: 'Core',
  insights: 'Analytics & Interviews',
  portal: 'Portal',
  account: 'Account',
};

interface SidebarProps {
  activeRoute?: string;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export default function Sidebar({ activeRoute, mobileOpen, onMobileClose }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  const groups = ['main', 'core', 'insights', 'portal', 'account'];

  const sidebarContent = (
    <aside
      className="flex flex-col h-full border-r transition-all duration-300 ease-in-out shrink-0"
      style={{
        width: collapsed ? '64px' : '220px',
        background: 'rgba(10, 14, 26, 0.98)',
        borderColor: 'var(--border)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b" style={{ borderColor: 'var(--border)' }}>
        <AppLogo size={32} />
        {!collapsed && (
          <span className="font-bold text-sm tracking-tight text-foreground">SkillSphere</span>
        )}
        {/* Mobile close button */}
        {onMobileClose && (
          <button
            onClick={onMobileClose}
            className="ml-auto p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 lg:hidden"
          >
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4l8 8M12 4l-8 8" />
            </svg>
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto scrollbar-thin py-4">
        {groups.map((group) => {
          const items = navItems.filter((n) => n.group === group);
          return (
            <div key={`group-${group}`} className="mb-4">
              {!collapsed && (
                <p className="px-4 mb-1 text-xs font-600 tracking-widest uppercase" style={{ color: 'var(--muted-foreground)' }}>
                  {groupLabels[group]}
                </p>
              )}
              {items.map((item) => {
                const isActive = activeRoute === item.href;
                return (
                  <Link
                    key={`nav-${item.href}-${item.label}`}
                    href={item.href}
                    title={collapsed ? item.label : undefined}
                    onClick={onMobileClose}
                    className={`flex items-center gap-3 px-4 py-2.5 mx-2 rounded-xl mb-0.5 transition-all duration-200 group relative ${
                      isActive ? 'sidebar-item-active' : 'hover:bg-white/5'
                    }`}
                  >
                    <Icon
                      name={item.icon as Parameters<typeof Icon>[0]['name']}
                      size={18}
                      className={isActive ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'}
                    />
                    {!collapsed && (
                      <span className={`text-sm font-500 ${isActive ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}>
                        {item.label}
                      </span>
                    )}
                    {!collapsed && item.badge !== undefined && (
                      <span className="ml-auto text-xs font-600 px-1.5 py-0.5 rounded-full" style={{ background: 'var(--primary)', color: 'white' }}>
                        {item.badge}
                      </span>
                    )}
                    {collapsed && item.badge !== undefined && (
                      <span className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ background: 'var(--accent)' }} />
                    )}
                  </Link>
                );
              })}
            </div>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <div className="border-t p-3" style={{ borderColor: 'var(--border)' }}>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full hidden lg:flex items-center justify-center gap-2 py-2 rounded-xl transition-all hover:bg-white/5 text-muted-foreground hover:text-foreground"
        >
          <Icon name={collapsed ? 'ChevronRight' : 'ChevronLeft'} size={16} />
          {!collapsed && <span className="text-xs font-500">Collapse</span>}
        </button>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden lg:flex h-full">
        {sidebarContent}
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onMobileClose}
          />
          <div className="relative z-10 flex h-full" style={{ width: '240px' }}>
            <aside
              className="flex flex-col h-full border-r w-full"
              style={{
                background: 'rgba(10, 14, 26, 0.99)',
                borderColor: 'var(--border)',
              }}
            >
              {/* Logo */}
              <div className="flex items-center gap-3 px-4 py-5 border-b" style={{ borderColor: 'var(--border)' }}>
                <AppLogo size={32} />
                <span className="font-bold text-sm tracking-tight text-foreground">SkillSphere</span>
                <button
                  onClick={onMobileClose}
                  className="ml-auto p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5"
                >
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4l8 8M12 4l-8 8" />
                  </svg>
                </button>
              </div>
              {/* Nav */}
              <nav className="flex-1 overflow-y-auto scrollbar-thin py-4">
                {groups.map((group) => {
                  const items = navItems.filter((n) => n.group === group);
                  return (
                    <div key={`mobile-group-${group}`} className="mb-4">
                      <p className="px-4 mb-1 text-xs font-600 tracking-widest uppercase" style={{ color: 'var(--muted-foreground)' }}>
                        {groupLabels[group]}
                      </p>
                      {items.map((item) => {
                        const isActive = activeRoute === item.href;
                        return (
                          <Link
                            key={`mobile-nav-${item.href}-${item.label}`}
                            href={item.href}
                            onClick={onMobileClose}
                            className={`flex items-center gap-3 px-4 py-3 mx-2 rounded-xl mb-0.5 transition-all duration-200 group relative ${
                              isActive ? 'sidebar-item-active' : 'hover:bg-white/5'
                            }`}
                          >
                            <Icon
                              name={item.icon as Parameters<typeof Icon>[0]['name']}
                              size={18}
                              className={isActive ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'}
                            />
                            <span className={`text-sm font-500 ${isActive ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}>
                              {item.label}
                            </span>
                            {item.badge !== undefined && (
                              <span className="ml-auto text-xs font-600 px-1.5 py-0.5 rounded-full" style={{ background: 'var(--primary)', color: 'white' }}>
                                {item.badge}
                              </span>
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  );
                })}
              </nav>
            </aside>
          </div>
        </div>
      )}
    </>
  );
}