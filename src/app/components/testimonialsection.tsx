import React from 'react';

const testimonials = [
  {
    id: 'testimonial-priya',
    name: 'Priya Sharma',
    role: 'B.Tech CSE, VIT Vellore',
    company: 'Interning at Razorpay',
    avatar: 'P',
    avatarColor: '#6C63FF',
    quote: "SkillSphere\'s AI matched me to Razorpay with a 91% score. The resume builder\'s ATS checker helped me go from 52 to 89 in one session. Got the offer in 3 weeks.",
    badge: '🏆 Top 5% Scorer',
  },
  {
    id: 'testimonial-rohan',
    name: 'Rohan Verma',
    role: 'B.Tech ECE, BITS Pilani',
    company: 'Placed at Microsoft',
    avatar: 'R',
    avatarColor: '#00D4FF',
    quote: "The readiness dashboard showed exactly where I was weak — system design. Followed the roadmap for 6 weeks, my score went from 61 to 84. Microsoft campus offer followed.",
    badge: '⚡ 14-day Streak',
  },
  {
    id: 'testimonial-sneha',
    name: 'Sneha Nair',
    role: 'B.Des, NID Ahmedabad',
    company: 'Freelancing via SkillSphere',
    avatar: 'S',
    avatarColor: '#8B5CF6',
    quote: "Listed my design services on the marketplace and landed 4 clients in the first month. Earning ₹35K/month while still in college. The booking and chat system is seamless.",
    badge: '⭐ 4.9 Rating',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-600 tracking-widest uppercase mb-3" style={{ color: 'var(--accent)' }}>
            Real students, real results
          </p>
          <h2 className="text-hero-md font-800 text-foreground">
            Stories that <span className="gradient-text">inspire.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials?.map((t) => (
            <div key={t?.id} className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col">
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5]?.map((s) => (
                  <span key={`star-${t?.id}-${s}`} className="text-amber text-sm">★</span>
                ))}
              </div>

              <blockquote className="text-sm text-muted-foreground leading-relaxed flex-1 mb-6">
                &ldquo;{t?.quote}&rdquo;
              </blockquote>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center font-700 text-sm text-white shrink-0"
                  style={{ background: t?.avatarColor }}>
                  {t?.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-700 text-foreground">{t?.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{t?.role}</p>
                  <p className="text-xs font-600 truncate" style={{ color: 'var(--accent)' }}>{t?.company}</p>
                </div>
                <span className="text-xs font-600 px-2 py-1 rounded-full shrink-0"
                  style={{ background: 'rgba(108,99,255,0.1)', color: 'var(--primary)', border: '1px solid rgba(108,99,255,0.2)' }}>
                  {t?.badge}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}