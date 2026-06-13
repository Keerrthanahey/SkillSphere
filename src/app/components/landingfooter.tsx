import React from 'react';

import AppLogo from '@/components/ui/AppLogo';

const footerLinks = {
  Product: ['Features', 'Pricing', 'Changelog', 'Roadmap'],
  Students: ['Placement Dashboard', 'Internship Matching', 'Resume Builder', 'Skill Assessments'],
  Recruiters: ['Post Internship', 'Talent Discovery', 'Candidate Analytics', 'API Access'],
  Company: ['About', 'Blog', 'Careers', 'Press Kit'],
};

export default function LandingFooter() {
  return (
    <footer className="border-t py-16" style={{ borderColor: 'var(--border)' }}>
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <AppLogo size={32} />
              <span className="font-800 text-foreground">SkillSphere</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The AI-powered career ecosystem for ambitious students.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks)?.map(([section, links]) => (
            <div key={`footer-section-${section}`}>
              <p className="text-xs font-600 tracking-widest uppercase text-muted-foreground mb-4">{section}</p>
              <ul className="space-y-2.5">
                {links?.map((link) => (
                  <li key={`footer-link-${section}-${link}`}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t pt-8 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderColor: 'var(--border)' }}>
          <p className="text-sm text-muted-foreground">© 2026 SkillSphere Technologies. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy']?.map((item) => (
              <a key={`legal-${item}`} href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}