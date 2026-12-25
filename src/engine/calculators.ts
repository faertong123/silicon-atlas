/**
 * Pure TypeScript engine for Silicon Atlas:
 * - 74-Series / NE555 classic DIP IC pinouts
 * - 4-band & 5-band resistor color decoder
 * - RC low-pass/high-pass Bode filter, voltage divider & LED resistor calculators
 * - IEEE-754 float32 bit-level inspector & signed int32 conversion
 * - Historical semiconductor process node scaling timeline (10 µm -> 2 nm GAA)
 */

export type PinType = "IN" | "OUT" | "IO" | "CLK" | "PWR" | "GND" | "CTRL";

export interface IcPinSpec {
  pin: number;
  name: string;
  type: PinType;
  desc: string;
}

export interface IcChipSpec {
  id: string;
  name: string;
  package: "DIP-8" | "DIP-14" | "DIP-16";
  category: string;
  vccRange: string;
  summary: string;
  truthNote: string;
  pins: IcPinSpec[];
}

export const IC_CATALOG: IcChipSpec[] = [
  {
    id: "74HC00",
    name: "74HC00",
    package: "DIP-14",
    category: "Quad 2-Input NAND",
    vccRange: "2.0–6.0 V",
    summary: "四路 2 输入与非门，数字电路最经典的万能基础逻辑芯片。",
    truthNote: "Y = ¬(A · B)：两输入全为 1 时输出 0，其余情况输出 1。",
    pins: [
      { pin: 1, name: "1A", type: "IN", desc: "门 1 输入 A" },
      { pin: 2, name: "1B", type: "IN", desc: "门 1 输入 B" },
      { pin: 3, name: "1Y", type: "OUT", desc: "门 1 输出 ¬(1A·1B)" },
      { pin: 4, name: "2A", type: "IN", desc: "门 2 输入 A" },
      { pin: 5, name: "2B", type: "IN", desc: "门 2 输入 B" },
      { pin: 6, name: "2Y", type: "OUT", desc: "门 2 输出 ¬(2A·2B)" },
      { pin: 7, name: "GND", type: "GND", desc: "参考地 (0 V)" },
      { pin: 8, name: "3Y", type: "OUT", desc: "门 3 输出 ¬(3A·3B)" },
      { pin: 9, name: "3A", type: "IN", desc: "门 3 输入 A" },
      { pin: 10, name: "3B", type: "IN", desc: "门 3 输入 B" },
      { pin: 11, name: "4Y", type: "OUT", desc: "门 4 输出 ¬(4A·4B)" },
      { pin: 12, name: "4A", type: "IN", desc: "门 4 输入 A" },
      { pin: 13, name: "4B", type: "IN", desc: "门 4 输入 B" },
      { pin: 14, name: "VCC", type: "PWR", desc: "正电源" },
    ],
  },
  {
    id: "74HC04",
    name: "74HC04",
    package: "DIP-14",
    category: "Hex Inverter",
    vccRange: "2.0–6.0 V",
    summary: "六路独立 CMOS 反相器（非门），用于逻辑取反、缓冲与简易 RC 振荡。",
    truthNote: "Y = ¬A：输入高电平输出低电平，输入低电平输出高电平。",
    pins: [
      { pin: 1, name: "1A", type: "IN", desc: "反相器 1 输入" },
      { pin: 2, name: "1Y", type: "OUT", desc: "反相器 1 输出" },
      { pin: 3, name: "2A", type: "IN", desc: "反相器 2 输入" },
      { pin: 4, name: "2Y", type: "OUT", desc: "反相器 2 输出" },
      { pin: 5, name: "3A", type: "IN", desc: "反相器 3 输入" },
      { pin: 6, name: "3Y", type: "OUT", desc: "反相器 3 输出" },
      { pin: 7, name: "GND", type: "GND", desc: "参考地 (0 V)" },
      { pin: 8, name: "4Y", type: "OUT", desc: "反相器 4 输出" },
      { pin: 9, name: "4A", type: "IN", desc: "反相器 4 输入" },
      { pin: 10, name: "5Y", type: "OUT", desc: "反相器 5 输出" },
      { pin: 11, name: "5A", type: "IN", desc: "反相器 5 输入" },
      { pin: 12, name: "6Y", type: "OUT", desc: "反相器 6 输出" },
      { pin: 13, name: "6A", type: "IN", desc: "反相器 6 输入" },
      { pin: 14, name: "VCC", type: "PWR", desc: "正电源" },
    ],
  },
  {
    id: "74HC74",
    name: "74HC74",
    package: "DIP-14",
    category: "Dual D Flip-Flop",
    vccRange: "2.0–6.0 V",
    summary: "双上升沿触发 D 触发器，带低有效异步置位 (PRE) 与清零 (CLR)。",
    truthNote: "CLK↑ 时 Q ← D；PRE=0 异步置 1；CLR=0 异步清 0。",
    pins: [
      { pin: 1, name: "1CLR̅", type: "CTRL", desc: "触发器 1 异步清零 (低有效)" },
      { pin: 2, name: "1D", type: "IN", desc: "触发器 1 数据输入" },
      { pin: 3, name: "1CLK", type: "CLK", desc: "触发器 1 时钟 (上升沿)" },
      { pin: 4, name: "1PRE̅", type: "CTRL", desc: "触发器 1 异步置位 (低有效)" },
      { pin: 5, name: "1Q", type: "OUT", desc: "触发器 1 正相输出" },
      { pin: 6, name: "1Q̅", type: "OUT", desc: "触发器 1 反相输出" },
      { pin: 7, name: "GND", type: "GND", desc: "参考地 (0 V)" },
      { pin: 8, name: "2Q̅", type: "OUT", desc: "触发器 2 反相输出" },
      { pin: 9, name: "2Q", type: "OUT", desc: "触发器 2 正相输出" },
      { pin: 10, name: "2PRE̅", type: "CTRL", desc: "触发器 2 异步置位 (低有效)" },
      { pin: 11, name: "2CLK", type: "CLK", desc: "触发器 2 时钟 (上升沿)" },
      { pin: 12, name: "2D", type: "IN", desc: "触发器 2 数据输入" },
      { pin: 13, name: "2CLR̅", type: "CTRL", desc: "触发器 2 异步清零 (低有效)" },
      { pin: 14, name: "VCC", type: "PWR", desc: "正电源" },
    ],
  },
  {
    id: "74HC138",
    name: "74HC138",
    package: "DIP-16",
    category: "3-to-8 Line Decoder",
    vccRange: "2.0–6.0 V",
    summary: "3-8 线地址译码器，广泛应用于存储器片选与多路控制信号分配。",
    truthNote: "仅当 G1=1, G2A̅=0, G2B̅=0 时使能；选中输出 Y[A2A1A0] 拉低为 0。",
    pins: [
      { pin: 1, name: "A0", type: "IN", desc: "地址最低位 LSB" },
      { pin: 2, name: "A1", type: "IN", desc: "地址中间位" },
      { pin: 3, name: "A2", type: "IN", desc: "地址最高位 MSB" },
      { pin: 4, name: "G2A̅", type: "CTRL", desc: "使能端 (低有效)" },
      { pin: 5, name: "G2B̅", type: "CTRL", desc: "使能端 (低有效)" },
      { pin: 6, name: "G1", type: "CTRL", desc: "使能端 (高有效)" },
      { pin: 7, name: "Y7̅", type: "OUT", desc: "译码输出 7 (低有效)" },
      { pin: 8, name: "GND", type: "GND", desc: "参考地 (0 V)" },
      { pin: 9, name: "Y6̅", type: "OUT", desc: "译码输出 6 (低有效)" },
      { pin: 10, name: "Y5̅", type: "OUT", desc: "译码输出 5 (低有效)" },
      { pin: 11, name: "Y4̅", type: "OUT", desc: "译码输出 4 (低有效)" },
      { pin: 12, name: "Y3̅", type: "OUT", desc: "译码输出 3 (低有效)" },
      { pin: 13, name: "Y2̅", type: "OUT", desc: "译码输出 2 (低有效)" },
      { pin: 14, name: "Y1̅", type: "OUT", desc: "译码输出 1 (低有效)" },
      { pin: 15, name: "Y0̅", type: "OUT", desc: "译码输出 0 (低有效)" },
      { pin: 16, name: "VCC", type: "PWR", desc: "正电源" },
    ],
  },
  {
    id: "74HC595",
    name: "74HC595",
    package: "DIP-16",
    category: "8-Bit Shift Register",
    vccRange: "2.0–6.0 V",
    summary: "8 位串入并出 (SIPO) 移位寄存器带输出锁存器，MCU IO 扩展神器。",
    truthNote: "SHCP↑ 移入 SER；STCP↑ 将移位寄存器锁存至三态并行输出 QA–QH。",
    pins: [
      { pin: 1, name: "QB", type: "OUT", desc: "并行输出位 1" },
      { pin: 2, name: "QC", type: "OUT", desc: "并行输出位 2" },
      { pin: 3, name: "QD", type: "OUT", desc: "并行输出位 3" },
      { pin: 4, name: "QE", type: "OUT", desc: "并行输出位 4" },
      { pin: 5, name: "QF", type: "OUT", desc: "并行输出位 5" },
      { pin: 6, name: "QG", type: "OUT", desc: "并行输出位 6" },
      { pin: 7, name: "QH", type: "OUT", desc: "并行输出位 7" },
      { pin: 8, name: "GND", type: "GND", desc: "参考地 (0 V)" },
      { pin: 9, name: "QH'", type: "OUT", desc: "级联串行输出" },
      { pin: 10, name: "SRCLR̅", type: "CTRL", desc: "移位寄存器清零 (低有效)" },
      { pin: 11, name: "SHCP", type: "CLK", desc: "移位时钟 (上升沿)" },
      { pin: 12, name: "STCP", type: "CLK", desc: "锁存时钟 (上升沿)" },
      { pin: 13, name: "OE̅", type: "CTRL", desc: "输出使能 (低有效，高阻)" },
      { pin: 14, name: "SER", type: "IN", desc: "串行数据输入" },
      { pin: 15, name: "QA", type: "OUT", desc: "并行输出位 0" },
      { pin: 16, name: "VCC", type: "PWR", desc: "正电源" },
    ],
  },
  {
    id: "NE555",
    name: "NE555",
    package: "DIP-8",
    category: "Precision Timer",
    vccRange: "4.5–16 V",
    summary: "电子工程史上最传奇的模拟/数字混合定时器，可配置为多谐振荡或单稳态。",
    truthNote: "比较器阈值：2/3 VCC 复位输出低；1/3 VCC 置位输出高。",
    pins: [
      { pin: 1, name: "GND", type: "GND", desc: "参考地 (0 V)" },
      { pin: 2, name: "TRIG", type: "IN", desc: "触发端 (<1/3 VCC 置高)" },
      { pin: 3, name: "OUT", type: "OUT", desc: "方波/脉冲输出" },
      { pin: 4, name: "RESET̅", type: "CTRL", desc: "强制复位端 (低有效)" },
      { pin: 5, name: "CTRL", type: "CTRL", desc: "控制电压 (常接 10nF 去耦)" },
      { pin: 6, name: "THRES", type: "IN", desc: "阈值端 (>2/3 VCC 置低)" },
      { pin: 7, name: "DISCH", type: "IO", desc: "集电极开路放电端" },
      { pin: 8, name: "VCC", type: "PWR", desc: "正电源" },
    ],
  },
];

