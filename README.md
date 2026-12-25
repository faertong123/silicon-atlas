<div align="center">

<img src="docs/assets/banner.jpg" alt="Silicon Atlas Banner" width="100%" />

# Silicon Atlas

**集成电路引脚图谱与工科交互计算器**  
纯前端 · 零后端依赖 · 一站式芯片速查、计算与制程演进工具箱

[在线体验 (Live Demo)](https://faertong123.github.io/silicon-atlas/) · [English README](README_EN.md) · [核心引擎](src/engine/calculators.ts) · [MITNC-1.0 License](LICENSE)

![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=111)
![Tests](https://img.shields.io/badge/Node_Test-7%2F7_passing-34d399?style=flat-square)
![Pages](https://img.shields.io/badge/GitHub_Pages-Live-f97316?style=flat-square&logo=githubpages&logoColor=white)
![License](https://img.shields.io/badge/License-MITNC--1.0-f97316?style=flat-square)

</div>

---

## 核心功能

| 模块 | 内容 |
| :--- | :--- |
| **经典芯片引脚图谱** | 交互式 `74HC00 / 74HC04 / 74HC74 / 74HC138 / 74HC595 / NE555` DIP 引脚高亮、电气类型与真值说明 |
| **电路计算器全家桶** | 4/5 环色环电阻解码可视化、RC 低通/高通滤波器截止频率与波特图、分压器、LED 限流电阻 |
| **IEEE-754 位级检查器** | 32 位浮点数交互翻转比特，实时对照符号位 / 指数位 / 尾数位、Hex、Int32 与 Uint32 |
| **半导体制造制程时间轴** | `10 µm (1971)` → `2 nm GAA (2025)` 8 代标志节点光刻光源、晶体管结构与物理突破 |

## 快速开始

```bash
git clone https://github.com/faertong123/silicon-atlas.git
cd silicon-atlas

npm install
npm run dev      # http://localhost:5176
npm test         # Node 原生 TS 单元测试
npm run build    # TypeScript 类型检查 + Vite 构建
```

## 开源协议

本项目采用 **[MIT + NO CLAUDE License (MITNC-1.0)](LICENSE)**（`SPDX-License-Identifier: LicenseRef-MITNC-1.0`）。
