import React from 'react';
import {useCurrentFrame} from 'remotion';
import {HEIGHT, WIDTH} from './config';
import {frac, phase, smoothstep, wave} from './loop';

type Blob = {x: number; y: number; r: number};

/** A heavy mass that breathes and wobbles in place. */
const mass = (t: number, x: number, y: number, r: number, k: number, o: number): Blob => ({
  x: x + 18 * wave(t, k, o) + 8 * wave(t, k + 1, o + 0.3),
  y: y + 14 * wave(t, k, o + 0.25),
  r: r * (1 + 0.05 * wave(t, k + 1, o + 0.6)),
});

/** Two lobes that drift apart (necking into a strand) and flow back together. */
const pair = (
  t: number,
  x: number,
  y: number,
  angle: number,
  r: number,
  spread: number,
  k: number,
  o: number,
): Blob[] => {
  const d = spread * (0.5 + 0.5 * wave(t, k, o));
  const ax = Math.cos(angle);
  const ay = Math.sin(angle);
  return [
    {x: x - ax * d * 0.35, y: y - ay * d * 0.35, r: r * 1.15},
    {x: x + ax * d, y: y + ay * d, r: r * (0.85 + 0.1 * wave(t, k, o + 0.5))},
  ];
};

/**
 * A viscous drip: bulges out of a mass, stretches into a thinning strand,
 * snaps, and the droplet falls away shrinking to nothing. The sawtooth phase
 * is wrapped by envelopes that are zero at both ends, so it loops cleanly.
 */
const drip = (
  t: number,
  x: number,
  y0: number,
  len: number,
  rTip: number,
  dir: 1 | -1,
  cycles: number,
  o: number,
): Blob[] => {
  const p = frac(t, cycles, o);
  const fall = Math.pow(p, 2.3); // slow hang, then gravity takes over
  const tipY = y0 + dir * len * fall;
  const tipR = rTip * Math.sqrt(Math.sin(Math.PI * p)) * (1 - 0.35 * smoothstep(0.6, 1, p));
  const sway = 6 * Math.sin(Math.PI * 2 * p);
  const blobs: Blob[] = [{x: x + sway, y: tipY, r: tipR}];
  const strand = 1 - smoothstep(0.42, 0.66, p); // strand thins and snaps
  const n = 7;
  for (let i = 1; i < n; i++) {
    const f = i / n;
    const neck = Math.sin(Math.PI * Math.min(1, p * 3)); // strand only exists once it has length
    blobs.push({
      x: x + sway * f,
      y: y0 + (tipY - y0) * f,
      r: rTip * 0.62 * strand * neck * (1 - 0.45 * f),
    });
  }
  return blobs;
};

/** A bubble that buds off a puddle, floats a little way, and is reabsorbed. */
const bud = (
  t: number,
  x: number,
  y: number,
  dx: number,
  dy: number,
  r: number,
  k: number,
  o: number,
): Blob => {
  const s = 0.5 - 0.5 * Math.cos(Math.PI * 2 * (t * k + o)); // 0 → 1 → 0
  return {
    x: x + dx * s + 10 * wave(t, k * 2, o),
    y: y + dy * s,
    r: r * (0.75 + 0.25 * Math.sin(Math.PI * s)),
  };
};

