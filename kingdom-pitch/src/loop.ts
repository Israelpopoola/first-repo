import {DURATION} from './config';

/**
 * Every animated value in this project is a function of the loop phase.
 * Only integer harmonics of the 5s period are used, so frame N == frame 0
 * exactly and the loop has no seam.
 */
export const TAU = Math.PI * 2;

/** Loop progress 0..1 for a frame. */
// No modulo on purpose: the seam check (frame 150 vs 0) must prove the math itself is periodic.
export const phase = (frame: number) => frame / DURATION;

/** Sine wave with an integer number of cycles per loop. */
export const wave = (t: number, cycles: number, offset = 0) =>
  Math.sin(TAU * (t * cycles + offset));

/** 0..1 sawtooth with integer cycles per loop (only used with envelopes that vanish at the wrap). */
export const frac = (t: number, cycles: number, offset = 0) => {
  const v = t * cycles + offset;
  return v - Math.floor(v);
};

export const easeInOutSine = (x: number) => -(Math.cos(Math.PI * x) - 1) / 2;

export const smoothstep = (a: number, b: number, x: number) => {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};
