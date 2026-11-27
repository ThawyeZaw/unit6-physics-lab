import React, { useMemo, useState } from 'react';
import { Plus, RotateCcw, AlertTriangle } from 'lucide-react';
import { LiveGraph, linearRegression } from './LiveGraph';

const PATM_KPA = 101.0;
const G = 9.81;

interface GasRow {
  massG: number;
  pGasKpa: number;
  volCm3: number;
  invV: number;
  lgP: number;
  lgV: number;
}

export const CP14Sim: React.FC = () => {
  const [diameterMm, setDiameterMm] = useState(14.5);
  const [massG, setMassG] = useState(0); // 0 to 1000 g
  const [deadVolCm3, setDeadVolCm3] = useState(0); // optional systematic dead-space demo
  const [graphMode, setGraphMode] = useState<'invV' | 'loglog' | 'pv'>('invV');
  const [rows, setRows] = useState<GasRow[]>([]);

  const dM = diameterMm / 1000;
  const areaM2 = (Math.PI * dM * dM) / 4;
  const forceN = (massG / 1000) * G;
  const deltaPKpa = forceN / areaM2 / 1000;
  const pGasKpa = Math.max(15, PATM_KPA - deltaPKpa);
  // Boyle's law: P_atm * 5.0 = P_gas * (V_syringe + deadVol)
  const trueTotalV = (PATM_KPA * (5.0 + deadVolCm3)) / pGasKpa;
  const syringeV = Math.max(0.5, trueTotalV - deadVolCm3);

  const recordPoint = () => {
    const noisyV = Number((syringeV + (Math.random() - 0.5) * 0.1).toFixed(2));
    const entry: GasRow = {
      massG,
      pGasKpa,
      volCm3: noisyV,
      invV: 1 / noisyV,
      lgP: Math.log10(pGasKpa),
      lgV: Math.log10(noisyV)
    };
    setRows((prev) => {
      const filtered = prev.filter((r) => r.massG !== massG);
      return [...filtered, entry].sort((a, b) => a.massG - b.massG);
    });
  };

  const autoRunAll = () => {
    const masses = [0, 200, 400, 600, 800, 1000];
    const suite: GasRow[] = masses.map((m) => {
      const f = (m / 1000) * G;
      const p = Math.max(15, PATM_KPA - f / areaM2 / 1000);
      const vExact = (PATM_KPA * (5.0 + deadVolCm3)) / p - deadVolCm3;
      const v = Number((vExact + (Math.random() - 0.5) * 0.08).toFixed(2));
      return {
        massG: m,
        pGasKpa: p,
        volCm3: v,
        invV: 1 / v,
        lgP: Math.log10(p),
        lgV: Math.log10(v)
      };
    });
    setRows(suite);
  };

  const graphData = useMemo(() => {
    if (graphMode === 'invV') {
      return {
        title: '1/V against Gas Pressure P  (straight line through origin)',
        xLabel: 'Gas Pressure P / kPa',
        yLabel: '1 / V / cm⁻³',
        points: rows.map((r) => ({ x: r.pGasKpa, y: r.invV })),
        includeOrigin: true,
        showFit: true
      };
    }
    if (graphMode === 'loglog') {
      return {
        title: 'Log-Log Plot: lg(P / kPa) against lg(V / cm³)  (Spec 6.1)',
        xLabel: 'lg(V / cm³)',
        yLabel: 'lg(P / kPa)',
        points: rows.map((r) => ({ x: r.lgV, y: r.lgP })),
        includeOrigin: false,
        showFit: true
      };
    }
    return {
      title: 'Raw Curve: Pressure P against Volume V',
      xLabel: 'Volume V / cm³',
      yLabel: 'Gas Pressure P / kPa',
      points: rows.map((r) => ({ x: r.volCm3, y: r.pGasKpa })),
      includeOrigin: true,
      showFit: false
    };
  }, [graphMode, rows]);

  const reg = graphData.showFit ? linearRegression(graphData.points) : null;
  // Plunger position visual mapping (5 cm3 -> 16 cm3)
  const plungerOffsetPx = Math.min(72, Math.max(0, (syringeV - 5) * 6.5));

  return (
    <div className="sim-shell">
      <div className="sim-toolbar">
        <div className="sim-toolbar-title">
          <span>Interactive Lab Bench — CP 14: Boyle’s Law (Pressure &amp; Volume of a Gas)</span>
          <span className="pill pill-teal mono">A = {(areaM2 * 1e6).toFixed(1)} mm²</span>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button className="btn btn-primary btn-sm" onClick={recordPoint}>
            <Plus size={14} /> Record Reading ({massG} g)
          </button>
          <button className="btn btn-sm" onClick={autoRunAll}>
            Auto-Run 0–1000 g
          </button>
          <button className="btn btn-sm" onClick={() => setRows([])}>
            <RotateCcw size={14} /> Clear Table
          </button>
        </div>
      </div>

      <div className="sim-workspace">
        <div className="sim-stage-col">
          <div className="bench-viewport">
            <svg viewBox="0 0 460 245" aria-label="Inverted clamped syringe with pinch clip and hanging masses">
              {/* Clamp stand + G-clamp */}
              <rect x="64" y="216" width="120" height="12" fill="#475569" rx="2" />
              <rect x="44" y="210" width="24" height="22" fill="#C26D1F" rx="2" />
              <text x="56" y="204" textAnchor="middle" fill="#FBBF24" fontSize="9">
                G-clamp
              </text>
              <rect x="92" y="24" width="10" height="192" fill="#94A3B8" />
              {/* Bosshead + clamp arm */}
              <rect x="92" y="64" width="124" height="8" fill="#64748B" />

              {/* Pinch clip & nozzle at top */}
              <rect x="226" y="16" width="16" height="18" fill="#38BDF8" rx="2" />
              <rect x="218" y="34" width="32" height="8" fill="#EF4444" rx="2" />
              <text x="296" y="36" fill="#F87171" fontSize="10" fontFamily="IBM Plex Sans">
                Pinch clip close to nozzle
              </text>

              {/* Syringe barrel */}
              <rect x="210" y="42" width="48" height="122" fill="rgba(226,232,240,0.12)" stroke="#CBD5E1" strokeWidth="2.5" rx="3" />
              {/* Trapped gas molecules */}
              {[0.2, 0.45, 0.7, 0.35, 0.8, 0.55].map((fx, i) => (
                <circle
                  key={i}
                  cx={216 + fx * 36}
                  cy={52 + ((i * 19) % Math.max(20, 38 + plungerOffsetPx))}
                  r="2.5"
                  fill="#34D399"
                />
              ))}

              {/* Plunger head */}
              <rect x="213" y={90 + plungerOffsetPx} width="42" height="10" fill="#1E293B" stroke="#34D399" strokeWidth="1.5" />
              <rect x="231" y={100 + plungerOffsetPx} width="6" height="44" fill="#CBD5E1" />
              {/* String + hanging masses */}
              <line x1="234" y1={144 + plungerOffsetPx} x2="234" y2={168 + plungerOffsetPx} stroke="#FBBF24" strokeWidth="1.8" />
              <rect x="220" y={168 + plungerOffsetPx} width="28" height="14" fill="#FBBF24" rx="2" />
              <text x="256" y={178 + plungerOffsetPx} fill="#FBBF24" fontSize="10.5" fontFamily="IBM Plex Mono">
                {massG} g ({forceN.toFixed(2)} N)
              </text>

              {/* Atmospheric pressure arrows pushing up */}
              <text x="330" y="130" fill="#38BDF8" fontSize="10.5" fontFamily="IBM Plex Sans">
                P_atm pushes UP
              </text>
              <text x="330" y="146" fill="#34D399" fontSize="10.5" fontFamily="IBM Plex Mono">
                P_gas = P_atm − mg/A
              </text>
            </svg>

            <div className="readout-strip" style={{ marginTop: 10 }}>
              <div className="readout-tile">
                <div className="readout-label">Pulling Force mg</div>
                <div className="readout-value">{forceN.toFixed(2)} N</div>
              </div>
              <div className="readout-tile">
                <div className="readout-label">Pressure Drop F/A</div>
                <div className="readout-value">{deltaPKpa.toFixed(1)} kPa</div>
              </div>
              <div className="readout-tile">
                <div className="readout-label">Gas Pressure P_gas</div>
                <div className="readout-value" style={{ color: 'var(--trace-amber)' }}>
                  {pGasKpa.toFixed(1)} kPa
                </div>
              </div>
              <div className="readout-tile">
                <div className="readout-label">Syringe Volume V</div>
                <div className="readout-value" style={{ color: 'var(--trace-cyan)' }}>
                  {syringeV.toFixed(2)} cm³
                </div>
              </div>
            </div>
          </div>

          <div className="controls-grid">
            <div className="control-group">
              <label className="control-label">
                <span>Hanging Mass m</span>
                <span className="mono">{massG} g</span>
              </label>
              <input type="range" min={0} max={1000} step={100} value={massG} onChange={(e) => setMassG(Number(e.target.value))} />
            </div>
            <div className="control-group">
              <label className="control-label">
                <span>Internal Diameter d (Vernier)</span>
                <span className="mono">{diameterMm.toFixed(1)} mm</span>
              </label>
              <input
                type="range"
                min={12.0}
                max={20.0}
                step={0.5}
                value={diameterMm}
                onChange={(e) => {
                  setDiameterMm(Number(e.target.value));
                  setRows([]);
                }}
              />
            </div>
            <div className="control-group">
              <label className="control-label">
                <span>Dead Volume in Tubing</span>
                <span className="mono">{deadVolCm3.toFixed(1)} cm³</span>
              </label>
              <input
                type="range"
                min={0}
                max={1.5}
                step={0.5}
                value={deadVolCm3}
                onChange={(e) => {
                  setDeadVolCm3(Number(e.target.value));
                  setRows([]);
                }}
              />
            </div>
          </div>
        </div>

        <div className="sim-data-col">
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <button className={`btn btn-sm ${graphMode === 'invV' ? 'btn-primary' : ''}`} onClick={() => setGraphMode('invV')}>
              1/V vs P
            </button>
            <button className={`btn btn-sm ${graphMode === 'loglog' ? 'btn-primary' : ''}`} onClick={() => setGraphMode('loglog')}>
              lg P vs lg V (Spec 6.1)
            </button>
            <button className={`btn btn-sm ${graphMode === 'pv' ? 'btn-primary' : ''}`} onClick={() => setGraphMode('pv')}>
              P vs V Curve
            </button>
          </div>

          <LiveGraph
            title={graphData.title}
            xLabel={graphData.xLabel}
            yLabel={graphData.yLabel}
            points={graphData.points}
            includeOrigin={graphData.includeOrigin}
            showFitLine={graphData.showFit}
          />

          {reg && graphMode === 'loglog' && (
            <div className="callout callout-emerald">
              <div style={{ fontSize: 13 }}>
                <strong>Log-Log Gradient:</strong> <span className="mono">{reg.slope.toFixed(2)}</span> (theory ={' '}
                <span className="mono">−1.00</span>), confirming <span className="mono">P ∝ V⁻¹</span>!
              </div>
            </div>
          )}

          {deadVolCm3 > 0 && (
            <div className="callout callout-amber">
              <AlertTriangle size={16} className="callout-icon" color="var(--accent-amber)" />
              <div style={{ fontSize: 12.5 }}>
                Dead volume ({deadVolCm3.toFixed(1)} cm³) shifts the 1/V vs P line away from the origin — a classic
                systematic error!
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
