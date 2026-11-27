import React from 'react';
import {
  Atom,
  BookOpen,
  Check,
  FileText,
  HelpCircle,
  LayoutDashboard,
  X
} from 'lucide-react';
import { CORE_PRACTICALS, CorePracticalId } from '../data/corePracticals';

export type RouteId =
  | 'overview'
  | 'notes'
  | 'exam-format'
  | 'repeated-questions'
  | CorePracticalId;

interface SidebarProps {
  activeRoute: RouteId;
  onSelectRoute: (route: RouteId) => void;
  masteredCPs: string[];
  masteredQs: string[];
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeRoute,
  onSelectRoute,
  masteredCPs,
  masteredQs,
  mobileOpen,
  onCloseMobile
}) => {
  const totalItems = CORE_PRACTICALS.length + 15;
  const completedCount = masteredCPs.length + masteredQs.length;
  const pct = Math.round((completedCount / totalItems) * 100);

  const handleSelect = (r: RouteId) => {
    onSelectRoute(r);
    onCloseMobile();
  };

  return (
    <>
      <div
        className={`sidebar-backdrop ${mobileOpen ? 'open' : ''}`}
        onClick={onCloseMobile}
        aria-hidden="true"
      />
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`} aria-label="Main navigation">
        <div className="sidebar-header">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="brand-mark">
              <div className="brand-icon">
                <Atom size={16} />
              </div>
              <div>
                <div className="brand-title">Unit 6 Physics</div>
                <div className="brand-sub">WPH16/01 · IAL</div>
              </div>
            </div>
            {mobileOpen && (
              <button
                className="btn btn-sm btn-ghost"
                onClick={onCloseMobile}
                aria-label="Close menu"
                style={{ padding: '4px 6px' }}
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="progress-box">
            <div className="progress-row">
              <span>Study progress</span>
              <span className="mono">{completedCount}/{totalItems}</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ transform: `scaleX(${pct / 100})` }} />
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div>
            <div className="nav-list">
              <button
                className={`nav-btn ${activeRoute === 'overview' ? 'active' : ''}`}
                onClick={() => handleSelect('overview')}
              >
                <LayoutDashboard size={15} />
                <span className="nav-label">Study Index</span>
              </button>
            </div>
          </div>

          <div>
            <div className="nav-section-title">Core Practicals</div>
            <div className="nav-list">
              {CORE_PRACTICALS.map((cp) => {
                const done = masteredCPs.includes(cp.id);
                return (
                  <button
                    key={cp.id}
                    className={`nav-btn ${activeRoute === cp.id ? 'active' : ''}`}
                    onClick={() => handleSelect(cp.id)}
                  >
                    <span className="nav-cp-num">{cp.number < 10 ? `0${cp.number}` : cp.number}</span>
                    <span className="nav-label">{cp.shortTitle}</span>
                    {done && <Check size={14} className="nav-done-icon" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="nav-section-title">Revision &amp; Exam</div>
            <div className="nav-list">
              <button
                className={`nav-btn ${activeRoute === 'notes' ? 'active' : ''}`}
                onClick={() => handleSelect('notes')}
              >
                <BookOpen size={15} />
                <span className="nav-label">Unit 6 Notes</span>
              </button>
              <button
                className={`nav-btn ${activeRoute === 'exam-format' ? 'active' : ''}`}
                onClick={() => handleSelect('exam-format')}
              >
                <FileText size={15} />
                <span className="nav-label">Exam Format &amp; Tips</span>
              </button>
              <button
                className={`nav-btn ${activeRoute === 'repeated-questions' ? 'active' : ''}`}
                onClick={() => handleSelect('repeated-questions')}
              >
                <HelpCircle size={15} />
                <span className="nav-label">Repeated Questions</span>
              </button>
            </div>
          </div>
        </nav>

        <div className="sidebar-footer">© ThawYeZaw@Ko_Thorin @The_ANTS</div>
      </aside>
    </>
  );
};