// ============================================================================
// Resistor Color Code Decoder
// ============================================================================

export type ColorName =
  | "black"
  | "brown"
  | "red"
  | "orange"
  | "yellow"
  | "green"
  | "blue"
  | "violet"
  | "gray"
  | "white"
  | "gold"
  | "silver";

export interface ColorBandSpec {
  name: ColorName;
  labelZh: string;
  hex: string;
  digit?: number;
  multiplier?: number;
  tolerancePct?: number;
}

export const RESISTOR_COLORS: Record<ColorName, ColorBandSpec> = {
  black: { name: "black", labelZh: "黑", hex: "#1f2937", digit: 0, multiplier: 1 },
  brown: { name: "brown", labelZh: "棕", hex: "#7c3f1d", digit: 1, multiplier: 10, tolerancePct: 1 },
  red: { name: "red", labelZh: "红", hex: "#dc2626", digit: 2, multiplier: 100, tolerancePct: 2 },
  orange: { name: "orange", labelZh: "橙", hex: "#f97316", digit: 3, multiplier: 1e3 },
  yellow: { name: "yellow", labelZh: "黄", hex: "#eab308", digit: 4, multiplier: 1e4 },
  green: { name: "green", labelZh: "绿", hex: "#16a34a", digit: 5, multiplier: 1e5, tolerancePct: 0.5 },
  blue: { name: "blue", labelZh: "蓝", hex: "#2563eb", digit: 6, multiplier: 1e6, tolerancePct: 0.25 },
  violet: { name: "violet", labelZh: "紫", hex: "#7c3aed", digit: 7, multiplier: 1e7, tolerancePct: 0.1 },
  gray: { name: "gray", labelZh: "灰", hex: "#6b7280", digit: 8, multiplier: 1e8, tolerancePct: 0.05 },
  white: { name: "white", labelZh: "白", hex: "#f3f4f6", digit: 9, multiplier: 1e9 },
  gold: { name: "gold", labelZh: "金", hex: "#d4af37", multiplier: 0.1, tolerancePct: 5 },
  silver: { name: "silver", labelZh: "银", hex: "#9ca3af", multiplier: 0.01, tolerancePct: 10 },
};

