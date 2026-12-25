import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";
import {
  RESISTOR_COLORS,
  computeLedResistor,
  computeRcFilter,
  computeVoltageDivider,
  decodeResistor4Band,
  decodeResistor5Band,
  sweepRcBode,
  type ColorName,
} from "../engine/calculators.ts";

const DIGIT_COLORS: ColorName[] = ["black", "brown", "red", "orange", "yellow", "green", "blue", "violet", "gray", "white"];
const MULT_COLORS: ColorName[] = ["black", "brown", "red", "orange", "yellow", "green", "blue", "gold", "silver"];
const TOL_COLORS: ColorName[] = ["brown", "red", "green", "blue", "violet", "gold", "silver"];

export default function CircuitCalculators() {
  // Resistor
  const [bands, setBands] = useState<4 | 5>(4);
  const [b1, setB1] = useState<ColorName>("brown");
  const [b2, setB2] = useState<ColorName>("black");
  const [b3, setB3] = useState<ColorName>("black");
  const [mult, setMult] = useState<ColorName>("red");
  const [tol, setTol] = useState<ColorName>("gold");

  // RC filter
  const [rcR, setRcR] = useState<number>(1000);
  const [rcCnF, setRcCnF] = useState<number>(100);
  const [rcKind, setRcKind] = useState<"lowpass" | "highpass">("lowpass");

  // Voltage divider & LED
  const [vin, setVin] = useState<number>(5.0);
  const [r1, setR1] = useState<number>(1000);
  const [r2, setR2] = useState<number>(2000);
  const [ledVs, setLedVs] = useState<number>(5.0);
  const [ledVf, setLedVf] = useState<number>(2.0);
  const [ledIf, setLedIf] = useState<number>(10);

  const resistor = useMemo(
    () => (bands === 4 ? decodeResistor4Band(b1, b2, mult, tol) : decodeResistor5Band(b1, b2, b3, mult, tol)),
    [bands, b1, b2, b3, mult, tol]
  );

  const rc = useMemo(() => computeRcFilter({ rOhm: rcR, cFarad: rcCnF * 1e-9 }), [rcR, rcCnF]);
  const bode = useMemo(() => sweepRcBode({ rOhm: rcR, cFarad: rcCnF * 1e-9, kind: rcKind, points: 49 }), [rcR, rcCnF, rcKind]);
  const divider = useMemo(() => computeVoltageDivider({ vinV: vin, r1Ohm: r1, r2Ohm: r2 }), [vin, r1, r2]);
  const led = useMemo(() => computeLedResistor({ vsV: ledVs, vfV: ledVf, ifMa: ledIf }), [ledVs, ledVf, ledIf]);

  // Bode plot SVG geometry
  const W = 420;
  const H = 190;
  const pL = 42;
  const pR = 16;
  const pT = 14;
  const pB = 26;
  const pw = W - pL - pR;
  const ph = H - pT - pB;
  const magPts = bode
    .map((pt, idx) => {
      const x = pL + (idx / (bode.length - 1)) * pw;
      const clampedDb = Math.max(-40, Math.min(2, pt.magDb));
      const y = pT + ((2 - clampedDb) / 42) * ph;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  const shownBands: ColorName[] = bands === 4 ? [b1, b2, mult, tol] : [b1, b2, b3, mult, tol];

  return (
    <div className="panel-enter grid-2">
      {/* Resistor Color Decoder */}
      <div className="card stack">
        <div className="card-head" style={{ marginBottom: 0 }}>
          <div>
            <h2 className="card-title"><Calculator size={16} color="var(--accent)" /> 色环电阻解码器</h2>
            <p className="card-sub">支持 4 环 / 5 环标准阻值与容差识别</p>
          </div>
          <div className="pill-group">
            <button className={`pill-btn ${bands === 4 ? "active" : ""}`} onClick={() => setBands(4)}>4 环</button>
            <button className={`pill-btn ${bands === 5 ? "active" : ""}`} onClick={() => setBands(5)}>5 环</button>
          </div>
        </div>

        <div className="svg-stage" style={{ padding: "18px 16px" }}>
          <svg viewBox="0 0 360 80" role="img" aria-label="Resistor color bands">
            <line x1="16" y1="40" x2="344" y2="40" stroke="#9ca3af" strokeWidth="6" strokeLinecap="round" />
            <rect x="76" y="14" width="208" height="52" rx="18" fill="#d8b98b" stroke="#8a6c44" strokeWidth="2" />
            {shownBands.map((color, idx) => {
              const xPos = bands === 4 ? [108, 146, 184, 240][idx] : [100, 132, 164, 196, 244][idx];
              return <rect key={idx} x={xPos} y="15" width="16" height="50" fill={RESISTOR_COLORS[color].hex} />;
            })}
          </svg>
        </div>

        <div className="metrics-grid">
          <div className="metric-tile">
            <span>标称阻值</span>
            <strong style={{ color: "var(--accent)", fontSize: 19 }}>{resistor.formatted}</strong>
          </div>
          <div className="metric-tile">
            <span>允许误差</span>
            <strong>±{resistor.tolerancePct}%</strong>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(92px, 1fr))", gap: 8 }}>
          <label className="field-label">
            第 1 环
            <select className="input-field" value={b1} onChange={(e) => setB1(e.target.value as ColorName)}>
              {DIGIT_COLORS.map((c) => <option key={c} value={c}>{RESISTOR_COLORS[c].labelZh} ({RESISTOR_COLORS[c].digit})</option>)}
            </select>
          </label>
          <label className="field-label">
            第 2 环
            <select className="input-field" value={b2} onChange={(e) => setB2(e.target.value as ColorName)}>
              {DIGIT_COLORS.map((c) => <option key={c} value={c}>{RESISTOR_COLORS[c].labelZh} ({RESISTOR_COLORS[c].digit})</option>)}
            </select>
          </label>
          {bands === 5 && (
            <label className="field-label">
              第 3 环
              <select className="input-field" value={b3} onChange={(e) => setB3(e.target.value as ColorName)}>
                {DIGIT_COLORS.map((c) => <option key={c} value={c}>{RESISTOR_COLORS[c].labelZh} ({RESISTOR_COLORS[c].digit})</option>)}
              </select>
            </label>
          )}
          <label className="field-label">
            倍率环
            <select className="input-field" value={mult} onChange={(e) => setMult(e.target.value as ColorName)}>
              {MULT_COLORS.map((c) => <option key={c} value={c}>{RESISTOR_COLORS[c].labelZh} (×{RESISTOR_COLORS[c].multiplier})</option>)}
            </select>
          </label>
          <label className="field-label">
            误差环
            <select className="input-field" value={tol} onChange={(e) => setTol(e.target.value as ColorName)}>
              {TOL_COLORS.map((c) => <option key={c} value={c}>{RESISTOR_COLORS[c].labelZh} (±{RESISTOR_COLORS[c].tolerancePct}%)</option>)}
            </select>
          </label>
        </div>
      </div>

      {/* RC Filter Bode Plot */}
      <div className="card stack">
        <div className="card-head" style={{ marginBottom: 0 }}>
          <div>
            <h2 className="card-title">RC 滤波器截止频率与波特图</h2>
            <p className="card-sub">实时绘制幅频响应 (−3 dB 处标记 fc)</p>
          </div>
          <div className="pill-group">
            <button className={`pill-btn cyan ${rcKind === "lowpass" ? "active" : ""}`} onClick={() => setRcKind("lowpass")}>低通 LPF</button>
            <button className={`pill-btn cyan ${rcKind === "highpass" ? "active" : ""}`} onClick={() => setRcKind("highpass")}>高通 HPF</button>
          </div>
        </div>

        <div className="grid-2" style={{ gap: 10 }}>
          <label className="field-label">
            电阻 R (Ω)
            <input className="input-field mono" type="number" min={10} value={rcR} onChange={(e) => setRcR(Math.max(10, Number(e.target.value) || 10))} />
          </label>
          <label className="field-label">
            电容 C (nF)
            <input className="input-field mono" type="number" min={1} value={rcCnF} onChange={(e) => setRcCnF(Math.max(1, Number(e.target.value) || 1))} />
          </label>
        </div>

        <div className="metrics-grid">
          <div className="metric-tile">
            <span>截止频率 fc</span>
            <strong style={{ color: "var(--cyan)" }}>
              {rc.fcHz >= 1000 ? `${(rc.fcHz / 1000).toFixed(3)} kHz` : `${rc.fcHz.toFixed(2)} Hz`}
            </strong>
          </div>
          <div className="metric-tile">
            <span>时间常数 τ = RC</span>
            <strong>{(rc.tauSec * 1000).toFixed(3)} ms</strong>
          </div>
        </div>

        <div className="svg-stage">
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="RC Filter Bode Magnitude Plot">
            {[0, -3, -20, -40].map((db) => {
              const y = pT + ((2 - db) / 42) * ph;
              return (
                <g key={db}>
                  <line x1={pL} y1={y} x2={W - pR} y2={y} stroke="var(--grid-line)" strokeDasharray={db === -3 ? "4 4" : undefined} />
                  <text x={pL - 6} y={y + 3} textAnchor="end" fill="var(--text-dim)" fontSize="9.5" fontFamily="Consolas, monospace">
                    {db}dB
                  </text>
                </g>
              );
            })}
            <line x1={pL + pw / 2} y1={pT} x2={pL + pw / 2} y2={H - pB} stroke="var(--accent)" strokeDasharray="3 3" opacity="0.7" />
            <polyline fill="none" stroke="var(--cyan)" strokeWidth="2.4" points={magPts} />
            <circle cx={pL + pw / 2} cy={pT + ((2 - -3.01) / 42) * ph} r="4.5" fill="var(--accent)" stroke="#fff" strokeWidth="1.4" />
            <text x={pL + pw / 2} y={H - 8} textAnchor="middle" fill="var(--accent)" fontSize="10" fontFamily="Consolas, monospace">
              fc (−3.01 dB, ±45°)
            </text>
          </svg>
        </div>
      </div>

      {/* Voltage Divider */}
      <div className="card stack">
        <h3 className="card-title">电阻分压器 (Voltage Divider)</h3>
        <div className="grid-2" style={{ gap: 10 }}>
          <label className="field-label">
            输入 Vin (V)
            <input className="input-field mono" type="number" step={0.1} value={vin} onChange={(e) => setVin(Number(e.target.value) || 0)} />
          </label>
          <label className="field-label">
            上臂 R1 (Ω)
            <input className="input-field mono" type="number" min={1} value={r1} onChange={(e) => setR1(Math.max(1, Number(e.target.value) || 1))} />
          </label>
          <label className="field-label">
            下臂 R2 (Ω)
            <input className="input-field mono" type="number" min={1} value={r2} onChange={(e) => setR2(Math.max(1, Number(e.target.value) || 1))} />
          </label>
        </div>
        <div className="metrics-grid">
          <div className="metric-tile"><span>输出 Vout</span><strong style={{ color: "var(--emerald)" }}>{divider.voutV.toFixed(3)} V</strong></div>
          <div className="metric-tile"><span>分压比</span><strong>{(divider.ratio * 100).toFixed(1)}%</strong></div>
          <div className="metric-tile"><span>支路电流</span><strong>{divider.currentMa.toFixed(2)} mA</strong></div>
          <div className="metric-tile"><span>总功耗</span><strong>{divider.powerMw.toFixed(2)} mW</strong></div>
        </div>
      </div>

      {/* LED Current Limiting */}
      <div className="card stack">
        <h3 className="card-title">LED 限流电阻计算器</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 10 }}>
          <label className="field-label">
            电源 Vs (V)
            <input className="input-field mono" type="number" step={0.1} value={ledVs} onChange={(e) => setLedVs(Number(e.target.value) || 0)} />
          </label>
          <label className="field-label">
            压降 Vf (V)
            <input className="input-field mono" type="number" step={0.1} value={ledVf} onChange={(e) => setLedVf(Number(e.target.value) || 0)} />
          </label>
          <label className="field-label">
            电流 If (mA)
            <input className="input-field mono" type="number" min={1} value={ledIf} onChange={(e) => setLedIf(Number(e.target.value) || 0)} />
          </label>
        </div>
        {led.valid ? (
          <div className="metrics-grid">
            <div className="metric-tile"><span>推荐最小阻值</span><strong style={{ color: "var(--accent)" }}>{led.ohms.toFixed(1)} Ω</strong></div>
            <div className="metric-tile"><span>电阻耗散功率</span><strong>{led.powerMw.toFixed(1)} mW</strong></div>
          </div>
        ) : (
          <div className="badge red" style={{ padding: "8px 12px", borderRadius: 10 }}>
            电源电压 Vs 必须高于 LED 正向压降 Vf，且 If &gt; 0
          </div>
        )}
      </div>
    </div>
  );
}
