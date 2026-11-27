import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Circle, ChevronDown, ChevronUp } from 'lucide-react';
import { REPEATED_QUESTIONS, RepeatedQuestionItem } from '../data/examGuide';

interface RepeatedQuestionsPageProps {
  masteredQs: string[];
  onToggleMasteredQ: (id: string) => void;
}

const CATEGORIES: ('All' | RepeatedQuestionItem['category'])[] = [
  'All',
  'Planning',
  'Criticising Data',
  'Uncertainties & Conclusions',
  'Graphs & Logs',
  'Technique & Safety'
];

export const RepeatedQuestionsPage: React.FC<RepeatedQuestionsPageProps> = ({
  masteredQs,
  onToggleMasteredQ
}) => {
  const [category, setCategory] = useState<'All' | RepeatedQuestionItem['category']>('All');
  const [expandedId, setExpandedId] = useState<string | null>(REPEATED_QUESTIONS[0].id);
  const [openMSIds, setOpenMSIds] = useState<Record<string, boolean>>({});
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);

  const visibleQuestions = useMemo(() => {
    return REPEATED_QUESTIONS.filter((q) => {
      if (category !== 'All' && q.category !== category) return false;
      if (onlyUnmastered && masteredQs.includes(q.id)) return false;
      return true;
    });
  }, [category, onlyUnmastered, masteredQs]);

  return (
    <div className="content-container">
      <header className="page-header">
        <div>
          <h1 className="page-title">Repeated WPH16/01 Questions</h1>
          <p className="page-subtitle">
            {masteredQs.length} of {REPEATED_QUESTIONS.length} mastered · Click any question to attempt it, then reveal
            the bulleted examiner mark scheme.
          </p>
        </div>
        <button
          className={`btn btn-sm ${onlyUnmastered ? 'btn-amber' : ''}`}
          onClick={() => setOnlyUnmastered((v) => !v)}
        >
          {onlyUnmastered ? 'Showing Unmastered Only' : 'Filter: Needs Review'}
        </button>
      </header>

      {/* Clean Underline-style Filter Tabs */}
      <div className="underline-tabs" role="tablist">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`tab-btn ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Linear Expandable Question List */}
      <div className="prose-block disclosure-list">
        {visibleQuestions.length === 0 ? (
          <div style={{ padding: '24px 0', color: 'var(--ink-secondary)' }}>
            All questions in this category are marked mastered.
          </div>
        ) : (
          visibleQuestions.map((q, idx) => {
            const isOpen = expandedId === q.id;
            const msOpen = !!openMSIds[q.id];
            const done = masteredQs.includes(q.id);

            return (
              <div key={q.id} className="disclosure-item">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <button
                    type="button"
                    className="btn btn-sm btn-ghost"
                    onClick={() => onToggleMasteredQ(q.id)}
                    aria-label={done ? `Unmark ${q.title}` : `Mark ${q.title} mastered`}
                    style={{ padding: '4px' }}
                  >
                    {done ? (
                      <CheckCircle2 size={16} color="var(--sem-emerald)" />
                    ) : (
                      <Circle size={16} color="var(--ink-muted)" />
                    )}
                  </button>

                  <button
                    type="button"
                    className="disclosure-trigger"
                    onClick={() => setExpandedId(isOpen ? null : q.id)}
                    aria-expanded={isOpen}
                  >
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 600, fontSize: 14.5 }}>
                        <span className="mono" style={{ color: 'var(--ink-muted)', marginRight: 8 }}>
                          Q{idx + 1}
                        </span>
                        {q.title}
                      </div>
                      <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginTop: 2 }}>
                        {q.category} · [{q.marks} marks] · Frequency: {q.frequency}
                      </div>
                    </div>
                    {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                </div>

                {isOpen && (
                  <div className="disclosure-body question-disclosure-body">
                    <p style={{ color: 'var(--ink-primary)', fontSize: 14.5, marginBottom: 12 }}>
                      {q.question}
                    </p>

                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() => setOpenMSIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                      >
                        {msOpen ? 'Hide Mark Scheme' : 'Reveal Mark Scheme'}
                      </button>
                      <button
                        className="btn btn-sm"
                        onClick={() => onToggleMasteredQ(q.id)}
                      >
                        {done ? 'Mastered' : 'Mark Mastered'}
                      </button>
                    </div>

                    {msOpen && (
                      <div className="ms-panel">
                        <div style={{ fontWeight: 600, fontSize: 13 }}>
                          Examiner Mark Scheme ({q.marks} marks)
                        </div>
                        {q.markScheme.map((m) => (
                          <div key={m.code} className="ms-point">
                            <span className="ms-code">{m.code}</span>
                            <span>{m.point}</span>
                          </div>
                        ))}
                        <div className="callout callout-amber" style={{ marginTop: 4, padding: '8px 12px' }}>
                          <AlertTriangle size={15} className="callout-icon" color="var(--sem-amber)" />
                          <div style={{ fontSize: 12.5 }}>
                            <strong>Why Students Lose Marks:</strong> {q.examinerNote}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