export interface ResistorDecodeResult {
  ohms: number;
  formatted: string;
  tolerancePct: number;
}

export function formatResistance(ohms: number): string {
  if (ohms >= 1e9) return `${Number((ohms / 1e9).toFixed(3))} GΩ`;
  if (ohms >= 1e6) return `${Number((ohms / 1e6).toFixed(3))} MΩ`;
  if (ohms >= 1e3) return `${Number((ohms / 1e3).toFixed(3))} kΩ`;
  return `${Number(ohms.toFixed(3))} Ω`;
}

export function decodeResistor4Band(
  b1: ColorName,
  b2: ColorName,
  mult: ColorName,
  tol: ColorName
): ResistorDecodeResult {
  const d1 = RESISTOR_COLORS[b1].digit ?? 0;
  const d2 = RESISTOR_COLORS[b2].digit ?? 0;
  const m = RESISTOR_COLORS[mult].multiplier ?? 1;
  const tolerancePct = RESISTOR_COLORS[tol].tolerancePct ?? 5;
  const ohms = (d1 * 10 + d2) * m;
  return { ohms, formatted: formatResistance(ohms), tolerancePct };
}

export function decodeResistor5Band(
  b1: ColorName,
  b2: ColorName,
  b3: ColorName,
  mult: ColorName,
  tol: ColorName
): ResistorDecodeResult {
  const d1 = RESISTOR_COLORS[b1].digit ?? 0;
  const d2 = RESISTOR_COLORS[b2].digit ?? 0;
  const d3 = RESISTOR_COLORS[b3].digit ?? 0;
  const m = RESISTOR_COLORS[mult].multiplier ?? 1;
  const tolerancePct = RESISTOR_COLORS[tol].tolerancePct ?? 1;
  const ohms = (d1 * 100 + d2 * 10 + d3) * m;
  return { ohms, formatted: formatResistance(ohms), tolerancePct };
}

