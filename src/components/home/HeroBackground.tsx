import React from 'react';

interface FloatingToken {
  label: string;
  className: string;
  variant: 'code' | 'accent' | 'frame';
}

const FLOATING_TOKENS: FloatingToken[] = [
  {
    label: 'backdrop-filter: blur(16px);',
    className: 'top-[10%] left-[4%] [animation:heroTokenFloatA_26s_ease-in-out_infinite]',
    variant: 'code',
  },
  {
    label: '{ }',
    className: 'top-[18%] left-[42%] text-base [animation:heroTokenFloatB_22s_ease-in-out_-4s_infinite]',
    variant: 'accent',
  },
  {
    label: '@keyframes',
    className: 'top-[12%] right-[14%] [animation:heroTokenFloatA_28s_ease-in-out_-8s_infinite]',
    variant: 'code',
  },
  {
    label: '<canvas />',
    className: 'bottom-[20%] left-[8%] [animation:heroTokenFloatB_24s_ease-in-out_-6s_infinite]',
    variant: 'accent',
  },
  {
    label: '16px',
    className: 'bottom-[14%] left-[38%] [animation:heroTokenFloatA_20s_ease-in-out_-11s_infinite]',
    variant: 'code',
  },
  {
    label: 'rgba(6, 182, 212, 0.2)',
    className: 'bottom-[16%] right-[8%] [animation:heroTokenFloatB_30s_ease-in-out_-14s_infinite]',
    variant: 'code',
  },
  {
    label: 'cubic-bezier(0.4, 0, 0.2, 1)',
    className: 'top-[48%] left-[26%] hidden md:block [animation:heroTokenFloatA_32s_ease-in-out_-9s_infinite]',
    variant: 'code',
  },
  {
    label: '+',
    className: 'top-[34%] left-[18%] text-sm [animation:heroTokenFloatB_19s_ease-in-out_-3s_infinite]',
    variant: 'accent',
  },
  {
    label: '',
    className: 'top-[62%] right-[46%] hidden lg:block h-7 w-7 rounded-md border border-dashed border-cyan-500/35 [animation:heroTokenFloatA_25s_ease-in-out_-7s_infinite]',
    variant: 'frame',
  },
];

/**
 * Subtle developer-studio background for the Hero section:
 * architectural dot grid + slow-drifting monospace CSS/Canvas tokens.
 */
export function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Faded architectural dot grid */}
      <div className="hero-blueprint-grid absolute inset-0" />

      {/* Slow-drifting code tokens & blueprint markers */}
      {FLOATING_TOKENS.map((token, idx) => {
        if (token.variant === 'frame') {
          return (
            <span
              key={idx}
              className={`hero-token-float absolute ${token.className}`}
            />
          );
        }

        const toneClass =
          token.variant === 'accent'
            ? 'text-cyan-500/40 font-bold'
            : 'forge-text opacity-[0.18] border border-[var(--app-card-border)] bg-[var(--app-card)] px-2 py-0.5 rounded';

        return (
          <span
            key={idx}
            className={`hero-token-float absolute font-mono text-[11px] tracking-tight whitespace-nowrap ${toneClass} ${token.className}`}
          >
            {token.label}
          </span>
        );
      })}
    </div>
  );
}