const buildBlobs = (t: number): Blob[] => [
  // ── Top-left corner (stays above the eyebrow line) ───────────
  mass(t, -60, -70, 230, 1, 0),
  mass(t, 230, -120, 160, 1, 0.4),
  mass(t, -90, 230, 130, 1, 0.7),
  ...pair(t, 150, 60, 0.35, 48, 120, 1, 0.1),
  ...drip(t, 300, 20, 150, 30, 1, 1, 0.15),
  bud(t, 60, 120, 120, 70, 36, 1, 0.55),

  // ── Top-right corner (drips fall beside, not over, the shoe) ─
  mass(t, 1980, -60, 260, 1, 0.2),
  mass(t, 1720, -150, 190, 1, 0.65),
  mass(t, 2010, 300, 170, 1, 0.9),
  ...pair(t, 1640, 60, 2.6, 52, 130, 1, 0.35),
  ...drip(t, 1830, 150, 330, 40, 1, 1, 0.0),
  ...drip(t, 1600, 30, 170, 30, 1, 1, 0.55),
  bud(t, 1890, 380, -110, 80, 40, 1, 0.8),

  // ── Bottom-left corner (well below the metadata row) ─────────
  mass(t, -70, 1130, 230, 1, 0.5),
  mass(t, 250, 1190, 160, 1, 0.15),
  ...pair(t, 110, 1000, -0.6, 46, 120, 1, 0.75),
  bud(t, 330, 1060, 60, -90, 40, 1, 0.3),

  // ── Bottom-right corner ──────────────────────────────────────
  mass(t, 1990, 1120, 280, 1, 0.85),
  mass(t, 1680, 1200, 170, 1, 0.45),
  mass(t, 2030, 790, 130, 1, 0.1),
  ...pair(t, 1780, 960, -2.3, 54, 140, 1, 0.6),
  bud(t, 1560, 1080, -80, -80, 44, 1, 0.05),
  ...drip(t, 1930, 700, 200, 34, -1, 1, 0.4), // a blob that rises up the edge
].filter((b) => b.r > 0.5);

export const Slime: React.FC<{color: string}> = ({color}) => {
  const frame = useCurrentFrame();
  const t = phase(frame);
  const blobs = buildBlobs(t);

  return (
    <svg
      width={WIDTH}
      height={HEIGHT}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      style={{position: 'absolute', inset: 0}}
    >
      <defs>
        <filter
          id="goo"
          x="0"
          y="0"
          width={WIDTH}
          height={HEIGHT}
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          {/* Metaball field: blur the circles together, then threshold alpha */}
          <feGaussianBlur in="SourceGraphic" stdDeviation="16" result="blur" />
          <feColorMatrix
            in="blur"
            type="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11"
            result="goo"
          />
          {/* Height map for lighting */}
          <feGaussianBlur in="goo" stdDeviation="9" result="height" />
          {/* Body shading: soft diffuse so it reads as a thick, rounded liquid */}
          <feDiffuseLighting
            in="height"
            surfaceScale="6"
            diffuseConstant="1"
            lightingColor="#ffffff"
            result="diffuse"
          >
            <feDistantLight azimuth="235" elevation="55" />
          </feDiffuseLighting>
          <feComposite
            in="goo"
            in2="diffuse"
            operator="arithmetic"
            k1="0.75"
            k2="0.38"
            k3="0"
            k4="0"
            result="shaded"
          />
          {/* Glossy specular highlights */}
          <feSpecularLighting
            in="height"
            surfaceScale="7"
            specularConstant="1.25"
            specularExponent="32"
            lightingColor="#ffffff"
            result="spec"
          >
            <feDistantLight azimuth="235" elevation="50" />
          </feSpecularLighting>
          <feComposite in="spec" in2="goo" operator="in" result="specIn" />
          <feComposite
            in="shaded"
            in2="specIn"
            operator="arithmetic"
            k1="0"
            k2="1"
            k3="0.9"
            k4="0"
            result="lit"
          />
          <feComposite in="lit" in2="goo" operator="in" result="body" />
          {/* Soft contact shadow so the goo floats above the paper */}
          <feOffset in="goo" dx="0" dy="10" result="off" />
          <feGaussianBlur in="off" stdDeviation="14" result="offBlur" />
          <feFlood floodColor="#1d3b2c" floodOpacity="0.16" />
          <feComposite in2="offBlur" operator="in" result="shadow" />
          <feMerge>
            <feMergeNode in="shadow" />
            <feMergeNode in="body" />
          </feMerge>
        </filter>
      </defs>
      <g filter="url(#goo)">
        {blobs.map((b, i) => (
          <circle key={i} cx={b.x} cy={b.y} r={b.r} fill={color} />
        ))}
      </g>
    </svg>
  );
};
