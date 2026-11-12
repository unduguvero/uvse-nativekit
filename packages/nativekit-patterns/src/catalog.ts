import { geometry1 } from "./generated/geometry-1";
import { geometry2 } from "./generated/geometry-2";
import { geometry3 } from "./generated/geometry-3";
import { geometry4 } from "./generated/geometry-4";
import { geometry5 } from "./generated/geometry-5";
import { geometry6 } from "./generated/geometry-6";

export type PatternName = "geometric-tiles" | "rounded-mosaic" | "abstract-glyphs"
  | "topographic" | "looping-lines" | "retro-geometry";
export type PatternPlacement = "background" | "overlay" | "top" | "bottom" | "left" | "right";
export type PatternFit = "cover" | "contain" | "stretch";
export const patternNames: readonly PatternName[] = [
  "geometric-tiles", "rounded-mosaic", "abstract-glyphs",
  "topographic", "looping-lines", "retro-geometry",
] as const;
export type PatternMetadata = {
  id: PatternName; original: string; description: string;
  geometry: string; slots: number; originalColors: readonly string[];
  kind: "filled" | "line";
  textureRemoved?: boolean;
};
export const patternCatalog: Record<PatternName, PatternMetadata> = {
  "geometric-tiles": {
    id: "geometric-tiles", original: "svg-pattern-1.svg",
    description: "Rectangular geometric grid with circles and triangular accents",
    kind: "filled", slots: 7, geometry: geometry1,
    originalColors: ["#FF6242","#E4E7EB","#FFDC09","#FFFFFF","#00C9F2","#26468B","#3C61AF"],
  },
  "rounded-mosaic": {
    id: "rounded-mosaic", original: "svg-pattern-2.svg",
    description: "Rounded circular and floral geometric shapes",
    kind: "filled", slots: 5, geometry: geometry2,
    originalColors: ["#D33367","#2D374C","#36868E","#FF8B61","#F1E3CF"],
  },
  "abstract-glyphs": {
    id: "abstract-glyphs", original: "svg-pattern-3.svg",
    description: "Thick curved-line glyphs suitable for subtle modern surfaces",
    kind: "line", slots: 4, geometry: geometry3,
    originalColors: ["#363A59","#3D4366","#2E324D","#454B73"],
  },
  "topographic": {
    id: "topographic", original: "svg-pattern-4.svg",
    description: "Fine topographic contours for gentle texture and depth",
    kind: "line", slots: 4, geometry: geometry4,
    originalColors: ["#454B73","#3D4366","#2E324D","#363A59"],
  },
  "looping-lines": {
    id: "looping-lines", original: "svg-pattern-5.svg",
    description: "Rounded multicolor looping paths and curved strokes",
    kind: "line", slots: 5, geometry: geometry5,
    originalColors: ["#44AB96","#E53855","#FFB017","#DA774A","#4484AB"],
  },
  "retro-geometry": {
    id: "retro-geometry", original: "svg-pattern-6.svg",
    description: "Retro geometric tiles, converted to vector-only paths (embedded raster removed)",
    kind: "filled", slots: 7, geometry: geometry6, textureRemoved: true,
    originalColors: ["#E45865","#FEC55F","#98DEDE","#1C528A","#FFD4C4","#69CDCD","#FFFFFF"],
  },
};
