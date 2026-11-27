import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ShieldAlert
} from 'lucide-react';
import { CORE_PRACTICALS, CorePracticalData, CorePracticalId } from '../data/corePracticals';
import { CP09Sim } from './Simulations/CP09Sim';
import { CP10Sim } from './Simulations/CP10Sim';
import { CP11Sim } from './Simulations/CP11Sim';
import { CP12Sim } from './Simulations/CP12Sim';
import { CP13Sim } from './Simulations/CP13Sim';
import { CP14Sim } from './Simulations/CP14Sim';
import { CP15Sim } from './Simulations/CP15Sim';
import { CP16Sim } from './Simulations/CP16Sim';

interface CorePracticalPageProps {
  cp: CorePracticalData;
  isMastered: boolean;
  onToggleMastered: (id: string) => void;
  onNavigateCP: (id: CorePracticalId) => void;
}

const STEPS = [
  { id: 1, label: 'Interactive Lab & Setup' },
  { id: 2, label: 'Theory, Errors & Exam Check' }
] as const;

type StepNum = 1 | 2;
type SectionKey = 'variables' | 'apparatus' | 'method' | 'tips' | 'safety';

const DEFAULT_OPEN_SECTIONS: Record<SectionKey, boolean> = {
  variables: false,
  apparatus: false,
  method: false,
  tips: true,
  safety: false
};

const SIM_HINTS: Record<CorePracticalId, string> = {
  cp09: 'Transfer 10 g masses from trolley to hanger (or click Auto-Run All 5 Masses), then compare the graph gradient against M/g.',
  cp10: 'Adjust sphere masses and impact angle, then play or step frame-by-frame to verify momentum conservation in x and y.',
  cp11: 'Record 0.5 V discharge laps to extract C from ln V vs t, then switch to Part B to adjust Y-gain and time-base on the oscilloscope.',
  cp12: 'Add ice in steps to plot the R–θ calibration curve, then test how R₂ sets the thermostat trigger voltage Vout.',
  cp13: 'Follow the numbered balance tare workflow, then toggle Wet Ice or Unlagged Beaker to inspect systematic shifts in L.',
  cp14: 'Add hanging masses (or Auto-Run) and switch between 1/V vs P and lg P vs lg V to confirm gradient −1.',
  cp15: 'Measure the 5-minute background rate first, add lead sheets, and toggle background subtraction to see why C_bg matters.',
  cp16: 'Calibrate known masses 100–600 g, then measure Mystery Mass A or B (and see why Mass C warns against extrapolation).'
};

