import React, { useState } from 'react';
import { Snowflake, Play, Pause } from 'lucide-react';
import './WinterChristmasOverlay.css';

/**
 * Deterministic snowflake dataset across 3 depth tiers (42 flakes total).
 * Avoids runtime randomness so renders are pure and consistent.
 */
const SNOWFLAKES = [
  // Far tier: 16 small distant dots
  { id: 'f1', tier: 'far', left: 3, size: 3.5, opacity: 0.65, duration: 19, delay: -2, sway: 14, rotate: 0 },
  { id: 'f2', tier: 'far', left: 9, size: 4, opacity: 0.72, duration: 21, delay: -9, sway: -16, rotate: 0 },
  { id: 'f3', tier: 'far', left: 15, size: 3.5, opacity: 0.62, duration: 17.5, delay: -5, sway: 12, rotate: 0 },
  { id: 'f4', tier: 'far', left: 22, size: 4.5, opacity: 0.75, duration: 22, delay: -14, sway: -14, rotate: 0 },
  { id: 'f5', tier: 'far', left: 28, size: 3.8, opacity: 0.68, duration: 18.5, delay: -7, sway: 18, rotate: 0 },
  { id: 'f6', tier: 'far', left: 34, size: 4, opacity: 0.64, duration: 20, delay: -11, sway: -12, rotate: 0 },
  { id: 'f7', tier: 'far', left: 41, size: 3.5, opacity: 0.7, duration: 16.5, delay: -3, sway: 15, rotate: 0 },
  { id: 'f8', tier: 'far', left: 47, size: 4.4, opacity: 0.76, duration: 21.5, delay: -16, sway: -18, rotate: 0 },
  { id: 'f9', tier: 'far', left: 54, size: 3.6, opacity: 0.64, duration: 18, delay: -8, sway: 13, rotate: 0 },
  { id: 'f10', tier: 'far', left: 60, size: 4, opacity: 0.72, duration: 20.5, delay: -12, sway: -15, rotate: 0 },
  { id: 'f11', tier: 'far', left: 67, size: 3.8, opacity: 0.66, duration: 17, delay: -4, sway: 16, rotate: 0 },
  { id: 'f12', tier: 'far', left: 73, size: 4.2, opacity: 0.74, duration: 19.5, delay: -15, sway: -14, rotate: 0 },
  { id: 'f13', tier: 'far', left: 79, size: 3.5, opacity: 0.62, duration: 22.5, delay: -6, sway: 12, rotate: 0 },
  { id: 'f14', tier: 'far', left: 86, size: 4, opacity: 0.7, duration: 18.5, delay: -10, sway: -16, rotate: 0 },
  { id: 'f15', tier: 'far', left: 92, size: 3.8, opacity: 0.65, duration: 20, delay: -13, sway: 14, rotate: 0 },
  { id: 'f16', tier: 'far', left: 97, size: 4.2, opacity: 0.72, duration: 17.5, delay: -1, sway: -12, rotate: 0 },

  // Mid tier: 16 medium glowing flakes
  { id: 'm1', tier: 'mid', left: 5, size: 7, opacity: 0.8, duration: 13.5, delay: -4, sway: 24, rotate: 0 },
  { id: 'm2', tier: 'mid', left: 12, size: 8.5, opacity: 0.88, duration: 15, delay: -10, sway: -22, rotate: 0 },
  { id: 'm3', tier: 'mid', left: 18, size: 6.5, opacity: 0.78, duration: 12.5, delay: -2, sway: 20, rotate: 0 },
  { id: 'm4', tier: 'mid', left: 25, size: 9, opacity: 0.9, duration: 14.5, delay: -8, sway: -26, rotate: 0 },
  { id: 'm5', tier: 'mid', left: 31, size: 7, opacity: 0.82, duration: 13, delay: -12, sway: 22, rotate: 0 },
  { id: 'm6', tier: 'mid', left: 38, size: 8, opacity: 0.86, duration: 15.5, delay: -5, sway: -20, rotate: 0 },
  { id: 'm7', tier: 'mid', left: 44, size: 6.8, opacity: 0.78, duration: 12, delay: -9, sway: 25, rotate: 0 },
  { id: 'm8', tier: 'mid', left: 51, size: 8.6, opacity: 0.9, duration: 14, delay: -1, sway: -24, rotate: 0 },
  { id: 'm9', tier: 'mid', left: 57, size: 7.5, opacity: 0.84, duration: 13.5, delay: -7, sway: 21, rotate: 0 },
  { id: 'm10', tier: 'mid', left: 64, size: 8.2, opacity: 0.88, duration: 15.2, delay: -11, sway: -23, rotate: 0 },
  { id: 'm11', tier: 'mid', left: 70, size: 6.5, opacity: 0.78, duration: 12.8, delay: -3, sway: 26, rotate: 0 },
  { id: 'm12', tier: 'mid', left: 76, size: 8.8, opacity: 0.92, duration: 14.8, delay: -6, sway: -21, rotate: 0 },
  { id: 'm13', tier: 'mid', left: 83, size: 7.2, opacity: 0.82, duration: 13.2, delay: -13, sway: 22, rotate: 0 },
  { id: 'm14', tier: 'mid', left: 89, size: 8, opacity: 0.86, duration: 15.8, delay: -4, sway: -25, rotate: 0 },
  { id: 'm15', tier: 'mid', left: 94, size: 7.4, opacity: 0.82, duration: 12.6, delay: -9, sway: 19, rotate: 0 },
  { id: 'm16', tier: 'mid', left: 49, size: 7.8, opacity: 0.85, duration: 14.2, delay: -14, sway: -18, rotate: 0 },

  // Near tier: 10 foreground ❄ crystals
  { id: 'n1', tier: 'near', left: 7, size: 16, opacity: 0.9, duration: 10.5, delay: -3, sway: 32, rotate: 220 },
  { id: 'n2', tier: 'near', left: 17, size: 19, opacity: 0.95, duration: 9.5, delay: -7, sway: -30, rotate: -200 },
  { id: 'n3', tier: 'near', left: 27, size: 15, opacity: 0.88, duration: 11.2, delay: -1, sway: 28, rotate: 180 },
  { id: 'n4', tier: 'near', left: 37, size: 20, opacity: 0.96, duration: 9.2, delay: -5, sway: -34, rotate: -240 },
  { id: 'n5', tier: 'near', left: 46, size: 16, opacity: 0.92, duration: 10.8, delay: -8, sway: 30, rotate: 210 },
  { id: 'n6', tier: 'near', left: 56, size: 18, opacity: 0.94, duration: 10, delay: -2, sway: -28, rotate: -190 },
  { id: 'n7', tier: 'near', left: 66, size: 19, opacity: 0.95, duration: 9.6, delay: -6, sway: 34, rotate: 230 },
  { id: 'n8', tier: 'near', left: 75, size: 15, opacity: 0.88, duration: 11.4, delay: -4, sway: -32, rotate: -210 },
  { id: 'n9', tier: 'near', left: 85, size: 20, opacity: 0.96, duration: 9.4, delay: -9, sway: 29, rotate: 200 },
  { id: 'n10', tier: 'near', left: 93, size: 17, opacity: 0.9, duration: 10.6, delay: -5, sway: -26, rotate: -180 },
];

