import React, { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw, Plus, Trash2 } from 'lucide-react';
import { LiveGraph, linearRegression } from './LiveGraph';

interface TrialRow {
  mHangerG: number;
  forceN: number;
  T: number;
  tGate: number;
  v: number;
  mT: number;
}

const G = 9.81;

export const CP09Sim: React.FC = () => {
  const [trolleyBaseG, setTrolleyBaseG] = useState(500);
  const [massesOnHanger, setMassesOnHanger] = useState(1); // 1..5 x 10g + 10g hanger
  const [frictionCompensated, setFrictionCompensated] = useState(true);
  const [distanceM] = useState(0.8);
  const [cardLengthM] = useState(0.1);

  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0); // 0..1 along runway
  const [lastRun, setLastRun] = useState<TrialRow | null>(null);
  const [trials, setTrials] = useState<TrialRow[]>([]);
  const rafRef = useRef<number | null>(null);

  // Total mass M stays constant: trolleyBase + 50g slotted + 10g hanger
  const totalMassKg = (trolleyBaseG + 60) / 1000;
  const hangerMassG = 10 + massesOnHanger * 10; // 20g..60g
  const hangerMassKg = hangerMassG / 1000;
  const frictionForce = frictionCompensated ? 0 : 0.085; // N uncompensated drag
  const netForce = Math.max(0.02, hangerMassKg * G - frictionForce);
  const trueAccel = netForce / totalMassKg;
  const expectedT = Math.sqrt((2 * distanceM) / trueAccel);
  const expectedV = trueAccel * expectedT;
  const expectedGateT = cardLengthM / expectedV;

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const runTrial = () => {
    if (running) return;
    setRunning(true);
    setProgress(0);
    const start = performance.now();
    const durationMs = Math.min(2200, Math.max(700, expectedT * 900));

    const tick = (now: number) => {
      const elapsed = (now - start) / durationMs;
      const u = Math.min(1, elapsed);
      // s = 0.5 a t^2 => normalized progress u^2
      setProgress(u * u);
      if (u < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setRunning(false);
        const noiseT = 1 + (Math.random() - 0.5) * 0.025;
        const noiseGate = 1 + (Math.random() - 0.5) * 0.015;
        const measT = Number((expectedT * noiseT).toFixed(3));
        const measGate = Number((expectedGateT * noiseGate).toFixed(4));
        const v = cardLengthM / measGate;
        const row: TrialRow = {
          mHangerG: hangerMassG,
          forceN: hangerMassKg * G,
          T: measT,
          tGate: measGate,
          v,
          mT: hangerMassKg * measT
        };
        setLastRun(row);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  const recordRun = () => {
    if (!lastRun) return;
    setTrials((prev) => {
      const filtered = prev.filter((r) => r.mHangerG !== lastRun.mHangerG);
      return [...filtered, lastRun].sort((a, b) => a.mHangerG - b.mHangerG);
    });
  };

  const loadPresetSuite = () => {
    const suite: TrialRow[] = [1, 2, 3, 4, 5].map((count) => {
      const mG = 10 + count * 10;
      const mKg = mG / 1000;
      const fNet = Math.max(0.02, mKg * G - frictionForce);
      const a = fNet / totalMassKg;
      const T = Number((Math.sqrt((2 * distanceM) / a) * (1 + (Math.random() - 0.5) * 0.02)).toFixed(3));
      const v = a * Math.sqrt((2 * distanceM) / a);
      const tGate = Number(((cardLengthM / v) * (1 + (Math.random() - 0.5) * 0.015)).toFixed(4));
      const vCalc = cardLengthM / tGate;
      return {
        mHangerG: mG,
        forceN: mKg * G,
        T,
        tGate,
        v: vCalc,
        mT: mKg * T
      };
    });
    setTrials(suite);
    setLastRun(suite[suite.length - 1]);
  };

  const points = trials.map((r) => ({ x: r.v, y: r.mT }));
  const reg = linearRegression(points);
  const theoreticalRatio = totalMassKg / G;

  const trolleyX = 65 + progress * 250;
  const dropY = 128 + progress * 82;

  return (
    <div className="sim-shell">
      <div className="sim-toolbar">
        <div className="sim-toolbar-title">
          <span>Interactive Lab Bench — CP 09: Force &amp; Change of Momentum</span>
          <span className="pill pill-teal mono">M = {totalMassKg.toFixed(3)} kg</span>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button className="btn btn-primary btn-sm" onClick={runTrial} disabled={running}>
            <Play size={14} /> Release Trolley
          </button>
          <button className="btn btn-sm" onClick={recordRun} disabled={!lastRun}>
            <Plus size={14} /> Record Point
          </button>
          <button className="btn btn-sm" onClick={loadPresetSuite}>
            Auto-Run All 5 Masses
          </button>
          <button
            className="btn btn-sm"
            onClick={() => {
              setTrials([]);
              setLastRun(null);
              setProgress(0);
            }}
          >
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </div>

      <div className="sim-workspace">
        <div className="sim-stage-col">
          <div className="bench-viewport">
            <svg viewBox="0 0 500 245" aria-label="Trolley and pulley runway apparatus">
              {/* Bench support */}
              <rect x="20" y="122" width="380" height="10" fill="#334155" rx="2" />
              {/* Runway tilt line */}
              <g transform={frictionCompensated ? 'rotate(1.8 380 120)' : 'rotate(0 380 120)'}>
                <rect x="28" y="108" width="360" height="12" fill="#475569" rx="2" />
                {/* Light gate near pulley */}
                <rect x="336" y="56" width="12" height="52" fill="#0D7A6F" rx="2" />
                <circle cx="342" cy="64" r="3" fill={progress > 0.88 && progress < 0.99 ? '#FBBF24' : '#34D399'} />
                <text x="342" y="48" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Sans">
                  Light gate
                </text>

                {/* Trolley */}
                <g transform={`translate(${trolleyX}, 78)`}>
                  <rect x="0" y="6" width="54" height="20" fill="#38BDF8" rx="3" />
                  {/* Interrupt card L */}
                  <rect x="18" y="-12" width="18" height="18" fill="#FBBF24" rx="1" />
                  <text x="27" y="-16" textAnchor="middle" fill="#FBBF24" fontSize="9.5" fontFamily="IBM Plex Mono">
                    L=0.10m
                  </text>
                  {/* Remaining masses on trolley */}
                  {Array.from({ length: 5 - massesOnHanger }).map((_, idx) => (
                    <rect key={idx} x={4 + idx * 9} y="1" width="7" height="5" fill="#E2E8F0" rx="1" />
                  ))}
                  <circle cx="12" cy="28" r="5" fill="#0F172A" stroke="#CBD5E1" strokeWidth="2" />
                  <circle cx="42" cy="28" r="5" fill="#0F172A" stroke="#CBD5E1" strokeWidth="2" />
                </g>
              </g>

              {/* Pulley */}
              <circle cx="395" cy="108" r="11" fill="#64748B" stroke="#E2E8F0" strokeWidth="2" />
              {/* String */}
              <line x1={trolleyX + 54} y1="94" x2="395" y2="97" stroke="#CBD5E1" strokeWidth="1.6" />
              <line x1="406" y1="108" x2="406" y2={dropY} stroke="#CBD5E1" strokeWidth="1.6" />

              {/* Hanger + transferred masses */}
              <g transform={`translate(394, ${dropY})`}>
                <rect x="0" y="0" width="24" height="8" fill="#FBBF24" rx="1" />
                {Array.from({ length: massesOnHanger }).map((_, idx) => (
                  <rect key={idx} x="2" y={8 + idx * 5} width="20" height="4" fill="#E2E8F0" rx="1" />
                ))}
                <text x="32" y="14" fill="#F1F5F9" fontSize="10.5" fontFamily="IBM Plex Mono">
                  m={hangerMassG}g
                </text>
              </g>

              {/* Floor pad */}
              <rect x="372" y="226" width="74" height="8" fill="#334155" rx="2" />
              <text x="32" y="228" fill="#94A3B8" fontSize="10.5" fontFamily="IBM Plex Sans">
                {frictionCompensated
                  ? 'Runway tilted (~1.8°) — friction compensated'
                  : 'Runway flat — uncompensated friction causes systematic offset'}
              </text>
            </svg>

            <div className="readout-strip" style={{ marginTop: 10 }}>
              <div className="readout-tile">
                <div className="readout-label">Hanger Force F = mg</div>
                <div className="readout-value">{(hangerMassKg * G).toFixed(3)} N</div>
              </div>
              <div className="readout-tile">
                <div className="readout-label">Stop Clock Time T</div>
                <div className="readout-value">{lastRun ? `${lastRun.T.toFixed(3)} s` : '—'}</div>
              </div>
              <div className="readout-tile">
                <div className="readout-label">Light Gate t / Speed v</div>
                <div className="readout-value">{lastRun ? `${lastRun.v.toFixed(2)} m/s` : '—'}</div>
              </div>
              <div className="readout-tile">
                <div className="readout-label">Theoretical M / g</div>
                <div className="readout-value" style={{ color: 'var(--trace-cyan)' }}>
                  {theoreticalRatio.toFixed(4)} kg s²/m
                </div>
              </div>
            </div>
          </div>

          <div className="controls-grid">
            <div className="control-group">
              <label className="control-label">
                <span>10 g Masses on Hanger (rest on trolley)</span>
                <span className="mono">{massesOnHanger} / 5 ({hangerMassG} g)</span>
              </label>
              <input
                type="range"
                min={1}
                max={5}
                step={1}
                value={massesOnHanger}
                onChange={(e) => setMassesOnHanger(Number(e.target.value))}
                disabled={running}
              />
            </div>

            <div className="control-group">
              <label className="control-label">
                <span>Trolley Base Mass</span>
                <span className="mono">{trolleyBaseG} g</span>
              </label>
              <input
                type="range"
                min={300}
                max={800}
                step={50}
                value={trolleyBaseG}
                onChange={(e) => {
                  setTrolleyBaseG(Number(e.target.value));
                  setTrials([]);
                  setLastRun(null);
                }}
                disabled={running}
              />
            </div>

            <div className="control-group">
              <label className="control-label">
                <span>Runway Friction Compensation</span>
              </label>
              <button
                type="button"
                className={`btn btn-sm ${frictionCompensated ? 'btn-primary' : 'btn-amber'}`}
                onClick={() => {
                  setFrictionCompensated((v) => !v);
                  setTrials([]);
                  setLastRun(null);
                }}
              >
                {frictionCompensated ? 'Compensated (Slightly Tilted)' : 'Uncompensated (Flat Runway)'}
              </button>
            </div>
          </div>
        </div>

        <div className="sim-data-col">
          <LiveGraph
            title="Graph: mT against v  (gradient = M / g)"
            xLabel="Final velocity v / m s⁻¹"
            yLabel="mT / kg s"
            points={points}
            includeOrigin
          />

          {reg && (
            <div className={`callout ${Math.abs(reg.slope - theoreticalRatio) / theoreticalRatio < 0.08 ? 'callout-emerald' : 'callout-amber'}`}>
              <div style={{ fontSize: 13 }}>
                <strong>Measured Gradient:</strong> <span className="mono">{reg.slope.toFixed(4)} kg s²/m</span> vs
                Theoretical <span className="mono">M/g = {theoreticalRatio.toFixed(4)}</span> (
                <span className="mono">
                  {(((reg.slope - theoreticalRatio) / theoreticalRatio) * 100).toFixed(1)}%
                </span>{' '}
                diff).{' '}
                {!frictionCompensated && 'Notice how uncompensated friction shifts the intercept away from zero!'}
              </div>
            </div>
          )}

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>m / g</th>
                  <th>T / s</th>
                  <th>t_gate / s</th>
                  <th>v / m s⁻¹</th>
                  <th>mT / kg s</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {trials.length === 0 ? (
                  <tr>
                    <td colSpan={6} style={{ color: 'var(--ink-secondary)', textAlign: 'center' }}>
                      Release trolley &amp; record points (or click Auto-Run All 5 Masses).
                    </td>
                  </tr>
                ) : (
                  trials.map((r) => (
                    <tr key={r.mHangerG}>
                      <td className="td-num">{r.mHangerG}</td>
                      <td className="td-num">{r.T.toFixed(3)}</td>
                      <td className="td-num">{r.tGate.toFixed(4)}</td>
                      <td className="td-num">{r.v.toFixed(3)}</td>
                      <td className="td-num">{r.mT.toFixed(4)}</td>
                      <td>
                        <button
                          className="btn btn-sm"
                          style={{ padding: '2px 6px' }}
                          aria-label={`Remove ${r.mHangerG} g row`}
                          onClick={() => setTrials((prev) => prev.filter((x) => x.mHangerG !== r.mHangerG))}
                        >
                          <Trash2 size={12} />
                        </button>
                      </td>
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
