'use client';
import React, { useRef, useCallback, useState } from 'react';

interface Internship {
  id: string;
  company: string;
  role: string;
  logo: string;
  match: number;
  stipend: string;
  duration: string;
  location: string;
  mode: 'Remote' | 'Hybrid' | 'Onsite';
  skills: string[];
  missingSkills: string[];
  posted: string;
  applicants: number;
  accentColor: string;
}

const internships: Internship[] = [
  {
    id: 'int-1', company: 'Google', role: 'SWE Intern — Frontend', logo: '🔵',
    match: 94, stipend: '₹80K/mo', duration: '3 months', location: 'Bangalore',
    mode: 'Hybrid', skills: ['React', 'TypeScript', 'GraphQL'], missingSkills: ['Go'],
    posted: '2h ago', applicants: 142, accentColor: '#6C63FF',
  },
  {
    id: 'int-2', company: 'Razorpay', role: 'Full Stack Intern', logo: '💳',
    match: 91, stipend: '₹60K/mo', duration: '6 months', location: 'Bangalore',
    mode: 'Remote', skills: ['Node.js', 'React', 'PostgreSQL'], missingSkills: [],
    posted: '5h ago', applicants: 89, accentColor: '#00D4FF',
  },
  {
    id: 'int-3', company: 'Swiggy', role: 'Backend Engineer Intern', logo: '🍔',
    match: 87, stipend: '₹55K/mo', duration: '4 months', location: 'Bangalore',
    mode: 'Hybrid', skills: ['Python', 'Django', 'Redis'], missingSkills: ['Kafka'],
    posted: '1d ago', applicants: 203, accentColor: '#F59E0B',
  },
  {
    id: 'int-4', company: 'CRED', role: 'Product Design Intern', logo: '💎',
    match: 82, stipend: '₹50K/mo', duration: '3 months', location: 'Bangalore',
    mode: 'Onsite', skills: ['Figma', 'UI/UX', 'Prototyping'], missingSkills: ['Motion Design'],
    posted: '2d ago', applicants: 67, accentColor: '#8B5CF6',
  },
  {
    id: 'int-5', company: 'PhonePe', role: 'ML Engineer Intern', logo: '📱',
    match: 78, stipend: '₹65K/mo', duration: '6 months', location: 'Pune',
    mode: 'Hybrid', skills: ['Python', 'TensorFlow', 'SQL'], missingSkills: ['Spark', 'Scala'],
    posted: '3d ago', applicants: 118, accentColor: '#10B981',
  },
  {
    id: 'int-6', company: 'Meesho', role: 'Data Analyst Intern', logo: '🛍️',
    match: 74, stipend: '₹40K/mo', duration: '3 months', location: 'Remote',
    mode: 'Remote', skills: ['SQL', 'Python', 'Tableau'], missingSkills: ['dbt'],
    posted: '4d ago', applicants: 156, accentColor: '#F43F5E',
  },
];

function getMatchColor(match: number) {
  if (match >= 90) return '#10B981';
  if (match >= 80) return '#6C63FF';
  if (match >= 70) return '#F59E0B';
  return '#F43F5E';
}

function getModeStyle(mode: string) {
  if (mode === 'Remote') return { bg: 'rgba(16,185,129,0.12)', color: '#10B981' };
  if (mode === 'Hybrid') return { bg: 'rgba(108,99,255,0.12)', color: '#6C63FF' };
  return { bg: 'rgba(0,212,255,0.12)', color: '#00D4FF' };
}

