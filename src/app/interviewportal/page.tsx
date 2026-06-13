'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';

type InterviewType = 'mock-video' | 'demo' | 'quiz' | 'prev-questions' | 'assessment' | null;

const interviewTypes = [
  {
    id: 'mock-video' as InterviewType,
    icon: '🎥',
    title: 'Mock Interview Videos',
    description: 'Watch AI-analyzed mock interviews and learn from top performers.',
    color: 'var(--primary)',
    badge: 'Popular',
    count: '240+ videos',
  },
  {
    id: 'demo' as InterviewType,
    icon: '🤖',
    title: 'Demo Interview',
    description: 'Practice with an AI interviewer. Get real-time feedback on answers.',
    color: 'var(--accent)',
    badge: 'AI-Powered',
    count: 'Live session',
  },
  {
    id: 'quiz' as InterviewType,
    icon: '⚡',
    title: 'Quick Quiz',
    description: 'Timed MCQ rounds on DSA, System Design, and Core CS subjects.',
    color: 'var(--purple)',
    badge: 'Timed',
    count: '1200+ questions',
  },
  {
    id: 'prev-questions' as InterviewType,
    icon: '📚',
    title: 'Previous Year Questions',
    description: 'Company-wise interview questions from Google, Amazon, Flipkart, and more.',
    color: 'var(--amber)',
    badge: 'Company-wise',
    count: '50+ companies',
  },
  {
    id: 'assessment' as InterviewType,
    icon: '📊',
    title: 'Skill Assessment',
    description: 'Comprehensive coding + aptitude assessments with detailed score reports.',
    color: 'var(--emerald)',
    badge: 'Certified',
    count: 'Get certified',
  },
];

const mockVideos = [
  { title: 'Google SWE L3 Mock Interview', company: 'Google', duration: '45 min', rating: 4.9, views: '12.4K', level: 'Hard', tags: ['DSA', 'System Design'] },
  { title: 'Amazon SDE-1 Behavioral Round', company: 'Amazon', duration: '30 min', rating: 4.8, views: '9.1K', level: 'Medium', tags: ['Behavioral', 'Leadership'] },
  { title: 'Flipkart Frontend Engineer Interview', company: 'Flipkart', duration: '40 min', rating: 4.7, views: '7.3K', level: 'Medium', tags: ['React', 'JavaScript'] },
  { title: 'Startup CTO Technical Screen', company: 'YC Startup', duration: '25 min', rating: 4.6, views: '5.8K', level: 'Easy', tags: ['Full Stack', 'Architecture'] },
];

const quizTopics = [
  { name: 'Data Structures & Algorithms', questions: 150, time: '60 min', difficulty: 'Hard', completed: 45 },
  { name: 'System Design Fundamentals', questions: 80, time: '45 min', difficulty: 'Medium', completed: 20 },
  { name: 'Operating Systems', questions: 100, time: '40 min', difficulty: 'Medium', completed: 60 },
  { name: 'Database Management', questions: 90, time: '35 min', difficulty: 'Easy', completed: 80 },
  { name: 'Computer Networks', questions: 70, time: '30 min', difficulty: 'Medium', completed: 30 },
];

const companies = ['Google', 'Amazon', 'Microsoft', 'Flipkart', 'Swiggy', 'Zomato', 'Razorpay', 'CRED', 'Meesho', 'PhonePe'];

const assessments = [
  { name: 'Full Stack Developer', duration: '90 min', questions: 45, badge: '🏅 Gold', score: null },
  { name: 'Data Science & ML', duration: '75 min', questions: 40, badge: '🥈 Silver', score: 82 },
  { name: 'Frontend Specialist', duration: '60 min', questions: 35, badge: '🏅 Gold', score: null },
  { name: 'Backend Engineering', duration: '80 min', questions: 42, badge: '🥉 Bronze', score: 71 },
];

