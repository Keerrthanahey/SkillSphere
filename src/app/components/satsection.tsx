'use client';
import React, { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 48000, suffix: '+', label: 'Students Placed', description: 'across 500+ colleges' },
  { value: 1200, suffix: '+', label: 'Partner Companies', description: 'actively hiring via SkillSphere' },
  { value: 94, suffix: '%', label: 'Placement Rate', description: 'for active users above 75 score' },
  { value: 3.2, suffix: 'x', label: 'Faster Placement', description: 'vs traditional job portals' },
];

function useCountUp(target: number, duration: number, triggered: boolean) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!triggered) return;
    const isDecimal = target % 1 !== 0;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setValue(target);
        clearInterval(timer);
      } else {
        setValue(isDecimal ? parseFloat(current.toFixed(1)) : Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target, duration, triggered]);

  return value;
}

function StatCard({ stat, triggered }: { stat: (typeof stats)[0]; triggered: boolean }) {
  const count = useCountUp(stat.value, 1500, triggered);
  return (
    <div className="glass-card glass-card-hover rounded-2xl p-6 text-center">
      <p className="text-4xl font-800 tabular-nums gradient-text mb-1">
        {stat.value % 1 !== 0 ? count.toFixed(1) : count.toLocaleString()}{stat.suffix}
      </p>
      <p className="text-base font-600 text-foreground mb-1">{stat.label}</p>
      <p className="text-sm text-muted-foreground">{stat.description}</p>
    </div>
  );
}

export default function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setTriggered(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-20">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {stats.map((stat) => (
            <StatCard key={`stat-${stat.label}`} stat={stat} triggered={triggered} />
          ))}
        </div>
      </div>
    </section>
  );
}