import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Printer, Search } from 'lucide-react';
import {
  GLOSSARY_ITEMS,
  GRAPH_TABLE_RULES,
  INSTRUMENTS_GUIDE,
  UNCERTAINTY_RULES
} from '../data/unit6Notes';
import { LiveGraph } from './Simulations/LiveGraph';

type NotesTab = 'glossary' | 'instruments' | 'uncertainties' | 'logs' | 'tables';

export const NotesPage: React.FC = () => {
  const [tab, setTab] = useState<NotesTab>('glossary');
  const [search, setSearch] = useState('');
  const [instSearch, setInstSearch] = useState('');

  // Progressive disclosure toggles
  const [showTargetVisual, setShowTargetVisual] = useState(false);
  const [openGlossary, setOpenGlossary] = useState<Record<string, boolean>>({});
  const [openUncRule, setOpenUncRule] = useState<Record<string, boolean>>({
    [UNCERTAINTY_RULES[0].title]: true
  });
  const [openTableRule, setOpenTableRule] = useState<Record<string, boolean>>({
    'Results Tables': true
  });
  const [revealMistakes, setRevealMistakes] = useState(false);

  // Interactive Uncertainty & Conclusion Calculator state
  const [calcMode, setCalcMode] = useState<'single' | 'repeats' | 'compound'>('repeats');
  const [singleVal, setSingleVal] = useState(64.0);
  const [singleRes, setSingleRes] = useState(1.0);
  const [repeatText, setRepeatText] = useState('66, 65, 61');

  const [aVal, setAVal] = useState(24.0);
  const [aUnc, setAUnc] = useState(0.5);
  const [aPow, setAPow] = useState(3);
  const [bVal, setBVal] = useState(48.23);
  const [bUnc, setBUnc] = useState(0.05);
  const [bPow, setBPow] = useState(1);

  const [measuredConst, setMeasuredConst] = useState(10.1);
  const [measuredPctU, setMeasuredPctU] = useState(4.0);
  const [acceptedConst, setAcceptedConst] = useState(9.81);

  // Log Graph Lineariser state
  const [logPreset, setLogPreset] = useState<'cap' | 'gamma' | 'boyle' | 'pendulum'>('cap');
  const [paramK, setParamK] = useState(1.0);

  const filteredGlossary = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return GLOSSARY_ITEMS;
    return GLOSSARY_ITEMS.filter(
      (g) =>
        g.term.toLowerCase().includes(q) ||
        g.definition.toLowerCase().includes(q) ||
        g.examContext.toLowerCase().includes(q)
    );
  }, [search]);

  const filteredInstruments = useMemo(() => {
    const q = instSearch.trim().toLowerCase();
    if (!q) return INSTRUMENTS_GUIDE;
    return INSTRUMENTS_GUIDE.filter(
      (i) =>
        i.instrument.toLowerCase().includes(q) ||
        i.techniqueTips.toLowerCase().includes(q)
    );
  }, [instSearch]);

  const repeatStats = useMemo(() => {
    const nums = repeatText
      .split(/[,\s]+/)
      .map(Number)
      .filter((n) => Number.isFinite(n));
    if (nums.length < 2) return null;
    const mean = nums.reduce((a, b) => a + b, 0) / nums.length;
    const min = Math.min(...nums);
    const max = Math.max(...nums);
    const halfRange = (max - min) / 2;
    const furthest = Math.max(...nums.map((n) => Math.abs(n - mean)));
    const pct = mean !== 0 ? (halfRange / Math.abs(mean)) * 100 : 0;
    return { count: nums.length, mean, min, max, halfRange, furthest, pct };
  }, [repeatText]);

  const singleUnc = singleRes / 2;
  const singlePct = singleVal !== 0 ? (singleUnc / Math.abs(singleVal)) * 100 : 0;

  const pctA = aVal !== 0 ? (aUnc / Math.abs(aVal)) * 100 : 0;
  const pctB = bVal !== 0 ? (bUnc / Math.abs(bVal)) * 100 : 0;
  const totalCompoundPct = Math.abs(aPow) * pctA + Math.abs(bPow) * pctB;

  const minRange = measuredConst * (1 - measuredPctU / 100);
  const maxRange = measuredConst * (1 + measuredPctU / 100);
  const withinUnc = acceptedConst >= minRange && acceptedConst <= maxRange;
  const pctDiff =
    acceptedConst !== 0
      ? (Math.abs(measuredConst - acceptedConst) / Math.abs(acceptedConst)) * 100
      : 0;

  const logData = useMemo(() => {
    if (logPreset === 'cap') {
      const tau = 20 * paramK;
      const raw = [0, 10, 20, 30, 40, 50].map((t) => ({ x: t, y: 6 * Math.exp(-t / tau) }));
      const lin = raw.map((p) => ({ x: p.x, y: Math.log(p.y) }));
      return {
        eq: 'V = V₀ e^(−t/RC)',
        linEq: 'ln(V) = −(1/RC) t + ln(V₀)',
        gradMeaning: `Gradient = −1/RC = −${(1 / tau).toFixed(4)} s⁻¹`,
        intMeaning: 'y-intercept = ln(V₀)',
        rawTitle: 'Raw Curve: V / V vs t / s',
        rawX: 't / s',
        rawY: 'V / V',
        linTitle: 'Linearised: ln(V / V) vs t / s',
        linX: 't / s',
        linY: 'ln(V / V)',
        raw,
        lin
      };
    }
    if (logPreset === 'gamma') {
      const mu = 0.06 * paramK;
      const raw = [0, 5, 10, 15, 20, 25].map((x) => ({ x, y: 40 * Math.exp(-mu * x) }));
      const lin = raw.map((p) => ({ x: p.x, y: Math.log(p.y) }));
      return {
        eq: 'C = C₀ e^(−μx)',
        linEq: 'ln(C) = −μ x + ln(C₀)',
        gradMeaning: `Gradient = −μ = −${mu.toFixed(4)} mm⁻¹`,
        intMeaning: 'y-intercept = ln(C₀)',
        rawTitle: 'Raw Curve: C / s⁻¹ vs x / mm',
        rawX: 'x / mm',
        rawY: 'C / s⁻¹',
        linTitle: 'Linearised: ln(C / s⁻¹) vs x / mm',
        linX: 'x / mm',
        linY: 'ln(C / s⁻¹)',
        raw,
        lin
      };
    }
    if (logPreset === 'boyle') {
      const nExp = 1.0 * paramK;
      const raw = [4, 6, 8, 10, 12, 16].map((v) => ({ x: v, y: 500 / v ** nExp }));
      const lin = raw.map((p) => ({ x: Math.log10(p.x), y: Math.log10(p.y) }));
      return {
        eq: `p V^n = k  (n = ${nExp.toFixed(2)})`,
        linEq: 'lg(p) = −n lg(V) + lg(k)',
        gradMeaning: `Gradient = −n = −${nExp.toFixed(2)}`,
        intMeaning: 'y-intercept = lg(k)',
        rawTitle: 'Raw Curve: p / kPa vs V / cm³',
        rawX: 'V / cm³',
        rawY: 'p / kPa',
        linTitle: 'Linearised Log-Log: lg(p) vs lg(V)',
        linX: 'lg(V / cm³)',
        linY: 'lg(p / kPa)',
        raw,
        lin
      };
    }
    const nExp = 0.5 * paramK;
    const raw = [0.2, 0.4, 0.6, 0.8, 1.0, 1.2].map((L) => ({ x: L, y: 2.01 * L ** nExp }));
    const lin = raw.map((p) => ({ x: Math.log10(p.x), y: Math.log10(p.y) }));
    return {
      eq: `T = a L^n  (n = ${nExp.toFixed(2)})`,
      linEq: 'lg(T) = n lg(L) + lg(a)',
      gradMeaning: `Gradient = n = ${nExp.toFixed(2)}`,
      intMeaning: 'y-intercept = lg(a)  ⇒  a = 10^intercept',
      rawTitle: 'Raw Curve: T / s vs L / m',
      rawX: 'L / m',
      rawY: 'T / s',
      linTitle: 'Linearised Log-Log: lg(T) vs lg(L)',
      linX: 'lg(L / m)',
      linY: 'lg(T / s)',
      raw,
      lin
    };
  }, [logPreset, paramK]);

  return (
    <div className="content-container">
      <header className="page-header">
        <div>
          <h1 className="page-title">Unit 6 Reference Notes &amp; Tools</h1>
          <p className="page-subtitle">
            Specification 6.1–6.5, Appendix 10 uncertainty rules, instrument resolutions, and log-graph linearisation.
          </p>
        </div>
        <button className="btn btn-sm no-print" onClick={() => window.print()}>
          <Printer size={14} /> Print Notes
        </button>
      </header>

      <div className="underline-tabs no-print" role="tablist">
        <button className={`tab-btn ${tab === 'glossary' ? 'active' : ''}`} onClick={() => setTab('glossary')}>
          Glossary
        </button>
        <button className={`tab-btn ${tab === 'instruments' ? 'active' : ''}`} onClick={() => setTab('instruments')}>
          Instruments
        </button>
        <button className={`tab-btn ${tab === 'uncertainties' ? 'active' : ''}`} onClick={() => setTab('uncertainties')}>
          Uncertainties &amp; Calculator
        </button>
        <button className={`tab-btn ${tab === 'logs' ? 'active' : ''}`} onClick={() => setTab('logs')}>
          Log Graphs
        </button>
        <button className={`tab-btn ${tab === 'tables' ? 'active' : ''}`} onClick={() => setTab('tables')}>
          Tables &amp; Plotting
        </button>
      </div>

      {/* GLOSSARY TAB */}
      {tab === 'glossary' && (
        <div className="prose-block" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div className="search-bar">
              <Search size={15} color="var(--ink-muted)" style={{ flexShrink: 0 }} />
              <input
                type="text"
                className="input-field"
                placeholder="Search definitions (e.g. validity, resolution)..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setShowTargetVisual((v) => !v)}
            >
              {showTargetVisual ? 'Hide' : 'Show'} Accuracy vs Precision Diagram
            </button>
          </div>

          {showTargetVisual && (
            <div className="grid-3">
              {[
                { title: 'Accurate & Precise', sub: 'Low random & systematic error', pts: [[50, 46], [53, 52], [47, 51], [51, 49]] },
                { title: 'Precise, Not Accurate', sub: 'Systematic zero error', pts: [[72, 28], [75, 31], [70, 32], [74, 29]] },
                { title: 'Neither', sub: 'Large random scatter', pts: [[26, 28], [72, 66], [34, 70], [66, 30]] }
              ].map((target, idx) => (
                <div key={idx} className="card-subtle" style={{ textAlign: 'center' }}>
                  <svg viewBox="0 0 100 100" style={{ width: 84, height: 84, margin: '0 auto 6px', display: 'block' }}>
                    <circle cx="50" cy="50" r="42" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.5" />
                    <circle cx="50" cy="50" r="26" fill="none" stroke="#D1D5DB" strokeWidth="1.2" />
                    <circle cx="50" cy="50" r="10" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.2" />
                    {target.pts.map(([cx, cy], i) => (
                      <circle key={i} cx={cx} cy={cy} r="3" fill="#B91C1C" />
                    ))}
                  </svg>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{target.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-secondary)' }}>{target.sub}</div>
                </div>
              ))}
            </div>
          )}

          <div className="disclosure-list">
            {filteredGlossary.map((g) => {
              const open = !!openGlossary[g.term];
              return (
                <div key={g.term} className="disclosure-item">
                  <button
                    type="button"
                    className="disclosure-trigger"
                    onClick={() => setOpenGlossary((prev) => ({ ...prev, [g.term]: !prev[g.term] }))}
                    aria-expanded={open}
                  >
                    <div>
                      <span style={{ fontWeight: 600, fontSize: 14.5 }}>{g.term}</span>
                      <div style={{ fontSize: 13.5, fontWeight: 400, color: 'var(--ink-secondary)', marginTop: 3 }}>
                        {g.definition}
                      </div>
                    </div>
                    {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                  {open && (
                    <div className="disclosure-body">
                      <div className="callout callout-cobalt">
                        <div>
                          <strong>WPH16 Exam Context ({g.source}):</strong> {g.examContext}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* INSTRUMENTS TAB */}
      {tab === 'instruments' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <h2>Measuring Instruments &amp; Techniques</h2>
            <div className="search-bar">
              <Search size={15} color="var(--ink-muted)" style={{ flexShrink: 0 }} />
              <input
                type="text"
                className="input-field"
                placeholder="Filter instrument..."
                value={instSearch}
                onChange={(e) => setInstSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Instrument</th>
                  <th>Resolution</th>
                  <th>Range</th>
                  <th>Single-Reading Uncertainty</th>
                  <th>Precision Technique</th>
                </tr>
              </thead>
              <tbody>
                {filteredInstruments.map((inst) => (
                  <tr key={inst.instrument}>
                    <td style={{ fontWeight: 600 }}>{inst.instrument}</td>
                    <td className="td-num">{inst.resolution}</td>
                    <td className="td-num">{inst.typicalRange}</td>
                    <td className="td-num">{inst.singleReadingUncertainty}</td>
                    <td>{inst.techniqueTips}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* UNCERTAINTIES TAB */}
      {tab === 'uncertainties' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className="prose-block">
            <h2 style={{ marginBottom: 8 }}>Appendix 10 Uncertainty Rules</h2>
            <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', marginBottom: 12 }}>
              Click any rule to expand its worked exam example.
            </p>
            <div className="disclosure-list">
              {UNCERTAINTY_RULES.map((r) => {
                const open = !!openUncRule[r.title];
                return (
                  <div key={r.title} className="disclosure-item">
                    <button
                      type="button"
                      className="disclosure-trigger"
                      onClick={() => setOpenUncRule((prev) => ({ ...prev, [r.title]: !prev[r.title] }))}
                      aria-expanded={open}
                    >
                      <div>
                        <div style={{ fontWeight: 600 }}>{r.title}</div>
                        <div className="mono" style={{ fontSize: 12.5, color: 'var(--accent)', marginTop: 3 }}>
                          {r.formula}
                        </div>
                      </div>
                      {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                    {open && (
                      <div className="disclosure-body" style={{ fontSize: 13.5 }}>
                        <strong>Example:</strong> {r.example}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="section-block" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <h2>Uncertainty &amp; Accuracy Conclusion Calculator</h2>
              <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', marginTop: 4 }}>
                Test uncertainty calculations and check Appendix 10 accuracy conclusions.
              </p>
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button className={`btn btn-sm ${calcMode === 'repeats' ? 'btn-primary' : ''}`} onClick={() => setCalcMode('repeats')}>
                Repeat Half-Range
              </button>
              <button className={`btn btn-sm ${calcMode === 'single' ? 'btn-primary' : ''}`} onClick={() => setCalcMode('single')}>
                Single Reading (½ Res)
              </button>
              <button className={`btn btn-sm ${calcMode === 'compound' ? 'btn-primary' : ''}`} onClick={() => setCalcMode('compound')}>
                Compound Powers
              </button>
            </div>

            {calcMode === 'repeats' && (
              <div className="grid-2">
                <div className="control-group">
                  <label className="control-label">Repeat readings (comma or space separated)</label>
                  <input
                    type="text"
                    className="input-field mono"
                    value={repeatText}
                    onChange={(e) => setRepeatText(e.target.value)}
                  />
                </div>
                <div className="card-subtle mono" style={{ fontSize: 13 }}>
                  {repeatStats ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                      <div>Mean ({repeatStats.count} values) = <strong>{repeatStats.mean.toPrecision(4)}</strong></div>
                      <div>Half-range = <strong>±{repeatStats.halfRange.toPrecision(2)}</strong> (furthest: ±{repeatStats.furthest.toPrecision(2)})</div>
                      <div>%U = <strong>{repeatStats.pct.toPrecision(2)}%</strong> ({repeatStats.pct < 5 ? '< 5% repeatable' : '≥ 5% noisy'})</div>
                    </div>
                  ) : (
                    <span>Enter at least 2 numbers.</span>
                  )}
                </div>
              </div>
            )}

            {calcMode === 'single' && (
              <div className="grid-2">
                <div className="controls-grid">
                  <div className="control-group">
                    <label className="control-label">Measured Value</label>
                    <input type="number" step="any" value={singleVal} onChange={(e) => setSingleVal(Number(e.target.value))} />
                  </div>
                  <div className="control-group">
                    <label className="control-label">Instrument Resolution</label>
                    <input type="number" step="any" value={singleRes} onChange={(e) => setSingleRes(Number(e.target.value))} />
                  </div>
                </div>
                <div className="card-subtle mono" style={{ fontSize: 13 }}>
                  <div>Uncertainty U = ½ × {singleRes} = <strong>±{singleUnc}</strong></div>
                  <div>Percentage Uncertainty %U = <strong>{singlePct.toPrecision(2)}%</strong></div>
                </div>
              </div>
            )}

            {calcMode === 'compound' && (
              <div className="grid-2">
                <div className="controls-grid">
                  <div className="control-group">
                    <label className="control-label">Quantity a (value / ±U / power)</label>
                    <div className="triple-input-row">
                      <input type="number" step="any" value={aVal} onChange={(e) => setAVal(Number(e.target.value))} />
                      <input type="number" step="any" value={aUnc} onChange={(e) => setAUnc(Number(e.target.value))} />
                      <input type="number" step="1" value={aPow} onChange={(e) => setAPow(Number(e.target.value))} />
                    </div>
                  </div>
                  <div className="control-group">
                    <label className="control-label">Quantity b (value / ±U / power)</label>
                    <div className="triple-input-row">
                      <input type="number" step="any" value={bVal} onChange={(e) => setBVal(Number(e.target.value))} />
                      <input type="number" step="any" value={bUnc} onChange={(e) => setBUnc(Number(e.target.value))} />
                      <input type="number" step="1" value={bPow} onChange={(e) => setBPow(Number(e.target.value))} />
                    </div>
                  </div>
                </div>
                <div className="card-subtle mono" style={{ fontSize: 13 }}>
                  <div>%U(a) × |{aPow}| = {(Math.abs(aPow) * pctA).toPrecision(2)}%</div>
                  <div>%U(b) × |{bPow}| = {(Math.abs(bPow) * pctB).toPrecision(2)}%</div>
                  <div>Total %U = <strong>{totalCompoundPct.toPrecision(2)}%</strong></div>
                </div>
              </div>
            )}

            <h3 style={{ marginTop: 6 }}>Accuracy Verdict Tester (Max/Min vs 5% Rule)</h3>
            <div className="grid-2">
              <div className="controls-grid">
                <div className="control-group">
                  <label className="control-label">Measured Value</label>
                  <input type="number" step="any" value={measuredConst} onChange={(e) => setMeasuredConst(Number(e.target.value))} />
                </div>
                <div className="control-group">
                  <label className="control-label">Experimental %U</label>
                  <input type="number" step="any" value={measuredPctU} onChange={(e) => setMeasuredPctU(Number(e.target.value))} />
                </div>
                <div className="control-group">
                  <label className="control-label">Accepted Value</label>
                  <input type="number" step="any" value={acceptedConst} onChange={(e) => setAcceptedConst(Number(e.target.value))} />
                </div>
              </div>
              <div className={`callout ${withinUnc ? 'callout-emerald' : 'callout-crimson'}`}>
                <div>
                  <div>
                    <strong>Method A (known %U):</strong> [{minRange.toPrecision(3)}, {maxRange.toPrecision(3)}] →{' '}
                    <strong>{withinUnc ? 'Accurate (within range)' : 'Inaccurate (outside range)'}</strong>
                  </div>
                  <div style={{ marginTop: 6 }}>
                    <strong>Method B (no %U):</strong> % diff = <span className="mono">{pctDiff.toFixed(2)}%</span> →{' '}
                    {pctDiff < 5 ? '< 5% (accurate)' : '≥ 5% (significant difference)'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LOG GRAPHS TAB */}
      {tab === 'logs' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="controls-grid">
            <div className="control-group">
              <label className="control-label">Physics Relationship</label>
              <select value={logPreset} onChange={(e) => setLogPreset(e.target.value as typeof logPreset)}>
                <option value="cap">Capacitor Discharge: V = V₀ e^(−t/RC)</option>
                <option value="gamma">Gamma Absorption: C = C₀ e^(−μx)</option>
                <option value="boyle">Boyle’s Law Power Law: pVⁿ = k</option>
                <option value="pendulum">Pendulum Power Law: T = aLⁿ</option>
              </select>
            </div>
            <div className="control-group">
              <label className="control-label">
                <span>Exponent / Rate Scale</span>
                <span className="mono">{paramK.toFixed(2)}×</span>
              </label>
              <input type="range" min={0.5} max={2.0} step={0.1} value={paramK} onChange={(e) => setParamK(Number(e.target.value))} />
            </div>
          </div>

          <div className="grid-2">
            <div className="equation-box">Raw: {logData.eq}</div>
            <div className="equation-box">Linearised (y = mx + c): {logData.linEq}</div>
          </div>

          <div className="grid-2">
            <LiveGraph
              title={logData.rawTitle}
              xLabel={logData.rawX}
              yLabel={logData.rawY}
              points={logData.raw}
              curvePoints={logData.raw}
              showFitLine={false}
              includeOrigin
            />
            <LiveGraph
              title={logData.linTitle}
              xLabel={logData.linX}
              yLabel={logData.linY}
              points={logData.lin}
              includeOrigin={false}
            />
          </div>

          <div className="callout callout-cobalt">
            <div>
              <strong>Takeaway:</strong> {logData.gradMeaning} · {logData.intMeaning}. If <code>x = 0</code> is not on
              the plotted grid, calculate the intercept using <code>c = y − mx</code>.
            </div>
          </div>
        </div>
      )}

      {/* TABLES & PLOTTING TAB */}
      {tab === 'tables' && (
        <div className="prose-block" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div className="disclosure-list">
            {GRAPH_TABLE_RULES.map((block) => {
              const open = !!openTableRule[block.category];
              return (
                <div key={block.category} className="disclosure-item">
                  <button
                    type="button"
                    className="disclosure-trigger"
                    onClick={() => setOpenTableRule((prev) => ({ ...prev, [block.category]: !prev[block.category] }))}
                    aria-expanded={open}
                  >
                    <span style={{ fontWeight: 600 }}>{block.category}</span>
                    {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                  {open && (
                    <div className="disclosure-body">
                      <ul className="list-styled" style={{ fontSize: 14 }}>
                        {block.rules.map((rule, i) => (
                          <li key={i}>{rule}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="section-block">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 10 }}>
              <h2>Practice: Spot the 4 Mistakes in This Table</h2>
              <button className="btn btn-sm btn-primary" onClick={() => setRevealMistakes((r) => !r)}>
                {revealMistakes ? 'Hide Answers' : 'Reveal the 4 Mistakes'}
              </button>
            </div>

            <div className="table-wrap" style={{ marginBottom: 12 }}>
              <table>
                <thead>
                  <tr>
                    <th>m (kg)</th>
                    <th>t₁ / s</th>
                    <th>t₂ / s</th>
                    <th>Mean T / s</th>
                    <th>T² (s)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="td-num">0.1</td>
                    <td className="td-num">6.4</td>
                    <td className="td-num">6.52</td>
                    <td className="td-num">0.646</td>
                    <td className="td-num">0.417316</td>
                  </tr>
                  <tr>
                    <td className="td-num">0.20</td>
                    <td className="td-num">9.12</td>
                    <td className="td-num">9.18</td>
                    <td className="td-num">0.915</td>
                    <td className="td-num">0.84</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {revealMistakes && (
              <div className="ms-panel">
                <div className="ms-point">
                  <span className="ms-code">1</span>
                  <span>Wrong unit format/unit: <code>m (kg)</code> should be <code>m / kg</code>, and <code>T² (s)</code> should be <code>T² / s²</code>.</span>
                </div>
                <div className="ms-point">
                  <span className="ms-code">2</span>
                  <span>Inconsistent decimal places in raw readings (<code>0.1</code> vs <code>0.20</code>; <code>6.4</code> vs <code>6.52</code>).</span>
                </div>
                <div className="ms-point">
                  <span className="ms-code">3</span>
                  <span>Inconsistent significant figures in processed <code>T²</code> (6 SF <code>0.417316</code> vs 2 SF <code>0.84</code> — use 3 SF throughout).</span>
                </div>
                <div className="ms-point">
                  <span className="ms-code">4</span>
                  <span>Only 2 repeats per mass (3 needed) and far too few mass values (≥6 needed for a line).</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
