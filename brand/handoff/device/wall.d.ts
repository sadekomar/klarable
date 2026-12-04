// Types for wall.js (Klarable device engine).
export type Tone = "stone-300" | "stone-400" | "stone-500" | "sky-400" | "stone-600" | "coral-500";
export interface Unit { x: number; y: number; w: number; h: number; row: number; col: number; today: boolean; sky: boolean; half: boolean; tone: Tone; d: string }
export interface Rect { x: number; y: number; w: number; h: number }
export interface Line { x1: number; x2: number; y: number; width: number; tick: Rect }
export interface Wall { W: number; H: number; h: number; j: number; uw: number; step: number; ratio: number; mortar: Rect[]; units: Unit[]; line: Line | null }
export interface WallOptions {
  W?: number; h: number; rows?: number; today?: number | null; count?: number; stack?: boolean;
  line?: boolean; lineTo?: number; seed?: number; mono?: boolean; ratio?: number; joint?: number; todayLast?: boolean;
}
export const SPEC: { ratio: number; joint: number; todayLast: boolean };
export const TONE: { face1: Tone; face2: Tone; mortar: Tone; today: Tone; line: Tone; missed: Tone };
export function cornersFor(h: number): [number, number];
export function jointFor(h: number, f?: number): number;
export function unitPath(x: number, y: number, w: number, h: number, rt?: number, rb?: number): string;
export function hash(a: number, b: number, s?: number): number;
export function wall(o: WallOptions): Wall;
export function countWall(o: { days: number; perCourse: number; h: number; seed?: number }): Wall;
export function divider(h?: number): Wall;
export function toSvg(w: Wall, opts?: { colour?: (t: Tone) => string; title?: string }): string;
