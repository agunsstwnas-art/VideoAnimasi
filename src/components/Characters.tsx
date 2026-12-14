import React from 'react';

/*
 * Tokoh 2D bergaya wajah bulat dan garis sederhana.
 * viewBox 0 0 400 760, kepala berpusat di (200,170).
 */

const INK = '#1d1414';
const SKIN = '#fbf4ea';
const SW = 7;

export type Face = {
  eyes?: 'dot' | 'wide' | 'closed' | 'smug';
  mouth?: 'flat' | 'smirk' | 'laugh' | 'shout' | 'o';
  brows?: 'none' | 'up' | 'down' | 'skeptic';
  laugh?: number; // 0..1 bukaan mulut tawa
  sweat?: number; // 0..1 posisi tetes keringat
  blush?: boolean;
};

const FaceShapes: React.FC<Face & { mustache?: boolean }> = ({
  eyes = 'dot', mouth = 'flat', brows = 'none', laugh = 0, sweat, blush, mustache,
}) => {
  const ey = 165;
  return (
    <g>
      {blush && (
        <>
          <ellipse cx={140} cy={205} rx={22} ry={12} fill="#f2a6a0" opacity={0.6} />
          <ellipse cx={260} cy={205} rx={22} ry={12} fill="#f2a6a0" opacity={0.6} />
        </>
      )}
      {/* mata */}
      {eyes === 'dot' && (
        <>
          <circle cx={160} cy={ey} r={9} fill={INK} />
          <circle cx={240} cy={ey} r={9} fill={INK} />
        </>
      )}
      {eyes === 'wide' && (
        <>
          <circle cx={158} cy={ey} r={26} fill="#fff" stroke={INK} strokeWidth={5} />
          <circle cx={242} cy={ey} r={26} fill="#fff" stroke={INK} strokeWidth={5} />
          <circle cx={160} cy={ey + 2} r={7} fill={INK} />
          <circle cx={240} cy={ey + 2} r={7} fill={INK} />
        </>
      )}
      {eyes === 'closed' && (
        <>
          <path d={`M138 ${ey + 4} Q160 ${ey - 16} 182 ${ey + 4}`} stroke={INK} strokeWidth={SW} fill="none" strokeLinecap="round" />
          <path d={`M218 ${ey + 4} Q240 ${ey - 16} 262 ${ey + 4}`} stroke={INK} strokeWidth={SW} fill="none" strokeLinecap="round" />
        </>
      )}
      {eyes === 'smug' && (
        <>
          <path d={`M142 ${ey} L180 ${ey}`} stroke={INK} strokeWidth={SW} strokeLinecap="round" />
          <circle cx={164} cy={ey + 6} r={7} fill={INK} />
          <path d={`M220 ${ey} L258 ${ey}`} stroke={INK} strokeWidth={SW} strokeLinecap="round" />
          <circle cx={242} cy={ey + 6} r={7} fill={INK} />
        </>
      )}
      {/* alis */}
      {brows === 'up' && (
        <>
          <path d="M132 112 Q158 96 182 108" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d="M218 108 Q242 96 268 112" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
        </>
      )}
      {brows === 'down' && (
        <>
          <path d="M136 132 L182 142" stroke={INK} strokeWidth={6} strokeLinecap="round" />
          <path d="M218 142 L264 132" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        </>
      )}
      {brows === 'skeptic' && (
        <>
          <path d="M136 140 L182 140" stroke={INK} strokeWidth={6} strokeLinecap="round" />
          <path d="M218 128 Q244 112 266 124" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
        </>
      )}
      {/* mulut */}
      {mouth === 'flat' && <path d="M180 232 L220 232" stroke={INK} strokeWidth={SW} strokeLinecap="round" />}
      {mouth === 'smirk' && <path d="M178 234 Q205 236 224 222" stroke={INK} strokeWidth={SW} fill="none" strokeLinecap="round" />}
      {mouth === 'o' && <ellipse cx={200} cy={236} rx={12} ry={16} fill={INK} />}
      {mouth === 'shout' && (
        <g>
          <path d="M160 214 Q200 206 240 214 Q236 278 200 282 Q164 278 160 214 Z" fill="#5a1a1a" stroke={INK} strokeWidth={6} />
          <path d="M176 264 Q200 252 224 264 Q212 278 200 278 Q188 278 176 264 Z" fill="#e0605a" />
        </g>
      )}
      {mouth === 'laugh' && (
        <g>
          <path
            d={`M158 214 Q200 ${214 - 4} 242 214 Q238 ${236 + 40 * laugh} 200 ${240 + 42 * laugh} Q162 ${236 + 40 * laugh} 158 214 Z`}
            fill="#5a1a1a" stroke={INK} strokeWidth={6}
          />
          <path d={`M166 218 L234 218 L230 226 L170 226 Z`} fill="#fff" />
          <ellipse cx={200} cy={232 + 34 * laugh} rx={22} ry={8 + 6 * laugh} fill="#e0605a" />
        </g>
      )}
      {mustache && (
        <g>
          <path d="M200 206 Q170 196 146 216 Q134 230 122 226 Q140 236 160 222 Q180 210 200 214 Z" fill={INK} />
          <path d="M200 206 Q230 196 254 216 Q266 230 278 226 Q260 236 240 222 Q220 210 200 214 Z" fill={INK} />
        </g>
      )}
      {sweat !== undefined && sweat > 0 && (
        <g transform={`translate(300 ${110 + sweat * 70})`} opacity={sweat < 0.9 ? 1 : (1 - sweat) * 10}>
          <path d="M0 0 Q-14 22 0 30 Q14 22 0 0 Z" fill="#9fd6ff" stroke={INK} strokeWidth={4} />
        </g>
      )}
    </g>
  );
};