// ============================================================================
// RC Filter Bode, Voltage Divider & LED Current-Limiting Calculators
// ============================================================================

export function computeRcFilter(input: { rOhm: number; cFarad: number }): {
  fcHz: number;
  tauSec: number;
} {
  const r = Math.max(1e-6, input.rOhm);
  const c = Math.max(1e-15, input.cFarad);
  const tauSec = r * c;
  const fcHz = 1 / (2 * Math.PI * tauSec);
  return { fcHz, tauSec };
}

export function sweepRcBode(input: {
  rOhm: number;
  cFarad: number;
  kind?: "lowpass" | "highpass";
  points?: number;
}): Array<{ freqHz: number; magDb: number; phaseDeg: number }> {
  const { fcHz } = computeRcFilter(input);
  const kind = input.kind ?? "lowpass";
  const count = Math.max(16, input.points ?? 48);
  const fMin = fcHz / 100;
  const fMax = fcHz * 100;
  const out: Array<{ freqHz: number; magDb: number; phaseDeg: number }> = [];

  for (let i = 0; i < count; i++) {
    const ratio = fMin * Math.pow(fMax / fMin, i / (count - 1));
    const u = ratio / fcHz;
    if (kind === "lowpass") {
      const mag = 1 / Math.sqrt(1 + u * u);
      out.push({
        freqHz: ratio,
        magDb: 20 * Math.log10(mag),
        phaseDeg: (-Math.atan(u) * 180) / Math.PI,
      });
    } else {
      const mag = u / Math.sqrt(1 + u * u);
      out.push({
        freqHz: ratio,
        magDb: 20 * Math.log10(Math.max(1e-9, mag)),
        phaseDeg: (Math.atan(1 / Math.max(1e-9, u)) * 180) / Math.PI,
      });
    }
  }
  return out;
}

