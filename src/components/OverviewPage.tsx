import React from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  FileText,
  HelpCircle
} from 'lucide-react';
import { CORE_PRACTICALS } from '../data/corePracticals';
import { RouteId } from './Sidebar';

interface OverviewPageProps {
  onNavigate: (route: RouteId) => void;
  masteredCPs: string[];
  masteredQs: string[];
  onToggleMasteredCP: (id: string) => void;
}

export const OverviewPage: React.FC<OverviewPageProps> = ({
  onNavigate,
  masteredCPs,
  masteredQs,
  onToggleMasteredCP
}) => {
  const nextCP = CORE_PRACTICALS.find((cp) => !masteredCPs.includes(cp.id)) ?? CORE_PRACTICALS[0];

  return (
    <div className="content-container">
      <header className="page-header">
        <div>
          <h1 className="page-title">Unit 6 Physics Study Index</h1>
          <p className="page-subtitle">
            Edexcel IAL WPH16/01 · 1h 20m · 50 marks · ≥20 Level 2+ maths marks. Learn each practical step by step,
            then review Unit 6 notes and recurring exam questions.
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => onNavigate(nextCP.id)}>
          Continue with {nextCP.code} <ArrowRight size={15} />
        </button>
      </header>

      {/* Quiet inline progress summary */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 24,
          fontSize: 13.5,
          color: 'var(--ink-secondary)'
        }}
      >
        <span>
          Core practicals mastered:{' '}
          <strong className="mono" style={{ color: 'var(--ink-primary)' }}>
            {masteredCPs.length} / {CORE_PRACTICALS.length}
          </strong>
        </span>
        <span>
          Repeated questions mastered:{' '}
          <strong className="mono" style={{ color: 'var(--ink-primary)' }}>
            {masteredQs.length} / 15
          </strong>
        </span>
      </div>

      {/* Core Practicals Linear Index */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
          <h2>Core Practicals (CP 09 – CP 16)</h2>
          <span style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>2 guided steps per practical</span>
        </div>

        <div className="linear-list">
          {CORE_PRACTICALS.map((cp) => {
            const done = masteredCPs.includes(cp.id);
            return (
              <div key={cp.id} className="linear-row">
                <button
                  type="button"
                  className="linear-row-btn"
                  onClick={() => onNavigate(cp.id)}
                >
                  <span
                    className="mono"
                    style={{
                      fontSize: 12.5,
                      color: 'var(--accent)',
                      fontWeight: 600,
                      width: 48,
                      flexShrink: 0
                    }}
                  >
                    {cp.code}
                  </span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: 14.5, color: 'var(--ink-primary)' }}>
                      {cp.shortTitle}
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
                      {cp.unitRef} · {cp.specNumber}
                    </div>
                  </div>
                  <ArrowRight size={15} color="var(--ink-muted)" />
                </button>

                <button
                  type="button"
                  className="btn btn-sm btn-ghost"
                  onClick={() => onToggleMasteredCP(cp.id)}
                  aria-label={done ? `Unmark ${cp.code} mastered` : `Mark ${cp.code} mastered`}
                  title={done ? 'Marked mastered' : 'Mark mastered'}
                >
                  {done ? (
                    <CheckCircle2 size={16} color="var(--sem-emerald)" />
                  ) : (
                    <Circle size={16} color="var(--ink-muted)" />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Separate Revision & Exam Library */}
      <section>
        <h2 style={{ marginBottom: 10 }}>Notes, Exam Writing &amp; Practice</h2>
        <div className="linear-list">
          <div className="linear-row">
            <button type="button" className="linear-row-btn" onClick={() => onNavigate('notes')}>
              <BookOpen size={17} color="var(--accent)" />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 14.5 }}>Complete Unit 6 Notes</div>
                <div style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>
                  Official glossary, measuring instruments, uncertainty calculator, log-graph lineariser, and table rules.
                </div>
              </div>
              <ArrowRight size={15} color="var(--ink-muted)" />
            </button>
          </div>

          <div className="linear-row">
            <button type="button" className="linear-row-btn" onClick={() => onNavigate('exam-format')}>
              <FileText size={17} color="var(--accent)" />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 14.5 }}>WPH16/01 Exam Format, Writing &amp; Tips</div>
                <div style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>
                  80-minute paper structure, 6-step planning blueprint with 8/8 exemplar, full-marks tips, and command words.
                </div>
              </div>
              <ArrowRight size={15} color="var(--ink-muted)" />
            </button>
          </div>

          <div className="linear-row">
            <button type="button" className="linear-row-btn" onClick={() => onNavigate('repeated-questions')}>
              <HelpCircle size={17} color="var(--accent)" />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 14.5 }}>Repeated Questions Bank (15)</div>
                <div style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>
                  High-frequency past-paper question templates with expandable bulleted examiner mark schemes.
                </div>
              </div>
              <ArrowRight size={15} color="var(--ink-muted)" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
