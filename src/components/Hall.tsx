import React from 'react';

/* Latar aula takhta 1080x1920, berlapis (jauh / tengah / dekat) untuk paralaks. */

const INK = '#1d1414';

export const HallBack: React.FC<{ shift?: number }> = ({ shift = 0 }) => (
  <g transform={`translate(${shift * 0.3} 0)`}>
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3a1412" />
        <stop offset="0.55" stopColor="#6e2420" />
        <stop offset="1" stopColor="#4a1714" />
      </linearGradient>
      <radialGradient id="glow" cx="0.5" cy="0.35" r="0.6">
        <stop offset="0" stopColor="#ffcf7a" stopOpacity="0.55" />
        <stop offset="1" stopColor="#ffcf7a" stopOpacity="0" />
      </radialGradient>
      <pattern id="lattice" width="60" height="60" patternUnits="userSpaceOnUse">
        <rect width="60" height="60" fill="#7a2a22" />
        <path d="M0 30 L30 0 L60 30 L30 60 Z" fill="none" stroke="#c48a3a" strokeWidth="3" opacity="0.5" />
      </pattern>
      <pattern id="floor" width="120" height="120" patternUnits="userSpaceOnUse">
        <rect width="120" height="120" fill="#3c1a16" />
        <rect width="60" height="60" fill="#47201a" />
        <rect x="60" y="60" width="60" height="60" fill="#47201a" />
      </pattern>
    </defs>
    <rect x={-200} y={0} width={1480} height={1920} fill="url(#wall)" />
    {/* jendela berkisi */}
    {[-60, 860].map((x) => (
      <g key={x}>
        <path d={`M${x} 760 L${x} 380 Q${x + 140} 230 ${x + 280} 380 L${x + 280} 760 Z`} fill="url(#lattice)" stroke="#c48a3a" strokeWidth={10} />
        <path d={`M${x} 760 L${x} 380 Q${x + 140} 230 ${x + 280} 380 L${x + 280} 760 Z`} fill="#ffd890" opacity={0.25} />
      </g>
    ))}
    {/* panji */}
    {[260, 740].map((x) => (
      <g key={x}>
        <rect x={x - 50} y={140} width={100} height={560} fill="#b3261e" stroke={INK} strokeWidth={6} />
        <path d={`M${x - 50} 700 L${x} 760 L${x + 50} 700 Z`} fill="#b3261e" stroke={INK} strokeWidth={6} />
        <circle cx={x} cy={330} r={34} fill="#e0b440" stroke={INK} strokeWidth={5} />
        <path d={`M${x - 18} 330 Q${x} 300 ${x + 18} 330 Q${x} 360 ${x - 18} 330`} fill="#b3261e" />
      </g>
    ))}
    <rect x={-200} y={0} width={1480} height={1920} fill="url(#glow)" />
  </g>
);

export const Throne: React.FC = () => (
  <g>
    {/* sandaran takhta */}
    <path d="M300 1240 L300 520 Q300 380 540 340 Q780 380 780 520 L780 1240 Z" fill="#c9952e" stroke={INK} strokeWidth={9} />
    <path d="M345 1200 L345 545 Q350 425 540 392 Q730 425 735 545 L735 1200 Z" fill="#a8241e" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 7 }).map((_, r) =>
      Array.from({ length: 5 }).map((__, c) => (
        <circle key={`${r}-${c}`} cx={390 + c * 75 + (r % 2) * 37} cy={520 + r * 95} r={8} fill="#6e1410" />
      )),
    )}
    <path d="M540 300 L575 360 L540 400 L505 360 Z" fill="#e0b440" stroke={INK} strokeWidth={6} />
    <circle cx={300} cy={520} r={26} fill="#e0b440" stroke={INK} strokeWidth={6} />
    <circle cx={780} cy={520} r={26} fill="#e0b440" stroke={INK} strokeWidth={6} />
  </g>
);

export const ThroneFront: React.FC = () => (
  <g>
    {/* dudukan dan lengan takhta */}
    <rect x={250} y={1170} width={580} height={90} rx={18} fill="#a8241e" stroke={INK} strokeWidth={8} />
    <rect x={220} y={1250} width={640} height={60} rx={10} fill="#c9952e" stroke={INK} strokeWidth={8} />
    <rect x={240} y={1300} width={600} height={240} fill="#8a6420" stroke={INK} strokeWidth={8} />
    <path d="M300 1360 L780 1360 M300 1440 L780 1440" stroke="#c9952e" strokeWidth={8} />
    {/* anak tangga dan karpet */}
    <path d="M120 1540 L960 1540 L1080 1640 L0 1640 Z" fill="#6a4a1a" stroke={INK} strokeWidth={6} />
    <path d="M-40 1640 L1120 1640 L1220 1920 L-140 1920 Z" fill="url(#floor)" />
    <path d="M380 1640 L700 1640 L820 1920 L260 1920 Z" fill="#a8241e" />
    <path d="M400 1640 L680 1640 M290 1900 L790 1900" stroke="#e0b440" strokeWidth={8} />
  </g>
);