export function computeVoltageDivider(input: { vinV: number; r1Ohm: number; r2Ohm: number }): {
  voutV: number;
  currentMa: number;
  powerMw: number;
  ratio: number;
} {
  const r1 = Math.max(0.001, input.r1Ohm);
  const r2 = Math.max(0.001, input.r2Ohm);
  const ratio = r2 / (r1 + r2);
  const voutV = input.vinV * ratio;
  const currentA = input.vinV / (r1 + r2);
  return {
    voutV,
    currentMa: currentA * 1000,
    powerMw: input.vinV * currentA * 1000,
    ratio,
  };
}

export function computeLedResistor(input: { vsV: number; vfV: number; ifMa: number }): {
  ohms: number;
  powerMw: number;
  valid: boolean;
} {
  const drop = input.vsV - input.vfV;
  if (drop <= 0 || input.ifMa <= 0) {
    return { ohms: 0, powerMw: 0, valid: false };
  }
  const currentA = input.ifMa / 1000;
  return {
    ohms: drop / currentA,
    powerMw: drop * input.ifMa,
    valid: true,
  };
}

// ============================================================================
// IEEE-754 Float32 Bit-Level Inspector
// ============================================================================

export interface Float32Inspection {
  bits: string; // 32-char binary string
  hex: string; // 0xXXXXXXXX
  signBit: 0 | 1;
  exponentBits: string; // 8 chars
  exponentRaw: number; // 0..255
  exponentUnbiased: number; // raw - 127 (or -126 for subnormal)
  mantissaBits: string; // 23 chars
  mantissaRaw: number;
  int32Signed: number;
  uint32: number;
  value: number;
  kind: "zero" | "subnormal" | "normal" | "infinity" | "nan";
}

export function floatToBits32(value: number): number {
  const buf = new ArrayBuffer(4);
  const dv = new DataView(buf);
  dv.setFloat32(0, value, false);
  return dv.getUint32(0, false);
}

export function bits32ToInt32(bits32: number): number {
  return bits32 | 0;
}

export function inspectFloat32Bits(rawBits: number): Float32Inspection {
  const uint32 = rawBits >>> 0;
  const buf = new ArrayBuffer(4);
  const dv = new DataView(buf);
  dv.setUint32(0, uint32, false);
  const value = dv.getFloat32(0, false);

  const bits = uint32.toString(2).padStart(32, "0");
  const hex = `0x${uint32.toString(16).toUpperCase().padStart(8, "0")}`;
  const signBit = ((uint32 >>> 31) & 1) as 0 | 1;
  const exponentBits = bits.slice(1, 9);
  const mantissaBits = bits.slice(9, 32);
  const exponentRaw = (uint32 >>> 23) & 0xff;
  const mantissaRaw = uint32 & 0x7fffff;

  let kind: Float32Inspection["kind"];
  let exponentUnbiased: number;
  if (exponentRaw === 0 && mantissaRaw === 0) {
    kind = "zero";
    exponentUnbiased = -126;
  } else if (exponentRaw === 0) {
    kind = "subnormal";
    exponentUnbiased = -126;
  } else if (exponentRaw === 255 && mantissaRaw === 0) {
    kind = "infinity";
    exponentUnbiased = 128;
  } else if (exponentRaw === 255) {
    kind = "nan";
    exponentUnbiased = 128;
  } else {
    kind = "normal";
    exponentUnbiased = exponentRaw - 127;
  }

  return {
    bits,
    hex,
    signBit,
    exponentBits,
    exponentRaw,
    exponentUnbiased,
    mantissaBits,
    mantissaRaw,
    int32Signed: bits32ToInt32(uint32),
    uint32,
    value,
    kind,
  };
}

