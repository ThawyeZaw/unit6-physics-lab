import React, { useState } from 'react';
import { RotateCcw, Scale, Thermometer } from 'lucide-react';

const C_WATER = 4.2; // J g^-1 C^-1
const L_TRUE = 336; // J g^-1

type Stage = 'empty' | 'water_added' | 'tared_for_ice' | 'melting' | 'weighed';

export const CP13Sim: React.FC = () => {
  const [waterMassG, setWaterMassG] = useState(100);
  const [theta1, setTheta1] = useState(32);
  const [iceMassG, setIceMassG] = useState(22);
  const [wetIceError, setWetIceError] = useState(false);
  const [insulated, setInsulated] = useState(true);
  const [stage, setStage] = useState<Stage>('empty');
  const [beakerTareG] = useState(112.4);

  // Energy physics:
  // If wet ice, 12% of M is already liquid water at 0 C that absorbs no latent heat.
  const trueSolidIce = wetIceError ? iceMassG * 0.88 : iceMassG;
  const ambientGainJ = insulated ? 0 : 185; // room warmth entering uninsulated beaker
  // mc(theta1 - theta2) + ambientGainJ = trueSolidIce * L_TRUE + iceMassG * C_WATER * theta2
  const theta2Exact =
    (waterMassG * C_WATER * theta1 + ambientGainJ - trueSolidIce * L_TRUE) /
    (waterMassG * C_WATER + iceMassG * C_WATER);
  const theta2 = Math.max(0, Number(theta2Exact.toFixed(1)));

  const measuredL =
    (waterMassG * C_WATER * (theta1 - theta2) - iceMassG * C_WATER * theta2) / iceMassG;
  const pctDiff = ((measuredL - L_TRUE) / L_TRUE) * 100;

  let balanceReading = beakerTareG;
  if (stage === 'water_added') balanceReading = waterMassG;
  if (stage === 'tared_for_ice') balanceReading = 0;
  if (stage === 'melting') balanceReading = iceMassG + 18.5; // + thermometer & stirring rod still inside!
  if (stage === 'weighed') balanceReading = iceMassG;

  const energyLostByWater = waterMassG * C_WATER * (theta1 - theta2);
  const energyMelt = iceMassG * Math.max(0, measuredL);
  const energyWarmMelted = iceMassG * C_WATER * theta2;

  return (
    <div className="sim-shell">
      <div className="sim-toolbar">
        <div className="sim-toolbar-title">
          <span>Interactive Lab Bench — CP 13: Specific Latent Heat of Ice</span>
          <span className="pill pill-teal mono">Accepted L = 336 J g⁻¹</span>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => {
              if (stage === 'empty') setStage('water_added');
              else if (stage === 'water_added') setStage('tared_for_ice');
              else if (stage === 'tared_for_ice') setStage('melting');
              else if (stage === 'melting') setStage('weighed');
            }}
            disabled={stage === 'weighed'}
          >
            {stage === 'empty' && '1. Tare Empty Beaker & Pour Water'}
            {stage === 'water_added' && '2. Re-Zero (Tare) Balance'}
            {stage === 'tared_for_ice' && '3. Add 0 °C Crushed Ice & Stir'}
            {stage === 'melting' && '4. Remove Thermometer & Rod → Weigh Ice'}
            {stage === 'weighed' && 'Experiment Complete'}
          </button>
          <button className="btn btn-sm" onClick={() => setStage('weighed')}>
            Jump to Final Results
          </button>
          <button className="btn btn-sm" onClick={() => setStage('empty')}>
            <RotateCcw size={14} /> Reset Bench
          </button>
        </div>
      </div>

      <div className="sim-workspace">
        <div className="sim-stage-col">
          <div className="bench-viewport">
            <svg viewBox="0 0 460 225" aria-label="Calorimetry beaker, funnel of melting ice, and digital mass balance">
              {/* Funnel with 0°C crushed ice */}
              <polygon points="34,24 106,24 76,66 64,66" fill="rgba(186,230,253,0.28)" stroke="#94A3B8" strokeWidth="1.5" />
              <circle cx="58" cy="36" r="5" fill="#E0F2FE" />
              <circle cx="70" cy="38" r="5" fill="#E0F2FE" />
              <circle cx="82" cy="35" r="5" fill="#E0F2FE" />
              <circle cx="68" cy="48" r="5" fill="#BAE6FD" />
              {/* Drip cup */}
              <rect x="46" y="72" width="48" height="44" rx="3" fill="none" stroke="#64748B" strokeWidth="1.5" />
              <rect x="48" y="98" width="44" height="16" fill="rgba(56,189,248,0.35)" />
              <text x="70" y="132" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="IBM Plex Sans">
                0 °C Ice Funnel
              </text>

              {/* Digital Mass Balance */}
              <rect x="175" y="162" width="210" height="42" rx="6" fill="#1E293B" stroke="#475569" strokeWidth="2" />
              <rect x="200" y="152" width="160" height="10" rx="2" fill="#94A3B8" />
              <rect x="225" y="172" width="110" height="22" rx="3" fill="#0F172A" stroke="#334155" />
              <text x="280" y="187" textAnchor="middle" fill="#34D399" fontSize="13" fontFamily="IBM Plex Mono">
                {balanceReading.toFixed(1)} g
              </text>

              {/* Beaker on balance pan */}
              {insulated && (
                <rect x="226" y="64" width="108" height="88" rx="4" fill="rgba(253,230,138,0.18)" stroke="#FBBF24" strokeDasharray="4 3" />
              )}
              <rect x="234" y="68" width="92" height="84" rx="3" fill="none" stroke="#CBD5E1" strokeWidth="2.5" />
              {stage !== 'empty' && (
                <rect
                  x="236"
                  y={stage === 'melting' || stage === 'weighed' ? 92 : 102}
                  width="88"
                  height={stage === 'melting' || stage === 'weighed' ? 58 : 48}
                  fill="rgba(56,189,248,0.38)"
                />
              )}

              {/* Thermometer & Stirring rod (shown in stages water_added, tared_for_ice, melting) */}
              {stage !== 'empty' && stage !== 'weighed' && (
                <g>
                  <rect x="256" y="22" width="7" height="114" rx="3" fill="#E2E8F0" />
                  <rect
                    x="258"
                    y={122 - (stage === 'melting' ? theta2 : theta1) * 1.4}
                    width="3"
                    height={(stage === 'melting' ? theta2 : theta1) * 1.4 + 8}
                    fill="#EF4444"
                  />
                  <line x1="298" y1="26" x2="288" y2="140" stroke="#94A3B8" strokeWidth="3" />
                </g>
              )}

              <text x="280" y="217" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Sans">
                Stage: {stage.replace(/_/g, ' ')} {stage === 'melting' ? '(Warning: rod still inside!)' : ''}
              </text>
            </svg>

            <div className="readout-strip" style={{ marginTop: 10 }}>
              <div className="readout-tile">
                <div className="readout-label">Initial Water Mass m</div>
                <div className="readout-value">{stage === 'empty' ? '—' : `${waterMassG.toFixed(1)} g`}</div>
              </div>
              <div className="readout-tile">
                <div className="readout-label">Temperatures θ₁ → θ₂</div>
                <div className="readout-value">
                  {theta1}°C → {stage === 'melting' || stage === 'weighed' ? `${theta2.toFixed(1)}°C` : '—'}
                </div>
              </div>
              <div className="readout-tile">
                <div className="readout-label">Ice Mass M (read)</div>
                <div className="readout-value">{stage === 'weighed' ? `${iceMassG.toFixed(1)} g` : '—'}</div>
              </div>
              <div className="readout-tile">
                <div className="readout-label">Calculated L</div>
                <div className="readout-value" style={{ color: 'var(--trace-amber)' }}>
                  {stage === 'weighed' ? `${measuredL.toFixed(0)} J/g` : '—'}
                </div>
              </div>
            </div>
          </div>

          <div className="controls-grid">
            <div className="control-group">
              <label className="control-label">
                <span>Water Mass m</span>
                <span className="mono">{waterMassG} g</span>
              </label>
              <input type="range" min={80} max={150} step={10} value={waterMassG} onChange={(e) => setWaterMassG(Number(e.target.value))} />
            </div>
            <div className="control-group">
              <label className="control-label">
                <span>Initial Water Temp θ₁</span>
                <span className="mono">{theta1} °C</span>
              </label>
              <input type="range" min={24} max={45} step={1} value={theta1} onChange={(e) => setTheta1(Number(e.target.value))} />
            </div>
            <div className="control-group">
              <label className="control-label">
                <span>Added Ice Mass M</span>
                <span className="mono">{iceMassG} g</span>
              </label>
              <input type="range" min={12} max={32} step={2} value={iceMassG} onChange={(e) => setIceMassG(Number(e.target.value))} />
            </div>
            <div className="control-group">
              <label className="control-label">
                <span>Systematic Error Toggles</span>
              </label>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <button
                  className={`btn btn-sm ${wetIceError ? 'btn-amber' : ''}`}
                  onClick={() => setWetIceError((v) => !v)}
                >
                  {wetIceError ? 'Wet Ice ON (Systematic)' : 'Dry 0 °C Ice'}
                </button>
                <button
                  className={`btn btn-sm ${insulated ? 'btn-primary' : 'btn-amber'}`}
                  onClick={() => setInsulated((v) => !v)}
                >
                  {insulated ? 'Beaker Lagged' : 'Unlagged Beaker'}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="sim-data-col">
          <div className="card-subtle">
            <h4 style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
              <Thermometer size={16} /> Thermal Energy Conservation Breakdown
            </h4>
            <div className="equation-box" style={{ marginBottom: 12 }}>
              mc(θ₁ − θ₂) = M·L + M·c·(θ₂ − 0)
            </div>
            <div className="table-wrap">
              <table>
                <tbody>
                  <tr>
                    <td>Heat lost by warm water: mc(θ₁ − θ₂)</td>
                    <td className="td-num">{energyLostByWater.toFixed(0)} J</td>
                  </tr>
                  <tr>
                    <td>Heat warming melted ice (0 °C → θ₂): Mcθ₂</td>
                    <td className="td-num">{energyWarmMelted.toFixed(0)} J</td>
                  </tr>
                  <tr>
                    <td>Remaining latent heat absorbed: ML</td>
                    <td className="td-num">{energyMelt.toFixed(0)} J</td>
                  </tr>
                  <tr>
                    <td><strong>Experimental Specific Latent Heat L</strong></td>
                    <td className="td-num"><strong>{measuredL.toFixed(0)} J g⁻¹</strong></td>
                  </tr>
                  <tr>
                    <td>% Difference vs Accepted (336 J g⁻¹)</td>
                    <td className="td-num">{pctDiff.toFixed(1)}%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className={`callout ${Math.abs(pctDiff) < 5 ? 'callout-emerald' : 'callout-amber'}`}>
            <Scale size={16} className="callout-icon" />
            <div style={{ fontSize: 13 }}>
              <strong>Evaluation:</strong>{' '}
              {wetIceError
                ? `Wet ice added liquid 0 °C water counted inside M, dragging L down to ${measuredL.toFixed(0)} J g⁻¹ (${pctDiff.toFixed(1)}%). `
                : !insulated
                  ? `Heat entered from the warmer room while below room temp, reducing water drop and inflating/skewing L (${pctDiff.toFixed(1)}%). `
                  : `With blotted 0 °C ice and lagging, L = ${measuredL.toFixed(0)} J g⁻¹ is within ${Math.abs(pctDiff).toFixed(1)}% (< 5%) of 336 J g⁻¹.`}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