type Common = { face?: Face; x: number; y: number; scale?: number; rotate?: number; bob?: number };

const Wrap: React.FC<Common & { children: React.ReactNode }> = ({ x, y, scale = 1, rotate = 0, bob = 0, children }) => (
  <g transform={`translate(${x} ${y + bob}) scale(${scale}) rotate(${rotate} 200 700) translate(-200 -700)`}>{children}</g>
);

const Head: React.FC<{ face?: Face; mustache?: boolean; tilt?: number; hair?: React.ReactNode }> = ({ face, mustache, tilt = 0, hair }) => (
  <g transform={`rotate(${tilt} 200 260)`}>
    <circle cx={200} cy={170} r={120} fill={SKIN} stroke={INK} strokeWidth={SW} />
    {hair}
    <FaceShapes {...face} mustache={mustache} />
  </g>
);

export const Emperor: React.FC<Common & { headTilt?: number }> = (p) => (
  <Wrap {...p}>
    {/* jubah ungu */}
    <path d="M110 300 Q200 270 290 300 L330 720 Q200 750 70 720 Z" fill="#4b2a6e" stroke={INK} strokeWidth={SW} />
    <path d="M200 290 L200 720" stroke="#2f1848" strokeWidth={8} />
    <path d="M150 300 Q200 380 250 300" fill="none" stroke="#e0b440" strokeWidth={14} />
    <rect x={92} y={470} width={216} height={34} rx={8} fill="#e0b440" stroke={INK} strokeWidth={5} />
    <circle cx={200} cy={487} r={22} fill="#b33a2e" stroke={INK} strokeWidth={5} />
    {/* lengan */}
    <path d="M110 310 Q70 420 96 520" fill="none" stroke="#4b2a6e" strokeWidth={46} strokeLinecap="round" />
    <path d="M290 310 Q330 420 304 520" fill="none" stroke="#4b2a6e" strokeWidth={46} strokeLinecap="round" />
    <circle cx={96} cy={528} r={20} fill={SKIN} stroke={INK} strokeWidth={5} />
    <circle cx={304} cy={528} r={20} fill={SKIN} stroke={INK} strokeWidth={5} />
    <g transform={`rotate(${p.headTilt ?? 0} 200 280)`}>
      <Head face={p.face} mustache />
      {/* penutup kepala datar */}
      <rect x={136} y={40} width={128} height={40} rx={8} fill="#2a1a2a" stroke={INK} strokeWidth={6} />
      <rect x={72} y={22} width={256} height={22} rx={6} fill="#2a1a2a" stroke={INK} strokeWidth={6} />
      {[90, 120, 150, 250, 280, 310].map((x) => (
        <g key={x}>
          <line x1={x} y1={44} x2={x} y2={74} stroke="#e0b440" strokeWidth={4} />
          <circle cx={x} cy={78} r={6} fill={x < 200 ? '#3fb0a0' : '#d64a3a'} />
        </g>
      ))}
      <rect x={180} y={50} width={40} height={20} rx={4} fill="#e0b440" />
    </g>
  </Wrap>
);

