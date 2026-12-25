import { useState } from "react";
import { Layers } from "lucide-react";
import { PROCESS_NODES } from "../engine/calculators.ts";

export default function ProcessTimeline() {
  const [idx, setIdx] = useState<number>(PROCESS_NODES.length - 1);
  const current = PROCESS_NODES[idx];

  return (
    <div className="panel-enter stack">
      <div className="card stack">
        <div className="card-head" style={{ marginBottom: 0 }}>
          <div>
            <h2 className="card-title"><Layers size={17} color="var(--accent)" /> 半导体制造制程演进时间轴 (1971 → 2025)</h2>
            <p className="card-sub">从 10 µm 平面 PMOS 到 2 nm GAA 全环绕栅极，点击节点查看光刻光源与物理突破</p>
          </div>
          <span className={`badge ${current.accent}`}>{current.year} · {current.node}</span>
        </div>

        <div className="timeline-grid">
          {PROCESS_NODES.map((node, i) => (
            <button
              key={node.node}
              className={`node-card ${i === idx ? "active" : ""}`}
              onClick={() => setIdx(i)}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <span className="mono" style={{ fontWeight: 800, fontSize: 16, color: i === idx ? "var(--accent)" : "var(--text)" }}>
                  {node.node}
                </span>
                <span className="mono" style={{ fontSize: 11, color: "var(--text-dim)" }}>{node.year}</span>
              </div>
              <div style={{ fontSize: 11.5, color: "var(--text-muted)" }}>{node.structure}</div>
            </button>
          ))}
        </div>

        <div className="metrics-grid">
          <div className="metric-tile">
            <span>制程节点 / 年份</span>
            <strong style={{ color: "var(--accent)" }}>{current.node} ({current.year})</strong>
          </div>
          <div className="metric-tile">
            <span>光刻技术</span>
            <strong style={{ fontSize: 13 }}>{current.lithography}</strong>
          </div>
          <div className="metric-tile">
            <span>晶体管结构</span>
            <strong style={{ fontSize: 13 }}>{current.structure}</strong>
          </div>
          <div className="metric-tile">
            <span>相对密度指数</span>
            <strong style={{ color: "var(--cyan)", fontSize: 13 }}>{current.densityIndex}</strong>
          </div>
        </div>

        <div className="formula-box">
          <div><strong>代表芯片：</strong><span className="mono">{current.iconicChip}</span></div>
          <div style={{ marginTop: 4 }}><strong>核心物理突破：</strong>{current.breakthrough}</div>
        </div>
      </div>
    </div>
  );
}
