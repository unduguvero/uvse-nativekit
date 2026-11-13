#!/usr/bin/env node
/**
 * Deterministic, dependency-free UVSE launcher icon generator.
 * Regenerates Expo icons without committing Android/iOS native build products.
 * Usage: node scripts/generate-uvse-icons.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { deflateSync } from "node:zlib";

const root = resolve(import.meta.dirname, "..");
const W = 512, H = 512;
const clamp = (v) => Math.max(0, Math.min(1, v));
const pointSegment = (x, y, ax, ay, bx, by) => {
  const dx = bx - ax, dy = by - ay;
  const t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy));
  return Math.hypot(x - (ax + dx * t), y - (ay + dy * t));
};
function crc32(data) {
  let crc = -1;
  for (const byte of data) {
    crc ^= byte;
    for (let i = 0; i < 8; i++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xEDB88320 : 0);
  }
  return (crc ^ -1) >>> 0;
}
function chunk(type, bytes) {
  const name = Buffer.from(type);
  const size = Buffer.alloc(4); size.writeUInt32BE(bytes.length);
  const sum = Buffer.alloc(4); sum.writeUInt32BE(crc32(Buffer.concat([name, bytes])));
  return Buffer.concat([size, name, bytes, sum]);
}
function icon(kind) {
  const raw = Buffer.alloc(H * (1 + W * 4));
  const path = [[15, 43], [24, 52], [32, 43], [40, 52], [49, 43]];
  for (let y = 0; y < H; y++) {
    const row = y * (1 + W * 4); raw[row] = 0;
    for (let x = 0; x < W; x++) {
      const px = (x + .5) * 64 / W, py = (y + .5) * 64 / H;
      const ring = Math.max(
        clamp((2.75 - Math.abs(Math.hypot(px - 24, py - 27) - 12)) * 2.5),
        clamp((2.75 - Math.abs(Math.hypot(px - 40, py - 27) - 12)) * 2.5),
      );
      let line = 0;
      for (let i = 1; i < path.length; i++) {
        line = Math.max(line, clamp((2.25 - pointSegment(px, py, ...path[i-1], ...path[i])) * 2.5));
      }
      const shape = Math.max(ring, line);
      const p = row + 1 + 4 * x;
      if (kind === "icon") {
        const hue = clamp((px + py) / 128);
        // Green gradient from UVSE design-tokens Emerald to Refined primary.
        raw[p] = Math.round(0 + 15 * hue);
        raw[p+1] = Math.round(79 + 27 * hue);
        raw[p+2] = Math.round(46 + 33 * hue);
        raw[p+3] = 255;
      } else {
        raw[p] = 255; raw[p+1] = 255; raw[p+2] = 255; raw[p+3] = 0;
      }
      const bg = kind === "icon" ? 1 : 0;
      const alpha = kind === "icon" ? 1 : shape;
      if (shape > 0 && bg) {
        raw[p] = Math.round(raw[p] * (1-shape) + 255 * shape);
        raw[p+1] = Math.round(raw[p+1] * (1-shape) + 255 * shape);
        raw[p+2] = Math.round(raw[p+2] * (1-shape) + 255 * shape);
      }
      raw[p+3] = Math.round(alpha * 255);
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4);
  ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([
    Buffer.from([137,80,78,71,13,10,26,10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}
for (const example of ["expo-showcase", "native-integrations"]) {
  const folder = join(root, "examples", example, "assets");
  mkdirSync(folder, { recursive: true });
  for (const [kind, file] of [["icon", "icon.png"],
    ["foreground", "adaptive-foreground.png"],
    ["monochrome", "adaptive-monochrome.png"]]) {
    const path = join(folder, file);
    writeFileSync(path, icon(kind));
    console.log("Generated " + path);
  }
}