const BULB_PALETTE = [
  { fill: '#FDE047', halo: 'rgba(253, 224, 71, 0.75)' }, // Warm gold
  { fill: '#EF4444', halo: 'rgba(239, 68, 68, 0.72)' },  // Festive red
  { fill: '#10B981', halo: 'rgba(16, 185, 129, 0.72)' }, // Emerald green
  { fill: '#7DD3FC', halo: 'rgba(125, 211, 252, 0.78)' }, // Ice blue
];

/**
 * Compute deterministic bulb positions along 12 scalloped arcs across 1440px width.
 * Each arc spans 120px with a quadratic Bezier sag from y=4 to y=24 (midpoint y=14).
 */
const STRING_BULBS = Array.from({ length: 24 }, (_, index) => {
  const x = 30 + index * 60;
  // Position on the scalloped wire: odd/even alternating near trough and mid-slope
  const localT = ((x % 120) / 120);
  // Quadratic Bezier y(t) = (1-t)^2 * 4 + 2(1-t)t * 24 + t^2 * 4
  const y = (1 - localT) * (1 - localT) * 4 + 2 * (1 - localT) * localT * 24 + localT * localT * 4;
  const color = BULB_PALETTE[index % BULB_PALETTE.length];
  const duration = 3.6 + ((index * 7) % 15) * 0.1; // 3.6s - 5.0s gentle pulse
  const delay = -((index * 0.65) % 4.5);

  return {
    id: `bulb-${index}`,
    x,
    y,
    color,
    duration: duration.toFixed(1),
    delay: delay.toFixed(2),
  };
});

