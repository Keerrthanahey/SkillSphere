import React from 'react';
import LandingNavbar from './components/LandingNavbar';
import HeroSection from './components/HeroSection';
import StatsSection from './components/StatsSection';
import FeaturesSection from './components/FeaturesSection';
import HowItWorksSection from './components/HowItWorksSection';
import TestimonialsSection from './components/TestimonialsSection';
import CTASection from './components/CTASection';
import LandingFooter from './components/LandingFooter';

export default function LandingPage() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--background)' }}>
      <div className="bg-grid-pattern fixed inset-0 pointer-events-none opacity-40" />
      <div className="fixed inset-0 pointer-events-none">
        <div className="blob-primary absolute top-0 left-1/4 w-96 h-96 opacity-60" />
        <div className="blob-cyan absolute top-1/3 right-1/4 w-80 h-80 opacity-40" />
        <div className="blob-purple absolute bottom-1/4 left-1/3 w-72 h-72 opacity-30" />
      </div>
      <div className="relative z-10">
        <LandingNavbar />
        <HeroSection />
        <StatsSection />
        <FeaturesSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <CTASection />
        <LandingFooter />
      </div>
    </div>
  );
}