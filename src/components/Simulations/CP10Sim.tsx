import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, SkipBack, SkipForward } from 'lucide-react';

interface FrameSample {
  t: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export const CP10Sim: React.FC = () => {
  const [m1G, setM1G] = useState(50);
  const [m2G, setM2G] = useState(50);
  const [u1, setU1] = useState(0.8); // m/s along +x
  const [impactAngleDeg, setImpactAngleDeg] = useState(30); // scattering offset
  const [restitution, setRestitution] = useState(0.95); // 1 = elastic, <1 inelastic

  const [playing, setPlaying] = useState(false);
  const [frameIdx, setFrameIdx] = useState(0);
  const timerRef = useRef<number | null>(null);

  // Compute 2D oblique collision (sphere 2 initially at rest at centre (0.50 m, 0.30 m))
  const physics = useMemo(() => {
    const m1 = m1G / 1000;
    const m2 = m2G / 1000;
    // Line of centres angle phi (in radians) from impact offset
    const phi = (impactAngleDeg * Math.PI) / 180;
    const nx = Math.cos(phi);
    const ny = Math.sin(phi);
    const tx = -ny;
    const ty = nx;

    // Pre-collision: u1 along +x, u2 = 0
    const u1n = u1 * nx;
    const u1t = u1 * tx;

    // Along normal (1D collision with restitution e):
    const v1n = ((m1 - restitution * m2) * u1n) / (m1 + m2);
    const v2n = ((1 + restitution) * m1 * u1n) / (m1 + m2);

    // Along tangent (smooth spheres: tangential velocity conserved)
    const v1x = v1n * nx + u1t * tx;
    const v1y = v1n * ny + u1t * ty;
    const v2x = v2n * nx;
    const v2y = v2n * ny;

    const v1Mag = Math.hypot(v1x, v1y);
    const v2Mag = Math.hypot(v2x, v2y);

    const pInitX = m1 * u1;
    const pInitY = 0;
    const pFinalX = m1 * v1x + m2 * v2x;
    const pFinalY = m1 * v1y + m2 * v2y;

    const keInit = 0.5 * m1 * u1 * u1;
    const keFinal = 0.5 * m1 * v1Mag * v1Mag + 0.5 * m2 * v2Mag * v2Mag;

    // Build 41 video frames at 30 fps (dt = 1/30 s), collision at frame 16
    const fps = 30;
    const dt = 1 / fps;
    const cFrame = 16;
    const cx = 0.48;
    const cy = 0.28;
    const frames: FrameSample[] = [];
    for (let f = 0; f <= 40; f++) {
      const tau = (f - cFrame) * dt;
      if (f <= cFrame) {
        frames.push({
          t: f * dt,
          x1: cx + u1 * tau,
          y1: cy,
          x2: cx + 0.032 * nx,
          y2: cy + 0.032 * ny
        });
      } else {
        frames.push({
          t: f * dt,
          x1: cx + v1x * tau,
          y1: cy + v1y * tau,
          x2: cx + 0.032 * nx + v2x * tau,
          y2: cy + 0.032 * ny + v2y * tau
        });
      }
    }

    return {
      m1,
      m2,
      v1x,
      v1y,
      v2x,
      v2y,
      v1Mag,
      v2Mag,
      pInitX,
      pInitY,
      pFinalX,
      pFinalY,
      keInit,
      keFinal,
      frames,
      cFrame
    };
  }, [m1G, m2G, u1, impactAngleDeg, restitution]);

  useEffect(() => {
    if (!playing) {
      if (timerRef.current) window.clearInterval(timerRef.current);
      return;
    }
    timerRef.current = window.setInterval(() => {
      setFrameIdx((prev) => {
        if (prev >= physics.frames.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 55);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [playing, physics.frames.length]);

  const current = physics.frames[frameIdx] ?? physics.frames[0];
  // Table coordinate transform: 1.00 m x 0.60 m mapped to 500 x 300 SVG
  const px = (xM: number) => 30 + xM * 440;
  const py = (yM: number) => 270 - yM * 440;

  return (
    <div className="sim-shell">
      <div className="sim-toolbar">
        <div className="sim-toolbar-title">
          <span>Interactive Lab Bench — CP 10: 2D Sphere Collisions (ICT Frame Tracker)</span>
          <span className="pill pill-teal mono">Frame {frameIdx} / 40 (30 fps)</span>
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => {
              if (frameIdx >= physics.frames.length - 1) setFrameIdx(0);
              setPlaying((p) => !p);
            }}
          >
            {playing ? <Pause size={14} /> : <Play size={14} />}
            {playing ? 'Pause' : 'Play Video'}
          </button>
          <button
            className="btn btn-sm"
            onClick={() => {
              setPlaying(false);
              setFrameIdx((f) => Math.max(0, f - 1));
            }}
          >
            <SkipBack size={14} /> -1 Frame
          </button>
          <button
            className="btn btn-sm"
            onClick={() => {
              setPlaying(false);
              setFrameIdx((f) => Math.min(physics.frames.length - 1, f + 1));
            }}
          >
            +1 Frame <SkipForward size={14} />
          </button>
          <button
            className="btn btn-sm"
            onClick={() => {
              setPlaying(false);
              setFrameIdx(0);
            }}
          >
            <RotateCcw size={14} /> Rewind
          </button>
        </div>
      </div>

      <div className="sim-workspace">
        <div className="sim-stage-col">
          <div className="bench-viewport">
            <svg viewBox="0 0 500 300" aria-label="Bird's-eye view of 2D collision with perpendicular metre rulers">
              {/* Grid */}
              {Array.from({ length: 11 }).map((_, i) => (
                <line key={`vx-${i}`} x1={30 + i * 44} y1={16} x2={30 + i * 44} y2={270} stroke="rgba(148,163,184,0.12)" />
              ))}
              {Array.from({ length: 6 }).map((_, i) => (
                <line key={`hy-${i}`} x1={30} y1={270 - i * 44} x2={470} y2={270 - i * 44} stroke="rgba(148,163,184,0.12)" />
              ))}

              {/* Perpendicular Metre Rulers */}
              <rect x="30" y="270" width="440" height="14" fill="#FDE68A" />
              <rect x="16" y="20" width="14" height="250" fill="#FDE68A" />
              <text x="250" y="296" textAnchor="middle" fill="#FDE68A" fontSize="10" fontFamily="IBM Plex Mono">
                X-axis Calibration Metre Ruler (0.00 m → 1.00 m)
              </text>
              {/* Set square at origin */}
              <polygon points="30,270 64,270 30,236" fill="rgba(56,189,248,0.22)" stroke="#38BDF8" strokeWidth="1.2" />

              {/* Strobe trails up to current frame */}
              {physics.frames.slice(0, frameIdx + 1).map((f, idx) => (
                <g key={idx}>
                  <circle cx={px(f.x1)} cy={py(f.y1)} r="2.2" fill="rgba(52,211,153,0.45)" />
                  <circle cx={px(f.x2)} cy={py(f.y2)} r="2.2" fill="rgba(251,191,36,0.45)" />
                </g>
              ))}

              {/* Spheres */}
              <circle cx={px(current.x1)} cy={py(current.y1)} r={9 + (m1G - 30) * 0.06} fill="#34D399" stroke="#FFFFFF" strokeWidth="1.5" />
              <text x={px(current.x1)} y={py(current.y1) - 14} textAnchor="middle" fill="#34D399" fontSize="10" fontFamily="IBM Plex Mono">
                m₁ ({m1G}g)
              </text>

              <circle cx={px(current.x2)} cy={py(current.y2)} r={9 + (m2G - 30) * 0.06} fill="#FBBF24" stroke="#FFFFFF" strokeWidth="1.5" />
              <text x={px(current.x2)} y={py(current.y2) + 21} textAnchor="middle" fill="#FBBF24" fontSize="10" fontFamily="IBM Plex Mono">
                m₂ ({m2G}g)
              </text>

              {/* Velocity vector arrows after collision */}
              {frameIdx >= physics.cFrame && (
                <g>
                  <line
                    x1={px(current.x1)}
                    y1={py(current.y1)}
                    x2={px(current.x1) + physics.v1x * 60}
                    y2={py(current.y1) - physics.v1y * 60}
                    stroke="#34D399"
                    strokeWidth="2"
                  />
                  <line
                    x1={px(current.x2)}
                    y1={py(current.y2)}
                    x2={px(current.x2) + physics.v2x * 60}
                    y2={py(current.y2) - physics.v2y * 60}
                    stroke="#FBBF24"
                    strokeWidth="2"
                  />
                </g>
              )}
            </svg>

            <div className="readout-strip" style={{ marginTop: 10 }}>
              <div className="readout-tile">
                <div className="readout-label">Time t (Δt = 0.033 s)</div>
                <div className="readout-value">{current.t.toFixed(3)} s</div>
              </div>
              <div className="readout-tile">
                <div className="readout-label">Sphere 1 (x₁, y₁)</div>
                <div className="readout-value">({current.x1.toFixed(2)}, {current.y1.toFixed(2)}) m</div>
              </div>
              <div className="readout-tile">
                <div className="readout-label">Sphere 2 (x₂, y₂)</div>
                <div className="readout-value" style={{ color: 'var(--trace-amber)' }}>
                  ({current.x2.toFixed(2)}, {current.y2.toFixed(2)}) m
                </div>
              </div>
            </div>
          </div>

          <div className="controls-grid">
            <div className="control-group">
              <label className="control-label">
                <span>Mass m₁</span>
                <span className="mono">{m1G} g</span>
              </label>
              <input type="range" min={30} max={100} step={10} value={m1G} onChange={(e) => setM1G(Number(e.target.value))} />
            </div>
            <div className="control-group">
              <label className="control-label">
                <span>Mass m₂ (initially stationary)</span>
                <span className="mono">{m2G} g</span>
              </label>
              <input type="range" min={30} max={100} step={10} value={m2G} onChange={(e) => setM2G(Number(e.target.value))} />
            </div>
            <div className="control-group">
              <label className="control-label">
                <span>Initial Speed u₁</span>
                <span className="mono">{u1.toFixed(2)} m/s</span>
              </label>
              <input type="range" min={0.4} max={1.2} step={0.1} value={u1} onChange={(e) => setU1(Number(e.target.value))} />
            </div>
            <div className="control-group">
              <label className="control-label">
                <span>Impact Offset Angle</span>
                <span className="mono">{impactAngleDeg}°</span>
              </label>
              <input type="range" min={10} max={55} step={5} value={impactAngleDeg} onChange={(e) => setImpactAngleDeg(Number(e.target.value))} />
            </div>
            <div className="control-group">
              <label className="control-label">
                <span>Collision Elasticity e</span>
                <span className="mono">{restitution.toFixed(2)}</span>
              </label>
              <input type="range" min={0.5} max={1.0} step={0.05} value={restitution} onChange={(e) => setRestitution(Number(e.target.value))} />
            </div>
          </div>
        </div>

        <div className="sim-data-col">
          <div className="card-subtle">
            <h4 style={{ marginBottom: 8 }}>2D Vector Resolution &amp; Momentum Audit</h4>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Quantity</th>
                    <th>Initial (Before)</th>
                    <th>Final (After)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Sphere 1 velocity (v₁x, v₁y)</td>
                    <td className="td-num">({u1.toFixed(3)}, 0.000) m/s</td>
                    <td className="td-num">({physics.v1x.toFixed(3)}, {physics.v1y.toFixed(3)}) m/s</td>
                  </tr>
                  <tr>
                    <td>Sphere 2 velocity (v₂x, v₂y)</td>
                    <td className="td-num">(0.000, 0.000) m/s</td>
                    <td className="td-num">({physics.v2x.toFixed(3)}, {physics.v2y.toFixed(3)}) m/s</td>
                  </tr>
                  <tr>
                    <td><strong>Total Momentum p_x</strong></td>
                    <td className="td-num"><strong>{physics.pInitX.toFixed(4)} kg m/s</strong></td>
                    <td className="td-num"><strong>{physics.pFinalX.toFixed(4)} kg m/s</strong></td>
                  </tr>
                  <tr>
                    <td><strong>Total Momentum p_y</strong></td>
                    <td className="td-num"><strong>{physics.pInitY.toFixed(4)} kg m/s</strong></td>
                    <td className="td-num"><strong>{physics.pFinalY.toFixed(4)} kg m/s</strong></td>
                  </tr>
                  <tr>
                    <td>Total Kinetic Energy E_k</td>
                    <td className="td-num">{(physics.keInit * 1000).toFixed(2)} mJ</td>
                    <td className="td-num">{(physics.keFinal * 1000).toFixed(2)} mJ</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className={`callout ${Math.abs(physics.keFinal - physics.keInit) / physics.keInit < 0.03 ? 'callout-emerald' : 'callout-amber'}`}>
            <div style={{ fontSize: 13 }}>
              <strong>Momentum Check:</strong> Σp_x = {physics.pFinalX.toFixed(4)} kg m/s (matches initial{' '}
              {physics.pInitX.toFixed(4)}) and Σp_y = {physics.pFinalY.toFixed(4)} kg m/s (cancels to 0).{' '}
              <strong>Energy Check:</strong>{' '}
              {restitution >= 0.99
                ? 'Elastic collision — kinetic energy is conserved!'
                : `Inelastic (e = ${restitution.toFixed(2)}) — ${(((physics.keInit - physics.keFinal) / physics.keInit) * 100).toFixed(1)}% KE lost to heat/sound, while momentum remains strictly conserved.`}
            </div>
          </div>

          <div className="callout callout-cobalt">
            <div style={{ fontSize: 13 }}>
              <strong>Why v = √(v_x² + v_y²):</strong> In Tracker software, measure Δx and Δy across 3–5 frames just
              before and just after impact to avoid rolling-friction deceleration.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
