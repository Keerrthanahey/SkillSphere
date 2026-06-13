export default function DashboardGreeting() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 className="text-2xl font-700 text-foreground">
          Good afternoon, Arjun 👋
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Saturday, 13 Jun 2026 · Campus placements in <span className="font-600 text-amber">47 days</span>
        </p>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl"
          style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.25)' }}>
          <span className="text-lg">🔥</span>
          <span className="font-700 text-amber tabular-nums">14</span>
          <span className="text-sm text-muted-foreground">day streak</span>
        </div>
        <a
          href="/ai-internship-matching-screen"
          className="btn-primary px-4 py-2 rounded-xl text-sm font-600 text-white inline-flex items-center gap-2"
        >
          <span>Find Internships</span>
          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M3 7h8M9 4l3 3-3 3" />
          </svg>
        </a>
      </div>
    </div>
  );
}