export default function InterviewPortalPage() {
  const [selected, setSelected] = useState<InterviewType>(null);
  const [selectedCompany, setSelectedCompany] = useState('Google');
  const [demoStarted, setDemoStarted] = useState(false);
  const [demoQuestion, setDemoQuestion] = useState(0);

  const demoQuestions = [
    'Tell me about yourself and your background.',
    'Describe a challenging project you worked on. What was your approach?',
    'How do you handle tight deadlines and competing priorities?',
    'Where do you see yourself in 5 years?',
  ];

  const levelColor = (level: string) => {
    if (level === 'Hard') return 'var(--rose)';
    if (level === 'Medium') return 'var(--amber)';
    return 'var(--emerald)';
  };

  return (
    <AppLayout activeRoute="/interview-portal">
      <div className="max-w-screen-xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-800 text-foreground">Interview Portal</h1>
          <p className="text-muted-foreground mt-1 text-sm sm:text-base">
            Prepare smarter. Choose your interview mode and start practicing.
          </p>
        </div>

        {/* Type selector */}
        {!selected && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {interviewTypes.map((type) => (
              <button
                key={`type-${type.id}`}
                onClick={() => setSelected(type.id)}
                className="glass-card glass-card-hover rounded-2xl p-5 text-left transition-all active:scale-95 group"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-3xl">{type.icon}</span>
                  <span
                    className="text-xs font-600 px-2 py-0.5 rounded-full"
                    style={{ background: `${type.color}20`, color: type.color, border: `1px solid ${type.color}40` }}
                  >
                    {type.badge}
                  </span>
                </div>
                <h3 className="text-sm font-700 text-foreground mb-1 group-hover:text-primary transition-colors">{type.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-3">{type.description}</p>
                <p className="text-xs font-600" style={{ color: type.color }}>{type.count}</p>
              </button>
            ))}
          </div>
        )}

        {/* Back button */}
        {selected && (
          <button
            onClick={() => { setSelected(null); setDemoStarted(false); setDemoQuestion(0); }}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors active:scale-95"
          >
            ← Back to Interview Types
          </button>
        )}

        {/* Mock Video content */}
        {selected === 'mock-video' && (
          <div className="space-y-4">
            <h2 className="text-xl font-700 text-foreground">Mock Interview Videos</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {mockVideos.map((v, i) => (
                <div key={`video-${i}`} className="glass-card glass-card-hover rounded-2xl p-5 cursor-pointer">
                  <div
                    className="w-full h-32 sm:h-40 rounded-xl mb-4 flex items-center justify-center relative overflow-hidden"
                    style={{ background: 'linear-gradient(135deg, rgba(108,99,255,0.2), rgba(0,212,255,0.1))' }}
                  >
                    <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ background: 'rgba(108,99,255,0.3)', border: '2px solid var(--primary)' }}>
                      <svg width="20" height="20" fill="white" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                    </div>
                    <span className="absolute top-3 right-3 text-xs font-600 px-2 py-1 rounded-lg" style={{ background: 'rgba(0,0,0,0.6)', color: 'white' }}>{v.duration}</span>
                    <span className="absolute top-3 left-3 text-xs font-600 px-2 py-1 rounded-lg" style={{ background: `${levelColor(v.level)}20`, color: levelColor(v.level), border: `1px solid ${levelColor(v.level)}40` }}>{v.level}</span>
                  </div>
                  <h3 className="text-sm font-700 text-foreground mb-1">{v.title}</h3>
                  <p className="text-xs text-muted-foreground mb-3">{v.company}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1.5">
                      {v.tags.map((t) => (
                        <span key={`tag-${t}`} className="text-xs px-2 py-0.5 rounded-lg" style={{ background: 'rgba(108,99,255,0.1)', color: 'var(--primary)' }}>{t}</span>
                      ))}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <span>⭐ {v.rating}</span>
                      <span>· {v.views}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Demo Interview */}
        {selected === 'demo' && (
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-xl font-700 text-foreground">AI Demo Interview</h2>
            {!demoStarted ? (
              <div className="glass-card rounded-2xl p-6 sm:p-8 text-center space-y-5">
                <div className="w-20 h-20 rounded-full mx-auto flex items-center justify-center text-4xl" style={{ background: 'rgba(0,212,255,0.1)', border: '2px solid rgba(0,212,255,0.3)' }}>🤖</div>
                <div>
                  <h3 className="text-lg font-700 text-foreground mb-2">Ready to practice?</h3>
                  <p className="text-sm text-muted-foreground">Our AI interviewer will ask you 4 questions. Answer each one and get instant feedback on clarity, confidence, and content.</p>
                </div>
                <button
                  onClick={() => setDemoStarted(true)}
                  className="btn-primary px-8 py-3 rounded-xl font-600 text-white active:scale-95"
                >
                  Start Interview →
                </button>
              </div>
            ) : (
              <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-600 text-muted-foreground">Question {demoQuestion + 1} of {demoQuestions.length}</span>
                  <div className="flex gap-1">
                    {demoQuestions.map((_, i) => (
                      <div key={`dot-${i}`} className="w-2 h-2 rounded-full" style={{ background: i <= demoQuestion ? 'var(--primary)' : 'var(--border)' }} />
                    ))}
                  </div>
                </div>
                <div className="p-4 rounded-xl" style={{ background: 'rgba(108,99,255,0.08)', border: '1px solid rgba(108,99,255,0.2)' }}>
                  <p className="text-sm font-600 text-foreground">🤖 AI Interviewer:</p>
                  <p className="text-base text-foreground mt-2 leading-relaxed">{demoQuestions[demoQuestion]}</p>
                </div>
                <textarea
                  placeholder="Type your answer here..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl text-sm text-foreground resize-none focus:outline-none"
                  style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}
                />
                <div className="flex gap-3">
                  {demoQuestion < demoQuestions.length - 1 ? (
                    <button
                      onClick={() => setDemoQuestion(q => q + 1)}
                      className="btn-primary flex-1 py-2.5 rounded-xl font-600 text-white active:scale-95"
                    >
                      Next Question →
                    </button>
                  ) : (
                    <button
                      onClick={() => setDemoStarted(false)}
                      className="btn-primary flex-1 py-2.5 rounded-xl font-600 text-white active:scale-95"
                    >
                      Submit & Get Feedback ✓
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Quiz */}
        {selected === 'quiz' && (
          <div className="space-y-4">
            <h2 className="text-xl font-700 text-foreground">Quick Quiz</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {quizTopics.map((q, i) => (
                <div key={`quiz-${i}`} className="glass-card glass-card-hover rounded-2xl p-5">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-sm font-700 text-foreground">{q.name}</h3>
                    <span className="text-xs font-600 px-2 py-0.5 rounded-full shrink-0 ml-2" style={{ background: `${levelColor(q.difficulty)}20`, color: levelColor(q.difficulty) }}>{q.difficulty}</span>
                  </div>
                  <div className="flex gap-4 text-xs text-muted-foreground mb-3">
                    <span>📝 {q.questions} questions</span>
                    <span>⏱ {q.time}</span>
                  </div>
                  <div className="mb-3">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-600 text-foreground">{q.completed}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full" style={{ background: 'var(--muted)' }}>
                      <div className="h-1.5 rounded-full" style={{ width: `${q.completed}%`, background: 'linear-gradient(90deg, var(--primary), var(--accent))' }} />
                    </div>
                  </div>
                  <button className="w-full py-2 rounded-xl text-xs font-600 transition-all active:scale-95" style={{ background: 'rgba(108,99,255,0.1)', color: 'var(--primary)', border: '1px solid rgba(108,99,255,0.2)' }}>
                    {q.completed > 0 ? 'Continue Quiz →' : 'Start Quiz →'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Previous Year Questions */}
        {selected === 'prev-questions' && (
          <div className="space-y-4">
            <h2 className="text-xl font-700 text-foreground">Previous Year Questions</h2>
            <div className="flex flex-wrap gap-2 mb-4">
              {companies.map((c) => (
                <button
                  key={`company-${c}`}
                  onClick={() => setSelectedCompany(c)}
                  className="px-3 py-1.5 rounded-xl text-xs font-600 transition-all active:scale-95"
                  style={{
                    background: selectedCompany === c ? 'var(--primary)' : 'rgba(255,255,255,0.04)',
                    color: selectedCompany === c ? 'white' : 'var(--muted-foreground)',
                    border: `1px solid ${selectedCompany === c ? 'var(--primary)' : 'var(--border)'}`,
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="space-y-3">
              {[
                { q: 'Implement LRU Cache with O(1) get and put operations.', type: 'Coding', year: '2024', difficulty: 'Hard' },
                { q: 'Design a URL shortener like bit.ly. Discuss scalability.', type: 'System Design', year: '2024', difficulty: 'Medium' },
                { q: 'Find the longest palindromic substring in a string.', type: 'Coding', year: '2023', difficulty: 'Medium' },
                { q: 'Explain the difference between process and thread.', type: 'Theory', year: '2023', difficulty: 'Easy' },
                { q: 'Design a distributed rate limiter.', type: 'System Design', year: '2023', difficulty: 'Hard' },
              ].map((item, i) => (
                <div key={`pq-${i}`} className="glass-card rounded-xl p-4 flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="flex-1">
                    <p className="text-sm text-foreground font-500">{item.q}</p>
                    <div className="flex gap-2 mt-2">
                      <span className="text-xs px-2 py-0.5 rounded-lg" style={{ background: 'rgba(108,99,255,0.1)', color: 'var(--primary)' }}>{item.type}</span>
                      <span className="text-xs px-2 py-0.5 rounded-lg" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--muted-foreground)' }}>{item.year}</span>
                      <span className="text-xs px-2 py-0.5 rounded-lg" style={{ background: `${levelColor(item.difficulty)}15`, color: levelColor(item.difficulty) }}>{item.difficulty}</span>
                    </div>
                  </div>
                  <button className="shrink-0 px-4 py-2 rounded-xl text-xs font-600 transition-all active:scale-95" style={{ background: 'rgba(108,99,255,0.1)', color: 'var(--primary)', border: '1px solid rgba(108,99,255,0.2)' }}>
                    Solve →
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Assessments */}
        {selected === 'assessment' && (
          <div className="space-y-4">
            <h2 className="text-xl font-700 text-foreground">Skill Assessments</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {assessments.map((a, i) => (
                <div key={`assess-${i}`} className="glass-card glass-card-hover rounded-2xl p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-sm font-700 text-foreground">{a.name}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{a.duration} · {a.questions} questions</p>
                    </div>
                    <span className="text-lg">{a.badge.split(' ')[0]}</span>
                  </div>
                  {a.score ? (
                    <div className="mb-4">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">Your Score</span>
                        <span className="font-700 text-foreground">{a.score}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full" style={{ background: 'var(--muted)' }}>
                        <div className="h-2 rounded-full" style={{ width: `${a.score}%`, background: 'linear-gradient(90deg, var(--primary), var(--accent))' }} />
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">Completed · {a.badge}</p>
                    </div>
                  ) : (
                    <div className="mb-4 p-3 rounded-xl text-center" style={{ background: 'rgba(255,255,255,0.03)', border: '1px dashed var(--border)' }}>
                      <p className="text-xs text-muted-foreground">Not attempted yet</p>
                    </div>
                  )}
                  <button className="w-full py-2.5 rounded-xl text-sm font-600 transition-all active:scale-95 btn-primary text-white">
                    {a.score ? 'Retake Assessment' : 'Start Assessment →'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
