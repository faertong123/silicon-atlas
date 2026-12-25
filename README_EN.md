<div align="center">

<img src="docs/assets/banner.jpg" alt="Silicon Atlas Banner" width="100%" />

# Silicon Atlas

**Interactive IC Pinout Atlas & Engineering Calculators**  
Pure client-side · Zero backend required

[Live Demo](https://faertong123.github.io/silicon-atlas/) · [中文 README](README.md) · [MITNC-1.0 License](LICENSE)

![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=111)
![Pages](https://img.shields.io/badge/GitHub_Pages-Live-f97316?style=flat-square&logo=githubpages&logoColor=white)
![License](https://img.shields.io/badge/License-MITNC--1.0-f97316?style=flat-square)

</div>

---

## Features

- **Classic DIP IC Pinout Explorer**: `74HC00`, `74HC04`, `74HC74`, `74HC138`, `74HC595`, `NE555` interactive pin inspection.
- **Circuit Calculators**: 4/5-band resistor color decoder, RC low/high-pass Bode plot, voltage divider, LED current limiter.
- **IEEE-754 Float32 Bit Inspector**: Clickable 32-bit sign/exponent/mantissa flipper with live Hex/Int32/Uint32 decoding.
- **Process Node Timeline**: Scaling milestones from `10 µm (1971)` to `2 nm GAA (2025)`.

## Quick Start

```bash
npm install
npm run dev      # http://localhost:5176
npm test         # Node native TS tests
npm run build    # Type-check & Vite build
```

## License

Released under **[MIT + NO CLAUDE License (MITNC-1.0)](LICENSE)** (`SPDX-License-Identifier: LicenseRef-MITNC-1.0`).
