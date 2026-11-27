import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { LiveGraph, linearRegression } from './LiveGraph';

export const CP11Sim: React.FC = () => {
  const [mode, setMode] = useState<'discharge' | 'oscilloscope'>('discharge');

  // Mode A: Capacitor Discharge (100 uF + 470 kOhm)
  const [capUf, setCapUf] = useState(100);
  const [resKohm, setResKohm] = useState(470);
  const [v0, setV0] = useState(6.0);
  const [simTime, setSimTime] = useState(0);
  const [discharging, setDischarging] = useState(false);
  const [laps, setLaps] = useState<{ t: number; v: number; lnV: number }[]>([]);
  const lastTargetVRef = useRef<number>(v0);

  const tau = (capUf * 1e-6) * (resKohm * 1e3); // seconds
  const currentV = v0 * Math.exp(-simTime / tau);

  useEffect(() => {
    if (!discharging) return;
    const id = window.setInterval(() => {
      setSimTime((prevT) => {
        const nextT = prevT + 0.35; // accelerated bench clock
        const nextV = v0 * Math.exp(-nextT / tau);
        if (nextV <= lastTargetVRef.current - 0.5 && nextV >= 0.45) {
          const snappedV = Number((Math.round(nextV * 2) / 2).toFixed(1));
          const exactT = -tau * Math.log(snappedV / v0);
          const noisyT = Number((exactT * (1 + (Math.random() - 0.5) * 0.02)).toFixed(2));
          lastTargetVRef.current = snappedV;
          setLaps((prev) => {
            if (prev.some((p) => p.v === snappedV)) return prev;
            return [...prev, { t: noisyT, v: snappedV, lnV: Math.log(snappedV) }];
          });
        }
        if (nextV < 0.35) {
          setDischarging(false);
        }
        return nextT;
      });
    }, 50);
    return () => window.clearInterval(id);
  }, [discharging, tau, v0]);

  const startOrResetDischarge = (autoFill = false) => {
    setDischarging(false);
    setSimTime(0);
    lastTargetVRef.current = v0;
    if (autoFill) {
      const pts: { t: number; v: number; lnV: number }[] = [];
      for (let v = v0; v >= 0.5; v -= 0.5) {
        const tExact = -tau * Math.log(v / v0);
        const tMeas = Number((tExact * (1 + (Math.random() - 0.5) * 0.015)).toFixed(2));
        pts.push({ t: tMeas, v: Number(v.toFixed(1)), lnV: Math.log(v) });
      }
      setLaps(pts);
      setSimTime(tau * 2.5);
    } else {
      setLaps([]);
    }
  };

  // Mode B: Oscilloscope (50 Hz 3 V square wave, 5 uF + 470 / 1200 / 2200 Ohm)
  const [scopeR, setScopeR] = useState<470 | 1200 | 2200>(1200);
  const [yGain, setYGain] = useState(1.0); // V/div
  const [timeBaseMs, setTimeBaseMs] = useState(5.0); // ms/div
  const [timeBaseOn, setTimeBaseOn] = useState(true);
  const [signalType, setSignalType] = useState<'rc' | 'ac' | 'dc'>('rc');

  const scopeWavePath = useMemo(() => {
    // 10 horizontal divs, 8 vertical divs -> SVG 400 x 320 (40px per div)
    const w = 400;
    const h = 320;
    const midY = h / 2;
    const pxPerDiv = 40;

    if (!timeBaseOn) {
      if (signalType === 'dc') {
        const dotY = midY - (3.0 / yGain) * pxPerDiv;
        return { kind: 'dot' as const, y: Math.max(8, Math.min(h - 8, dotY)) };
      }
      const ampPx = (3.0 / yGain) * pxPerDiv;
      return {
        kind: 'vline' as const,
        y1: Math.max(8, midY - ampPx),
        y2: Math.min(h - 8, midY + ampPx)
      };
    }

    const totalMs = 10 * timeBaseMs;
    const rcMs = (5e-6 * scopeR) * 1000; // in ms
    const periodMs = 20; // 50 Hz
    const pts: string[] = [];
    for (let px = 0; px <= w; px += 2) {
      const tMs = (px / w) * totalMs;
      let v = 0;
      if (signalType === 'dc') {
        v = 3.0;
      } else if (signalType === 'ac') {
        v = 3.0 * Math.sin((2 * Math.PI * tMs) / periodMs);
      } else {
        // Voltage across resistor V_R for 0..3V 50Hz square wave
        const phase = tMs % periodMs;
        if (phase < periodMs / 2) {
          v = 3.0 * Math.exp(-phase / rcMs);
        } else {
          v = -3.0 * Math.exp(-(phase - periodMs / 2) / rcMs);
        }
      }
      const y = midY - (v / yGain) * pxPerDiv;
      pts.push(`${px},${Math.max(4, Math.min(h - 4, y)).toFixed(1)}`);
    }
    return { kind: 'poly' as const, points: pts.join(' ') };
  }, [scopeR, yGain, timeBaseMs, timeBaseOn, signalType]);

  const lnPoints = laps.map((r) => ({ x: r.t, y: r.lnV }));
  const reg = linearRegression(lnPoints);
  const measuredC_uF = reg ? (-1 / (reg.slope * resKohm * 1e3)) * 1e6 : null;

  return (
    <div className="sim-shell">
      <div className="sim-toolbar">
        <div className="sim-toolbar-title">
          <span>Interactive Lab Bench — CP 11: Capacitor Discharge &amp; Oscilloscope</span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            className={`btn btn-sm ${mode === 'discharge' ? 'btn-primary' : ''}`}
            onClick={() => setMode('discharge')}
          >
            Part A: Time Constant (100 µF)
          </button>
          <button
            className={`btn btn-sm ${mode === 'oscilloscope' ? 'btn-primary' : ''}`}
            onClick={() => setMode('oscilloscope')}
          >
            Part B: 50 Hz Oscilloscope (5 µF)
          </button>
        </div>
      </div>

      {mode === 'discharge' ? (
        <div className="sim-workspace">
          <div className="sim-stage-col">
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => {
                  if (simTime === 0) lastTargetVRef.current = v0;
                  setDischarging((d) => !d);
                }}
              >
                {discharging ? <Pause size={14} /> : <Play size={14} />}
                {discharging ? 'Pause Discharge' : 'Flip Switch to Discharge'}
              </button>
              <button className="btn btn-sm" onClick={() => startOrResetDischarge(true)}>
                Auto-Record All 0.5 V Laps
              </button>
              <button className="btn btn-sm" onClick={() => startOrResetDischarge(false)}>
                <RotateCcw size={14} /> Recharge to V₀
              </button>
            </div>

            <div className="bench-viewport">
              <svg viewBox="0 0 460 200" aria-label="Two-way switch capacitor discharge circuit">
                {/* Power Supply */}
                <rect x="26" y="65" width="54" height="70" rx="6" fill="#1E293B" stroke="#475569" />
                <text x="53" y="96" textAnchor="middle" fill="#FBBF24" fontSize="13" fontFamily="IBM Plex Mono">
                  {v0.toFixed(1)}V
                </text>
                <text x="53" y="114" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Sans">
                  DC Supply
                </text>

                {/* Wires */}
                <line x1="80" y1="80" x2="145" y2="80" stroke="#94A3B8" strokeWidth="2" />
                <line x1="53" y1="135" x2="53" y2="165" stroke="#94A3B8" strokeWidth="2" />
                <line x1="53" y1="165" x2="365" y2="165" stroke="#94A3B8" strokeWidth="2" />

                {/* Two-way switch */}
                <circle cx="148" cy="80" r="4" fill="#38BDF8" />
                <circle cx="148" cy="118" r="4" fill="#34D399" />
                <circle cx="195" cy="98" r="4" fill="#F1F5F9" />
                <line
                  x1="195"
                  y1="98"
                  x2="148"
                  y2={discharging || simTime > 0 ? 118 : 80}
                  stroke="#FBBF24"
                  strokeWidth="3"
                />
                <text x="165" y="64" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Sans">
                  2-way switch ({discharging || simTime > 0 ? 'Discharge' : 'Charge'})
                </text>

                {/* Discharge resistor loop */}
                <line x1="148" y1="118" x2="148" y2="142" stroke="#34D399" strokeWidth="2" />
                <rect x="130" y="142" width="36" height="14" rx="2" fill="#334155" stroke="#34D399" />
                <text x="148" y="152" textAnchor="middle" fill="#F1F5F9" fontSize="9.5" fontFamily="IBM Plex Mono">
                  {resKohm}kΩ
                </text>
                <line x1="148" y1="156" x2="148" y2="165" stroke="#34D399" strokeWidth="2" />

                {/* Capacitor */}
                <line x1="195" y1="98" x2="265" y2="98" stroke="#94A3B8" strokeWidth="2" />
                <line x1="265" y1="98" x2="265" y2="122" stroke="#94A3B8" strokeWidth="2" />
                <line x1="247" y1="122" x2="283" y2="122" stroke="#38BDF8" strokeWidth="4" />
                <line x1="247" y1="133" x2="283" y2="133" stroke="#38BDF8" strokeWidth="4" />
                <line x1="265" y1="133" x2="265" y2="165" stroke="#94A3B8" strokeWidth="2" />
                <text x="292" y="131" fill="#38BDF8" fontSize="11" fontFamily="IBM Plex Mono">
                  C={capUf}µF
                </text>

                {/* Voltmeter across capacitor */}
                <line x1="265" y1="98" x2="365" y2="98" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
                <line x1="365" y1="98" x2="365" y2="165" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
                <circle cx="365" cy="130" r="22" fill="#0F172A" stroke="#34D399" strokeWidth="2" />
                <text x="365" y="128" textAnchor="middle" fill="#34D399" fontSize="11" fontFamily="IBM Plex Mono">
                  {currentV.toFixed(2)}V
                </text>
                <text x="365" y="141" textAnchor="middle" fill="#94A3B8" fontSize="9">
                  Voltmeter
                </text>
              </svg>

              <div className="readout-strip">
                <div className="readout-tile">
                  <div className="readout-label">Elapsed Time t</div>
                  <div className="readout-value">{simTime.toFixed(1)} s</div>
                </div>
                <div className="readout-tile">
                  <div className="readout-label">Capacitor p.d. V</div>
                  <div className="readout-value">{currentV.toFixed(2)} V</div>
                </div>
                <div className="readout-tile">
                  <div className="readout-label">True τ = RC</div>
                  <div className="readout-value" style={{ color: 'var(--trace-amber)' }}>
                    {tau.toFixed(1)} s
                  </div>
                </div>
                <div className="readout-tile">
                  <div className="readout-label">0.37 V₀ Level</div>
                  <div className="readout-value" style={{ color: 'var(--trace-cyan)' }}>
                    {(v0 * Math.exp(-1)).toFixed(2)} V
                  </div>
                </div>
              </div>
            </div>

            <div className="controls-grid">
              <div className="control-group">
                <label className="control-label">
                  <span>Capacitance C</span>
                  <span className="mono">{capUf} µF</span>
                </label>
                <input
                  type="range"
                  min={50}
                  max={220}
                  step={10}
                  value={capUf}
                  onChange={(e) => {
                    setCapUf(Number(e.target.value));
                    startOrResetDischarge(false);
                  }}
                />
              </div>
              <div className="control-group">
                <label className="control-label">
                  <span>Resistor R</span>
                  <span className="mono">{resKohm} kΩ</span>
                </label>
                <input
                  type="range"
                  min={100}
                  max={680}
                  step={10}
                  value={resKohm}
                  onChange={(e) => {
                    setResKohm(Number(e.target.value));
                    startOrResetDischarge(false);
                  }}
                />
              </div>
              <div className="control-group">
                <label className="control-label">
                  <span>Initial Supply V₀</span>
                  <span className="mono">{v0.toFixed(1)} V</span>
                </label>
                <input
                  type="range"
                  min={3}
                  max={10}
                  step={0.5}
                  value={v0}
                  onChange={(e) => {
                    setV0(Number(e.target.value));
                    startOrResetDischarge(false);
                  }}
                />
              </div>
            </div>
          </div>

          <div className="sim-data-col">
            <LiveGraph
              title="Linearised Discharge: ln(V / V) against t / s"
              xLabel="Time t / s"
              yLabel="ln(V / V)"
              points={lnPoints}
              includeOrigin={false}
            />

            {reg && measuredC_uF !== null && (
              <div className="callout callout-emerald">
                <div style={{ fontSize: 13 }}>
                  <strong>Gradient = {reg.slope.toFixed(5)} s⁻¹</strong> ⇒ Measured τ = −1/gradient ={' '}
                  <span className="mono">{(-1 / reg.slope).toFixed(1)} s</span> ⇒ Measured{' '}
                  <strong>C = τ/R = {measuredC_uF.toFixed(1)} µF</strong> (nominal {capUf} µF).
                </div>
              </div>
            )}

            <div className="table-wrap" style={{ maxHeight: 200, overflowY: 'auto' }}>
              <table>
                <thead>
                  <tr>
                    <th>V / V</th>
                    <th>t / s</th>
                    <th>ln(V / V)</th>
                  </tr>
                </thead>
                <tbody>
                  {laps.length === 0 ? (
                    <tr>
                      <td colSpan={3} style={{ textAlign: 'center', color: 'var(--ink-secondary)' }}>
                        Flip switch to record lap times every 0.5 V drop.
                      </td>
                    </tr>
                  ) : (
                    laps.map((r) => (
                      <tr key={r.v}>
                        <td className="td-num">{r.v.toFixed(1)}</td>
                        <td className="td-num">{r.t.toFixed(2)}</td>
                        <td className="td-num">{r.lnV.toFixed(3)}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="sim-workspace">
          <div className="sim-stage-col">
            <div className="bench-viewport">
              <svg viewBox="0 0 400 320" aria-label="Oscilloscope CRT display">
                {/* 10x8 Division Graticule */}
                {Array.from({ length: 11 }).map((_, i) => (
                  <line
                    key={`gx-${i}`}
                    x1={i * 40}
                    y1={0}
                    x2={i * 40}
                    y2={320}
                    stroke={i === 5 ? 'rgba(148,163,184,0.45)' : 'rgba(148,163,184,0.18)'}
                  />
                ))}
                {Array.from({ length: 9 }).map((_, i) => (
                  <line
                    key={`gy-${i}`}
                    x1={0}
                    y1={i * 40}
                    x2={400}
                    y2={i * 40}
                    stroke={i === 4 ? 'rgba(148,163,184,0.45)' : 'rgba(148,163,184,0.18)'}
                  />
                ))}

                {scopeWavePath.kind === 'poly' && (
                  <polyline fill="none" stroke="#34D399" strokeWidth="2.5" points={scopeWavePath.points} />
                )}
                {scopeWavePath.kind === 'dot' && (
                  <circle cx={200} cy={scopeWavePath.y} r="6" fill="#34D399" />
                )}
                {scopeWavePath.kind === 'vline' && (
                  <line x1={200} y1={scopeWavePath.y1} x2={200} y2={scopeWavePath.y2} stroke="#34D399" strokeWidth="3.5" />
                )}
              </svg>

              <div className="readout-strip" style={{ marginTop: 10 }}>
                <div className="readout-tile">
                  <div className="readout-label">Y-gain</div>
                  <div className="readout-value">{yGain.toFixed(1)} V/div</div>
                </div>
                <div className="readout-tile">
                  <div className="readout-label">Time-base</div>
                  <div className="readout-value">{timeBaseOn ? `${timeBaseMs.toFixed(1)} ms/div` : 'OFF'}</div>
                </div>
                <div className="readout-tile">
                  <div className="readout-label">RC Time Constant (5 µF)</div>
                  <div className="readout-value" style={{ color: 'var(--trace-amber)' }}>
                    {(5e-6 * scopeR * 1000).toFixed(2)} ms
                  </div>
                </div>
                <div className="readout-tile">
                  <div className="readout-label">Period T / Freq f</div>
                  <div className="readout-value" style={{ color: 'var(--trace-cyan)' }}>
                    20.0 ms / 50 Hz
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="sim-data-col">
            <div className="controls-grid">
              <div className="control-group">
                <label className="control-label">
                  <span>Signal Input Mode</span>
                </label>
                <select value={signalType} onChange={(e) => setSignalType(e.target.value as 'rc' | 'ac' | 'dc')}>
                  <option value="rc">50 Hz 3V Square Wave + 5 µF RC</option>
                  <option value="ac">50 Hz 3V Sinusoidal AC</option>
                  <option value="dc">3V Constant DC Supply</option>
                </select>
              </div>

              <div className="control-group">
                <label className="control-label">
                  <span>Series Resistor R</span>
                </label>
                <select
                  value={scopeR}
                  onChange={(e) => setScopeR(Number(e.target.value) as 470 | 1200 | 2200)}
                  disabled={signalType !== 'rc'}
                >
                  <option value={470}>470 Ω (τ = 2.35 ms — fast decay)</option>
                  <option value={1200}>1.2 kΩ (τ = 6.00 ms)</option>
                  <option value={2200}>2.2 kΩ (τ = 11.0 ms — slow decay)</option>
                </select>
              </div>

              <div className="control-group">
                <label className="control-label">
                  <span>Y-gain (V / div)</span>
                  <span className="mono">{yGain.toFixed(1)} V/div</span>
                </label>
                <input type="range" min={0.5} max={2.5} step={0.5} value={yGain} onChange={(e) => setYGain(Number(e.target.value))} />
              </div>

              <div className="control-group">
                <label className="control-label">
                  <span>Time-base (ms / div)</span>
                  <span className="mono">{timeBaseMs.toFixed(1)} ms/div</span>
                </label>
                <input
                  type="range"
                  min={2}
                  max={10}
                  step={1}
                  value={timeBaseMs}
                  disabled={!timeBaseOn}
                  onChange={(e) => setTimeBaseMs(Number(e.target.value))}
                />
              </div>

              <div className="control-group">
                <label className="control-label">
                  <span>Time-base Switch</span>
                </label>
                <button
                  className={`btn btn-sm ${timeBaseOn ? 'btn-primary' : 'btn-amber'}`}
                  onClick={() => setTimeBaseOn((v) => !v)}
                >
                  {timeBaseOn ? 'Time-Base ON (V vs t)' : 'Time-Base OFF (Dot / Vertical Line)'}
                </button>
              </div>
            </div>

            <div className="callout callout-cobalt">
              <div style={{ fontSize: 13 }}>
                <strong>How to Read the Scope (CP 11):</strong>
                <ul className="list-styled" style={{ marginTop: 6 }}>
                  <li>
                    <strong>Period T:</strong> Count horizontal divisions for 1 full cycle ({(20 / timeBaseMs).toFixed(1)}{' '}
                    div × {timeBaseMs.toFixed(1)} ms/div = 20.0 ms), then <code>f = 1/T = 50 Hz</code>.
                  </li>
                  <li>
                    <strong>Time-base OFF:</strong> DC shows a single spot at height{' '}
                    <code>{(3 / yGain).toFixed(1)} div</code>; AC shows a vertical line spanning all voltages.
                  </li>
                  <li>
                    <strong>Changing R:</strong> Increasing R from 470 Ω to 2.2 kΩ increases τ = RC so the resistor p.d.
                    decays more gradually across each 10 ms half-cycle.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
