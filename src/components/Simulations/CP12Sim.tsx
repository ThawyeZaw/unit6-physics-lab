import React, { useState } from 'react';
import { Snowflake, Flame, RotateCcw, Plus } from 'lucide-react';
import { LiveGraph } from './LiveGraph';

// Steinhart-like realistic NTC model: R(T) = R25 * exp(B * (1/(T+273.15) - 1/298.15))
const R25 = 4700;
const BETA = 3450;
function thermistorR(tempC: number): number {
  const tk = tempC + 273.15;
  return R25 * Math.exp(BETA * (1 / tk - 1 / 298.15));
}

export const CP12Sim: React.FC = () => {
  const [tempC, setTempC] = useState(85);
  const [records, setRecords] = useState<{ temp: number; r: number }[]>([
    { temp: 85, r: Math.round(thermistorR(85)) }
  ]);

  // Thermostat Potential Divider settings
  const [vin, setVin] = useState(6.0);
  const [r2Fixed, setR2Fixed] = useState(4700);
  const [voutAcross, setVoutAcross] = useState<'r2' | 'thermistor'>('thermistor');
  const [thresholdV, setThresholdV] = useState(3.0);

  const currentR = Math.round(thermistorR(tempC));
  const vout =
    voutAcross === 'thermistor'
      ? vin * (currentR / (currentR + r2Fixed))
      : vin * (r2Fixed / (currentR + r2Fixed));

  const switchTriggered = vout >= thresholdV;

  const addIceAndRecord = (deltaC: number) => {
    const nextT = Math.max(2, Math.min(95, tempC - deltaC));
    setTempC(nextT);
    const noisyR = Math.round(thermistorR(nextT) * (1 + (Math.random() - 0.5) * 0.02));
    setRecords((prev) => {
      const filtered = prev.filter((p) => Math.abs(p.temp - nextT) > 1);
      return [...filtered, { temp: nextT, r: noisyR }].sort((a, b) => a.temp - b.temp);
    });
  };

  const autoCalibrate = () => {
    const temps = [90, 75, 60, 45, 30, 20, 10, 4];
    setRecords(
      temps.map((t) => ({
        temp: t,
        r: Math.round(thermistorR(t) * (1 + (Math.random() - 0.5) * 0.015))
      }))
    );
  };

  const curvePts = Array.from({ length: 46 }, (_, i) => {
    const t = 4 + i * 2;
    return { x: t, y: thermistorR(t) };
  });

  // Water colour shifts from warm red-amber to cool blue
  const warmth = Math.max(0, Math.min(1, tempC / 95));
  const waterColor = `rgba(${Math.round(56 + 185 * warmth)}, ${Math.round(189 - 85 * warmth)}, ${Math.round(248 - 170 * warmth)}, 0.42)`;

  return (
    <div className="sim-shell">
      <div className="sim-toolbar">
        <div className="sim-toolbar-title">
          <span>Interactive Lab Bench — CP 12: Thermistor Calibration &amp; Thermostat</span>
          <span className={`pill ${switchTriggered ? 'pill-amber' : 'pill-teal'} mono`}>
            {switchTriggered ? 'Thermostat ON (Vout ≥ Threshold)' : 'Thermostat OFF'}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button className="btn btn-primary btn-sm" onClick={() => addIceAndRecord(10)}>
            <Snowflake size={14} /> Add Ice (−10 °C), Stir &amp; Record
          </button>
          <button
            className="btn btn-sm"
            onClick={() => {
              const noisyR = Math.round(thermistorR(tempC));
              setRecords((prev) => {
                const filtered = prev.filter((p) => p.temp !== tempC);
                return [...filtered, { temp: tempC, r: noisyR }].sort((a, b) => a.temp - b.temp);
              });
            }}
          >
            <Plus size={14} /> Record Current θ
          </button>
          <button className="btn btn-sm" onClick={autoCalibrate}>
            Auto-Record Full Curve
          </button>
          <button
            className="btn btn-sm"
            onClick={() => {
              setTempC(85);
              setRecords([{ temp: 85, r: Math.round(thermistorR(85)) }]);
            }}
          >
            <RotateCcw size={14} /> Refill Hot Water
          </button>
        </div>
      </div>

      <div className="sim-workspace">
        <div className="sim-stage-col">
          <div className="bench-viewport">
            <svg viewBox="0 0 460 215" aria-label="Beaker calibration and potential divider thermostat">
              {/* Beaker */}
              <rect x="34" y="42" width="122" height="145" rx="4" fill="none" stroke="#94A3B8" strokeWidth="2.5" />
              <rect x="36" y="74" width="118" height="111" fill={waterColor} />
              {/* Thermometer */}
              <rect x="64" y="20" width="8" height="148" rx="4" fill="#E2E8F0" />
              <rect x="66" y={156 - tempC * 1.25} width="4" height={tempC * 1.25 + 6} fill="#EF4444" />
              <circle cx="68" cy="166" r="7" fill="#EF4444" />
              {/* Thermistor probe */}
              <line x1="115" y1="22" x2="115" y2="145" stroke="#CBD5E1" strokeWidth="3" />
              <rect x="107" y="144" width="16" height="12" rx="3" fill="#0D7A6F" stroke="#34D399" />
              <text x="95" y="202" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Sans">
                Water Bath + Stirrer (θ = {tempC} °C)
              </text>

              {/* Potential Divider Circuit on Right */}
              <rect x="200" y="24" width="236" height="172" rx="8" fill="#17223B" stroke="#28354F" />
              <text x="216" y="45" fill="#F1F5F9" fontSize="11.5" fontWeight="600" fontFamily="IBM Plex Sans">
                Potential Divider Thermostat
              </text>
              <text x="216" y="68" fill="#FBBF24" fontSize="11" fontFamily="IBM Plex Mono">
                Vin = {vin.toFixed(1)} V
              </text>
              {/* Divider vertical chain */}
              <line x1="290" y1="54" x2="290" y2="176" stroke="#94A3B8" strokeWidth="2" />
              {/* Top resistor = R2 */}
              <rect x="272" y="68" width="36" height="24" rx="3" fill="#0F172A" stroke="#38BDF8" />
              <text x="290" y="84" textAnchor="middle" fill="#38BDF8" fontSize="9.5" fontFamily="IBM Plex Mono">
                R₂={(r2Fixed / 1000).toFixed(1)}k
              </text>
              {/* Bottom = Thermistor */}
              <rect x="272" y="122" width="36" height="24" rx="3" fill="#0F172A" stroke="#34D399" />
              <text x="290" y="138" textAnchor="middle" fill="#34D399" fontSize="9.5" fontFamily="IBM Plex Mono">
                Rth
              </text>
              {/* Vout tap */}
              <line
                x1="290"
                y1={voutAcross === 'thermistor' ? 108 : 54}
                x2="352"
                y2={voutAcross === 'thermistor' ? 108 : 54}
                stroke="#FBBF24"
                strokeWidth="2"
              />
              <line
                x1="290"
                y1={voutAcross === 'thermistor' ? 164 : 108}
                x2="352"
                y2={voutAcross === 'thermistor' ? 164 : 108}
                stroke="#FBBF24"
                strokeWidth="2"
              />
              <rect x="352" y="88" width="70" height="44" rx="5" fill="#0F172A" stroke={switchTriggered ? '#FBBF24' : '#475569'} />
              <text x="387" y="106" textAnchor="middle" fill="#FBBF24" fontSize="11" fontFamily="IBM Plex Mono">
                {vout.toFixed(2)} V
              </text>
              <text x="387" y="122" textAnchor="middle" fill={switchTriggered ? '#34D399' : '#94A3B8'} fontSize="9.5">
                {switchTriggered ? 'ACTIVE' : 'IDLE'}
              </text>
            </svg>

            <div className="readout-strip" style={{ marginTop: 10 }}>
              <div className="readout-tile">
                <div className="readout-label">Temperature θ</div>
                <div className="readout-value">{tempC} °C</div>
              </div>
              <div className="readout-tile">
                <div className="readout-label">Thermistor R_th</div>
                <div className="readout-value">{currentR} Ω</div>
              </div>
              <div className="readout-tile">
                <div className="readout-label">Output Vout</div>
                <div className="readout-value" style={{ color: 'var(--trace-amber)' }}>
                  {vout.toFixed(2)} V
                </div>
              </div>
              <div className="readout-tile">
                <div className="readout-label">Load Status</div>
                <div className="readout-value" style={{ color: switchTriggered ? 'var(--trace-green)' : 'var(--ink-muted-dark)' }}>
                  {switchTriggered ? 'ON' : 'OFF'}
                </div>
              </div>
            </div>
          </div>

          <div className="controls-grid">
            <div className="control-group">
              <label className="control-label">
                <span>Water Temperature θ</span>
                <span className="mono">{tempC} °C</span>
              </label>
              <input type="range" min={2} max={95} step={1} value={tempC} onChange={(e) => setTempC(Number(e.target.value))} />
            </div>
            <div className="control-group">
              <label className="control-label">
                <span>Variable Resistor R₂</span>
                <span className="mono">{r2Fixed} Ω</span>
              </label>
              <input type="range" min={500} max={15000} step={250} value={r2Fixed} onChange={(e) => setR2Fixed(Number(e.target.value))} />
            </div>
            <div className="control-group">
              <label className="control-label">
                <span>Vout Measured Across</span>
              </label>
              <select value={voutAcross} onChange={(e) => setVoutAcross(e.target.value as 'r2' | 'thermistor')}>
                <option value="thermistor">Thermistor (Vout rises when COLD → Heater)</option>
                <option value="r2">Resistor R₂ (Vout rises when HOT → Fan)</option>
              </select>
            </div>
            <div className="control-group">
              <label className="control-label">
                <span>Supply Vin / Switch Threshold</span>
                <span className="mono">{vin.toFixed(1)}V / {thresholdV.toFixed(1)}V</span>
              </label>
              <div style={{ display: 'flex', gap: 6 }}>
                <input type="range" min={3} max={12} step={1} value={vin} onChange={(e) => setVin(Number(e.target.value))} />
                <input type="range" min={1} max={6} step={0.5} value={thresholdV} onChange={(e) => setThresholdV(Number(e.target.value))} />
              </div>
            </div>
          </div>
        </div>

        <div className="sim-data-col">
          <LiveGraph
            title="Calibration Curve: R_th / Ω against Temperature θ / °C"
            xLabel="Temperature θ / °C"
            yLabel="Resistance R_th / Ω"
            points={records.map((r) => ({ x: r.temp, y: r.r }))}
            curvePoints={curvePts}
            showFitLine={false}
            crosshair={{ x: tempC, y: currentR }}
            includeOrigin
          />

          <div className="callout callout-cobalt">
            <Flame size={16} className="callout-icon" color="var(--accent-cobalt)" />
            <div style={{ fontSize: 13 }}>
              <strong>Potential Divider Rule:</strong> At {tempC} °C, R_th = {currentR} Ω. With R₂ = {r2Fixed} Ω and{' '}
              Vin = {vin.toFixed(1)} V, Vout = <span className="mono">{vout.toFixed(2)} V</span>. Remember: during
              calibration, measure R_th with an ohmmeter <em>isolated from the power supply</em>!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
