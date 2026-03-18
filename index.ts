import { parse, oklch } from "culori";

const HEX_RE = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

function isValidHex(input: string): boolean {
  return HEX_RE.test(input);
}

function round(value: number | undefined, decimals: number): string {
  if (value === undefined || Number.isNaN(value)) return "none";
  return value.toFixed(decimals);
}

function hexToOklch(hex: string): string {
  const rgb = parse(hex);
  const color = oklch(rgb!);
  const l = round(color.l, 3);
  const c = round(color.c, 3);
  const h = round(color.h, 3);
  return `oklch(${l} ${c} ${h})`;
}

const args = process.argv.slice(2);

if (args.length === 0) {
  console.error("Usage: bun run index.ts <hex> [hex...]");
  process.exit(1);
}

for (const arg of args) {
  if (isValidHex(arg)) {
    console.log(`${arg} → ${hexToOklch(arg)}`);
  } else {
    console.error(`${arg} → Error: Invalid HEX color`);
  }
}
