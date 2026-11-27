import React, { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import { CORE_PRACTICALS } from './data/corePracticals';
import { Sidebar, RouteId } from './components/Sidebar';
import { OverviewPage } from './components/OverviewPage';
import { CorePracticalPage } from './components/CorePracticalPage';
import { NotesPage } from './components/NotesPage';
import { ExamFormatPage } from './components/ExamFormatPage';
import { RepeatedQuestionsPage } from './components/RepeatedQuestionsPage';

const STORAGE_CPS = 'wph16_mastered_cps';
const STORAGE_QS = 'wph16_mastered_qs';

export const App: React.FC = () => {
  const [route, setRoute] = useState<RouteId>('overview');
  const [mobileOpen, setMobileOpen] = useState(false);

  const [masteredCPs, setMasteredCPs] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CPS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [masteredQs, setMasteredQs] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_QS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CPS, JSON.stringify(masteredCPs));
    } catch {
      // ignore storage errors
    }
  }, [masteredCPs]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_QS, JSON.stringify(masteredQs));
    } catch {
      // ignore storage errors
    }
  }, [masteredQs]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [route]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const toggleCP = (id: string) => {
    setMasteredCPs((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleQ = (id: string) => {
    setMasteredQs((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const activeCP = CORE_PRACTICALS.find((c) => c.id === route);
  const mobileTitle = activeCP
    ? `${activeCP.code} · ${activeCP.shortTitle}`
    : route === 'notes'
      ? 'Unit 6 Notes'
      : route === 'exam-format'
        ? 'Exam Format & Tips'
        : route === 'repeated-questions'
          ? 'Repeated Questions'
          : 'Unit 6 Physics';
  const totalMastered = masteredCPs.length + masteredQs.length;

  return (
    <div className="app-shell">
      <Sidebar
        activeRoute={route}
        onSelectRoute={setRoute}
        masteredCPs={masteredCPs}
        masteredQs={masteredQs}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="workspace-col">
        <div className="mobile-topbar no-print">
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu size={16} /> Menu
          </button>
          <span className="mobile-topbar-title">{mobileTitle}</span>
          <span className="mono mobile-topbar-progress">{totalMastered}/23</span>
        </div>

        <main className="main-content">
          {route === 'overview' && (
            <OverviewPage
              onNavigate={setRoute}
              masteredCPs={masteredCPs}
              masteredQs={masteredQs}
              onToggleMasteredCP={toggleCP}
            />
          )}

          {activeCP && (
            <CorePracticalPage
              key={activeCP.id}
              cp={activeCP}
              isMastered={masteredCPs.includes(activeCP.id)}
              onToggleMastered={toggleCP}
              onNavigateCP={setRoute}
            />
          )}

          {route === 'notes' && <NotesPage />}
          {route === 'exam-format' && <ExamFormatPage />}
          {route === 'repeated-questions' && (
            <RepeatedQuestionsPage
              masteredQs={masteredQs}
              onToggleMasteredQ={toggleQ}
            />
          )}
        </main>

        <footer className="site-footer">
          <span>Edexcel IAL Physics Unit 6 (WPH16/01)</span>
          <span className="mono">© ThawYeZaw@Ko_Thorin @The_ANTS</span>
        </footer>
      </div>
    </div>
  );
};

export default App;
