import type { ReactNode } from 'react';
import type { FloorLook, RoomType } from '../../content/floors';
import type { LayPattern } from '../../content/rooms';
import { FloorLookDefs, LOOK_PALETTE } from './floor-looks';

/*
 * Finished-room drawings in true one-point perspective.
 *
 * Rooms are modelled in millimetres: `u` runs across the room (0 is the centre line), `z` runs
 * away from the viewer and `h` is height above the floor. The camera stands at the front of the
 * room with its eye 2 m up, so the floor recedes properly and every board, block, tile and pile
 * row is drawn at its real size from the floor's own width and length.
 */

const FOCAL = 360;
const NEAR = 4000;
const EYE = 2000;
const HORIZON = 60;
const CEILING = 2700;

type Pt = readonly [number, number];

function P(u: number, z: number, h = 0): Pt {
  const depth = NEAR + z;
  return [180 + (FOCAL * u) / depth, HORIZON + (FOCAL * (EYE - h)) / depth];
}

function pts(list: readonly Pt[]): string {
  return list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
}

/** Pixel scale at a given depth, for sizing round things such as lamp shades. */
function scaleAt(z: number): number {
  return FOCAL / (NEAR + z);
}

/** Small deterministic generator so each room keeps the same boards on every build. */
function seeded(text: string) {
  let a = 2166136261;
  for (let i = 0; i < text.length; i++) a = Math.imul(a ^ text.charCodeAt(i), 16777619);
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Room {
  half: number;
  near: number;
  far: number;
}

const ROOM: Room = { half: 2000, near: 0, far: 3600 };
const HALLWAY: Room = { half: 1100, near: -3000, far: 8000 };
const STAIRWELL: Room = { half: 2000, near: 0, far: 4400 };

const INK = 'var(--text)';

/* ------------------------------------------------------------------------------------------ */
/* Primitives                                                                                   */
/* ------------------------------------------------------------------------------------------ */

/** A solid block (cabinet, bed, step) with its lit top and shaded side faces. */
function Box({
  u0, u1, z0, z1, h0, h1,
  fill,
  top,
  side,
  stroke = INK,
  sw = 1,
  children,
}: {
  u0: number; u1: number; z0: number; z1: number; h0: number; h1: number;
  fill: string;
  top?: string;
  side?: string;
  stroke?: string;
  sw?: number;
  children?: ReactNode;
}) {
  const sideFill = side ?? fill;
  const topFill = top ?? fill;
  const faces: ReactNode[] = [];
  const common = { stroke, strokeWidth: sw, strokeLinejoin: 'round' as const };
  if (u0 > 0) {
    const face = pts([P(u0, z0, h0), P(u0, z1, h0), P(u0, z1, h1), P(u0, z0, h1)]);
    faces.push(<polygon key="l" points={face} fill={sideFill} {...common} />);
    faces.push(<polygon key="ls" points={face} fill="#140E0A" fillOpacity="0.2" />);
  }
  if (u1 < 0) {
    const face = pts([P(u1, z0, h0), P(u1, z1, h0), P(u1, z1, h1), P(u1, z0, h1)]);
    faces.push(<polygon key="r" points={face} fill={sideFill} {...common} />);
    faces.push(<polygon key="rs" points={face} fill="#140E0A" fillOpacity="0.2" />);
  }
  if (h1 < EYE) {
    const face = pts([P(u0, z0, h1), P(u1, z0, h1), P(u1, z1, h1), P(u0, z1, h1)]);
    faces.push(<polygon key="t" points={face} fill={topFill} {...common} />);
    faces.push(<polygon key="ts" points={face} fill="#FFFFFF" fillOpacity="0.12" />);
  } else if (h0 > EYE) {
    const face = pts([P(u0, z0, h0), P(u1, z0, h0), P(u1, z1, h0), P(u0, z1, h0)]);
    faces.push(<polygon key="b" points={face} fill={sideFill} {...common} />);
    faces.push(<polygon key="bs" points={face} fill="#140E0A" fillOpacity="0.28" />);
  }
  faces.push(
    <polygon
      key="f"
      points={pts([P(u0, z0, h0), P(u1, z0, h0), P(u1, z0, h1), P(u0, z0, h1)])}
      fill={fill}
      {...common}
    />,
  );
  return (
    <g>
      {faces}
      {children}
    </g>
  );
}

/** A flat panel on the back wall (frames, windows, mirrors). */
function backRect(room: Room, u0: number, u1: number, h0: number, h1: number): string {
  return pts([P(u0, room.far, h0), P(u1, room.far, h0), P(u1, room.far, h1), P(u0, room.far, h1)]);
}

/** A flat panel on a side wall, between two depths and two heights. */
function sideRect(u: number, z0: number, z1: number, h0: number, h1: number): string {
  return pts([P(u, z0, h0), P(u, z1, h0), P(u, z1, h1), P(u, z0, h1)]);
}

/** Soft contact shadow on the floor under a piece of furniture. */
function Shadow({ prefix, u0, u1, z0, z1 }: { prefix: string; u0: number; u1: number; z0: number; z1: number }) {
  const pad = 90;
  return (
    <polygon
      points={pts([P(u0 - pad, z0 - pad), P(u1 + pad, z0 - pad), P(u1 + pad, z1), P(u0 - pad, z1)])}
      fill="#140E0A"
      fillOpacity="0.28"
      filter={`url(#${prefix}-soft)`}
    />
  );
}

function Pendant({ u, z, drop, radius, shade = 'var(--ochre)' }: { u: number; z: number; drop: number; radius: number; shade?: string }) {
  const [cx, top] = P(u, z, CEILING);
  const [, hang] = P(u, z, CEILING - drop);
  const r = radius * scaleAt(z);
  return (
    <g>
      <line x1={cx} y1={top} x2={cx} y2={hang} stroke={INK} strokeWidth="0.8" />
      <circle cx={cx} cy={hang + r * 0.9} r={r * 3.2} fill="var(--ochre)" opacity="0.13" />
      <path
        d={`M${(cx - r).toFixed(1)} ${(hang + r).toFixed(1)} A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${(cx + r).toFixed(1)} ${(hang + r).toFixed(1)} Z`}
        fill={shade}
        stroke={INK}
        strokeWidth="1"
      />
      <ellipse cx={cx} cy={hang + r} rx={r * 0.6} ry={r * 0.18} fill="#FFF3D6" opacity="0.9" />
    </g>
  );
}

/** Glazing bars and glass inside a rectangle on the back wall. */
function BackWindow({
  room, u0, u1, h0, h1, cols, rows, frame = 'var(--kraft)',
}: {
  room: Room; u0: number; u1: number; h0: number; h1: number; cols: number; rows: number; frame?: string;
}) {
  const inset = 60;
  const bars: ReactNode[] = [];
  for (let c = 1; c < cols; c++) {
    const u = u0 + inset + ((u1 - u0 - 2 * inset) * c) / cols;
    const [x, ya] = P(u, room.far, h0 + inset);
    const [, yb] = P(u, room.far, h1 - inset);
    bars.push(<line key={`c${c}`} x1={x} y1={ya} x2={x} y2={yb} stroke={INK} strokeWidth="1" />);
  }
  for (let r = 1; r < rows; r++) {
    const h = h0 + inset + ((h1 - h0 - 2 * inset) * r) / rows;
    const [xa, y] = P(u0 + inset, room.far, h);
    const [xb] = P(u1 - inset, room.far, h);
    bars.push(<line key={`r${r}`} x1={xa} y1={y} x2={xb} y2={y} stroke={INK} strokeWidth="1" />);
  }
  const [gx0, gy0] = P(u0 + inset + 120, room.far, h1 - inset - 80);
  const [gx1, gy1] = P(u0 + inset + 520, room.far, h1 - inset - 600);
  return (
    <g>
      <polygon points={backRect(room, u0, u1, h0, h1)} fill={frame} stroke={INK} strokeWidth="1.3" />
      <polygon points={backRect(room, u0 + inset, u1 - inset, h0 + inset, h1 - inset)} fill="#CFE0DA" stroke={INK} strokeWidth="1" />
      <polygon points={backRect(room, u0 + inset, u1 - inset, h0 + inset, h1 - inset)} fill="var(--accent)" fillOpacity="0.22" />
      <line x1={gx0} y1={gy0} x2={gx1} y2={gy1} stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" />
      {bars}
    </g>
  );
}

/** A window set into a side wall, with its glazing bars receding with the wall. */
function SideWindow({
  u, z0, z1, h0, h1, panes = 3, frame = 'var(--kraft)',
}: {
  u: number; z0: number; z1: number; h0: number; h1: number; panes?: number; frame?: string;
}) {
  const inset = 70;
  const bars: ReactNode[] = [];
  for (let i = 1; i < panes; i++) {
    const z = z0 + inset + ((z1 - z0 - 2 * inset) * i) / panes;
    const [xa, ya] = P(u, z, h0 + inset);
    const [xb, yb] = P(u, z, h1 - inset);
    bars.push(<line key={i} x1={xa} y1={ya} x2={xb} y2={yb} stroke={INK} strokeWidth="1.1" />);
  }
  const mid = (h0 + h1) / 2 + 150;
  const [ta, tya] = P(u, z0 + inset, mid);
  const [tb, tyb] = P(u, z1 - inset, mid);
  return (
    <g>
      <polygon points={sideRect(u, z0, z1, h0, h1)} fill={frame} stroke={INK} strokeWidth="1.3" />
      <polygon points={sideRect(u, z0 + inset, z1 - inset, h0 + inset, h1 - inset)} fill="#CFE0DA" stroke={INK} strokeWidth="1" />
      <polygon points={sideRect(u, z0 + inset, z1 - inset, h0 + inset, h1 - inset)} fill="var(--accent)" fillOpacity="0.22" />
      <line x1={ta} y1={tya} x2={tb} y2={tyb} stroke={INK} strokeWidth="1" />
      {bars}
    </g>
  );
}

/** Daylight falling across the floor from a window. */
function LightPool({ prefix, corners }: { prefix: string; corners: readonly Pt[] }) {
  return <polygon points={pts(corners)} fill={`url(#${prefix}-day)`} />;
}

/* ------------------------------------------------------------------------------------------ */
/* Floors                                                                                       */
/* ------------------------------------------------------------------------------------------ */

interface FloorSpec {
  look: FloorLook;
  layPattern: LayPattern;
  widthMm?: number;
  lengthMm?: number;
}

function toneFor(rand: () => number, look: FloorLook): string {
  const p = LOOK_PALETTE[look];
  const roll = rand();
  if (roll < 0.45) return p.base;
  if (roll < 0.75) return p.light;
  return p.accent;
}

/** Straight-laid boards running away from the viewer with staggered butt joints and grain. */
function StraightBoards({ room, spec, rand }: { room: Room; spec: FloorSpec; rand: () => number }) {
  const p = LOOK_PALETTE[spec.look];
  const pieces: ReactNode[] = [];
  const grain: ReactNode[] = [];
  let u = -room.half - rand() * 80;
  let col = 0;
  while (u < room.half) {
    const width = spec.widthMm ?? 85 + Math.round(rand() * 50);
    let z = room.near - rand() * (spec.lengthMm ?? 1400);
    while (z < room.far) {
      const length = spec.lengthMm ?? 700 + Math.round(rand() * 1300);
      const z1 = z + length;
      pieces.push(
        <polygon
          key={`${col}-${z.toFixed(0)}`}
          points={pts([P(u, z), P(u + width, z), P(u + width, z1), P(u, z1)])}
          fill={toneFor(rand, spec.look)}
        />,
      );
      // One or two lines of figure along each board, kept off the joints.
      const lines = rand() < 0.55 ? 2 : 1;
      for (let g = 0; g < lines; g++) {
        const gu = u + width * (0.25 + rand() * 0.5);
        const sway = (rand() - 0.5) * width * 0.5;
        const a = P(gu, Math.max(z, room.near) + 60);
        const c = P(gu + sway, (Math.max(z, room.near) + Math.min(z1, room.far)) / 2);
        const b = P(gu, Math.min(z1, room.far) - 60);
        grain.push(
          <path
            key={`${col}-${z.toFixed(0)}-${g}`}
            d={`M${a[0].toFixed(1)} ${a[1].toFixed(1)} Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`}
          />,
        );
      }
      pieces.push(
        <line
          key={`j${col}-${z.toFixed(0)}`}
          x1={P(u, z1)[0]}
          y1={P(u, z1)[1]}
          x2={P(u + width, z1)[0]}
          y2={P(u + width, z1)[1]}
          stroke={p.dark}
          strokeWidth="0.7"
          strokeOpacity="0.8"
        />,
      );
      z = z1;
    }
    const [xa, ya] = P(u, room.near);
    const [xb, yb] = P(u, room.far);
    pieces.push(<line key={`s${col}`} x1={xa} y1={ya} x2={xb} y2={yb} stroke={p.dark} strokeWidth="0.6" strokeOpacity="0.75" />);
    u += width;
    col++;
  }
  return (
    <g>
      {pieces}
      <g fill="none" stroke={p.dark} strokeOpacity="0.3" strokeWidth="0.45">
        {grain}
      </g>
    </g>
  );
}

/** Herringbone blocks, the zigzag running down the length of the room. */
function Herringbone({ room, spec, rand }: { room: Room; spec: FloorSpec; rand: () => number }) {
  const p = LOOK_PALETTE[spec.look];
  const W = spec.widthMm ?? 90;
  const k = Math.max(2, Math.round((spec.lengthMm ?? 600) / W));
  const L = k * W;
  const r2 = Math.SQRT1_2;
  const blocks: ReactNode[] = [];
  // Rotate the axis-aligned staircase 45° so the zigzag runs along z.
  const toRoom = (x: number, y: number): Pt => [(x - y) * r2, (x + y) * r2 + room.near];
  const bandStep = Math.SQRT2 * k * W;
  const mMax = Math.ceil(room.half / bandStep) + 2;
  const nMin = -k - 2 - mMax;
  const nMax = Math.ceil((room.far - room.near) / (Math.SQRT2 * W)) + k + 2 + mMax;
  for (let m = -mMax; m <= mMax; m++) {
    const tx = m * (k + 1) * W;
    const ty = -m * (k - 1) * W;
    for (let n = nMin; n <= nMax; n++) {
      const base = n * W;
      const rects: [number, number, number, number][] = [
        [base + tx, base + ty, L, W],
        [base + L + tx, base + W - L + ty, W, L],
      ];
      for (const [x, y, w, h] of rects) {
        const corners = [toRoom(x, y), toRoom(x + w, y), toRoom(x + w, y + h), toRoom(x, y + h)];
        const us = corners.map(c => c[0]);
        const zs = corners.map(c => c[1]);
        if (Math.max(...us) < -room.half || Math.min(...us) > room.half) continue;
        if (Math.max(...zs) < room.near || Math.min(...zs) > room.far) continue;
        blocks.push(
          <polygon
            key={`${m}-${n}-${w}`}
            points={pts(corners.map(([cu, cz]) => P(cu, cz)))}
            fill={toneFor(rand, spec.look)}
          />,
        );
      }
    }
  }
  return (
    <g stroke={p.dark} strokeWidth="0.5" strokeOpacity="0.85" strokeLinejoin="round">
      {blocks}
    </g>
  );
}

/** Large-format tiles laid with a half offset, grout lines and soft stone veining. */
function OffsetTiles({ room, spec, rand }: { room: Room; spec: FloorSpec; rand: () => number }) {
  const p = LOOK_PALETTE[spec.look];
  const depth = spec.widthMm ?? 305;
  const across = spec.lengthMm ?? 610;
  const tiles: ReactNode[] = [];
  const veins: ReactNode[] = [];
  let row = 0;
  for (let z = room.near; z < room.far; z += depth) {
    const shift = row % 2 ? across / 2 : 0;
    for (let u = -room.half - across + shift; u < room.half; u += across) {
      const tone = rand() < 0.5 ? p.base : rand() < 0.6 ? p.accent : p.light;
      tiles.push(
        <polygon key={`${row}-${u}`} points={pts([P(u, z), P(u + across, z), P(u + across, z + depth), P(u, z + depth)])} fill={tone} />,
      );
      if (rand() < 0.45) {
        const a = P(u + across * rand(), z + 30);
        const c = P(u + across * rand(), z + depth / 2);
        const b = P(u + across * rand(), z + depth - 30);
        veins.push(
          <path
            key={`v${row}-${u}`}
            d={`M${a[0].toFixed(1)} ${a[1].toFixed(1)} Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`}
          />,
        );
      }
    }
    row++;
  }
  return (
    <g>
      <g stroke={p.light} strokeWidth="0.8" strokeOpacity="0.75">
        {tiles}
      </g>
      <g fill="none" stroke={p.light} strokeWidth="0.45" strokeOpacity="0.4">
        {veins}
      </g>
    </g>
  );
}

/** Broadloom carpet: the woven texture plus pile rows and shading that recede with the room. */
function Broadloom({ room, spec, prefix, floorPoints }: { room: Room; spec: FloorSpec; prefix: string; floorPoints: string }) {
  const p = LOOK_PALETTE[spec.look];
  const rows: ReactNode[] = [];
  for (let z = room.near, i = 0; z < room.far; z += 55, i++) {
    const [xa, y] = P(-room.half, z);
    const [xb] = P(room.half, z);
    rows.push(
      <line key={z} x1={xa} y1={y} x2={xb} y2={y} stroke={i % 2 ? p.light : p.dark} strokeOpacity={i % 2 ? 0.22 : 0.14} strokeWidth="0.6" />,
    );
  }
  const [sx, sy] = P(-400, (room.near + room.far) / 2);
  return (
    <g>
      <polygon points={floorPoints} fill={`url(#${prefix}-${spec.look})`} />
      {rows}
      {/* Pile shading where the tufts lie the other way */}
      <ellipse cx={sx} cy={sy} rx="70" ry="16" fill={p.light} opacity="0.16" />
      <ellipse cx={sx + 120} cy={sy + 34} rx="60" ry="12" fill={p.dark} opacity="0.08" />
    </g>
  );
}

function FloorSurface({ room, spec, prefix, rand }: { room: Room; spec: FloorSpec; prefix: string; rand: () => number }) {
  const floorPoints = pts([P(-room.half, room.near), P(room.half, room.near), P(room.half, room.far), P(-room.half, room.far)]);
  return (
    <g clipPath={`url(#${prefix}-floor)`}>
      <polygon points={floorPoints} fill={LOOK_PALETTE[spec.look].base} />
      {spec.layPattern === 'herringbone' ? (
        <Herringbone room={room} spec={spec} rand={rand} />
      ) : spec.layPattern === 'tile-offset' ? (
        <OffsetTiles room={room} spec={spec} rand={rand} />
      ) : spec.layPattern === 'broadloom' ? (
        <Broadloom room={room} spec={spec} prefix={prefix} floorPoints={floorPoints} />
      ) : (
        <StraightBoards room={room} spec={spec} rand={rand} />
      )}
      {/* Sheen on hard floors, gathered light toward the walls */}
      {spec.layPattern !== 'broadloom' ? <polygon points={floorPoints} fill={`url(#${prefix}-sheen)`} /> : null}
    </g>
  );
}

/* ------------------------------------------------------------------------------------------ */
/* Room shells                                                                                  */
/* ------------------------------------------------------------------------------------------ */

function Shell({ room, prefix, children }: { room: Room; prefix: string; children?: ReactNode }) {
  const { half, near, far } = room;
  const ceiling = pts([P(-half, near, CEILING), P(half, near, CEILING), P(half, far, CEILING), P(-half, far, CEILING)]);
  const left = pts([P(-half, near), P(-half, far), P(-half, far, CEILING), P(-half, near, CEILING)]);
  const right = pts([P(half, near), P(half, far), P(half, far, CEILING), P(half, near, CEILING)]);
  const back = backRect(room, -half, half, 0, CEILING);
  return (
    <g>
      <polygon points={ceiling} fill="var(--surface)" />
      <polygon points={ceiling} fill={`url(#${prefix}-ceiling)`} />
      <polygon points={left} fill="var(--bg)" />
      <polygon points={left} fill={`url(#${prefix}-leftwall)`} />
      <polygon points={right} fill="var(--bg)" />
      <polygon points={right} fill={`url(#${prefix}-rightwall)`} />
      <polygon points={back} fill="var(--surface)" />
      {children}
    </g>
  );
}

/** Skirting boards on all three walls, and the ink lines where walls meet floor and ceiling. */
function Trim({ room }: { room: Room }) {
  const { half, near, far } = room;
  const sk = 110;
  return (
    <g stroke={INK} strokeLinejoin="round">
      <polygon points={sideRect(-half, near, far, 0, sk)} fill="var(--skirting)" strokeWidth="1" />
      <polygon points={sideRect(half, near, far, 0, sk)} fill="var(--skirting)" strokeWidth="1" />
      <polygon points={backRect(room, -half, half, 0, sk)} fill="var(--skirting)" strokeWidth="1" />
      {/* Cornice */}
      <polygon points={sideRect(-half, near, far, CEILING - 90, CEILING)} fill="var(--surface)" strokeWidth="0.8" />
      <polygon points={sideRect(half, near, far, CEILING - 90, CEILING)} fill="var(--surface)" strokeWidth="0.8" />
      <polygon points={backRect(room, -half, half, CEILING - 90, CEILING)} fill="var(--surface)" strokeWidth="0.8" />
      <polygon points={backRect(room, -half, half, 0, CEILING)} fill="none" strokeWidth="1.4" />
      <line x1={P(-half, near)[0]} y1={P(-half, near)[1]} x2={P(-half, far)[0]} y2={P(-half, far)[1]} strokeWidth="1.6" />
      <line x1={P(half, near)[0]} y1={P(half, near)[1]} x2={P(half, far)[0]} y2={P(half, far)[1]} strokeWidth="1.6" />
      <line x1={P(-half, near, CEILING)[0]} y1={P(-half, near, CEILING)[1]} x2={P(-half, far, CEILING)[0]} y2={P(-half, far, CEILING)[1]} strokeWidth="1.4" />
      <line x1={P(half, near, CEILING)[0]} y1={P(half, near, CEILING)[1]} x2={P(half, far, CEILING)[0]} y2={P(half, far, CEILING)[1]} strokeWidth="1.4" />
    </g>
  );
}

/** Shading that settles into the corners and along the skirting. */
function Ambient({ room, prefix }: { room: Room; prefix: string }) {
  const floorPoints = pts([P(-room.half, room.near), P(room.half, room.near), P(room.half, room.far), P(-room.half, room.far)]);
  return <polygon points={floorPoints} fill={`url(#${prefix}-ao)`} />;
}

/* ------------------------------------------------------------------------------------------ */
/* Furnished rooms                                                                              */
/* ------------------------------------------------------------------------------------------ */

function Plant({ prefix, u, z }: { prefix: string; u: number; z: number }) {
  const s = scaleAt(z);
  const [x, y] = P(u, z, 820);
  return (
    <g>
      <Shadow prefix={prefix} u0={u - 180} u1={u + 180} z0={z - 180} z1={z + 180} />
      <Box u0={u - 170} u1={u + 170} z0={z - 170} z1={z + 170} h0={0} h1={420} fill="var(--ochre)" />
      <g fill="var(--accent)" stroke={INK} strokeWidth="0.9">
        <ellipse cx={x - 240 * s} cy={y + 140 * s} rx={230 * s} ry={110 * s} transform={`rotate(-28 ${x - 240 * s} ${y + 140 * s})`} />
        <ellipse cx={x + 250 * s} cy={y + 60 * s} rx={240 * s} ry={110 * s} transform={`rotate(24 ${x + 250 * s} ${y + 60 * s})`} />
        <ellipse cx={x} cy={y - 120 * s} rx={130 * s} ry={260 * s} />
        <ellipse cx={x - 120 * s} cy={y + 300 * s} rx={200 * s} ry={90 * s} transform={`rotate(-12 ${x - 120 * s} ${y + 300 * s})`} />
      </g>
    </g>
  );
}

function FramedPrint({ room, u0, u1, h0, h1 }: { room: Room; u0: number; u1: number; h0: number; h1: number }) {
  const [ax, ay] = P(u0 + 140, room.far, h0 + 140);
  const [bx, by] = P((u0 + u1) / 2, room.far, h1 - 160);
  const [cx, cy] = P(u1 - 140, room.far, h0 + 220);
  return (
    <g>
      <polygon points={backRect(room, u0, u1, h0, h1)} fill="var(--peg-rail)" stroke={INK} strokeWidth="1.1" />
      <polygon points={backRect(room, u0 + 50, u1 - 50, h0 + 50, h1 - 50)} fill="#F6F1E7" />
      <path d={`M${ax} ${ay} Q${bx} ${by} ${cx} ${cy}`} fill="none" stroke="var(--accent)" strokeWidth="1.2" />
      <circle cx={bx + 6} cy={by + 4} r="2" fill="var(--ochre)" />
    </g>
  );
}

function Living({ prefix, room }: { prefix: string; room: Room }) {
  const [lampX, lampTop] = P(1650, 3350, 1550);
  const [, lampFoot] = P(1650, 3350, 0);
  const s = scaleAt(3350);
  return (
    <>
      <SideWindow u={-room.half} z0={500} z1={3000} h0={450} h1={2400} panes={3} />
      <FramedPrint room={room} u0={-600} u1={500} h0={1250} h1={1950} />
      <LightPool prefix={prefix} corners={[P(-2000, 700), P(-2000, 2900), P(-150, 3350), P(-150, 1150)]} />
      <Plant prefix={prefix} u={-1600} z={3250} />
      {/* Floor lamp */}
      <line x1={lampX} y1={lampTop} x2={lampX} y2={lampFoot} stroke={INK} strokeWidth="1.2" />
      <ellipse cx={lampX} cy={lampFoot} rx={160 * s} ry={40 * s} fill={INK} />
      <circle cx={lampX} cy={lampTop} r={700 * s} fill="var(--ochre)" opacity="0.12" />
      <path
        d={`M${lampX - 170 * s} ${lampTop} L${lampX + 170 * s} ${lampTop} L${lampX + 110 * s} ${lampTop - 260 * s} L${lampX - 110 * s} ${lampTop - 260 * s} Z`}
        fill="var(--surface)"
        stroke={INK}
        strokeWidth="1"
      />
      {/* Armchair and side table */}
      <Shadow prefix={prefix} u0={250} u1={1250} z0={2150} z1={2950} />
      <Box u0={300} u1={1200} z0={2800} z1={2950} h0={150} h1={900} fill="var(--kraft-deep)" />
      <Box u0={300} u1={1200} z0={2150} z1={2950} h0={150} h1={430} fill="var(--kraft)" />
      <Box u0={390} u1={1110} z0={2220} z1={2800} h0={430} h1={560} fill="var(--accent)" />
      <Box u0={300} u1={410} z0={2150} z1={2950} h0={430} h1={640} fill="var(--kraft)" />
      <Box u0={1090} u1={1200} z0={2150} z1={2950} h0={430} h1={640} fill="var(--kraft)" />
      <Box u0={340} u1={380} z0={2170} z1={2210} h0={0} h1={150} fill={INK} sw={0.6} />
      <Box u0={1120} u1={1160} z0={2170} z1={2210} h0={0} h1={150} fill={INK} sw={0.6} />
      <Shadow prefix={prefix} u0={1400} u1={1800} z0={2350} z1={2750} />
      <Box u0={1400} u1={1800} z0={2350} z1={2750} h0={0} h1={520} fill="var(--peg-rail)" />
      <Box u0={1530} u1={1640} z0={2480} z1={2580} h0={520} h1={640} fill="var(--surface)" sw={0.8} />
    </>
  );
}

function Studio({ prefix, room }: { prefix: string; room: Room }) {
  return (
    <>
      <BackWindow room={room} u0={-1700} u1={1300} h0={650} h1={2450} cols={4} rows={3} frame="#3B3A38" />
      <LightPool prefix={prefix} corners={[P(-1600, 3600), P(1200, 3600), P(1700, 1300), P(-1300, 1300)]} />
      {/* Shelving on the right */}
      <Shadow prefix={prefix} u0={1350} u1={1950} z0={2700} z1={3500} />
      <Box u0={1350} u1={1950} z0={2700} z1={3500} h0={0} h1={1900} fill="var(--kraft)" side="var(--kraft)">
        {[450, 900, 1350].map(h => (
          <line key={h} x1={P(1350, 2700, h)[0]} y1={P(1350, 2700, h)[1]} x2={P(1950, 2700, h)[0]} y2={P(1950, 2700, h)[1]} stroke={INK} strokeWidth="0.8" />
        ))}
        {[0, 1, 2, 3].map(i => (
          <polygon
            key={i}
            points={pts([P(1450 + i * 90, 2700, 900), P(1520 + i * 90, 2700, 900), P(1520 + i * 90, 2700, 1220 - (i % 2) * 80), P(1450 + i * 90, 2700, 1220 - (i % 2) * 80)])}
            fill={i % 2 ? 'var(--accent)' : 'var(--ochre)'}
            stroke={INK}
            strokeWidth="0.5"
          />
        ))}
      </Box>
      {/* Desk */}
      <Shadow prefix={prefix} u0={-1400} u1={300} z0={2850} z1={3500} />
      {[[-1360, 2880], [200, 2880]].map(([u, z]) => (
        <Box key={u} u0={u} u1={u + 50} z0={z} z1={z + 50} h0={0} h1={720} fill={INK} sw={0.5} />
      ))}
      <Box u0={-1400} u1={300} z0={2850} z1={3500} h0={720} h1={770} fill="var(--peg-rail)" top="var(--kraft)" />
      <Box u0={-900} u1={-350} z0={3150} z1={3400} h0={770} h1={1100} fill={INK} top={INK} sw={0.6} />
      {/* Chair */}
      <Shadow prefix={prefix} u0={-800} u1={-300} z0={2250} z1={2650} />
      <Box u0={-760} u1={-340} z0={2600} z1={2650} h0={470} h1={900} fill="var(--accent)" />
      {[-740, -380].map(u => (
        <Box key={u} u0={u} u1={u + 30} z0={2280} z1={2310} h0={0} h1={430} fill={INK} sw={0.4} />
      ))}
      <Box u0={-780} u1={-320} z0={2250} z1={2650} h0={430} h1={480} fill="var(--accent)" />
      <Pendant u={-500} z={3100} drop={700} radius={170} shade={INK} />
    </>
  );
}

function Kitchen({ prefix, room }: { prefix: string; room: Room }) {
  const doors = [-2000, -1500, -1000, -500, 0, 500, 1000, 1500, 2000];
  return (
    <>
      {/* Splashback tiles */}
      <g stroke="var(--line)" strokeWidth="0.6">
        {[1050, 1200, 1350].map(h => (
          <line key={h} x1={P(-2000, room.far, h)[0]} y1={P(-2000, room.far, h)[1]} x2={P(2000, room.far, h)[0]} y2={P(2000, room.far, h)[1]} />
        ))}
      </g>
      <polygon points={backRect(room, -2000, 2000, 900, 1500)} fill="none" stroke="var(--line)" strokeWidth="0.8" />
      <BackWindow room={room} u0={700} u1={1750} h0={1150} h1={2150} cols={2} rows={1} />
      {/* Open shelf with jars */}
      <Box u0={-1800} u1={-700} z0={3420} z1={3600} h0={1700} h1={1740} fill="var(--peg-rail)" sw={0.8} />
      {[-1700, -1450, -1200, -950].map((u, i) => (
        <Box key={u} u0={u} u1={u + 160} z0={3470} z1={3560} h0={1740} h1={1740 + 160 + (i % 2) * 70} fill={i % 2 ? 'var(--accent)' : 'var(--surface)'} sw={0.6} />
      ))}
      {/* Rangehood */}
      <polygon points={pts([P(-500, room.far, 1950), P(400, room.far, 1950), P(220, room.far, 2350), P(-320, room.far, 2350)])} fill="var(--surface)" stroke={INK} strokeWidth="1.1" />
      <polygon points={backRect(room, -240, 140, 2350, CEILING - 90)} fill="var(--surface)" stroke={INK} strokeWidth="1" />
      {/* Back run of cabinets and benchtop */}
      <Box u0={-2000} u1={2000} z0={3000} z1={3600} h0={0} h1={860} fill="var(--kraft)">
        {doors.slice(1, -1).map(u => (
          <line key={u} x1={P(u, 3000, 100)[0]} y1={P(u, 3000, 100)[1]} x2={P(u, 3000, 860)[0]} y2={P(u, 3000, 860)[1]} stroke={INK} strokeWidth="0.7" />
        ))}
        {doors.slice(0, -1).map(u => (
          <line key={`h${u}`} x1={P(u + 200, 3000, 760)[0]} y1={P(u + 200, 3000, 760)[1]} x2={P(u + 300, 3000, 760)[0]} y2={P(u + 300, 3000, 760)[1]} stroke="var(--ochre)" strokeWidth="1.2" strokeLinecap="round" />
        ))}
      </Box>
      <Box u0={-2000} u1={2000} z0={2960} z1={3600} h0={860} h1={900} fill="var(--surface)" />
      <polygon points={pts([P(-450, 3150, 902), P(350, 3150, 902), P(350, 3450, 902), P(-450, 3450, 902)])} fill={INK} opacity="0.75" />
      {/* Island */}
      <Shadow prefix={prefix} u0={-950} u1={950} z0={1750} z1={2450} />
      <Box u0={-900} u1={900} z0={1750} z1={2450} h0={0} h1={860} fill="var(--kraft-deep)">
        {[-450, 0, 450].map(u => (
          <line key={u} x1={P(u, 1750, 60)[0]} y1={P(u, 1750, 60)[1]} x2={P(u, 1750, 860)[0]} y2={P(u, 1750, 860)[1]} stroke={INK} strokeWidth="0.7" />
        ))}
      </Box>
      <Box u0={-980} u1={980} z0={1680} z1={2500} h0={860} h1={910} fill="var(--surface)" />
      <Box u0={300} u1={520} z0={2000} z1={2200} h0={910} h1={1010} fill="var(--accent)" sw={0.7} />
      {/* Stools */}
      {[-560, 260].map(u => (
        <g key={u}>
          <Shadow prefix={prefix} u0={u} u1={u + 300} z0={1250} z1={1500} />
          <Box u0={u + 20} u1={u + 50} z0={1300} z1={1330} h0={0} h1={650} fill={INK} sw={0.4} />
          <Box u0={u + 250} u1={u + 280} z0={1300} z1={1330} h0={0} h1={650} fill={INK} sw={0.4} />
          <Box u0={u} u1={u + 300} z0={1250} z1={1500} h0={650} h1={700} fill="var(--peg-rail)" top="var(--kraft)" />
        </g>
      ))}
      <Pendant u={-500} z={2100} drop={1000} radius={160} />
      <Pendant u={500} z={2100} drop={1000} radius={160} />
    </>
  );
}

function Bedroom({ prefix, room }: { prefix: string; room: Room }) {
  const curtain = (z0: number, z1: number) => (
    <g>
      <polygon points={sideRect(room.half - 40, z0, z1, 300, 2500)} fill="var(--kraft)" stroke={INK} strokeWidth="0.9" />
      {[0.33, 0.66].map(f => {
        const z = z0 + (z1 - z0) * f;
        return <line key={f} x1={P(room.half - 40, z, 320)[0]} y1={P(room.half - 40, z, 320)[1]} x2={P(room.half - 40, z, 2480)[0]} y2={P(room.half - 40, z, 2480)[1]} stroke={INK} strokeWidth="0.5" strokeOpacity="0.5" />;
      })}
    </g>
  );
  const lamp = (u: number) => {
    const [x, y] = P(u, 3320, 880);
    const s = scaleAt(3320);
    return (
      <g key={u}>
        <circle cx={x} cy={y} r={520 * s} fill="var(--ochre)" opacity="0.14" />
        <line x1={x} y1={P(u, 3320, 550)[1]} x2={x} y2={y} stroke={INK} strokeWidth="1" />
        <path d={`M${x - 150 * s} ${y + 40 * s} L${x + 150 * s} ${y + 40 * s} L${x + 100 * s} ${y - 200 * s} L${x - 100 * s} ${y - 200 * s} Z`} fill="var(--surface)" stroke={INK} strokeWidth="0.9" />
      </g>
    );
  };
  return (
    <>
      <SideWindow u={room.half} z0={900} z1={2600} h0={800} h1={2300} panes={2} />
      {curtain(700, 1050)}
      {curtain(2450, 2800)}
      <LightPool prefix={prefix} corners={[P(2000, 900), P(2000, 2600), P(300, 2200), P(300, 600)]} />
      <FramedPrint room={room} u0={-550} u1={550} h0={1550} h1={2100} />
      {/* Bedside tables */}
      {[-1700, 1250].map(u => (
        <g key={u}>
          <Shadow prefix={prefix} u0={u} u1={u + 450} z0={3100} z1={3550} />
          <Box u0={u} u1={u + 450} z0={3100} z1={3550} h0={0} h1={550} fill="var(--peg-rail)" top="var(--kraft)" />
        </g>
      ))}
      {lamp(-1475)}
      {lamp(1475)}
      {/* Bed */}
      <Box u0={-1150} u1={1150} z0={3480} z1={3600} h0={0} h1={1250} fill="var(--kraft)">
        {[-900, -600, -300, 0, 300, 600, 900].map(u => (
          <line key={u} x1={P(u, 3480, 650)[0]} y1={P(u, 3480, 650)[1]} x2={P(u, 3480, 1200)[0]} y2={P(u, 3480, 1200)[1]} stroke={INK} strokeWidth="0.5" strokeOpacity="0.45" />
        ))}
      </Box>
      <Shadow prefix={prefix} u0={-1050} u1={1050} z0={1450} z1={3480} />
      <Box u0={-1000} u1={1000} z0={1500} z1={3480} h0={0} h1={300} fill="var(--peg-rail)" />
      <Box u0={-950} u1={950} z0={1520} z1={3480} h0={300} h1={520} fill="var(--surface)" />
      <Box u0={-850} u1={-80} z0={3050} z1={3420} h0={520} h1={700} fill="var(--surface)" sw={0.9} />
      <Box u0={80} u1={850} z0={3050} z1={3420} h0={520} h1={700} fill="var(--surface)" sw={0.9} />
      <Box u0={-985} u1={985} z0={1480} z1={2950} h0={300} h1={560} fill="var(--accent)" />
      <Box u0={-995} u1={995} z0={1700} z1={2000} h0={300} h1={585} fill="var(--kraft)" />
    </>
  );
}

function WetArea({ prefix, room }: { prefix: string; room: Room }) {
  const tileLines: ReactNode[] = [];
  for (let h = 300; h < CEILING - 90; h += 300) {
    tileLines.push(<line key={`b${h}`} x1={P(-room.half, room.far, h)[0]} y1={P(-room.half, room.far, h)[1]} x2={P(room.half, room.far, h)[0]} y2={P(room.half, room.far, h)[1]} />);
    tileLines.push(<line key={`r${h}`} x1={P(room.half, room.near, h)[0]} y1={P(room.half, room.near, h)[1]} x2={P(room.half, room.far, h)[0]} y2={P(room.half, room.far, h)[1]} />);
  }
  for (let u = -room.half + 600; u < room.half; u += 600) {
    tileLines.push(<line key={`v${u}`} x1={P(u, room.far, 110)[0]} y1={P(u, room.far, 110)[1]} x2={P(u, room.far, CEILING - 90)[0]} y2={P(u, room.far, CEILING - 90)[1]} />);
  }
  const [mx0, my0] = P(-1450, room.far, 1150);
  const [mx1, myTop] = P(-550, room.far, 1700);
  const mr = (mx1 - mx0) / 2;
  const [bx, by] = P(-1000, 3380, 860);
  const s = scaleAt(3380);
  const [dx, dy] = P(1250, 2900);
  return (
    <>
      <g stroke="var(--line)" strokeWidth="0.6">{tileLines}</g>
      {/* Arched mirror */}
      <path
        d={`M${mx0} ${my0} L${mx0} ${myTop} A${mr} ${mr} 0 0 1 ${mx1} ${myTop} L${mx1} ${my0} Z`}
        fill="#DDE6E3"
        stroke="var(--ochre)"
        strokeWidth="1.6"
      />
      <line x1={mx0 + mr * 0.4} y1={myTop + 10} x2={mx0 + mr * 1.2} y2={myTop - mr * 0.6} stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="2" />
      {/* Towel ladder on the left wall */}
      <g stroke="var(--ochre)" strokeWidth="1.3" strokeLinecap="round">
        {[1300, 1750].map(z => (
          <line key={z} x1={P(-1950, z, 300)[0]} y1={P(-1950, z, 300)[1]} x2={P(-1950, z, 1800)[0]} y2={P(-1950, z, 1800)[1]} />
        ))}
        {[600, 1000, 1400].map(h => (
          <line key={h} x1={P(-1950, 1300, h)[0]} y1={P(-1950, 1300, h)[1]} x2={P(-1950, 1750, h)[0]} y2={P(-1950, 1750, h)[1]} />
        ))}
      </g>
      <polygon points={sideRect(-1940, 1340, 1710, 1050, 1420)} fill="var(--accent)" fillOpacity="0.75" stroke={INK} strokeWidth="0.6" />
      {/* Floating vanity */}
      <Shadow prefix={prefix} u0={-1800} u1={-200} z0={3200} z1={3600} />
      <Box u0={-1800} u1={-200} z0={3150} z1={3600} h0={420} h1={850} fill="var(--kraft)">
        {[-1600, -1400, -1200, -1000, -800, -600, -400].map(u => (
          <line key={u} x1={P(u, 3150, 450)[0]} y1={P(u, 3150, 450)[1]} x2={P(u, 3150, 820)[0]} y2={P(u, 3150, 820)[1]} stroke={INK} strokeWidth="0.5" strokeOpacity="0.4" />
        ))}
      </Box>
      <path
        d={`M${bx - 230 * s} ${by} Q${bx - 220 * s} ${by + 150 * s} ${bx} ${by + 160 * s} Q${bx + 220 * s} ${by + 150 * s} ${bx + 230 * s} ${by} Z`}
        transform={`translate(0 ${-150 * s})`}
        fill="var(--surface)"
        stroke={INK}
        strokeWidth="0.9"
      />
      <line x1={bx} y1={P(-1000, room.far, 1080)[1]} x2={bx} y2={P(-1000, 3450, 1000)[1]} stroke="var(--ochre)" strokeWidth="1.4" />
      {/* Shower: rose, waste and frameless screen */}
      <line x1={P(1300, room.far, 2150)[0]} y1={P(1300, room.far, 2150)[1]} x2={P(1300, 3300, 2150)[0]} y2={P(1300, 3300, 2150)[1]} stroke="var(--ochre)" strokeWidth="1.4" />
      <ellipse cx={P(1300, 3300, 2120)[0]} cy={P(1300, 3300, 2120)[1]} rx={150 * scaleAt(3300)} ry={30 * scaleAt(3300)} fill="var(--ochre)" stroke={INK} strokeWidth="0.6" />
      <ellipse cx={dx} cy={dy} rx={110 * scaleAt(2900)} ry={30 * scaleAt(2900)} fill="#2B2E31" opacity="0.8" />
      <polygon points={sideRect(400, 2100, 3600, 0, 2000)} fill="#DDE6E3" fillOpacity="0.28" stroke={INK} strokeWidth="1.1" />
      <line x1={P(400, 2400, 1700)[0]} y1={P(400, 2400, 1700)[1]} x2={P(400, 2900, 1100)[0]} y2={P(400, 2900, 1100)[1]} stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.8" />
      <Pendant u={-200} z={1600} drop={350} radius={140} shade="var(--surface)" />
    </>
  );
}

function Hallway({ prefix, room }: { prefix: string; room: Room }) {
  const door = (u: number, z0: number, z1: number) => (
    <g key={`${u}-${z0}`}>
      <polygon points={sideRect(u, z0 - 80, z1 + 80, 0, 2200)} fill="var(--surface)" stroke={INK} strokeWidth="1" />
      <polygon points={sideRect(u, z0, z1, 0, 2120)} fill="var(--kraft-deep)" stroke={INK} strokeWidth="1" />
      <polygon points={sideRect(u, z0 + 120, z1 - 120, 1150, 1950)} fill="none" stroke={INK} strokeWidth="0.6" strokeOpacity="0.6" />
      <polygon points={sideRect(u, z0 + 120, z1 - 120, 200, 1000)} fill="none" stroke={INK} strokeWidth="0.6" strokeOpacity="0.6" />
      <circle cx={P(u, u < 0 ? z1 - 90 : z0 + 90, 1000)[0]} cy={P(u, u < 0 ? z1 - 90 : z0 + 90, 1000)[1]} r={40 * scaleAt(z0)} fill="var(--ochre)" />
    </g>
  );
  const [ax0, ay0] = P(-520, room.far, 0);
  const [ax1, aTop] = P(520, room.far, 1700);
  const ar = (ax1 - ax0) / 2;
  return (
    <>
      {/* Arched opening at the end of the hall into a sunlit room */}
      <path d={`M${ax0} ${ay0} L${ax0} ${aTop} A${ar} ${ar} 0 0 1 ${ax1} ${aTop} L${ax1} ${ay0} Z`} fill="#FBF3E2" stroke={INK} strokeWidth="1" />
      <path d={`M${ax0} ${ay0} L${ax0} ${aTop} A${ar} ${ar} 0 0 1 ${ax1} ${aTop} L${ax1} ${ay0} Z`} fill="var(--ochre)" opacity="0.14" />
      {door(-room.half, 400, 1300)}
      {door(room.half, 2600, 3500)}
      {door(-room.half, 5200, 6100)}
      {/* Framed print on the right wall */}
      <polygon points={sideRect(room.half, 500, 1500, 1300, 1950)} fill="var(--peg-rail)" stroke={INK} strokeWidth="1" />
      <polygon points={sideRect(room.half, 580, 1420, 1380, 1870)} fill="#F6F1E7" />
      <line x1={P(room.half, 700, 1500)[0]} y1={P(room.half, 700, 1500)[1]} x2={P(room.half, 1250, 1750)[0]} y2={P(room.half, 1250, 1750)[1]} stroke="var(--accent)" strokeWidth="1.2" />
      {/* Console and vase */}
      <Shadow prefix={prefix} u0={-1100} u1={-780} z0={2400} z1={3700} />
      {[2440, 3620].map(z => (
        <Box key={z} u0={-1060} u1={-1020} z0={z} z1={z + 40} h0={0} h1={780} fill={INK} sw={0.4} />
      ))}
      <Box u0={-1100} u1={-780} z0={2400} z1={3700} h0={780} h1={830} fill="var(--peg-rail)" top="var(--kraft)" />
      <Box u0={-1000} u1={-860} z0={2900} z1={3040} h0={830} h1={1080} fill="var(--accent)" sw={0.7} />
      <Pendant u={0} z={700} drop={600} radius={150} />
      <Pendant u={0} z={3400} drop={600} radius={150} />
      <Pendant u={0} z={6100} drop={600} radius={150} />
      <LightPool prefix={prefix} corners={[P(-520, room.far), P(520, room.far), P(800, 4600), P(-800, 4600)]} />
    </>
  );
}

function Staircase({ prefix, room, spec }: { prefix: string; room: Room; spec: FloorSpec }) {
  const p = LOOK_PALETTE[spec.look];
  const carpet = `url(#${prefix}-${spec.look})`;
  const steps = 8;
  const going = 290;
  const rise = 170;
  const startZ = 1300;
  const u0 = 300;
  const u1 = 1650;
  const landingZ = startZ + steps * going;
  const nodes: ReactNode[] = [
    // Landing at the top of the flight, running back to the wall
    <Box key="landing" u0={u0} u1={room.half} z0={landingZ} z1={room.far} h0={0} h1={steps * rise} fill={carpet} top={carpet} side="var(--surface)" sw={0.9} />,
  ];
  for (let i = steps - 1; i >= 0; i--) {
    const z0 = startZ + i * going;
    const h1 = (i + 1) * rise;
    nodes.push(
      <g key={i}>
        <Box u0={u0} u1={u1} z0={z0} z1={landingZ} h0={0} h1={h1} fill={carpet} top={carpet} side="var(--surface)" sw={0.9} />
        {/* Shadow under each bullnose, so the risers read against the treads */}
        <polygon points={pts([P(u0, z0, h1 - 45), P(u1, z0, h1 - 45), P(u1, z0, h1 - 15), P(u0, z0, h1 - 15)])} fill={p.dark} opacity="0.4" />
        <line x1={P(u0 + 60, z0 + 4, h1 - rise + 8)[0]} y1={P(u0 + 60, z0 + 4, h1 - rise + 8)[1]} x2={P(u1 - 60, z0 + 4, h1 - rise + 8)[0]} y2={P(u1 - 60, z0 + 4, h1 - rise + 8)[1]} stroke="var(--ochre)" strokeWidth="1.1" />
      </g>,
    );
  }
  const railStart = P(u0, startZ, 1150);
  const railEnd = P(u0, landingZ, steps * rise + 900);
  return (
    <>
      <BackWindow room={room} u0={-1500} u1={-300} h0={1250} h1={2450} cols={2} rows={2} />
      <polygon points={sideRect(-room.half, 1200, 2300, 1200, 1900)} fill="var(--peg-rail)" stroke={INK} strokeWidth="1" />
      <polygon points={sideRect(-room.half, 1280, 2220, 1280, 1820)} fill="#F6F1E7" />
      <LightPool prefix={prefix} corners={[P(-1500, room.far), P(-300, room.far), P(-100, 2400), P(-1600, 2400)]} />
      <Plant prefix={prefix} u={-1500} z={3900} />
      {nodes}
      {/* Balusters, handrail and newel post */}
      <g stroke={INK} strokeWidth="0.9">
        {Array.from({ length: steps }, (_, i) => {
          const z = startZ + i * going + going / 2;
          const h = (i + 1) * rise;
          const [x, y0] = P(u0, z, h);
          const [, y1] = P(u0, z, h + 900 + rise / 2);
          return <line key={i} x1={x} y1={y0} x2={x} y2={y1} />;
        })}
      </g>
      <line x1={railStart[0]} y1={railStart[1]} x2={railEnd[0]} y2={railEnd[1]} stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1={railStart[0]} y1={railStart[1] - 1} x2={railEnd[0]} y2={railEnd[1] - 1} stroke="var(--peg-rail)" strokeWidth="1" strokeLinecap="round" />
      <Shadow prefix={prefix} u0={220} u1={380} z0={1200} z1={1360} />
      <Box u0={220} u1={380} z0={1200} z1={1360} h0={0} h1={1150} fill="var(--kraft)" />
      <Box u0={200} u1={400} z0={1180} z1={1380} h0={1150} h1={1220} fill="var(--ochre)" />
    </>
  );
}

/* ------------------------------------------------------------------------------------------ */
/* Public component                                                                             */
/* ------------------------------------------------------------------------------------------ */

/**
 * A finished room drawn in perspective with its floor laid board by board at the floor's real
 * size. `boardWidthMm` and `boardLengthMm` come from the floor in `content/floors.ts`; when they
 * are missing (random-length or mixed-width timber) the boards vary as they would on site.
 */
export function RoomDrawingArt({
  roomType,
  look,
  layPattern,
  idPrefix,
  title,
  boardWidthMm,
  boardLengthMm,
}: {
  roomType: RoomType;
  look: FloorLook;
  layPattern: LayPattern;
  idPrefix: string;
  title: string;
  boardWidthMm?: number;
  boardLengthMm?: number;
}) {
  const prefix = `rm-${idPrefix}`;
  const palette = LOOK_PALETTE[look];
  const name = title.toLowerCase();
  const isStairs = name.includes('stair');
  const isStudio = name.includes('studio');
  const room = isStairs ? STAIRWELL : roomType === 'hall-stairs' ? HALLWAY : ROOM;
  const spec: FloorSpec = { look, layPattern, widthMm: boardWidthMm, lengthMm: boardLengthMm };
  // Seed from the room and floor rather than the id prefix, so the same room looks the same everywhere.
  const rand = seeded(`${title}|${look}|${layPattern}`);
  const floorClip = pts([P(-room.half, room.near), P(room.half, room.near), P(room.half, room.far), P(-room.half, room.far)]);

  let furnishings: ReactNode;
  if (isStairs) furnishings = <Staircase prefix={prefix} room={room} spec={spec} />;
  else if (roomType === 'hall-stairs') furnishings = <Hallway prefix={prefix} room={room} />;
  else if (roomType === 'kitchen') furnishings = <Kitchen prefix={prefix} room={room} />;
  else if (roomType === 'bedroom') furnishings = <Bedroom prefix={prefix} room={room} />;
  else if (roomType === 'wet') furnishings = <WetArea prefix={prefix} room={room} />;
  else if (isStudio) furnishings = <Studio prefix={prefix} room={room} />;
  else furnishings = <Living prefix={prefix} room={room} />;

  return (
    <svg
      viewBox="0 0 360 240"
      role="img"
      aria-label={`Drawing of ${title} showing ${palette.label}`}
      className="block h-auto w-full"
    >
      <FloorLookDefs prefix={prefix} />
      <defs>
        <clipPath id={`${prefix}-frame`}>
          <rect width="360" height="240" />
        </clipPath>
        <clipPath id={`${prefix}-floor`}>
          <polygon points={floorClip} />
        </clipPath>
        <filter id={`${prefix}-soft`} x="-30%" y="-60%" width="160%" height="220%">
          <feGaussianBlur stdDeviation="2.4" />
        </filter>
        <linearGradient id={`${prefix}-leftwall`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#140E0A" stopOpacity="0.2" />
          <stop offset="1" stopColor="#140E0A" stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id={`${prefix}-rightwall`} x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#140E0A" stopOpacity="0.26" />
          <stop offset="1" stopColor="#140E0A" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id={`${prefix}-ceiling`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#140E0A" stopOpacity="0.12" />
          <stop offset="1" stopColor="#140E0A" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id={`${prefix}-day`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF3D6" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFF3D6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${prefix}-sheen`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.16" />
          <stop offset="0.45" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${prefix}-ao`} cx="0.5" cy="0.15" r="0.95">
          <stop offset="0.45" stopColor="#140E0A" stopOpacity="0" />
          <stop offset="1" stopColor="#140E0A" stopOpacity="0.32" />
        </radialGradient>
      </defs>

      <g clipPath={`url(#${prefix}-frame)`}>
        <Shell room={room} prefix={prefix} />
        <FloorSurface room={room} spec={spec} prefix={prefix} rand={rand} />
        <Ambient room={room} prefix={prefix} />
        <Trim room={room} />
        {furnishings}
      </g>
      <rect x="0.75" y="0.75" width="358.5" height="238.5" fill="none" stroke={INK} strokeWidth="1.5" />
    </svg>
  );
}