export const CorePracticalPage: React.FC<CorePracticalPageProps> = ({
  cp,
  isMastered,
  onToggleMastered,
  onNavigateCP
}) => {
  const [step, setStep] = useState<StepNum>(1);
  const [maxVisited, setMaxVisited] = useState<StepNum>(1);
  const [openSections, setOpenSections] = useState<Record<SectionKey, boolean>>(DEFAULT_OPEN_SECTIONS);
  const [openMS, setOpenMS] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setStep(1);
    setMaxVisited(1);
    setOpenSections(DEFAULT_OPEN_SECTIONS);
    setOpenMS({});
  }, [cp.id]);

  const goStep = (next: StepNum) => {
    setStep(next);
    setMaxVisited((m) => (next > m ? next : m));
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const toggleSection = (key: SectionKey) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const idx = CORE_PRACTICALS.findIndex((c) => c.id === cp.id);
  const nextCP = idx < CORE_PRACTICALS.length - 1 ? CORE_PRACTICALS[idx + 1] : null;

  const renderSim = () => {
    switch (cp.id) {
      case 'cp09':
        return <CP09Sim />;
      case 'cp10':
        return <CP10Sim />;
      case 'cp11':
        return <CP11Sim />;
      case 'cp12':
        return <CP12Sim />;
      case 'cp13':
        return <CP13Sim />;
      case 'cp14':
        return <CP14Sim />;
      case 'cp15':
        return <CP15Sim />;
      case 'cp16':
        return <CP16Sim />;
    }
  };

  return (
    <div className="content-container">
      <header className="page-header">
        <div>
          <h1 className="page-title">{cp.title}</h1>
          <p className="page-subtitle">
            <span className="mono">{cp.code}</span> · {cp.unitRef} · {cp.specNumber}
          </p>
        </div>
        <button
          className={`btn btn-sm ${isMastered ? 'btn-primary' : ''}`}
          onClick={() => onToggleMastered(cp.id)}
        >
          <CheckCircle2 size={14} /> {isMastered ? 'Mastered' : 'Mark Mastered'}
        </button>
      </header>

      {/* Guided 2-Step Stepper */}
      <nav className="stepper-bar" aria-label="Practical learning steps">
        {STEPS.map((s) => {
          const isActive = step === s.id;
          const isVisited = s.id < step || (s.id <= maxVisited && s.id !== step);
          return (
            <button
              key={s.id}
              type="button"
              className={`step-tab ${isActive ? 'active' : isVisited ? 'visited' : ''}`}
              onClick={() => goStep(s.id)}
              aria-current={isActive ? 'step' : undefined}
            >
              <span className="step-tab-index">
                {isVisited && !isActive ? <Check size={12} /> : s.id}
              </span>
              <span className="step-tab-label">{s.label}</span>
            </button>
          );
        })}
      </nav>

      {/* STEP 1: Interactive Lab & Setup */}
      {step === 1 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="prose-block" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <p style={{ color: 'var(--ink-primary)' }}>{cp.summary}</p>
            <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)' }}>
              {SIM_HINTS[cp.id]}
            </p>
          </div>

          {renderSim()}

          <div className="prose-block">
            <div className="disclosure-list">
              <div className="disclosure-item">
                <button
                  type="button"
                  className="disclosure-trigger"
                  onClick={() => toggleSection('variables')}
                  aria-expanded={openSections.variables}
                >
                  <span>Variables (IV, DV &amp; Controls)</span>
                  {openSections.variables ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {openSections.variables && (
                  <div className="disclosure-body">
                    <div className="table-wrap">
                      <table>
                        <tbody>
                          <tr>
                            <th style={{ width: '28%' }}>Independent (IV)</th>
                            <td>{cp.variables.independent}</td>
                          </tr>
                          <tr>
                            <th>Dependent (DV)</th>
                            <td>{cp.variables.dependent}</td>
                          </tr>
                          <tr>
                            <th>Control Variables</th>
                            <td>
                              <ul className="list-styled">
                                {cp.variables.controlled.map((c, i) => (
                                  <li key={i}>{c}</li>
                                ))}
                              </ul>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>

              <div className="disclosure-item">
                <button
                  type="button"
                  className="disclosure-trigger"
                  onClick={() => toggleSection('apparatus')}
                  aria-expanded={openSections.apparatus}
                >
                  <span>Apparatus &amp; Instrument Resolutions ({cp.apparatus.length} items)</span>
                  {openSections.apparatus ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {openSections.apparatus && (
                  <div className="disclosure-body">
                    <div className="table-wrap">
                      <table>
                        <thead>
                          <tr>
                            <th>Instrument / Apparatus</th>
                            <th>Resolution &amp; Practical Detail</th>
                          </tr>
                        </thead>
                        <tbody>
                          {cp.apparatus.map((item, i) => (
                            <tr key={i}>
                              <td style={{ fontWeight: 600 }}>{item.name}</td>
                              <td>{item.detail}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>

              <div className="disclosure-item">
                <button
                  type="button"
                  className="disclosure-trigger"
                  onClick={() => toggleSection('method')}
                  aria-expanded={openSections.method}
                >
                  <span>Step-by-Step Method &amp; Exam Rationale ({cp.method.length} steps)</span>
                  {openSections.method ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {openSections.method && (
                  <div className="disclosure-body">
                    <ol className="step-list">
                      {cp.method.map((m, i) => (
                        <li key={i} className="step-item">
                          <span className="step-num">{i + 1}</span>
                          <div>
                            <div style={{ fontWeight: 500, color: 'var(--ink-primary)' }}>{m.instruction}</div>
                            <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)', marginTop: 4 }}>
                              <strong style={{ color: 'var(--accent)' }}>Why:</strong> {m.examReason}
                            </div>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: Theory, Errors & Exam Check */}
      {step === 2 && (
        <div className="prose-block" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div>
            <h2 style={{ marginBottom: 10 }}>Equations &amp; Graph Analysis</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 12 }}>
              <div className="equation-box">{cp.theory.mainEquation}</div>
              <div className="equation-box">Linearised (y = mx + c): {cp.theory.linearisedForm}</div>
            </div>
            <div className="table-wrap">
              <table>
                <tbody>
                  <tr>
                    <th style={{ width: '28%' }}>Graph Axes</th>
                    <td>{cp.theory.graphAxes}</td>
                  </tr>
                  <tr>
                    <th>Gradient</th>
                    <td>{cp.theory.gradientMeaning}</td>
                  </tr>
                  <tr>
                    <th>y-Intercept</th>
                    <td>{cp.theory.interceptMeaning}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <ul className="list-styled" style={{ marginTop: 12, fontSize: 14, color: 'var(--ink-secondary)' }}>
              {cp.theory.keyNotes.map((n, i) => (
                <li key={i}>{n}</li>
              ))}
            </ul>
          </div>

          {cp.studyNoteCorrection && (
            <div className="callout callout-amber">
              <AlertTriangle size={17} className="callout-icon" color="var(--sem-amber)" />
              <div>
                <strong>{cp.studyNoteCorrection.title}:</strong> {cp.studyNoteCorrection.detail}
              </div>
            </div>
          )}

          <div className="disclosure-list">
            <div className="disclosure-item">
              <button
                type="button"
                className="disclosure-trigger"
                onClick={() => toggleSection('tips')}
                aria-expanded={openSections.tips}
              >
                <span>Precision Improvements &amp; Exam Tips ({cp.tipsAndImprovements.length})</span>
                {openSections.tips ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {openSections.tips && (
                <div className="disclosure-body">
                  <ul className="list-styled" style={{ fontSize: 14, color: 'var(--ink-secondary)' }}>
                    {cp.tipsAndImprovements.map((tip, i) => (
                      <li key={i}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="disclosure-item">
              <button
                type="button"
                className="disclosure-trigger"
                onClick={() => toggleSection('safety')}
                aria-expanded={openSections.safety}
              >
                <span>Health &amp; Safety Precautions ({cp.safetyPrecautions.length})</span>
                {openSections.safety ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {openSections.safety && (
                <div className="disclosure-body">
                  <div className="callout callout-crimson">
                    <ShieldAlert size={17} className="callout-icon" color="var(--sem-crimson)" />
                    <ul className="list-styled">
                      {cp.safetyPrecautions.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="section-block" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <h2>Exam Quick-Check</h2>
              <p style={{ fontSize: 14, color: 'var(--ink-secondary)', marginTop: 4 }}>
                Answer these {cp.code} questions before revealing the examiner mark scheme.
              </p>
            </div>

            <div className="linear-list">
              {cp.quickCheck.map((q, qIdx) => {
                const open = !!openMS[q.id];
                return (
                  <div key={q.id} style={{ padding: '16px 2px', borderBottom: '1px solid var(--border)' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: 10,
                        marginBottom: 8
                      }}
                    >
                      <span className="mono" style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
                        Question {qIdx + 1} · [{q.marks} marks]
                      </span>
                      <button
                        className="btn btn-sm"
                        onClick={() => setOpenMS((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                      >
                        {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                        {open ? 'Hide Mark Scheme' : 'Reveal Mark Scheme'}
                      </button>
                    </div>
                    <p style={{ fontWeight: 500, fontSize: 14.5 }}>{q.prompt}</p>
                    {open && (
                      <div className="ms-panel">
                        {q.markScheme.map((m) => (
                          <div key={m.code} className="ms-point">
                            <span className="ms-code">{m.code}</span>
                            <span>{m.point}</span>
                          </div>
                        ))}
                        <div className="callout callout-amber" style={{ marginTop: 4, padding: '8px 12px' }}>
                          <div style={{ fontSize: 12.5 }}>
                            <strong>Examiner Trap:</strong> {q.trap}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div
              className="card-subtle"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 12
              }}
            >
              <div style={{ fontSize: 13.5 }}>
                <strong>Finished {cp.code}?</strong> Mark it mastered to track your Unit 6 progress.
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  className={`btn btn-sm ${isMastered ? 'btn-primary' : ''}`}
                  onClick={() => onToggleMastered(cp.id)}
                >
                  <CheckCircle2 size={14} /> {isMastered ? 'Mastered' : 'Mark Practical Mastered'}
                </button>
                {nextCP && (
                  <button className="btn btn-sm btn-primary" onClick={() => onNavigateCP(nextCP.id)}>
                    Next: {nextCP.code} <ArrowRight size={14} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Step Navigation */}
      <footer className="step-footer">
        <button
          type="button"
          className="btn"
          disabled={step === 1}
          onClick={() => goStep(1)}
        >
          <ArrowLeft size={15} /> {step === 2 ? 'Back to Lab & Setup' : 'Previous'}
        </button>

        {step === 1 ? (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => goStep(2)}
          >
            Next: Theory, Errors &amp; Exam Check <ArrowRight size={15} />
          </button>
        ) : nextCP ? (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onNavigateCP(nextCP.id)}
          >
            Continue to {nextCP.code}: {nextCP.shortTitle} <ArrowRight size={15} />
          </button>
        ) : (
          <span className="mono" style={{ fontSize: 13, color: 'var(--ink-muted)' }}>
            Final Core Practical complete
          </span>
        )}
      </footer>
    </div>
  );
};
