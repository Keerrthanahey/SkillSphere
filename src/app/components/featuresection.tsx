import React from 'react';

const features = [
  {
    id: 'feature-readiness',
    icon: '🎯',
    title: 'Placement Readiness Dashboard',
    description: 'Track your composite readiness score across 5 skill dimensions. Get AI-generated improvement roadmaps and gamification badges as you level up.',
    tags: ['Readiness Score', 'Skill Tracking', 'Badges', 'Roadmap'],
    accent: '#6C63FF',
    highlight: true,
  },
  {
    id: 'feature-internship',
    icon: '🤖',
    title: 'AI Internship Matching',
    description: 'Upload your profile once. Our AI matches you to internships with a compatibility score, skill gap analysis, and personalized recommendations.',
    tags: ['Match %', 'Skill Fit', 'Auto-apply', 'Tracker'],
    accent: '#00D4FF',
    highlight: false,
  },
  {
    id: 'feature-resume',
    icon: '📄',
    title: 'AI Resume Builder',
    description: 'Professional templates, auto-generated summaries, real-time ATS scoring, and one-click PDF export. Your resume, always placement-ready.',
    tags: ['ATS Score', 'Templates', 'PDF Export', 'AI Summary'],
    accent: '#8B5CF6',
    highlight: false,
  },
  {
    id: 'feature-freelance',
    icon: '💼',
    title: 'Freelancer Marketplace',
    description: 'Discover verified student freelancers for design, development, content, and more. Book instantly, chat built-in, transparent pricing.',
    tags: ['Verified', 'Instant Book', 'Reviews', '6 Categories'],
    accent: '#10B981',
    highlight: false,
  },
  {
    id: 'feature-analytics',
    icon: '📊',
    title: 'Career Analytics',
    description: 'Visualize skill growth over time, predict placement probability, track interview performance trends, and benchmark against peers.',
    tags: ['Growth Chart', 'Prediction', 'Benchmarks', 'Trends'],
    accent: '#F59E0B',
    highlight: false,
  },
  {
    id: 'feature-recruiter',
    icon: '🏢',
    title: 'Recruiter Portal',
    description: 'Post internships, rank candidates by AI skill-fit score, manage applicant pipeline, and connect with pre-screened talent instantly.',
    tags: ['AI Ranking', 'Pipeline', 'Skill-fit', 'Analytics'],
    accent: '#F43F5E',
    highlight: false,
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-600 tracking-widest uppercase mb-3" style={{ color: 'var(--accent)' }}>
            Everything you need
          </p>
          <h2 className="text-hero-md font-800 text-foreground">
            Six platforms. <span className="gradient-text">One ecosystem.</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground mx-auto" style={{ maxWidth: '560px' }}>
            Stop switching between LinkedIn, Internshala, Resume.io, and Upwork. SkillSphere replaces all of them with one intelligent platform.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features?.map((f) => (
            <div
              key={f?.id}
              className={`glass-card glass-card-hover rounded-2xl p-6 ${f?.highlight ? 'glow-primary' : ''}`}
              style={f?.highlight ? { borderColor: 'rgba(108,99,255,0.4)' } : {}}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0"
                  style={{ background: `${f?.accent}18`, border: `1px solid ${f?.accent}30` }}>
                  {f?.icon}
                </div>
                <div>
                  <h3 className="text-base font-700 text-foreground">{f?.title}</h3>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{f?.description}</p>
              <div className="flex flex-wrap gap-2">
                {f?.tags?.map((tag) => (
                  <span
                    key={`tag-${f?.id}-${tag}`}
                    className="text-xs font-500 px-2.5 py-1 rounded-full"
                    style={{ background: `${f?.accent}12`, color: f?.accent, border: `1px solid ${f?.accent}25` }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}