export const Inventor: React.FC<Common & { point?: number; holdBall?: boolean; headTilt?: number }> = (p) => {
  const pt = p.point ?? 0; // 0 = tangan di bawah, 1 = menunjuk
  const ax = 300 + 110 * pt, ay = 520 - 300 * pt;
  return (
    <Wrap {...p}>
      <path d="M110 300 Q200 272 290 300 L322 720 Q200 748 78 720 Z" fill="#2f5fa8" stroke={INK} strokeWidth={SW} />
      <path d="M200 296 L200 720" stroke="#234a86" strokeWidth={8} />
      <rect x={100} y={480} width={200} height={26} rx={6} fill="#1d3a6a" />
      <path d="M110 310 Q70 420 100 520" fill="none" stroke="#2f5fa8" strokeWidth={44} strokeLinecap="round" />
      <circle cx={100} cy={528} r={19} fill={SKIN} stroke={INK} strokeWidth={5} />
      <path d={`M290 310 Q${300 + 40 * (1 - pt)} ${400 - 120 * pt} ${ax} ${ay}`} fill="none" stroke="#2f5fa8" strokeWidth={44} strokeLinecap="round" />
      <circle cx={ax} cy={ay} r={19} fill={SKIN} stroke={INK} strokeWidth={5} />
      {pt > 0.5 && <path d={`M${ax} ${ay} l${26} ${-20}`} stroke={INK} strokeWidth={10} strokeLinecap="round" />}
      {p.holdBall && <circle cx={ax + 6} cy={ay - 26} r={24} fill="#b07a3c" stroke={INK} strokeWidth={5} />}
      <g transform={`rotate(${p.headTilt ?? 0} 200 280)`}>
        {/* sanggul */}
        <circle cx={200} cy={44} r={36} fill={INK} />
        <rect x={150} y={36} width={100} height={10} rx={4} fill="#e0b440" transform="rotate(-12 200 41)" />
        <Head face={p.face} hair={<path d="M86 140 Q92 60 200 52 Q308 60 314 140 Q290 84 200 80 Q110 84 86 140 Z" fill={INK} />} />
      </g>
      {/* selendang putih */}
      <path d="M124 300 Q200 340 276 300 L268 330 Q200 368 132 330 Z" fill="#f4f1ea" stroke={INK} strokeWidth={5} />
      <path d="M150 326 L138 430 L176 420 L182 340 Z" fill="#f4f1ea" stroke={INK} strokeWidth={5} />
    </Wrap>
  );
};

export const Guard: React.FC<Common> = (p) => (
  <Wrap {...p}>
    <path d="M112 300 Q200 276 288 300 L314 720 Q200 744 86 720 Z" fill="#7a2020" stroke={INK} strokeWidth={SW} />
    {[340, 390, 440].map((y) => (
      <path key={y} d={`M114 ${y} Q200 ${y + 26} 286 ${y}`} fill="none" stroke="#9aa0a8" strokeWidth={18} />
    ))}
    <rect x={104} y={480} width={192} height={24} rx={6} fill="#3a2a20" />
    <path d="M110 310 Q74 420 100 520" fill="none" stroke="#7a2020" strokeWidth={44} strokeLinecap="round" />
    <circle cx={100} cy={528} r={19} fill={SKIN} stroke={INK} strokeWidth={5} />
    <line x1={318} y1={120} x2={318} y2={740} stroke="#5a3a1e" strokeWidth={12} />
    <path d="M318 60 L338 120 L298 120 Z" fill="#b8bec6" stroke={INK} strokeWidth={5} />
    <path d="M290 310 Q320 420 318 500" fill="none" stroke="#7a2020" strokeWidth={44} strokeLinecap="round" />
    <circle cx={318} cy={508} r={19} fill={SKIN} stroke={INK} strokeWidth={5} />
    <Head face={p.face} />
    {/* helm */}
    <path d="M78 150 Q84 44 200 40 Q316 44 322 150 L300 150 Q290 76 200 74 Q110 76 100 150 Z" fill="#8e959e" stroke={INK} strokeWidth={6} />
    <rect x={88} y={112} width={224} height={16} rx={6} fill="#c79a2e" />
    <path d="M200 40 Q186 0 214 -14 Q222 14 206 40 Z" fill="#c62a2a" stroke={INK} strokeWidth={4} />
  </Wrap>
);
