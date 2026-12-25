import { useMemo, useState } from "react";
import { Binary } from "lucide-react";
import { floatToBits32, inspectFloat32Bits } from "../engine/calculators.ts";

const PRESETS = [
  { label: "1.0", val: 1.0 },
  { label: "-3.5", val: -3.5 },
  { label: "π (3.14159)", val: 3.1415927 },
  { label: "0.1 (经典误差)", val: 0.1 },
  { label: "+Infinity", val: Infinity },
];

export default function BitInspector() {
  const [rawBits, setRawBits] = useState<number>(() => floatToBits32(-3.5));
  const [textVal, setTextVal] = useState<string>("-3.5");

  const info = useMemo(() => inspectFloat32Bits(rawBits), [rawBits]);

  const flipBit = (bitIndexFromMsb: number) => {
    const mask = (1 << (31 - bitIndexFromMsb)) >>> 0;
    const next = (rawBits ^ mask) >>> 0;
    setRawBits(next);
    setTextVal(String(inspectFloat32Bits(next).value));
  };

  const applyValue = (num: number) => {
    setRawBits(floatToBits32(num));
    setTextVal(String(num));
  };

  return (
    <div className="panel-enter stack">
      <div className="card stack">
        <div className="card-head" style={{ marginBottom: 0 }}>
          <div>
            <h2 className="card-title"><Binary size={17} color="var(--accent)" /> IEEE-754 Float32 位级拆解与翻转检查器</h2>
            <p className="card-sub">点击下方任意 32 位比特开关，实时观察符号位、指数位、尾数位与十进制浮点值联动</p>
          </div>
          <span className={`badge ${info.kind === "normal" ? "emerald" : info.kind === "nan" ? "red" : "cyan"}`}>
            {info.kind.toUpperCase()}
          </span>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "flex-end" }}>
          <label className="field-label" style={{ minWidth: 220 }}>
            输入十进制浮点数
            <input
              className="input-field mono"
              value={textVal}
              onChange={(e) => {
                setTextVal(e.target.value);
                const parsed = Number(e.target.value);
                if (!Number.isNaN(parsed) && e.target.value.trim() !== "") {
                  setRawBits(floatToBits32(parsed));
                } else if (e.target.value.trim().toLowerCase() === "nan") {
                  setRawBits(0x7fc00000);
                }
              }}
            />
          </label>
          <div className="pill-group">
            {PRESETS.map((p) => (
              <button key={p.label} className="pill-btn mono" onClick={() => applyValue(p.val)}>
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div style={{ display: "flex", gap: 14, fontSize: 11.5, marginBottom: 8, flexWrap: "wrap" }}>
            <span style={{ color: "var(--red)", fontWeight: 700 }}>■ Sign 符号位 (1 bit)</span>
            <span style={{ color: "var(--accent)", fontWeight: 700 }}>■ Exponent 指数位 (8 bits, bias 127)</span>
            <span style={{ color: "var(--cyan)", fontWeight: 700 }}>■ Mantissa 尾数位 (23 bits)</span>
          </div>
          <div className="bit-grid">
            {info.bits.split("").map((b, idx) => {
              const role = idx === 0 ? "sign" : idx < 9 ? "exp" : "mant";
              return (
                <button
                  key={idx}
                  className={`bit-cell ${role} ${b === "1" ? "one" : ""}`}
                  onClick={() => flipBit(idx)}
                  title={`Bit ${31 - idx} (${role})`}
                >
                  {b}
                </button>
              );
            })}
          </div>
        </div>

        <div className="metrics-grid">
          <div className="metric-tile">
            <span>Float32 解码值</span>
            <strong style={{ color: "var(--emerald)" }}>{String(info.value)}</strong>
          </div>
          <div className="metric-tile">
            <span>十六进制 Hex</span>
            <strong style={{ color: "var(--accent)" }}>{info.hex}</strong>
          </div>
          <div className="metric-tile">
            <span>无偏指数 (E−127)</span>
            <strong>{info.exponentUnbiased} (raw {info.exponentRaw})</strong>
          </div>
          <div className="metric-tile">
            <span>Int32 有符号解释</span>
            <strong>{info.int32Signed}</strong>
          </div>
          <div className="metric-tile">
            <span>Uint32 无符号解释</span>
            <strong>{info.uint32}</strong>
          </div>
        </div>

        <div className="formula-box mono">
          V = (−1)^{info.signBit} × (1 + {info.mantissaRaw}/2²³) × 2^({info.exponentUnbiased})
        </div>
      </div>
    </div>
  );
}