const SCALLOP_WIRE_PATH = Array.from({ length: 12 }, (_, idx) => {
  const startX = idx * 120;
  const ctrlX = startX + 60;
  const endX = startX + 120;
  return `${idx === 0 ? `M ${startX} 4` : ''} Q ${ctrlX} 24 ${endX} 4`;
}).join(' ');

export default function WinterChristmasOverlay() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <>
      {/* Christmas String Lights tucked cleanly right below the navbar (0px layout height) */}
      <div
        className="relative z-30 w-full h-0 overflow-visible pointer-events-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 46"
          preserveAspectRatio="xMidYMin slice"
          className="w-full h-[46px] block overflow-visible"
        >
          {/* Delicate scalloped wire */}
          <path
            d={SCALLOP_WIRE_PATH}
            fill="none"
            stroke="rgba(33, 29, 24, 0.36)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Softly pulsing bulbs */}
          {STRING_BULBS.map((bulb) => (
            <g key={bulb.id} transform={`translate(${bulb.x}, ${bulb.y})`}>
              {/* Ambient glow halo */}
              <circle
                cx="0"
                cy="10"
                r="10"
                fill={bulb.color.halo}
                className="festive-light-halo"
                style={{
                  '--bulb-duration': `${bulb.duration}s`,
                  '--bulb-delay': `${bulb.delay}s`,
                }}
              />
              {/* Socket cap */}
              <rect
                x="-2.2"
                y="0"
                width="4.4"
                height="4"
                rx="1"
                fill="#28231E"
              />
              {/* Teardrop bulb */}
              <path
                d="M -3.5 5.5 C -3.5 3.6 3.5 3.6 3.5 5.5 C 3.5 9 2.2 13 0 13.8 C -2.2 13 -3.5 9 -3.5 5.5 Z"
                fill={bulb.color.fill}
                className="festive-light-bulb"
                style={{
                  '--bulb-duration': `${bulb.duration}s`,
                  '--bulb-delay': `${bulb.delay}s`,
                }}
              />
            </g>
          ))}
        </svg>
      </div>

      {/* Full-viewport fixed snow & frost vignette overlay */}
      <div
        className="fixed inset-0 z-30 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        {/* Subtle ice-blue frost vignette along top & bottom edges */}
        <div className="festive-frost-vignette" />

        {/* 3-tier falling snow layer */}
        <div
          className="festive-snow-layer absolute inset-0"
          data-paused={isPaused ? 'true' : 'false'}
        >
          {SNOWFLAKES.map((flake) => (
            <span
              key={flake.id}
              className={`festive-snow-flake festive-snow-flake--${flake.tier}`}
              style={{
                '--flake-left': `${flake.left}%`,
                '--flake-size': `${flake.size}px`,
                '--flake-opacity': flake.opacity,
                '--flake-duration': `${flake.duration}s`,
                '--flake-delay': `${flake.delay}s`,
                '--sway-x': `${flake.sway}px`,
                '--fall-rotate': `${flake.rotate}deg`,
              }}
            >
              {flake.tier === 'near' ? '❄' : null}
            </span>
          ))}
        </div>
      </div>

      {/* Unobtrusive floating pill button in the bottom-right corner */}
      <button
        type="button"
        onClick={() => setIsPaused((prev) => !prev)}
        aria-label={isPaused ? 'Resume snow animation' : 'Pause snow animation'}
        className="fixed bottom-6 right-22 z-40 pointer-events-auto inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-full bg-[var(--color-ivory-light)]/90 backdrop-blur-md text-[var(--color-espresso)] border border-[rgba(52,43,112,0.18)] shadow-md hover:bg-[var(--color-ivory-light)] hover:shadow-lg transition-colors duration-200 text-xs font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-naman-indigo)] focus-visible:ring-offset-2"
      >
        <Snowflake className="w-3.5 h-3.5 text-[var(--color-naman-indigo)]" aria-hidden="true" />
        <span>{isPaused ? 'Resume snow' : 'Pause snow'}</span>
        {isPaused ? (
          <Play className="w-3 h-3 opacity-75" aria-hidden="true" />
        ) : (
          <Pause className="w-3 h-3 opacity-75" aria-hidden="true" />
        )}
      </button>
    </>
  );
}
