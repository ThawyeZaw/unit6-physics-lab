import React, { useState } from 'react';
import { ShieldAlert, RotateCcw, Radio } from 'lucide-react';
import { LiveGraph, linearRegression } from './LiveGraph';

const MU_TRUE = 0.058; // mm^-1 for Pb-1.5mm sheets
const C0_TRUE = 42.0; // s^-1 corrected gamma count rate at x=0
const BG_TRUE = 0.45; // s^-1 background (~27 counts/min)

interface LeadRow {
  sheets: number;
  xMm: number;
  rawRate: number;
  corrRate: number;
  lnC: number;
}

export const CP15Sim: React.FC = () => {
  const [sheetThicknessMm] = useState(2.2);
  const [sheets, setSheets] = useState(0);
  const [bgMeasured, setBgMeasured] = useState<number | null>(null);
  const [includeBgSubtraction, setIncludeBgSubtraction] = useState(true);
  const [rows, setRows] = useState<LeadRow[]>([]);

  const measureBackground = () => {
    // 5 minutes = 300 s
    const bgCounts = Math.round(BG_TRUE * 300 + (Math.random() - 0.5) * 2 * Math.sqrt(BG_TRUE * 300));
    setBgMeasured(Number((bgCounts / 300).toFixed(3)));
  };

  const count5Min = (targetSheets = sheets) => {
    const xMm = Number((targetSheets * sheetThicknessMm).toFixed(1));
    const expectedRate = C0_TRUE * Math.exp(-MU_TRUE * xMm) + BG_TRUE;
    const nExpected = expectedRate * 300;
    const nMeasured = Math.max(10, Math.round(nExpected + (Math.random() - 0.5) * 2 * Math.sqrt(nExpected)));
    const rawRate = Number((nMeasured / 300).toFixed(3));
    const bg = bgMeasured ?? BG_TRUE;
    const corrRate = Math.max(0.05, Number((rawRate - (includeBgSubtraction ? bg : 0)).toFixed(3)));
    const entry: LeadRow = {
      sheets: targetSheets,
      xMm,
      rawRate,
      corrRate,
      lnC: Math.log(corrRate)
    };
    setRows((prev) => {
      const filtered = prev.filter((r) => r.sheets !== targetSheets);
      return [...filtered, entry].sort((a, b) => a.sheets - b.sheets);
    });
  };

  const autoRunSuite = () => {
    const bg = bgMeasured ?? Number(BG_TRUE.toFixed(3));
    if (bgMeasured === null) setBgMeasured(bg);
    const list: LeadRow[] = [0, 1, 2, 3, 4, 6, 8, 10].map((s) => {
      const xMm = Number((s * sheetThicknessMm).toFixed(1));
      const expectedRate = C0_TRUE * Math.exp(-MU_TRUE * xMm) + BG_TRUE;
      const nExpected = expectedRate * 300;
      const nMeasured = Math.max(10, Math.round(nExpected + (Math.random() - 0.5) * 2 * Math.sqrt(nExpected)));
      const rawRate = Number((nMeasured / 300).toFixed(3));
      const corrRate = Math.max(0.05, Number((rawRate - (includeBgSubtraction ? bg : 0)).toFixed(3)));
      return {
        sheets: s,
        xMm,
        rawRate,
        corrRate,
        lnC: Math.log(corrRate)
      };
    });
    setRows(list);
  };

  const displayRows = rows.map((r) => {
    const bg = bgMeasured ?? BG_TRUE;
    const c = Math.max(0.05, includeBgSubtraction ? r.rawRate - bg : r.rawRate);
    return { ...r, corrRate: c, lnC: Math.log(c) };
  });

  const points = displayRows.map((r) => ({ x: r.xMm, y: r.lnC }));
  const reg = linearRegression(points);
  const muMeasured = reg ? -reg.slope : null;
  const halfThickness = muMeasured && muMeasured > 0 ? Math.log(2) / muMeasured : null;

  return (
    <div className="sim-shell">
      <div className="sim-toolbar">
        <div className="sim-toolbar-title">
          <span>Interactive Lab Bench — CP 15: Gamma Radiation Absorption by Lead</span>
          <span className="pill pill-amber mono">
            {bgMeasured === null ? 'Step 1: Measure Background First' : `C_bg = ${bgMeasured.toFixed(3)} s⁻¹`}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button className="btn btn-amber btn-sm" onClick={measureBackground}>
            <Radio size={14} /> Measure 5-min Background
          </button>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => count5Min(sheets)}
            disabled={bgMeasured === null}
          >
            Count 5 min ({sheets} sheets)
          </button>
          <button className="btn btn-sm" onClick={autoRunSuite}>
            Auto-Run 0–10 Sheets
          </button>
          <button
            className="btn btn-sm"
            onClick={() => {
              setRows([]);
              setBgMeasured(null);
            }}
          >
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </div>

      <div className="sim-workspace">
        <div className="sim-stage-col">
          <div className="bench-viewport">
            <svg viewBox="0 0 460 195" aria-label="Gamma source, lead sheets, and Geiger-Muller tube">
              {/* Source holder */}
              <rect x="30" y="138" width="400" height="12" fill="#334155" rx="2" />
              <rect x="44" y="88" width="42" height="50" rx="4" fill="#475569" stroke="#FBBF24" strokeWidth="1.5" />
              <circle cx="84" cy="113" r="5" fill="#FBBF24" />
              <text x="65" y="76" textAnchor="middle" fill="#FBBF24" fontSize="10" fontFamily="IBM Plex Sans">
                Gamma Source
              </text>

              {/* Gamma rays */}
              <line x1="90" y1="106" x2="310" y2="106" stroke="#34D399" strokeWidth="1.5" strokeDasharray="6 4" />
              <line x1="90" y1="114" x2="310" y2="114" stroke="#34D399" strokeWidth="1.5" strokeDasharray="6 4" />
              <line x1="90" y1="122" x2="310" y2="122" stroke="#34D399" strokeWidth="1.5" strokeDasharray="6 4" />

              {/* Lead sheets */}
              {Array.from({ length: sheets }).map((_, i) => (
                <rect
                  key={i}
                  x={155 + i * 7}
                  y="78"
                  width="5"
                  height="60"
                  fill="#94A3B8"
                  stroke="#0F172A"
                  strokeWidth="0.8"
                />
              ))}
              <text x="190" y="66" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="IBM Plex Mono">
                x = {(sheets * sheetThicknessMm).toFixed(1)} mm Pb ({sheets} sheets)
              </text>

              {/* GM tube & counter */}
              <rect x="312" y="96" width="52" height="34" rx="4" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
              <rect x="372" y="82" width="66" height="56" rx="5" fill="#0F172A" stroke="#34D399" strokeWidth="1.5" />
              <text x="405" y="106" textAnchor="middle" fill="#34D399" fontSize="11" fontFamily="IBM Plex Mono">
                GM Counter
              </text>
              <text x="405" y="122" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="IBM Plex Mono">
                d = 15 cm
              </text>

              <text x="230" y="175" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Sans">
                Handle source strictly with long-handled tongs · Display warning sign
              </text>
            </svg>

            <div className="readout-strip" style={{ marginTop: 10 }}>
              <div className="readout-tile">
                <div className="readout-label">Lead Thickness x</div>
                <div className="readout-value">{(sheets * sheetThicknessMm).toFixed(1)} mm</div>
              </div>
              <div className="readout-tile">
                <div className="readout-label">Background Rate</div>
                <div className="readout-value" style={{ color: 'var(--trace-amber)' }}>
                  {bgMeasured === null ? 'Not measured' : `${bgMeasured.toFixed(3)} s⁻¹`}
                </div>
              </div>
              <div className="readout-tile">
                <div className="readout-label">Measured μ</div>
                <div className="readout-value">{muMeasured ? `${muMeasured.toFixed(4)} mm⁻¹` : '—'}</div>
              </div>
              <div className="readout-tile">
                <div className="readout-label">Half-Thickness x₁/₂</div>
                <div className="readout-value" style={{ color: 'var(--trace-cyan)' }}>
                  {halfThickness ? `${halfThickness.toFixed(1)} mm` : '—'}
                </div>
              </div>
            </div>
          </div>

          <div className="controls-grid">
            <div className="control-group">
              <label className="control-label">
                <span>Number of {sheetThicknessMm} mm Lead Sheets</span>
                <span className="mono">{sheets} ({(sheets * sheetThicknessMm).toFixed(1)} mm)</span>
              </label>
              <input type="range" min={0} max={10} step={1} value={sheets} onChange={(e) => setSheets(Number(e.target.value))} />
            </div>
            <div className="control-group">
              <label className="control-label">
                <span>Background Subtraction Demo</span>
              </label>
              <button
                className={`btn btn-sm ${includeBgSubtraction ? 'btn-primary' : 'btn-amber'}`}
                onClick={() => setIncludeBgSubtraction((v) => !v)}
              >
                {includeBgSubtraction ? 'Subtracting C_bg (Correct)' : 'Omitted C_bg (Observe Curve!)'}
              </button>
            </div>
          </div>

          <div className="callout callout-crimson">
            <ShieldAlert size={16} className="callout-icon" color="var(--accent-crimson)" />
            <div style={{ fontSize: 12.5 }}>
              <strong>Why Background Matters:</strong> Toggle "Omitted C_bg" after running 0–10 sheets to see how
              unsubtracted background causes <span className="mono">ln C vs x</span> to flatten at large thicknesses!
            </div>
          </div>
        </div>

        <div className="sim-data-col">
          <LiveGraph
            title="Graph: ln(C / s⁻¹) against Lead Thickness x / mm"
            xLabel="Lead Thickness x / mm"
            yLabel="ln(C / s⁻¹)"
            points={points}
            includeOrigin={false}
          />

          <div className="table-wrap" style={{ maxHeight: 205, overflowY: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>x / mm</th>
                  <th>C_raw / s⁻¹</th>
                  <th>C_corr / s⁻¹</th>
                  <th>ln(C / s⁻¹)</th>
                </tr>
              </thead>
              <tbody>
                {displayRows.length === 0 ? (
                  <tr>
                    <td colSpan={4} style={{ textAlign: 'center', color: 'var(--ink-secondary)' }}>
                      Measure background first, then record 5-min counts across lead thicknesses.
                    </td>
                  </tr>
                ) : (
                  displayRows.map((r) => (
                    <tr key={r.sheets}>
                      <td className="td-num">{r.xMm.toFixed(1)}</td>
                      <td className="td-num">{r.rawRate.toFixed(3)}</td>
                      <td className="td-num">{r.corrRate.toFixed(3)}</td>
                      <td className="td-num">{r.lnC.toFixed(3)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