// ============================================================================
// Semiconductor Process Node Scaling Timeline (10 µm -> 2 nm GAA)
// ============================================================================

export interface ProcessNodeSpec {
  node: string;
  year: number;
  lithography: string;
  structure: string;
  iconicChip: string;
  densityIndex: string;
  breakthrough: string;
  accent: "copper" | "cyan" | "emerald";
}

export const PROCESS_NODES: ProcessNodeSpec[] = [
  {
    node: "10 µm",
    year: 1971,
    lithography: "UV 接触式曝光",
    structure: "PMOS 平面栅",
    iconicChip: "Intel 4004 (2,300 Tr)",
    densityIndex: "1× 基准",
    breakthrough: "首颗商用单片微处理器诞生，开启硅谷数字革命。",
    accent: "copper",
  },
  {
    node: "1 µm",
    year: 1985,
    lithography: "g-line 436 nm",
    structure: "CMOS 平面栅",
    iconicChip: "Intel 80386",
    densityIndex: "~100×",
    breakthrough: "CMOS 全面取代 NMOS，静态功耗大幅降低。",
    accent: "copper",
  },
  {
    node: "130 nm",
    year: 2001,
    lithography: "DUV 248 nm",
    structure: "平面栅 + 铜互连",
    iconicChip: "Pentium 4 / Athlon",
    densityIndex: "~5,000×",
    breakthrough: "铜大马士革互连与低 k 介质普及，突破铝线 RC 延迟瓶颈。",
    accent: "cyan",
  },
  {
    node: "45 nm",
    year: 2007,
    lithography: "ArF 193 nm 浸没式",
    structure: "HKMG 平面栅",
    iconicChip: "Intel Penryn",
    densityIndex: "~50,000×",
    breakthrough: "高 k 介质 (HfO₂) + 金属栅解决超薄栅氧量子隧穿漏电。",
    accent: "cyan",
  },
  {
    node: "28 nm",
    year: 2011,
    lithography: "DUV 193i 沉浸式",
    structure: "成熟平面 HKMG",
    iconicChip: "经典车规/MCU/Wi-Fi",
    densityIndex: "~120,000×",
    breakthrough: "最后一代性价比黄金平面节点，至今仍是全球产能中流砥柱。",
    accent: "emerald",
  },
  {
    node: "16/14 nm",
    year: 2014,
    lithography: "DUV 193i + 多重曝光",
    structure: "FinFET 3D 鳍式场效应管",
    iconicChip: "Apple A9 / Skylake",
    densityIndex: "~350,000×",
    breakthrough: "栅极三面包围竖直硅鳍，大幅压制短沟道漏电效应。",
    accent: "copper",
  },
  {
    node: "5 nm",
    year: 2020,
    lithography: "EUV 13.5 nm 极紫外",
    structure: "第二代 FinFET",
    iconicChip: "Apple M1 / A14",
    densityIndex: "~1,700,000×",
    breakthrough: "EUV 极紫外光刻全面量产，单芯片晶体管迈入百亿级。",
    accent: "cyan",
  },
  {
    node: "2 nm",
    year: 2025,
    lithography: "High-NA / 0.33NA EUV",
    structure: "GAA 纳米片环绕栅 + BSPDN",
    iconicChip: "新一代 AI / 旗舰 SoC",
    densityIndex: "~3,000,000×+",
    breakthrough: "全环绕栅极 (Gate-All-Around) 与背面供电网络解锁能效上限。",
    accent: "emerald",
  },
];
