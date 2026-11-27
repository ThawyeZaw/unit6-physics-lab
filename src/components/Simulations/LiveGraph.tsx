import React from 'react';

export interface GraphPoint {
  x: number;
  y: number;
  label?: string;
}

export interface RegressionResult {
  slope: number;
  intercept: number;
  r2: number;
}

export function linearRegression(points: GraphPoint[]): RegressionResult | null {
  const valid = points.filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y));
  if (valid.length < 2) return null;
  const n = valid.length;
  let sx = 0;
  let sy = 0;
  let sxx = 0;
  let sxy = 0;
  for (const p of valid) {
    sx += p.x;
    sy += p.y;
    sxx += p.x * p.x;
    sxy += p.x * p.y;
  }
  const denom = n * sxx - sx * sx;
  if (Math.abs(denom) < 1e-18) return null;
  const slope = (n * sxy - sx * sy) / denom;
  const intercept = (sy - slope * sx) / n;

  const meanY = sy / n;
  let ssTot = 0;
  let ssRes = 0;
  for (const p of valid) {
    ssTot += (p.y - meanY) ** 2;
    ssRes += (p.y - (slope * p.x + intercept)) ** 2;
  }
  const r2 = ssTot > 1e-18 ? 1 - ssRes / ssTot : 1;
  return { slope, intercept, r2 };
}

function niceNumber(range: number, round: boolean): number {
  const exponent = Math.floor(Math.log10(range));
  const fraction = range / 10 ** exponent;
  let niceFraction: number;
  if (round) {
    if (fraction < 1.5) niceFraction = 1;
    else if (fraction < 3) niceFraction = 2;
    else if (fraction < 7) niceFraction = 5;
    else niceFraction = 10;
  } else {
    if (fraction <= 1) niceFraction = 1;
    else if (fraction <= 2) niceFraction = 2;
    else if (fraction <= 5) niceFraction = 5;
    else niceFraction = 10;
  }
  return niceFraction * 10 ** exponent;
}

function computeAxis(minVal: number, maxVal: number, includeOrigin: boolean, targetTicks = 5) {
  let lo = includeOrigin ? Math.min(0, minVal) : minVal;
  let hi = includeOrigin ? Math.max(0, maxVal) : maxVal;
  if (!Number.isFinite(lo) || !Number.isFinite(hi)) {
    lo = 0;
    hi = 10;
  }
  if (Math.abs(hi - lo) < 1e-9) {
    const pad = Math.abs(hi) > 1e-6 ? Math.abs(hi) * 0.25 : 1;
    lo -= pad;
    hi += pad;
  } else {
    const span = hi - lo;
    if (!includeOrigin) {
      lo -= span * 0.08;
    }
    hi += span * 0.08;
  }
  const range = niceNumber(hi - lo, false);
  const step = niceNumber(range / Math.max(2, targetTicks - 1), true);
  const niceMin = Math.floor(lo / step) * step;
  const niceMax = Math.ceil(hi / step) * step;
  const ticks: number[] = [];
  for (let t = niceMin; t <= niceMax + step * 0.001; t += step) {
    ticks.push(Number(t.toPrecision(6)));
  }
  return { min: niceMin, max: niceMax, ticks };
}

function fmtTick(v: number): string {
  if (Math.abs(v) < 1e-10) return '0';
  if (Math.abs(v) >= 10000 || (Math.abs(v) > 0 && Math.abs(v) < 0.01)) {
    return v.toExponential(1);
  }
  return Number(v.toPrecision(3)).toString();
}

export interface LiveGraphProps {
  title: string;
  xLabel: string;
  yLabel: string;
  points: GraphPoint[];
  curvePoints?: GraphPoint[];
  includeOrigin?: boolean;
  showFitLine?: boolean;
  showGradientTriangle?: boolean;
  extraLines?: { slope: number; intercept: number; color: string; label?: string; dashed?: boolean }[];
  crosshair?: { x: number; y: number; label?: string } | null;
  height?: number;
}

