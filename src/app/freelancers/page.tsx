'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';

interface Freelancer {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  reviews: number;
  hourlyRate: string;
  skills: string[];
  category: string;
  verified: boolean;
  available: boolean;
  completedProjects: number;
  location: string;
  accentColor: string;
}

const freelancers: Freelancer[] = [
  { id: 'f1', name: 'Priya Sharma', role: 'UI/UX Designer', avatar: '👩‍🎨', rating: 4.9, reviews: 87, hourlyRate: '₹800/hr', skills: ['Figma', 'Prototyping', 'User Research'], category: 'UI/UX', verified: true, available: true, completedProjects: 124, location: 'Mumbai', accentColor: '#8B5CF6' },
  { id: 'f2', name: 'Rahul Verma', role: 'Full Stack Developer', avatar: '👨‍💻', rating: 4.8, reviews: 63, hourlyRate: '₹1,200/hr', skills: ['React', 'Node.js', 'PostgreSQL'], category: 'Web Dev', verified: true, available: true, completedProjects: 89, location: 'Bangalore', accentColor: '#6C63FF' },
  { id: 'f3', name: 'Ananya Patel', role: 'Video Editor', avatar: '👩‍💼', rating: 4.7, reviews: 45, hourlyRate: '₹600/hr', skills: ['Premiere Pro', 'After Effects', 'Color Grading'], category: 'Video', verified: false, available: true, completedProjects: 67, location: 'Pune', accentColor: '#F59E0B' },
  { id: 'f4', name: 'Karan Singh', role: 'Graphic Designer', avatar: '🧑‍🎨', rating: 4.9, reviews: 112, hourlyRate: '₹700/hr', skills: ['Illustrator', 'Photoshop', 'Branding'], category: 'Design', verified: true, available: false, completedProjects: 203, location: 'Delhi', accentColor: '#00D4FF' },
  { id: 'f5', name: 'Meera Nair', role: 'Content Writer', avatar: '👩‍💻', rating: 4.6, reviews: 38, hourlyRate: '₹400/hr', skills: ['SEO Writing', 'Copywriting', 'Blogging'], category: 'Writing', verified: true, available: true, completedProjects: 156, location: 'Chennai', accentColor: '#10B981' },
  { id: 'f6', name: 'Dev Kapoor', role: 'Photographer', avatar: '📸', rating: 4.8, reviews: 71, hourlyRate: '₹1,500/hr', skills: ['Portrait', 'Product Photography', 'Lightroom'], category: 'Photography', verified: true, available: true, completedProjects: 98, location: 'Hyderabad', accentColor: '#F43F5E' },
];

const categories = ['All', 'UI/UX', 'Web Dev', 'Design', 'Video', 'Writing', 'Photography'];

export default function FreelancersPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = freelancers.filter(f => {
    const matchCat = activeCategory === 'All' || f.category === activeCategory;
    const matchSearch = f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCat && matchSearch;
  });

  return (
    <AppLayout activeRoute="/freelancers">
      <div className="max-w-screen-2xl mx-auto space-y-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-800 text-foreground">Freelancer Marketplace</h1>
            <p className="text-sm text-muted-foreground mt-0.5">Discover talented students for your projects</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-600 btn-primary text-white self-start sm:self-auto">
            <span>+</span> Post a Project
          </button>
        </div>

        {/* Search + Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">🔍</span>
            <input
              type="text"
              placeholder="Search by name, skill, or role..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm text-foreground outline-none"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)' }}
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-3 py-2 rounded-xl text-xs font-600 transition-all"
                style={{
                  background: activeCategory === cat ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                  color: activeCategory === cat ? 'white' : 'var(--muted-foreground)',
                  border: `1px solid ${activeCategory === cat ? 'var(--primary)' : 'var(--border)'}`,
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(f => (
            <div key={f.id} className="glass-card glass-card-hover rounded-2xl p-5">
              {/* Header */}
              <div className="flex items-start gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0"
                  style={{ background: `${f.accentColor}18`, border: `1px solid ${f.accentColor}30` }}>
                  {f.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-700 text-foreground truncate">{f.name}</p>
                    {f.verified && <span className="text-xs" title="Verified">✅</span>}
                  </div>
                  <p className="text-xs text-muted-foreground">{f.role}</p>
                  <p className="text-xs text-muted-foreground">{f.location}</p>
                </div>
                <div className="shrink-0">
                  <span className={`text-xs font-600 px-2 py-0.5 rounded-full ${f.available ? '' : 'opacity-60'}`}
                    style={{
                      background: f.available ? 'rgba(16,185,129,0.12)' : 'rgba(100,116,139,0.12)',
                      color: f.available ? '#10B981' : '#64748B',
                    }}>
                    {f.available ? '● Available' : '○ Busy'}
                  </span>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  <span className="text-amber-400 text-sm">★</span>
                  <span className="text-sm font-700 text-foreground">{f.rating}</span>
                  <span className="text-xs text-muted-foreground">({f.reviews} reviews)</span>
                </div>
                <span className="text-xs text-muted-foreground">·</span>
                <span className="text-xs text-muted-foreground">{f.completedProjects} projects</span>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {f.skills.map(skill => (
                  <span key={skill} className="text-xs px-2 py-0.5 rounded-lg font-500"
                    style={{ background: `${f.accentColor}12`, color: f.accentColor, border: `1px solid ${f.accentColor}20` }}>
                    {skill}
                  </span>
                ))}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-700" style={{ color: f.accentColor }}>{f.hourlyRate}</span>
                <button
                  className="text-xs font-600 px-4 py-2 rounded-xl transition-all active:scale-95"
                  style={{
                    background: f.available ? `linear-gradient(135deg, ${f.accentColor}30, ${f.accentColor}15)` : 'rgba(255,255,255,0.05)',
                    border: `1px solid ${f.available ? f.accentColor + '40' : 'var(--border)'}`,
                    color: f.available ? f.accentColor : 'var(--muted-foreground)',
                  }}
                  disabled={!f.available}
                >
                  {f.available ? 'Book Now' : 'Unavailable'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="glass-card rounded-2xl p-12 text-center">
            <p className="text-4xl mb-3">🔍</p>
            <p className="text-sm font-600 text-foreground">No freelancers found</p>
            <p className="text-xs text-muted-foreground mt-1">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
