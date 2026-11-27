import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Timer, AlertTriangle } from 'lucide-react';
import { LiveGraph, linearRegression } from './LiveGraph';

const K_SPRING = 24.5; // N/m
const M_SPRING_EFF = 0.012; // ~1/3 spring mass (kg)

const MYSTERY_MASSES: Record<'A' | 'B' | 'C', { label: string; massG: number }> = {
  A: { label: 'Mystery Mass A (265 g)', massG: 265 },
  B: { label: 'Mystery Mass B (435 g)', massG: 435 },
  C: { label: 'Mystery Mass C (740 g — Outside Range!)', massG: 740 }
};

interface MassRow {
  massG: number;
  t10Mean: number;
  T: number;
  T2: number;
}

export const CP16Sim: React.FC = () => {
  const [selectedLoad, setSelectedLoad] = useState<'known' | 'A' | 'B' | 'C'>('known');
  const [knownMassG, setKnownMassG] = useState(200);
  const [oscillating, setOscillating] = useState(true);
  const [phase, setPhase] = useState(0);

  // Manual 10-oscillation stopwatch
  const [swRunning, setSwRunning] = useState(false);
  const [swTime, setSwTime] = useState(0);
  const [rows, setRows] = useState<MassRow[]>([]);
  const [mysteryT2, setMysteryT2] = useState<{ label: string; t2: number; trueG: number } | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number>(performance.now());

  const activeMassG =
    selectedLoad === 'known' ? knownMassG : MYSTERY_MASSES[selectedLoad].massG;
  const activeMassKg = activeMassG / 1000;
  const trueT = 2 * Math.PI * Math.sqrt((activeMassKg + M_SPRING_EFF) / K_SPRING);
  const plasticWarning = activeMassG >= 700;

  useEffect(() => {
    lastFrameRef.current = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastFrameRef.current) / 1000);
      lastFrameRef.current = now;
      if (oscillating) {
        setPhase((p) => p + (2 * Math.PI * dt) / trueT);
      }
      if (swRunning) {
        setSwTime((t) => t + dt);
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [oscillating, swRunning, trueT]);

  const autoTime3Repeats = () => {
    const repeats = [0, 1, 2].map(() => 10 * trueT * (1 + (Math.random() - 0.5) * 0.018));
    const mean10 = repeats.reduce((a, b) => a + b, 0) / 3;
    const T = mean10 / 10;
    const T2 = T * T;

    if (selectedLoad === 'known') {
      const entry: MassRow = {
        massG: knownMassG,
        t10Mean: Number(mean10.toFixed(2)),
        T: Number(T.toFixed(3)),
        T2: Number(T2.toFixed(3))
      };
      setRows((prev) => {
        const filtered = prev.filter((r) => r.massG !== knownMassG);
        return [...filtered, entry].sort((a, b) => a.massG - b.massG);
      });
    } else {
      setMysteryT2({
        label: selectedLoad,
        t2: Number(T2.toFixed(3)),
        trueG: MYSTERY_MASSES[selectedLoad].massG
      });
    }
  };

  const autoCalibrateAllKnown = () => {
    const masses = [100, 200, 300, 400, 500, 600];
    const suite: MassRow[] = masses.map((m) => {
      const T = 2 * Math.PI * Math.sqrt((m / 1000 + M_SPRING_EFF) / K_SPRING);
      const mean10 = 10 * T * (1 + (Math.random() - 0.5) * 0.015);
      const tMean = mean10 / 10;
      return {
        massG: m,
        t10Mean: Number(mean10.toFixed(2)),
        T: Number(tMean.toFixed(3)),
        T2: Number((tMean * tMean).toFixed(3))
      };
    });
    setRows(suite);
  };

  const points = rows.map((r) => ({ x: r.massG, y: r.T2 }));
  const reg = linearRegression(points);
  const predictedMassG =
    reg && mysteryT2 ? (mysteryT2.t2 - reg.intercept) / reg.slope : null;
  const maxPlottedM = rows.length ? Math.max(...rows.map((r) => r.massG)) : 0;
  const minPlottedM = rows.length ? Math.min(...rows.map((r) => r.massG)) : 0;
  const isExtrapolated =
    predictedMassG !== null && (predictedMassG > maxPlottedM || predictedMassG < minPlottedM);

  // Spring coil geometry
  const staticExtPx = Math.min(55, (activeMassG / 600) * 45);
  const ampPx = oscillating ? 20 : 0;
  const yBob = 105 + staticExtPx + ampPx * Math.cos(phase);
  const eqY = 105 + staticExtPx;

  const springPath = Array.from({ length: 13 }, (_, i) => {
    const y = 32 + (i / 12) * (yBob - 32);
    const x = i === 0 || i === 12 ? 175 : 175 + (i % 2 === 0 ? -12 : 12);
    return `${x},${y.toFixed(1)}`;
  }).join(' ');

  return (
    <div className="sim-shell">
      <div className="sim-toolbar">
        <div className="sim-toolbar-title">
          <span>Interactive Lab Bench — CP 16: Unknown Mass via SHM Resonance</span>
          <span className="pill pill-teal mono">k = {K_SPRING.toFixed(1)} N/m</span>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button className="btn btn-primary btn-sm" onClick={autoTime3Repeats}>
            <Timer size={14} /> Time 10 Osc × 3 Repeats
          </button>
          <button className="btn btn-sm" onClick={autoCalibrateAllKnown}>
            Auto-Calibrate 100–600 g
          </button>
          <button className="btn btn-sm" onClick={() => { setRows([]); setMysteryT2(null); }}>
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </div>

      <div className="sim-workspace">
        <div className="sim-stage-col">
          <div className="bench-viewport">
            <svg viewBox="0 0 440 245" aria-label="G-clamped spring-mass SHM apparatus with fiducial marker">
              {/* Bench & G-clamp */}
              <rect x="30" y="218" width="210" height="12" fill="#475569" rx="2" />
              <rect x="64" y="210" width="18" height="22" fill="#C26D1F" rx="2" />
              <text x="58" y="204" textAnchor="end" fill="#FBBF24" fontSize="9.5">
                G-clamp
              </text>
              <rect x="86" y="18" width="10" height="200" fill="#94A3B8" />
              <rect x="86" y="24" width="100" height="8" fill="#64748B" />

              {/* Fiducial Equilibrium Splint */}
              <line x1="96" y1={eqY} x2="228" y2={eqY} stroke="#34D399" strokeWidth="1.5" strokeDasharray="4 3" />
              <polygon points={`224,${eqY} 238,${eqY - 4} 238,${eqY + 4}`} fill="#34D399" />
              <text x="244" y={eqY + 3} fill="#34D399" fontSize="10" fontFamily="IBM Plex Sans">
                Equilibrium Fiducial Splint
              </text>

              {/* Release Splint */}
              <polygon points={`224,${eqY + 20} 238,${eqY + 16} 238,${eqY + 24}`} fill="#FBBF24" />
              <text x="244" y={eqY + 23} fill="#FBBF24" fontSize="9.5" fontFamily="IBM Plex Sans">
                Release marker
              </text>

              {/* Spring */}
              <polyline fill="none" stroke="#E2E8F0" strokeWidth="2.2" points={springPath} />

              {/* Mass hanger */}
              <rect
                x="159"
                y={yBob}
                width="32"
                height="22"
                rx="3"
                fill={selectedLoad === 'known' ? '#38BDF8' : '#FBBF24'}
              />
              <text x="175" y={yBob + 14} textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono">
                {selectedLoad === 'known' ? `${knownMassG}g` : `? ${selectedLoad}`}
              </text>
            </svg>

            <div className="readout-strip" style={{ marginTop: 10 }}>
              <div className="readout-tile">
                <div className="readout-label">Active Load</div>
                <div className="readout-value">
                  {selectedLoad === 'known' ? `${knownMassG} g` : `Unknown ${selectedLoad}`}
                </div>
              </div>
              <div className="readout-tile">
                <div className="readout-label">Manual Stopwatch</div>
                <div className="readout-value">{swTime.toFixed(2)} s</div>
              </div>
              <div className="readout-tile">
                <div className="readout-label">True Period T</div>
                <div className="readout-value" style={{ color: 'var(--trace-cyan)' }}>
                  {trueT.toFixed(3)} s
                </div>
              </div>
            </div>
          </div>

          <div className="controls-grid">
            <div className="control-group">
              <label className="control-label">
                <span>Select Load on Hanger</span>
              </label>
              <select
                value={selectedLoad}
                onChange={(e) => setSelectedLoad(e.target.value as 'known' | 'A' | 'B' | 'C')}
              >
                <option value="known">Known Mass ({knownMassG} g)</option>
                <option value="A">Unknown Mass A</option>
                <option value="B">Unknown Mass B</option>
                <option value="C">Unknown Mass C (Heavy!)</option>
              </select>
            </div>

            {selectedLoad === 'known' && (
              <div className="control-group">
                <label className="control-label">
                  <span>Known Mass m</span>
                  <span className="mono">{knownMassG} g</span>
                </label>
                <input
                  type="range"
                  min={100}
                  max={600}
                  step={100}
                  value={knownMassG}
                  onChange={(e) => setKnownMassG(Number(e.target.value))}
                />
              </div>
            )}

            <div className="control-group">
              <label className="control-label">
                <span>Oscillation &amp; Stopwatch</span>
              </label>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <button className="btn btn-sm" onClick={() => setOscillating((o) => !o)}>
                  {oscillating ? <Pause size={13} /> : <Play size={13} />} {oscillating ? 'Pause' : 'Start'}
                </button>
                <button className="btn btn-sm" onClick={() => setSwRunning((r) => !r)}>
                  {swRunning ? 'Stop Watch' : 'Start Watch'}
                </button>
                <button className="btn btn-sm" onClick={() => { setSwRunning(false); setSwTime(0); }}>
                  Zero Watch
                </button>
              </div>
            </div>
          </div>

          {plasticWarning && (
            <div className="callout callout-crimson">
              <AlertTriangle size={16} className="callout-icon" color="var(--accent-crimson)" />
              <div style={{ fontSize: 12.5 }}>
                <strong>Elastic Limit Warning:</strong> Mass exceeds the calibrated 100–600 g range — risk of plastic
                deformation! Never extrapolate past plotted points.
              </div>
            </div>
          )}
        </div>

        <div className="sim-data-col">
          <LiveGraph
            title="Graph: T² / s² against Known Mass m / g  (gradient = 4π²/k)"
            xLabel="Mass m / g"
            yLabel="T² / s²"
            points={points}
            crosshair={
              predictedMassG !== null && mysteryT2
                ? { x: predictedMassG, y: mysteryT2.t2 }
                : null
            }
            includeOrigin
          />

          {mysteryT2 && predictedMassG !== null && (
            <div className={`callout ${isExtrapolated ? 'callout-crimson' : 'callout-emerald'}`}>
              <div style={{ fontSize: 13 }}>
                <strong>
                  Unknown {mysteryT2.label} (T² = {mysteryT2.t2.toFixed(3)} s²):
                </strong>{' '}
                Interpolated mass = <span className="mono">{predictedMassG.toFixed(0)} g</span> (actual{' '}
                <span className="mono">{mysteryT2.trueG} g</span>).{' '}
                {isExtrapolated && (
                  <strong>Invalid extrapolation! Mass lies outside your plotted calibration range.</strong>
                )}
              </div>
            </div>
          )}

          {reg && (
            <div className="callout callout-cobalt">
              <div style={{ fontSize: 13 }}>
                <strong>Spring Constant from Gradient:</strong> Gradient ={' '}
                <span className="mono">{(reg.slope * 1000).toFixed(3)} s²/kg</span> ⇒{' '}
                <span className="mono">k = 4π² / gradient = {(39.478 / (reg.slope * 1000)).toFixed(1)} N/m</span>.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
