import { useMemo, useState } from "react";
import { Cpu } from "lucide-react";
import { IC_CATALOG, type PinType } from "../engine/calculators.ts";

const PIN_BADGE: Record<PinType, string> = {
  IN: "cyan",
  OUT: "emerald",
  IO: "copper",
  CLK: "copper",
  PWR: "red",
  GND: "",
  CTRL: "copper",
};

export default function PinoutExplorer() {
  const [chipId, setChipId] = useState(IC_CATALOG[0].id);
  const [selectedPin, setSelectedPin] = useState<number>(1);

  const chip = useMemo(
    () => IC_CATALOG.find((c) => c.id === chipId) ?? IC_CATALOG[0],
    [chipId]
  );

  const half = chip.pins.length / 2;
  const leftPins = chip.pins.slice(0, half);
  const rightPins = [...chip.pins.slice(half)].reverse();
  const active = chip.pins.find((p) => p.pin === selectedPin) ?? chip.pins[0];

  return (
    <div className="panel-enter stack">
      <div className="card">
        <div className="card-head">
          <div>
            <h2 className="card-title">
              <Cpu size={17} color="var(--accent)" />
              经典 DIP 数字 / 定时芯片交互引脚图谱
            </h2>
            <p className="card-sub">点击任意芯片与引脚，即时查看管脚类型、电气功能与逻辑真值说明</p>
          </div>
          <span className="badge copper">{chip.package} · {chip.vccRange}</span>
        </div>

        <div className="pill-group" style={{ marginBottom: 16 }}>
          {IC_CATALOG.map((c) => (
            <button
              key={c.id}
              className={`pill-btn mono ${chipId === c.id ? "active" : ""}`}
              onClick={() => {
                setChipId(c.id);
                setSelectedPin(1);
              }}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="grid-wide">
          <div className="dip-board">
            <div className="pin-col">
              {leftPins.map((p) => (
                <button
                  key={p.pin}
                  className={`pin-btn ${active.pin === p.pin ? "selected" : ""}`}
                  onClick={() => setSelectedPin(p.pin)}
                >
                  <span className="pin-num">{p.pin}</span>
                  <span className="mono" style={{ fontWeight: 700 }}>{p.name}</span>
                  <span className={`badge ${PIN_BADGE[p.type]}`}>{p.type}</span>
                </button>
              ))}
            </div>

            <div className="dip-body">
              <div className="dip-notch" aria-hidden="true" />
              <div className="mono" style={{ fontSize: 15, fontWeight: 800, color: "#f97316" }}>
                {chip.name}
              </div>
              <div style={{ fontSize: 10.5, color: "#b5a79a", marginTop: 6 }}>{chip.category}</div>
              <div className="mono" style={{ fontSize: 10, color: "#8a7c6f", marginTop: 8 }}>
                {chip.package}
              </div>
            </div>

            <div className="pin-col">
              {rightPins.map((p) => (
                <button
                  key={p.pin}
                  className={`pin-btn ${active.pin === p.pin ? "selected" : ""}`}
                  onClick={() => setSelectedPin(p.pin)}
                >
                  <span className={`badge ${PIN_BADGE[p.type]}`}>{p.type}</span>
                  <span className="mono" style={{ fontWeight: 700 }}>{p.name}</span>
                  <span className="pin-num" style={{ textAlign: "right" }}>{p.pin}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="stack">
            <div className="metric-tile">
              <span>选中管脚</span>
              <strong style={{ color: "var(--accent)", fontSize: 18 }}>
                Pin {active.pin} · {active.name}
              </strong>
              <div style={{ marginTop: 8, display: "flex", gap: 6, alignItems: "center" }}>
                <span className={`badge ${PIN_BADGE[active.type]}`}>{active.type}</span>
                <span style={{ fontSize: 13, color: "var(--text)" }}>{active.desc}</span>
              </div>
            </div>

            <div className="card" style={{ padding: 14, boxShadow: "none" }}>
              <h3 className="card-title" style={{ marginBottom: 6 }}>{chip.name} · {chip.category}</h3>
              <p className="card-sub" style={{ lineHeight: 1.65 }}>{chip.summary}</p>
            </div>

            <div className="formula-box">
              <strong>核心逻辑：</strong>{chip.truthNote}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