function InternshipCard({ internship }: { internship: Internship }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const gradientRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    const gradient = gradientRef.current;
    if (!card || !gradient) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;

    // Tilt effect
    const rotateX = ((y - cy) / cy) * -8;
    const rotateY = ((x - cx) / cx) * 8;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(4px)`;

    // Mouse-follow gradient
    gradient.style.opacity = '1';
    gradient.style.background = `radial-gradient(300px circle at ${x}px ${y}px, ${internship.accentColor}22, transparent 70%)`;
  }, [internship.accentColor]);

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    const gradient = gradientRef.current;
    if (card) card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    if (gradient) gradient.style.opacity = '0';
    setIsHovered(false);
  }, []);

  const matchColor = getMatchColor(internship.match);
  const modeStyle = getModeStyle(internship.mode);
  const circumference = 2 * Math.PI * 16;
  const offset = circumference - (internship.match / 100) * circumference;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="glass-card rounded-2xl p-5 cursor-pointer relative overflow-hidden"
      style={{
        transition: 'transform 0.15s ease, box-shadow 0.2s ease, border-color 0.2s ease',
        borderColor: isHovered ? `${internship.accentColor}44` : undefined,
        boxShadow: isHovered ? `0 20px 40px ${internship.accentColor}20` : undefined,
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Mouse-follow gradient overlay */}
      <div
        ref={gradientRef}
        className="absolute inset-0 pointer-events-none rounded-2xl"
        style={{ opacity: 0, transition: 'opacity 0.2s ease' }}
      />

      {/* Header */}
      <div className="flex items-start justify-between mb-4 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0"
            style={{ background: `${internship.accentColor}18`, border: `1px solid ${internship.accentColor}30` }}>
            {internship.logo}
          </div>
          <div>
            <p className="text-sm font-700 text-foreground leading-tight">{internship.role}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{internship.company} · {internship.location}</p>
          </div>
        </div>
        {/* Match ring */}
        <div className="flex flex-col items-center shrink-0">
          <svg width="40" height="40" viewBox="0 0 40 40">
            <circle cx="20" cy="20" r="16" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4" />
            <circle
              cx="20" cy="20" r="16"
              fill="none"
              stroke={matchColor}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              transform="rotate(-90 20 20)"
              style={{ filter: `drop-shadow(0 0 4px ${matchColor}80)` }}
            />
            <text x="20" y="24" textAnchor="middle" fill={matchColor} fontSize="9" fontWeight="700">{internship.match}%</text>
          </svg>
          <span className="text-xs text-muted-foreground mt-0.5">match</span>
        </div>
      </div>

      {/* Meta row */}
      <div className="flex flex-wrap gap-2 mb-4 relative z-10">
        <span className="text-xs px-2 py-0.5 rounded-full font-600"
          style={{ background: modeStyle.bg, color: modeStyle.color }}>
          {internship.mode}
        </span>
        <span className="text-xs px-2 py-0.5 rounded-full font-600"
          style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--muted-foreground)' }}>
          {internship.duration}
        </span>
        <span className="text-xs px-2 py-0.5 rounded-full font-600"
          style={{ background: 'rgba(16,185,129,0.1)', color: '#10B981' }}>
          {internship.stipend}
        </span>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-1.5 mb-4 relative z-10">
        {internship.skills?.map((skill) => (
          <span key={`skill-${internship.id}-${skill}`}
            className="text-xs px-2 py-0.5 rounded-lg font-500"
            style={{ background: `${internship.accentColor}15`, color: internship.accentColor, border: `1px solid ${internship.accentColor}25` }}>
            {skill}
          </span>
        ))}
        {internship.missingSkills?.map((skill) => (
          <span key={`missing-${internship.id}-${skill}`}
            className="text-xs px-2 py-0.5 rounded-lg font-500"
            style={{ background: 'rgba(244,63,94,0.1)', color: '#F43F5E', border: '1px solid rgba(244,63,94,0.2)' }}>
            + {skill}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground">{internship.posted}</span>
          <span className="text-xs text-muted-foreground">{internship.applicants} applicants</span>
        </div>
        <button
          className="text-xs font-600 px-3 py-1.5 rounded-xl transition-all active:scale-95"
          style={{
            background: `linear-gradient(135deg, ${internship.accentColor}30, ${internship.accentColor}15)`,
            border: `1px solid ${internship.accentColor}40`,
            color: internship.accentColor,
          }}
        >
          Apply Now
        </button>
      </div>
    </div>
  );
}

export default function InternshipGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {internships?.map((internship) => (
        <InternshipCard key={internship.id} internship={internship} />
      ))}
    </div>
  );
}