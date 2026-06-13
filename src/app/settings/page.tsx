'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';

const settingsSections = [
  {
    id: 'profile',
    label: 'Profile',
    icon: '👤',
    fields: [
      { id: 'name', label: 'Full Name', type: 'text', value: 'Arjun Mehta' },
      { id: 'email', label: 'Email Address', type: 'email', value: 'arjun@example.com' },
      { id: 'college', label: 'College / University', type: 'text', value: 'IIT Bombay' },
      { id: 'branch', label: 'Branch', type: 'text', value: 'B.Tech CSE' },
    ],
  },
  {
    id: 'notifications',
    label: 'Notifications',
    icon: '🔔',
    toggles: [
      { id: 'notif-matches', label: 'New Internship Matches', desc: 'Get notified when AI finds new matches', enabled: true },
      { id: 'notif-applications', label: 'Application Updates', desc: 'Status changes on your applications', enabled: true },
      { id: 'notif-interviews', label: 'Interview Reminders', desc: 'Reminders 24h before scheduled interviews', enabled: true },
      { id: 'notif-badges', label: 'Badge Achievements', desc: 'When you earn new achievement badges', enabled: false },
      { id: 'notif-weekly', label: 'Weekly Progress Report', desc: 'Sunday summary of your week', enabled: true },
    ],
  },
  {
    id: 'privacy',
    label: 'Privacy',
    icon: '🔒',
    toggles: [
      { id: 'priv-profile', label: 'Public Profile', desc: 'Allow recruiters to discover your profile', enabled: true },
      { id: 'priv-resume', label: 'Resume Visibility', desc: 'Share resume with matched companies', enabled: true },
      { id: 'priv-analytics', label: 'Analytics Sharing', desc: 'Share anonymized data to improve AI', enabled: false },
    ],
  },
];

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState('profile');
  const [toggles, setToggles] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    settingsSections.forEach(s => {
      s.toggles?.forEach(t => { init[t.id] = t.enabled; });
    });
    return init;
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const currentSection = settingsSections.find(s => s.id === activeSection);

  return (
    <AppLayout activeRoute="/settings">
      <div className="max-w-3xl mx-auto space-y-5">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-800 text-foreground">Settings</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Manage your account preferences and privacy</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          {/* Sidebar nav */}
          <div className="sm:w-48 shrink-0">
            <div className="glass-card rounded-2xl p-2 space-y-1">
              {settingsSections.map(s => (
                <button
                  key={s.id}
                  onClick={() => setActiveSection(s.id)}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-500 transition-all text-left"
                  style={{
                    background: activeSection === s.id ? 'linear-gradient(135deg, rgba(108,99,255,0.2), rgba(0,212,255,0.1))' : 'transparent',
                    color: activeSection === s.id ? 'var(--foreground)' : 'var(--muted-foreground)',
                    borderLeft: activeSection === s.id ? '2px solid var(--primary)' : '2px solid transparent',
                  }}
                >
                  <span>{s.icon}</span>
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="glass-card rounded-2xl p-5 space-y-5">
              <h2 className="text-base font-700 text-foreground flex items-center gap-2">
                <span>{currentSection?.icon}</span>
                {currentSection?.label}
              </h2>

              {/* Form fields */}
              {currentSection?.fields && (
                <div className="space-y-4">
                  {currentSection.fields.map(field => (
                    <div key={field.id}>
                      <label className="text-xs font-600 text-muted-foreground block mb-1.5">{field.label}</label>
                      <input
                        type={field.type}
                        defaultValue={field.value}
                        className="w-full px-4 py-2.5 rounded-xl text-sm text-foreground outline-none transition-all"
                        style={{
                          background: 'rgba(255,255,255,0.05)',
                          border: '1px solid var(--border)',
                        }}
                        onFocus={e => { e.currentTarget.style.borderColor = 'var(--primary)'; }}
                        onBlur={e => { e.currentTarget.style.borderColor = 'var(--border)'; }}
                      />
                    </div>
                  ))}
                  <button
                    onClick={handleSave}
                    className="px-6 py-2.5 rounded-xl text-sm font-600 transition-all active:scale-95"
                    style={{
                      background: saved ? 'rgba(16,185,129,0.2)' : 'linear-gradient(135deg, #6C63FF, #8B5CF6)',
                      color: saved ? '#10B981' : 'white',
                      border: saved ? '1px solid rgba(16,185,129,0.3)' : 'none',
                    }}
                  >
                    {saved ? '✓ Saved!' : 'Save Changes'}
                  </button>
                </div>
              )}

              {/* Toggle fields */}
              {currentSection?.toggles && (
                <div className="space-y-3">
                  {currentSection.toggles.map(toggle => (
                    <div key={toggle.id} className="flex items-center justify-between p-4 rounded-xl"
                      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
                      <div>
                        <p className="text-sm font-600 text-foreground">{toggle.label}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{toggle.desc}</p>
                      </div>
                      <button
                        onClick={() => setToggles(prev => ({ ...prev, [toggle.id]: !prev[toggle.id] }))}
                        className="relative w-11 h-6 rounded-full transition-all shrink-0"
                        style={{
                          background: toggles[toggle.id] ? 'var(--primary)' : 'rgba(255,255,255,0.1)',
                          boxShadow: toggles[toggle.id] ? '0 0 12px rgba(108,99,255,0.4)' : 'none',
                        }}
                      >
                        <span
                          className="absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all"
                          style={{ left: toggles[toggle.id] ? '22px' : '2px' }}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Danger zone */}
            {activeSection === 'privacy' && (
              <div className="glass-card rounded-2xl p-5 mt-4" style={{ borderColor: 'rgba(244,63,94,0.2)' }}>
                <h3 className="text-sm font-700 mb-3" style={{ color: '#F43F5E' }}>⚠ Danger Zone</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-600 text-foreground">Delete Account</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Permanently delete your account and all data</p>
                  </div>
                  <button className="px-4 py-2 rounded-xl text-xs font-600 transition-all"
                    style={{ background: 'rgba(244,63,94,0.1)', border: '1px solid rgba(244,63,94,0.3)', color: '#F43F5E' }}>
                    Delete Account
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
