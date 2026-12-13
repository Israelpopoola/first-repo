// ─────────────────────────────────────────────────────────────
//  PITCHER CONFIG — edit this object for each new pitcher.
//  (Or override at render time:  --props='{"name":"MIRIAM",...}')
// ─────────────────────────────────────────────────────────────
export const pitcherConfig = {
  eyebrow: 'KINGDOM PITCH',
  name: 'JOSHUA',
  idea: 'Kingdom Kicks',
  description: 'Sneaker cleaning & restoration',
  region: 'REGION 1',
  ask: '$600',

  // Colors
  accent: '#6A4BD8', // refined purple: eyebrow, rule, highlight sweep
  gold: '#C39A3A', // used sparingly: ask amount + shoe stripe
  slime: '#7CCB3F', // floating goo color (any hue works)
  shoeUpper: ['#3CCFC0', '#0F8E8C'] as [string, string], // gradient top → bottom
};

export type PitcherConfig = typeof pitcherConfig;

// Video spec
export const FPS = 30;
export const DURATION_SECONDS = 5;
export const DURATION = FPS * DURATION_SECONDS; // 150 frames
export const WIDTH = 1920;
export const HEIGHT = 1080;
