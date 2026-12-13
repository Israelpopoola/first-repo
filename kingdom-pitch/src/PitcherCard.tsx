import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {PitcherConfig} from './config';
import {easeInOutSine, frac, phase, wave} from './loop';
import {Slime} from './Slime';
import {Sneaker} from './Sneaker';

const FONT = '"Inter", "Helvetica Neue", Helvetica, Arial, sans-serif';
const INK = '#141A22';
const MUTED = '#6B7480';

/** Gentle float: every element gets its own phase so they drift independently. */
const float = (t: number, ampY: number, offset: number, ampX = 0) =>
  `translate(${ampX * wave(t, 1, offset + 0.25)}px, ${ampY * wave(t, 1, offset)}px)`;

/** Size the name so long names still fit the left column. */
const nameSize = (name: string) => Math.min(186, Math.floor(1180 / Math.max(name.length, 1)));

export const PitcherCard: React.FC<PitcherConfig> = (cfg) => {
  const frame = useCurrentFrame();
  const t = phase(frame);

  // ── Shoe hover: 2 bobs per loop, tilt slightly out of phase ──
  const bob = wave(t, 2, 0); // -1 (down) .. 1 (up)
  const rise = (bob + 1) / 2; // 0 low .. 1 high
  const shoeY = -26 * bob;
  const shoeRot = -3 + 2.4 * wave(t, 2, 0.15) + 0.6 * wave(t, 1, 0.4);
  const shoeX = 10 * wave(t, 1, 0.1);
  const shadowScale = 1.08 - 0.26 * rise;
  const shadowOpacity = 0.34 - 0.18 * rise;

  // ── Highlight sheen glides across once per loop; invisible at the wrap ──
  const p = frac(t, 1, 0.2);
  const sheenX = -40 + 180 * easeInOutSine(p);
  const sheenAlpha = Math.sin(Math.PI * p) ** 2;

  return (
    <AbsoluteFill style={{backgroundColor: '#F3F5F0', fontFamily: FONT, overflow: 'hidden'}}>
      {/* Background: warm off-white, soft teal tint + stage glow behind the shoe */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse 900px 640px at 1390px 520px, rgba(120,205,196,0.26), rgba(120,205,196,0) 70%),' +
            'radial-gradient(ellipse 1400px 900px at 300px 540px, rgba(255,248,236,0.9), rgba(255,248,236,0) 70%),' +
            'linear-gradient(160deg, #F6F5EF 0%, #EEF4F1 100%)',
        }}
      />

      {/* Slime (background layer, edges only) */}
      <Slime color={cfg.slime} />

      {/* Thin geometric accents drifting at their own phases */}
      <div style={{position: 'absolute', left: 1700, top: 300, transform: float(t, 14, 0.6, 8)}}>
        <div style={{width: 64, height: 64, borderRadius: 32, border: `2px solid ${cfg.accent}`, opacity: 0.35}} />
      </div>
      <div style={{position: 'absolute', left: 1080, top: 230, transform: float(t, 12, 0.15, 6)}}>
        <div style={{width: 14, height: 14, borderRadius: 7, background: cfg.gold, opacity: 0.85}} />
      </div>
      <div style={{position: 'absolute', left: 1610, top: 760, transform: float(t, 10, 0.85, 10)}}>
        <div style={{width: 10, height: 10, borderRadius: 5, background: cfg.accent, opacity: 0.6}} />
      </div>
      <div style={{position: 'absolute', left: 990, top: 690, transform: float(t, 16, 0.4, 6)}}>
        <svg width="28" height="28" viewBox="0 0 28 28">
          <path d="M14 3 V25 M3 14 H25" stroke={cfg.accent} strokeWidth="2" strokeLinecap="round" opacity="0.45" />
        </svg>
      </div>

      {/* Shoe ground shadow: shrinks + lightens as the shoe rises */}
      <div
        style={{
          position: 'absolute',
          left: 1390 - 290,
          top: 790,
          width: 580,
          height: 56,
          borderRadius: '50%',
          background: 'radial-gradient(closest-side, rgba(16,52,56,0.9), rgba(16,52,56,0))',
          opacity: shadowOpacity,
          transform: `translateX(${shoeX * 0.6}px) scale(${shadowScale}, ${shadowScale * 0.92})`,
          filter: 'blur(6px)',
        }}
      />

      {/* Shoe */}
      <div
        style={{
          position: 'absolute',
          left: 1390 - 380,
          top: 330,
          width: 760,
          height: 352,
          transform: `translate(${shoeX}px, ${shoeY}px) rotate(${shoeRot}deg)`,
          transformOrigin: '50% 70%',
          filter: 'drop-shadow(0 18px 24px rgba(12,60,62,0.16))',
        }}
      >
        <Sneaker upper={cfg.shoeUpper} gold={cfg.gold} />
      </div>

      {/* Text block */}
      <div style={{position: 'absolute', left: 168, top: 300, transform: float(t, 7, 0, 3)}}>
        {/* Eyebrow */}
        <div style={{display: 'flex', alignItems: 'center', gap: 22, transform: float(t, 2.5, 0.3)}}>
          <div style={{width: 56, height: 2, background: cfg.accent, borderRadius: 1}} />
          <div
            style={{
              color: cfg.accent,
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: '0.34em',
            }}
          >
            {cfg.eyebrow}
          </div>
        </div>

        {/* Name */}
        <div
          style={{
            marginTop: 18,
            marginLeft: -8,
            color: INK,
            fontSize: nameSize(cfg.name),
            fontWeight: 800,
            letterSpacing: '-0.045em',
            lineHeight: 1,
            transform: float(t, 3, 0.12),
          }}
        >
          {cfg.name}
        </div>

        {/* Idea with soft highlight sweep */}
        <div style={{marginTop: 34, transform: float(t, 3, 0.22)}}>
          <span
            style={{
              position: 'relative',
              display: 'inline-block',
              fontSize: 62,
              fontWeight: 650,
              letterSpacing: '-0.02em',
              color: INK,
              padding: '0 18px',
              marginLeft: -18,
            }}
          >
            <span
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: '44%',
                height: '50%',
                borderRadius: 12,
                background: `linear-gradient(90deg, ${cfg.accent}40, ${cfg.accent}2A 60%, ${cfg.accent}14)`,
                overflow: 'hidden',
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  left: `${sheenX}%`,
                  width: '32%',
                  background: `linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,${0.55 * sheenAlpha}), rgba(255,255,255,0))`,
                }}
              />
            </span>
            <span style={{position: 'relative'}}>{cfg.idea}</span>
          </span>
        </div>

        {/* Description */}
        <div
          style={{
            marginTop: 14,
            fontSize: 34,
            fontWeight: 400,
            color: MUTED,
            letterSpacing: '-0.005em',
            transform: float(t, 2.5, 0.32),
          }}
        >
          {cfg.description}
        </div>

        {/* Metadata row */}
        <div
          style={{
            marginTop: 46,
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            fontSize: 22,
            fontWeight: 600,
            letterSpacing: '0.22em',
            color: '#3B4450',
            transform: float(t, 2, 0.42),
          }}
        >
          <span>{cfg.region}</span>
          <span style={{width: 5, height: 5, borderRadius: 3, background: '#A7AEB6'}} />
          <span>
            ASK <span style={{color: cfg.gold, fontWeight: 700}}>{cfg.ask}</span>
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