export const LiveGraph: React.FC<LiveGraphProps> = ({
  title,
  xLabel,
  yLabel,
  points,
  curvePoints,
  includeOrigin = true,
  showFitLine = true,
  showGradientTriangle = true,
  extraLines = [],
  crosshair = null,
  height = 290
}) => {
  const width = 460;
  const pad = { top: 26, right: 20, bottom: 48, left: 62 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const allPts = [...points, ...(curvePoints ?? []), ...(crosshair ? [crosshair] : [])];
  const xs = allPts.map((p) => p.x).filter(Number.isFinite);
  const ys = allPts.map((p) => p.y).filter(Number.isFinite);

  const xAxis = computeAxis(xs.length ? Math.min(...xs) : 0, xs.length ? Math.max(...xs) : 10, includeOrigin);
  const yAxis = computeAxis(ys.length ? Math.min(...ys) : 0, ys.length ? Math.max(...ys) : 10, includeOrigin);

  const toX = (x: number) => pad.left + ((x - xAxis.min) / (xAxis.max - xAxis.min)) * plotW;
  const toY = (y: number) => pad.top + plotH - ((y - yAxis.min) / (yAxis.max - yAxis.min)) * plotH;

  const reg = showFitLine ? linearRegression(points) : null;

  const renderClippedLine = (slope: number, intercept: number) => {
    const x1 = xAxis.min;
    const x2 = xAxis.max;
    const y1 = slope * x1 + intercept;
    const y2 = slope * x2 + intercept;
    return { x1: toX(x1), y1: toY(y1), x2: toX(x2), y2: toY(y2) };
  };

  let triCoords: { xA: number; yA: number; xB: number; yB: number; dx: number; dy: number } | null = null;
  if (reg && showGradientTriangle && points.length >= 2) {
    const minPx = Math.min(...points.map((p) => p.x));
    const maxPx = Math.max(...points.map((p) => p.x));
    const span = maxPx - minPx;
    const xA = span > 1e-9 ? minPx + span * 0.12 : xAxis.min + (xAxis.max - xAxis.min) * 0.15;
    const xB = span > 1e-9 ? maxPx - span * 0.08 : xAxis.max - (xAxis.max - xAxis.min) * 0.15;
    const yA = reg.slope * xA + reg.intercept;
    const yB = reg.slope * xB + reg.intercept;
    triCoords = { xA, yA, xB, yB, dx: xB - xA, dy: yB - yA };
  }

  const clipId = React.useId();

  return (
    <div className="card-subtle" style={{ padding: '12px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, gap: 8, flexWrap: 'wrap' }}>
        <span style={{ fontWeight: 600, fontSize: 13.5 }}>{title}</span>
        {reg && (
          <span className="pill pill-cobalt mono" style={{ fontSize: 11.5 }}>
            m = {reg.slope.toPrecision(3)} | c = {reg.intercept.toPrecision(3)}
          </span>
        )}
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{ width: '100%', height: 'auto', display: 'block', background: '#FFFFFF', border: '1px solid var(--border)', borderRadius: 6 }}
        role="img"
        aria-label={title}
      >
        <defs>
          <clipPath id={clipId}>
            <rect x={pad.left} y={pad.top} width={plotW} height={plotH} />
          </clipPath>
        </defs>

        {/* Grid lines */}
        {xAxis.ticks.map((t, i) => (
          <g key={`xg-${i}`}>
            <line
              x1={toX(t)}
              y1={pad.top}
              x2={toX(t)}
              y2={pad.top + plotH}
              stroke="#ECE9E1"
              strokeWidth={1}
            />
            <text
              x={toX(t)}
              y={pad.top + plotH + 15}
              textAnchor="middle"
              fontSize="10.5"
              fill="#4B5563"
              fontFamily="IBM Plex Mono, monospace"
            >
              {fmtTick(t)}
            </text>
          </g>
        ))}

        {yAxis.ticks.map((t, i) => (
          <g key={`yg-${i}`}>
            <line
              x1={pad.left}
              y1={toY(t)}
              x2={pad.left + plotW}
              y2={toY(t)}
              stroke="#ECE9E1"
              strokeWidth={1}
            />
            <text
              x={pad.left - 7}
              y={toY(t) + 3.5}
              textAnchor="end"
              fontSize="10.5"
              fill="#4B5563"
              fontFamily="IBM Plex Mono, monospace"
            >
              {fmtTick(t)}
            </text>
          </g>
        ))}

        {/* Axes box */}
        <rect x={pad.left} y={pad.top} width={plotW} height={plotH} fill="none" stroke="#9CA3AF" strokeWidth={1.1} />

        {/* Zero reference lines if inside bounds */}
        {xAxis.min < 0 && xAxis.max > 0 && (
          <line x1={toX(0)} y1={pad.top} x2={toX(0)} y2={pad.top + plotH} stroke="#CBD5E1" strokeWidth={1.2} />
        )}
        {yAxis.min < 0 && yAxis.max > 0 && (
          <line x1={pad.left} y1={toY(0)} x2={pad.left + plotW} y2={toY(0)} stroke="#CBD5E1" strokeWidth={1.2} />
        )}

        <g clipPath={`url(#${clipId})`}>
          {/* Smooth reference/calibration curve */}
          {curvePoints && curvePoints.length >= 2 && (
            <polyline
              fill="none"
              stroke="#0D7A6F"
              strokeWidth={2}
              points={curvePoints.map((p) => `${toX(p.x).toFixed(1)},${toY(p.y).toFixed(1)}`).join(' ')}
            />
          )}

          {/* Extra lines (e.g. steepest / shallowest) */}
          {extraLines.map((ln, idx) => {
            const c = renderClippedLine(ln.slope, ln.intercept);
            return (
              <line
                key={idx}
                x1={c.x1}
                y1={c.y1}
                x2={c.x2}
                y2={c.y2}
                stroke={ln.color}
                strokeWidth={1.5}
                strokeDasharray={ln.dashed ? '5 4' : undefined}
              />
            );
          })}

          {/* Regression line */}
          {reg && (() => {
            const c = renderClippedLine(reg.slope, reg.intercept);
            return (
              <line
                x1={c.x1}
                y1={c.y1}
                x2={c.x2}
                y2={c.y2}
                stroke="#2451A6"
                strokeWidth={2}
              />
            );
          })()}

          {/* Gradient triangle */}
          {triCoords && (
            <g>
              <line
                x1={toX(triCoords.xA)}
                y1={toY(triCoords.yA)}
                x2={toX(triCoords.xB)}
                y2={toY(triCoords.yA)}
                stroke="#C26D1F"
                strokeWidth={1.5}
                strokeDasharray="4 3"
              />
              <line
                x1={toX(triCoords.xB)}
                y1={toY(triCoords.yA)}
                x2={toX(triCoords.xB)}
                y2={toY(triCoords.yB)}
                stroke="#C26D1F"
                strokeWidth={1.5}
                strokeDasharray="4 3"
              />
            </g>
          )}

          {/* Interpolation crosshair */}
          {crosshair && (
            <g>
              <line
                x1={pad.left}
                y1={toY(crosshair.y)}
                x2={toX(crosshair.x)}
                y2={toY(crosshair.y)}
                stroke="#B83232"
                strokeWidth={1.6}
                strokeDasharray="4 3"
              />
              <line
                x1={toX(crosshair.x)}
                y1={toY(crosshair.y)}
                x2={toX(crosshair.x)}
                y2={pad.top + plotH}
                stroke="#B83232"
                strokeWidth={1.6}
                strokeDasharray="4 3"
              />
              <circle cx={toX(crosshair.x)} cy={toY(crosshair.y)} r={4.5} fill="#B83232" />
            </g>
          )}

          {/* Data point crosses */}
          {points.map((p, idx) => {
            const cx = toX(p.x);
            const cy = toY(p.y);
            return (
              <g key={idx}>
                <line x1={cx - 4} y1={cy - 4} x2={cx + 4} y2={cy + 4} stroke="#0D7A6F" strokeWidth={2} />
                <line x1={cx - 4} y1={cy + 4} x2={cx + 4} y2={cy - 4} stroke="#0D7A6F" strokeWidth={2} />
              </g>
            );
          })}
        </g>

        {/* Axis labels */}
        <text
          x={pad.left + plotW / 2}
          y={height - 8}
          textAnchor="middle"
          fontSize="11.5"
          fontWeight="600"
          fill="#161B22"
          fontFamily="IBM Plex Sans, sans-serif"
        >
          {xLabel}
        </text>
        <text
          x={16}
          y={pad.top + plotH / 2}
          textAnchor="middle"
          fontSize="11.5"
          fontWeight="600"
          fill="#161B22"
          fontFamily="IBM Plex Sans, sans-serif"
          transform={`rotate(-90 16 ${pad.top + plotH / 2})`}
        >
          {yLabel}
        </text>
      </svg>

      {points.length === 0 && !curvePoints?.length && (
        <p style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginTop: 6 }}>
          Record at least 2 measurements in the simulation to plot points and calculate the line of best fit.
        </p>
      )}
    </div>
  );
};
