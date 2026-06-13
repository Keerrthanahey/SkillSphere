'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';

const skills = ['React', 'Node.js', 'Python', 'TypeScript', 'SQL', 'Machine Learning', 'UI/UX Design', 'AWS', 'Docker', 'GraphQL'];
const interests = ['Fintech', 'EdTech', 'SaaS', 'HealthTech', 'Gaming', 'DeepTech', 'E-commerce', 'AI/ML'];
const workModes = ['Remote', 'Hybrid', 'Onsite'];

interface ProfileData {
  name: string;
  email: string;
  college: string;
  branch: string;
  year: string;
  cgpa: string;
  bio: string;
  github: string;
  linkedin: string;
  portfolio: string;
  skills: string[];
  interests: string[];
  workMode: string[];
  stipendMin: string;
  certifications: string;
  projects: string;
  hackathons: string;
  internships: string;
}

export default function ProfileBuilderPage() {
  const [step, setStep] = useState(1);
  const [saved, setSaved] = useState(false);
  const [profile, setProfile] = useState<ProfileData>({
    name: 'Arjun Mehta',
    email: 'arjun@example.com',
    college: 'IIT Bombay',
    branch: 'B.Tech CSE',
    year: '3rd Year',
    cgpa: '8.4',
    bio: '',
    github: '',
    linkedin: '',
    portfolio: '',
    skills: ['React', 'Python', 'TypeScript'],
    interests: ['SaaS', 'AI/ML'],
    workMode: ['Remote', 'Hybrid'],
    stipendMin: '20000',
    certifications: '2',
    projects: '4',
    hackathons: '3',
    internships: '1',
  });

  const toggleSkill = (s: string) => {
    setProfile(p => ({
      ...p,
      skills: p.skills.includes(s) ? p.skills.filter(x => x !== s) : [...p.skills, s],
    }));
  };

  const toggleInterest = (i: string) => {
    setProfile(p => ({
      ...p,
      interests: p.interests.includes(i) ? p.interests.filter(x => x !== i) : [...p.interests, i],
    }));
  };

  const toggleMode = (m: string) => {
    setProfile(p => ({
      ...p,
      workMode: p.workMode.includes(m) ? p.workMode.filter(x => x !== m) : [...p.workMode, m],
    }));
  };

  const steps = [
    { id: 1, label: 'Personal Info', icon: '👤' },
    { id: 2, label: 'Skills & Interests', icon: '⚡' },
    { id: 3, label: 'Preferences', icon: '🎯' },
    { id: 4, label: 'Achievements', icon: '🏆' },
  ];

  const readinessScore = Math.min(
    100,
    Math.round(
      (profile.skills.length * 5) +
      (Number(profile.cgpa) * 5) +
      (Number(profile.certifications) * 8) +
      (Number(profile.projects) * 7) +
      (Number(profile.hackathons) * 6) +
      (Number(profile.internships) * 10)
    )
  );

  return (
    <AppLayout activeRoute="/profile-builder">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-800 text-foreground">Profile Builder</h1>
          <p className="text-muted-foreground mt-1 text-sm sm:text-base">
            Complete your profile to get AI-powered internship and freelancer recommendations.
          </p>
        </div>

        {/* Readiness preview bar */}
        <div className="glass-card rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-600 text-foreground">Profile Readiness Score</span>
              <span className="text-lg font-800 gradient-text">{readinessScore}%</span>
            </div>
            <div className="w-full h-2 rounded-full" style={{ background: 'var(--muted)' }}>
              <div
                className="h-2 rounded-full skill-bar-fill"
                style={{
                  width: `${readinessScore}%`,
                  background: 'linear-gradient(90deg, var(--primary), var(--accent))',
                }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-1.5">
              {readinessScore >= 80 ? '🎉 Excellent! You\'ll get top internship matches.' : readinessScore >= 60 ? '👍 Good profile. Add more details to improve matches.' : '📝 Fill in more details to unlock AI recommendations.'}
            </p>
          </div>
          {saved && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-600" style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', color: '#10B981' }}>
              ✓ Profile Saved
            </div>
          )}
        </div>

        {/* Step indicators */}
        <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-1">
          {steps.map((s) => (
            <button
              key={`step-${s.id}`}
              onClick={() => setStep(s.id)}
              className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-600 transition-all shrink-0 active:scale-95"
              style={{
                background: step === s.id ? 'var(--primary)' : 'rgba(255,255,255,0.04)',
                color: step === s.id ? 'white' : 'var(--muted-foreground)',
                border: `1px solid ${step === s.id ? 'var(--primary)' : 'var(--border)'}`,
              }}
            >
              <span>{s.icon}</span>
              <span className="hidden sm:inline">{s.label}</span>
              <span className="sm:hidden">{s.id}</span>
            </button>
          ))}
        </div>

        {/* Step content */}
        <div className="glass-card rounded-2xl p-5 sm:p-7 space-y-5">
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-lg font-700 text-foreground">Personal Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: 'Full Name', key: 'name', placeholder: 'Arjun Mehta' },
                  { label: 'Email', key: 'email', placeholder: 'arjun@example.com' },
                  { label: 'College / University', key: 'college', placeholder: 'IIT Bombay' },
                  { label: 'Branch / Degree', key: 'branch', placeholder: 'B.Tech CSE' },
                  { label: 'Year of Study', key: 'year', placeholder: '3rd Year' },
                  { label: 'CGPA / GPA', key: 'cgpa', placeholder: '8.4' },
                ].map(({ label, key, placeholder }) => (
                  <div key={`field-${key}`}>
                    <label className="block text-xs font-600 text-muted-foreground mb-1.5">{label}</label>
                    <input
                      type="text"
                      value={(profile as Record<string, string | string[]>)[key] as string}
                      onChange={(e) => setProfile(p => ({ ...p, [key]: e.target.value }))}
                      placeholder={placeholder}
                      className="w-full px-3 py-2.5 rounded-xl text-sm text-foreground transition-all focus:outline-none"
                      style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}
                    />
                  </div>
                ))}
              </div>
              <div>
                <label className="block text-xs font-600 text-muted-foreground mb-1.5">Bio / About You</label>
                <textarea
                  value={profile.bio}
                  onChange={(e) => setProfile(p => ({ ...p, bio: e.target.value }))}
                  placeholder="Tell recruiters about yourself, your goals, and what makes you unique..."
                  rows={3}
                  className="w-full px-3 py-2.5 rounded-xl text-sm text-foreground transition-all focus:outline-none resize-none"
                  style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: 'GitHub URL', key: 'github', placeholder: 'github.com/username' },
                  { label: 'LinkedIn URL', key: 'linkedin', placeholder: 'linkedin.com/in/username' },
                  { label: 'Portfolio URL', key: 'portfolio', placeholder: 'yourportfolio.com' },
                ].map(({ label, key, placeholder }) => (
                  <div key={`link-${key}`}>
                    <label className="block text-xs font-600 text-muted-foreground mb-1.5">{label}</label>
                    <input
                      type="text"
                      value={(profile as Record<string, string | string[]>)[key] as string}
                      onChange={(e) => setProfile(p => ({ ...p, [key]: e.target.value }))}
                      placeholder={placeholder}
                      className="w-full px-3 py-2.5 rounded-xl text-sm text-foreground transition-all focus:outline-none"
                      style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <h2 className="text-lg font-700 text-foreground">Skills & Interests</h2>
              <div>
                <p className="text-sm font-600 text-foreground mb-3">Technical Skills <span className="text-muted-foreground font-400">({profile.skills.length} selected)</span></p>
                <div className="flex flex-wrap gap-2">
                  {skills.map((s) => (
                    <button
                      key={`skill-${s}`}
                      onClick={() => toggleSkill(s)}
                      className="px-3 py-1.5 rounded-xl text-sm font-500 transition-all active:scale-95"
                      style={{
                        background: profile.skills.includes(s) ? 'var(--primary)' : 'rgba(255,255,255,0.04)',
                        color: profile.skills.includes(s) ? 'white' : 'var(--muted-foreground)',
                        border: `1px solid ${profile.skills.includes(s) ? 'var(--primary)' : 'var(--border)'}`,
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-600 text-foreground mb-3">Industry Interests <span className="text-muted-foreground font-400">({profile.interests.length} selected)</span></p>
                <div className="flex flex-wrap gap-2">
                  {interests.map((i) => (
                    <button
                      key={`interest-${i}`}
                      onClick={() => toggleInterest(i)}
                      className="px-3 py-1.5 rounded-xl text-sm font-500 transition-all active:scale-95"
                      style={{
                        background: profile.interests.includes(i) ? 'rgba(0,212,255,0.2)' : 'rgba(255,255,255,0.04)',
                        color: profile.interests.includes(i) ? 'var(--accent)' : 'var(--muted-foreground)',
                        border: `1px solid ${profile.interests.includes(i) ? 'var(--accent)' : 'var(--border)'}`,
                      }}
                    >
                      {i}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <h2 className="text-lg font-700 text-foreground">Work Preferences</h2>
              <div>
                <p className="text-sm font-600 text-foreground mb-3">Preferred Work Mode</p>
                <div className="flex flex-wrap gap-2">
                  {workModes.map((m) => (
                    <button
                      key={`mode-${m}`}
                      onClick={() => toggleMode(m)}
                      className="px-4 py-2 rounded-xl text-sm font-600 transition-all active:scale-95"
                      style={{
                        background: profile.workMode.includes(m) ? 'rgba(139,92,246,0.2)' : 'rgba(255,255,255,0.04)',
                        color: profile.workMode.includes(m) ? 'var(--purple)' : 'var(--muted-foreground)',
                        border: `1px solid ${profile.workMode.includes(m) ? 'var(--purple)' : 'var(--border)'}`,
                      }}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <p className="text-sm font-600 text-foreground">Minimum Stipend</p>
                  <span className="text-sm font-700 tabular-nums" style={{ color: 'var(--accent)' }}>₹{(Number(profile.stipendMin) / 1000).toFixed(0)}K/mo</span>
                </div>
                <input
                  type="range" min={5000} max={80000} step={5000}
                  value={profile.stipendMin}
                  onChange={(e) => setProfile(p => ({ ...p, stipendMin: e.target.value }))}
                  className="w-full h-2 rounded-full appearance-none cursor-pointer"
                  style={{ accentColor: 'var(--accent)' }}
                />
                <div className="flex justify-between mt-1">
                  <span className="text-xs text-muted-foreground">₹5K</span>
                  <span className="text-xs text-muted-foreground">₹80K</span>
                </div>
              </div>
              <div className="glass-card rounded-xl p-4" style={{ background: 'rgba(108,99,255,0.06)' }}>
                <p className="text-sm font-600 text-foreground mb-2">🤖 AI Recommendation Preview</p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Based on your skills in <span className="text-primary font-600">{profile.skills.slice(0, 3).join(', ')}</span> and interest in <span className="text-accent font-600">{profile.interests.slice(0, 2).join(', ')}</span>, you'll be matched with <span className="text-foreground font-600">top {profile.workMode.join('/')} internships</span> paying ₹{(Number(profile.stipendMin) / 1000).toFixed(0)}K+/mo.
                </p>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5">
              <h2 className="text-lg font-700 text-foreground">Achievements & Experience</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Certifications', key: 'certifications', icon: '🎓', color: 'var(--primary)' },
                  { label: 'Projects', key: 'projects', icon: '💻', color: 'var(--accent)' },
                  { label: 'Hackathons', key: 'hackathons', icon: '⚡', color: 'var(--purple)' },
                  { label: 'Internships', key: 'internships', icon: '🏢', color: 'var(--emerald)' },
                ].map(({ label, key, icon, color }) => (
                  <div key={`achieve-${key}`} className="glass-card rounded-xl p-4 text-center">
                    <div className="text-2xl mb-2">{icon}</div>
                    <input
                      type="number"
                      min={0}
                      max={20}
                      value={(profile as Record<string, string | string[]>)[key] as string}
                      onChange={(e) => setProfile(p => ({ ...p, [key]: e.target.value }))}
                      className="w-full text-center text-2xl font-800 bg-transparent focus:outline-none tabular-nums"
                      style={{ color }}
                    />
                    <p className="text-xs text-muted-foreground mt-1">{label}</p>
                  </div>
                ))}
              </div>
              <div className="glass-card rounded-xl p-4" style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.2)' }}>
                <p className="text-sm font-700 mb-1" style={{ color: '#10B981' }}>🎯 Your Readiness Score: {readinessScore}%</p>
                <p className="text-xs text-muted-foreground">
                  {readinessScore >= 80
                    ? 'Outstanding! You\'re in the top 15% of candidates. Expect premium internship matches.'
                    : readinessScore >= 60
                    ? 'Strong profile. Add 1-2 more certifications or projects to reach the top tier.'
                    : 'Keep building. Complete more projects and certifications to boost your score.'}
                </p>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
            <button
              onClick={() => setStep(s => Math.max(1, s - 1))}
              disabled={step === 1}
              className="px-5 py-2.5 rounded-xl text-sm font-600 transition-all active:scale-95 disabled:opacity-40"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', color: 'var(--foreground)' }}
            >
              ← Previous
            </button>
            <span className="text-xs text-muted-foreground">{step} / {steps.length}</span>
            {step < steps.length ? (
              <button
                onClick={() => setStep(s => Math.min(steps.length, s + 1))}
                className="btn-primary px-5 py-2.5 rounded-xl text-sm font-600 text-white active:scale-95"
              >
                Next →
              </button>
            ) : (
              <button
                onClick={() => setSaved(true)}
                className="btn-primary px-6 py-2.5 rounded-xl text-sm font-600 text-white active:scale-95"
              >
                Save Profile ✓
              </button>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
