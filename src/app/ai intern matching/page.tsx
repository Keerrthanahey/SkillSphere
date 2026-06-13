'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import InternshipPageHeader from './components/InternshipPageHeader';
import ApplicationPipelineBar from './components/ApplicationPipelineBar';
import InternshipFilters from './components/InternshipFilters';
import InternshipGrid from './components/InternshipGrid';
import InternshipDetailPanel from './components/InternshipDetailPanel';
import Icon from '@/components/ui/AppIcon';

export default function AIInternshipMatchingPage() {
  const [filtersOpen, setFiltersOpen] = useState(false);

  return (
    <AppLayout activeRoute="/ai-internship-matching-screen">
      <div className="max-w-screen-2xl mx-auto space-y-4 sm:space-y-5">
        <InternshipPageHeader />
        <ApplicationPipelineBar />

        {/* Mobile filter toggle */}
        <div className="flex lg:hidden">
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-600 transition-all active:scale-95"
            style={{
              background: filtersOpen ? 'var(--primary)' : 'rgba(108,99,255,0.1)',
              border: '1px solid rgba(108,99,255,0.3)',
              color: filtersOpen ? 'white' : 'var(--primary)',
            }}
          >
            <Icon name="Funnel" size={16} />
            Filters
            {filtersOpen ? (
              <Icon name="ChevronUp" size={14} />
            ) : (
              <Icon name="ChevronDown" size={14} />
            )}
          </button>
        </div>

        {/* Mobile collapsible filters */}
        {filtersOpen && (
          <div className="lg:hidden">
            <InternshipFilters mobile />
          </div>
        )}

        {/* Desktop layout */}
        <div className="flex gap-5 items-start">
          {/* Desktop sidebar filters */}
          <div className="hidden lg:block">
            <InternshipFilters />
          </div>

          {/* Main grid */}
          <div className="flex-1 min-w-0">
            <InternshipGrid />
          </div>

          {/* Detail panel — hidden on mobile/tablet */}
          <div className="hidden xl:block">
            <InternshipDetailPanel />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}