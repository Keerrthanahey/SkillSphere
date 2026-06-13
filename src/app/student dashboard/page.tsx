import React from 'react';
import AppLayout from '@/components/AppLayout';
import DashboardGreeting from './components/DashboardGreeting';
import ReadinessHeroCard from './components/ReadinessHeroCard';
import KPICardsRow from './components/KPICardsRow';
import SkillDimensionsPanel from './components/SkillDimensionsPanel';
import WeeklyProgressChart from './components/WeeklyProgressChart';
import TopInternshipMatches from './components/TopInternshipMatches';
import BadgesPanel from './components/BadgesPanel';
import AISuggestionsPanel from './components/AISuggestionsPanel';
import ActivityFeed from './components/ActivityFeed';

export default function StudentDashboardPage() {
  return (
    <AppLayout activeRoute="/student-dashboard">
      <div className="max-w-screen-2xl mx-auto space-y-4 sm:space-y-6">
        <DashboardGreeting />

        {/* Row 1: Readiness hero + KPI cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          <div className="lg:col-span-1">
            <ReadinessHeroCard />
          </div>
          <div className="lg:col-span-2 xl:col-span-3">
            <KPICardsRow />
          </div>
        </div>

        {/* Row 2: Skill dimensions + Weekly chart */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-5">
          <div className="lg:col-span-2">
            <SkillDimensionsPanel />
          </div>
          <div className="lg:col-span-3">
            <WeeklyProgressChart />
          </div>
        </div>

        {/* Row 3: Internship matches + AI suggestions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
          <div className="lg:col-span-2">
            <TopInternshipMatches />
          </div>
          <div className="lg:col-span-1">
            <AISuggestionsPanel />
          </div>
        </div>

        {/* Row 4: Badges + Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
          <div className="lg:col-span-2">
            <BadgesPanel />
          </div>
          <div className="lg:col-span-1">
            <ActivityFeed />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}