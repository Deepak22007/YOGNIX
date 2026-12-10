import React from 'react';
import type { ActiveView } from '../types/app';
import { Spade3dSvg, SuitSvg } from './SuitIcons';

interface TopHeaderProps {
  activeView: ActiveView;
  scrolled: boolean;
  scrollProgress: number;
  onNavigateSection: (sectionId: string) => void;
  onSwitchView: (view: ActiveView) => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  activeView,
  scrolled,
  scrollProgress,
  onNavigateSection,
  onSwitchView,
}) => {
  return (
    <>
      {/* 2px Fixed Top Scroll Progress Bar */}
      <div className="progress" aria-hidden="true">
        <span style={{ width: `${scrollProgress}%` }} />
      </div>

      {/* Main Hero Overlay Header: ONLY Proof, Plans, Questions + By Application (no Login in topbar) */}
      <header className="top" aria-label="Primary navigation">
        {/* Top-left Tilted Floating Ace-of-Spades YOGNIX Card */}
        <a
          href="#top"
          className="logo-card"
          aria-label="YOGNIX, back to top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span className="logo-card-corner">
            <SuitSvg suit="♠" />
          </span>
          <span className="logo-card-center">
            <Spade3dSvg size={34} />
            <span className="logo-card-brand">YOGNIX</span>
          </span>
          <span className="logo-card-corner bottom">
            <SuitSvg suit="♠" />
          </span>
        </a>

        {/* Top-right: Proof, Plans, Questions + By Application */}
        <div className="top-right">
          <nav className="topnav" aria-label="Section links">
            <a
              href="#proof"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('proof');
              }}
            >
              Proof
            </a>
            <a
              href="#plans"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('plans');
              }}
            >
              Plans
            </a>
            <a
              href="#faq"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('faq');
              }}
            >
              Questions
            </a>
          </nav>

          <button
            type="button"
            className="pill"
            onClick={() => {
              if (activeView === 'programs') {
                onSwitchView('coaching');
              }
              onNavigateSection('apply');
            }}
          >
            <Spade3dSvg size={15} />
            <span>By Application</span>
          </button>
        </div>
      </header>

      {/* Sticky Topbar on Scroll */}
      <div className={`topbar ${scrolled ? 'visible' : ''}`} aria-hidden={!scrolled}>
        <a
          href="#top"
          className="tb-logo"
          aria-label="Scroll to top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <Spade3dSvg size={22} />
        </a>

        <nav className="topnav" aria-label="Sticky section links">
          <a
            href="#proof"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('proof');
            }}
          >
            Proof
          </a>
          <a
            href="#plans"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('plans');
            }}
          >
            Plans
          </a>
          <a
            href="#faq"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('faq');
            }}
          >
            Questions
          </a>
        </nav>

        <button
          type="button"
          className="pill"
          onClick={() => {
            if (activeView === 'programs') {
              onSwitchView('coaching');
              onNavigateSection('apply');
            } else {
              onNavigateSection('apply');
            }
          }}
        >
          <Spade3dSvg size={15} />
          <span>{activeView === 'programs' ? 'Apply' : 'Apply'}</span>
        </button>
      </div>
    </>
  );
};
