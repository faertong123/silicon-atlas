import { useEffect, useState, type MouseEvent } from "react";
import { Binary, Calculator, Cpu, Github, Layers, Moon, Sun } from "lucide-react";
import PinoutExplorer from "./components/PinoutExplorer.tsx";
import CircuitCalculators from "./components/CircuitCalculators.tsx";
import BitInspector from "./components/BitInspector.tsx";
import ProcessTimeline from "./components/ProcessTimeline.tsx";

type TabId = "pinout" | "calc" | "bits" | "nodes";

const TABS: Array<{ id: TabId; label: string; icon: typeof Cpu }> = [
  { id: "pinout", label: "引脚图谱", icon: Cpu },
  { id: "calc", label: "电路计算", icon: Calculator },
  { id: "bits", label: "IEEE-754", icon: Binary },
  { id: "nodes", label: "制程演进", icon: Layers },
];

type DocumentWithVT = Document & {
  startViewTransition?: (cb: () => void) => { finished: Promise<void> };
};

export default function App() {
  const [tab, setTab] = useState<TabId>("pinout");
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    try {
      return localStorage.getItem("silicon-atlas-theme") === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("silicon-atlas-theme", theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = (e: MouseEvent<HTMLButtonElement>) => {
    const next: "dark" | "light" = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    const x = e.clientX || window.innerWidth - 36;
    const y = e.clientY || 28;
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    root.style.setProperty("--theme-x", `${x}px`);
    root.style.setProperty("--theme-y", `${y}px`);
    root.style.setProperty("--theme-r", `${r}px`);

    const doc = document as DocumentWithVT;
    if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTheme(next);
      return;
    }

    root.classList.remove("theme-to-dark", "theme-to-light");
    root.classList.add(next === "dark" ? "theme-to-dark" : "theme-to-light");
    const vt = doc.startViewTransition(() => {
      root.dataset.theme = next;
      setTheme(next);
    });
    vt.finished.finally(() => root.classList.remove("theme-to-dark", "theme-to-light"));
  };

  const tabIndex = Math.max(0, TABS.findIndex((t) => t.id === tab));

  return (
    <div className="atlas-shell">
      <header className="atlas-header">
        <div className="atlas-header-inner">
          <div className="atlas-brand">
            <div className="atlas-brand-mark" aria-hidden="true">
              <Cpu size={20} />
            </div>
            <div>
              <h1>Silicon Atlas</h1>
              <p>集成电路引脚图谱与工科交互计算器</p>
            </div>
          </div>

          <nav className="mode-tabs" style={{ ["--tab-index" as string]: tabIndex }} aria-label="工具切换">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                className={`mode-tab ${tab === id ? "active" : ""}`}
                onClick={() => setTab(id)}
              >
                <Icon size={14} />
                <span>{label}</span>
              </button>
            ))}
          </nav>

          <div className="header-actions">
            <button className="icon-btn" onClick={toggleTheme} aria-label="切换主题">
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <a className="icon-btn" href="https://github.com/faertong123/silicon-atlas" target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={17} />
            </a>
          </div>
        </div>
      </header>

      <main className="atlas-main">
        {tab === "pinout" && <PinoutExplorer />}
        {tab === "calc" && <CircuitCalculators />}
        {tab === "bits" && <BitInspector />}
        {tab === "nodes" && <ProcessTimeline />}
      </main>

      <footer className="atlas-footer">
        <span>Silicon Atlas · 纯前端零后端工科工具箱</span>
        <span>
          配套：<a href="https://faertong123.github.io/ic-physics-lab/" target="_blank" rel="noreferrer">ic-physics-lab</a>
          {" · "}
          <a href="https://faertong123.github.io/" target="_blank" rel="noreferrer">Portfolio</a>
        </span>
        <span>License: MITNC-1.0</span>
      </footer>
    </div>
  );
}
