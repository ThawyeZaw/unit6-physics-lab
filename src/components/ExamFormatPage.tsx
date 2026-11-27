import React, { useState } from 'react';
import { CheckCircle2, Search, XCircle } from 'lucide-react';
import {
  COMMAND_WORDS,
  FULL_MARKS_TIPS,
  PAPER_STRUCTURE,
  PLANNING_FRAMEWORK
} from '../data/examGuide';

type ExamTab = 'format' | 'planning' | 'tips' | 'commands';

export const ExamFormatPage: React.FC = () => {
  const [tab, setTab] = useState<ExamTab>('format');
  const [cmdSearch, setCmdSearch] = useState('');
  const [exemplarView, setExemplarView] = useState<'weak' | 'strong'>('strong');

  const filteredCmds = COMMAND_WORDS.filter(
    (c) =>
      c.word.toLowerCase().includes(cmdSearch.trim().toLowerCase()) ||
      c.officialDefinition.toLowerCase().includes(cmdSearch.trim().toLowerCase())
  );

  return (
    <div className="content-container">
      <header className="page-header">
        <div>
          <h1 className="page-title">WPH16/01 Exam Format, Writing &amp; Tips</h1>
          <p className="page-subtitle">
            {PAPER_STRUCTURE.duration} · {PAPER_STRUCTURE.totalMarks} marks · {PAPER_STRUCTURE.weighting} ·{' '}
            {PAPER_STRUCTURE.mathsMinimum} ({PAPER_STRUCTURE.availability}).
          </p>
        </div>
      </header>

      <div className="underline-tabs" role="tablist">
        <button className={`tab-btn ${tab === 'format' ? 'active' : ''}`} onClick={() => setTab('format')}>
          Paper Format
        </button>
        <button className={`tab-btn ${tab === 'planning' ? 'active' : ''}`} onClick={() => setTab('planning')}>
          6-Step Planning
        </button>
        <button className={`tab-btn ${tab === 'tips' ? 'active' : ''}`} onClick={() => setTab('tips')}>
          Full-Marks Tips
        </button>
        <button className={`tab-btn ${tab === 'commands' ? 'active' : ''}`} onClick={() => setTab('commands')}>
          Command Words
        </button>
      </div>

      {/* TAB 1: PAPER FORMAT */}
      {tab === 'format' && (
        <div className="prose-block" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <p style={{ fontSize: 14, color: 'var(--ink-secondary)' }}>
            Most Unit 6 papers follow a 4-question structure testing Planning, Implementation/Criticism, Uncertainties,
            and Graphical Analysis.
          </p>
          <div className="linear-list">
            {PAPER_STRUCTURE.typicalSections.map((sec) => (
              <div key={sec.q} style={{ padding: '14px 4px', borderBottom: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                  <span style={{ fontWeight: 600, fontSize: 15 }}>{sec.q}</span>
                  <span className="mono" style={{ fontSize: 12.5, color: 'var(--accent)', fontWeight: 600 }}>
                    Budget: {sec.timeBudget}
                  </span>
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--ink-primary)', marginTop: 4 }}>
                  {sec.focus}
                </div>
                <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', marginTop: 4 }}>{sec.details}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: 6-STEP PLANNING */}
      {tab === 'planning' && (
        <div className="prose-block" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div>
            <h2 style={{ marginBottom: 8 }}>6-Step Planning Checklist (Spec 6.3)</h2>
            <ol className="step-list">
              {PLANNING_FRAMEWORK.map((item, idx) => (
                <li key={item.step} className="step-item">
                  <span className="step-num">{idx + 1}</span>
                  <div>
                    <div style={{ fontWeight: 600 }}>{item.step}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginTop: 2 }}>{item.specBullet}</div>
                    <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', marginTop: 4 }}>{item.whatToWrite}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="section-block">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
              <h2>Compare: 3/8 Weak vs 8/8 Full-Mark Answer</h2>
              <div style={{ display: 'flex', gap: 6 }}>
                <button
                  className={`btn btn-sm ${exemplarView === 'weak' ? 'btn-amber' : ''}`}
                  onClick={() => setExemplarView('weak')}
                >
                  Weak Answer (3/8)
                </button>
                <button
                  className={`btn btn-sm ${exemplarView === 'strong' ? 'btn-primary' : ''}`}
                  onClick={() => setExemplarView('strong')}
                >
                  Full-Mark Answer (8/8)
                </button>
              </div>
            </div>

            {exemplarView === 'weak' ? (
              <div className="callout callout-crimson" style={{ flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, color: 'var(--sem-crimson)' }}>
                  <XCircle size={16} /> Weak Candidate Answer (3 / 8 marks)
                </div>
                <p>
                  "Set up a spring with masses and measure the time period with a stopwatch for different masses. Make it
                  a fair test by using the same spring. Repeat the experiment and take an average to avoid human error.
                  Plot a graph of T² against m and find the gradient to get k."
                </p>
                <div style={{ fontSize: 13, color: 'var(--sem-crimson)' }}>
                  <strong>Missing 5 marks:</strong> No instrument resolutions; no zero check or G-clamp safety; no
                  fiducial marker or 10-oscillation timing; vague "human error"; does not state <code>k = 4π² / gradient</code>.
                </div>
              </div>
            ) : (
              <div className="callout callout-emerald" style={{ flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, color: 'var(--sem-emerald)' }}>
                  <CheckCircle2 size={16} /> Full-Mark Candidate Answer (8 / 8 marks)
                </div>
                <p>
                  "Clamp the stand to the bench with a G-clamp and wear safety goggles in case the spring snaps. Check the
                  digital balance (resolution 0.1 g) reads zero before verifying 6 known masses from 100 g to 600 g.
                  Attach a fiducial splint at the equilibrium position where speed is highest, pull down to a lower
                  reference splint (small amplitude), and time 10 complete oscillations using a 0.01 s stopwatch,
                  dividing by 10 to reduce percentage reaction-time uncertainty. Repeat 3 times at each mass, discard
                  anomalies, and compute mean T. Keep the same spring throughout and verify it returns to its original
                  unstretched length. Since T = 2π√(m/k) gives T² = (4π²/k)m, plot T² / s² against m / kg; draw a line of
                  best fit and determine gradient using a large triangle. Calculate k = 4π² / gradient."
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: FULL-MARKS TIPS */}
      {tab === 'tips' && (
        <div className="prose-block">
          <div className="linear-list">
            {FULL_MARKS_TIPS.map((tip) => (
              <div key={tip.title} style={{ padding: '14px 4px', borderBottom: '1px solid var(--border)' }}>
                <div style={{ fontWeight: 600, fontSize: 14.5, marginBottom: 4 }}>{tip.title}</div>
                <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)' }}>{tip.detail}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: COMMAND WORDS */}
      {tab === 'commands' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <h2>Appendix 9 Taxonomy</h2>
            <div className="search-bar">
              <Search size={15} color="var(--ink-muted)" style={{ flexShrink: 0 }} />
              <input
                type="text"
                className="input-field"
                placeholder="Search command word..."
                value={cmdSearch}
                onChange={(e) => setCmdSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Command Word</th>
                  <th>Official Edexcel Definition</th>
                  <th>Unit 6 Mark-Scheme Strategy</th>
                </tr>
              </thead>
              <tbody>
                {filteredCmds.map((c) => (
                  <tr key={c.word}>
                    <td style={{ fontWeight: 600, color: 'var(--accent)', whiteSpace: 'nowrap' }}>{c.word}</td>
                    <td>{c.officialDefinition}</td>
                    <td>{c.unit6Strategy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
