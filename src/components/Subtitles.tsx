import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { lin } from './util';

export type Cue = { from: number; to: number; text: string; big?: boolean };

// Takarir: sans serif tebal putih, tepi hitam 6 px, 72 px, pusat ~70% tinggi.
export const Subtitles: React.FC<{ cues: Cue[] }> = ({ cues }) => {
  const f = useCurrentFrame();
  const cue = cues.find((c) => f >= c.from && f < c.to);
  if (!cue) return null;
  const pop = lin(f, cue.from, cue.from + 4, 0.85, 1);
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          top: 1344,
          left: 108, // sisa 10% kiri
          right: 173, // sisa 16% kanan
          transform: `translateY(-50%) scale(${pop})`,
          textAlign: 'center',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 800,
          fontSize: cue.big ? 120 : 72,
          lineHeight: 1.15,
          color: '#fff',
          WebkitTextStroke: '12px #000',
          paintOrder: 'stroke fill',
          letterSpacing: 0.5,
        }}
      >
        {cue.text}
      </div>
    </AbsoluteFill>
  );
};
