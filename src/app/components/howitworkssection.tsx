import React from 'react';

const steps = [
  {
    id: 'step-profile',
    num: '01',
    title: 'Build your profile',
    description: 'Add your skills, upload your resume, link your portfolio, and set your internship preferences in under 5 minutes.',
    icon: '👤',
  },
  {
    id: 'step-assess',
    num: '02',
    title: 'Take skill assessments',
    description: 'Complete AI-proctored aptitude, coding, and communication tests. Your readiness score updates instantly.',
    icon: '🧠',
  },
  {
    id: 'step-match',
    num: '03',
    title: 'Get AI-matched',
    description: 'Our model scans 5,000+ active internship listings and ranks them by your personal compatibility score.',
    icon: '⚡',
  },
  {
    id: 'step-apply',
    num: '04',
    title: 'Apply & track',
    description: 'One-click apply with your auto-generated resume. Track every application from submission to offer in one pipeline.',
    icon: '🚀',
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-600 tracking-widest uppercase mb-3" style={{ color: 'var(--primary)' }}>
            Simple process
          </p>
          <h2 className="text-hero-md font-800 text-foreground">
            From zero to <span className="gradient-text-cyan">placed</span>, in weeks.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-10 left-1/4 right-1/4 h-px" style={{ background: 'linear-gradient(90deg, transparent, var(--primary), var(--accent), transparent)' }} />

          {steps?.map((step, i) => (
            <div key={step?.id} className="glass-card glass-card-hover rounded-2xl p-6 text-center relative" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center text-3xl"
                style={{ background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.2)' }}>
                {step?.icon}
              </div>
              <div className="text-xs font-800 tracking-widest mb-2" style={{ color: 'var(--primary)' }}>{step?.num}</div>
              <h3 className="text-base font-700 text-foreground mb-2">{step?.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step?.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}