import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Jar3D, defaultJar, MODULE } from './components/Jar3D';
import { Emperor, Inventor, Guard } from './components/Characters';
import { HallBack, Throne, ThroneFront } from './components/Hall';
import { Subtitles, Cue } from './components/Subtitles';
import { ease, easeOut, easeIn, lin } from './components/util';

/*
 * Sampel 10 detik = frame 0000–0299 versi produksi.
 * S01 Pesan untuk Kaisar 0–150 | S02 Tawa pertama 150–222 | S03 Delapan pasang 222–300 (awal)
 */

const CUES: Cue[] = [
  { from: 2, to: 24, text: 'Dia menaruh' },
  { from: 24, to: 48, text: 'bola perunggu' },
  { from: 48, to: 70, text: 'di mulut naga.' },
  { from: 74, to: 102, text: 'Baginda,' },
  { from: 105, to: 136, text: 'kalau bolanya jatuh…' },
  { from: 139, to: 166, text: 'LARI!', big: true },
  { from: 176, to: 218, text: 'Seisi istana tertawa.' },
  { from: 226, to: 258, text: 'Delapan naga melingkari' },
  { from: 258, to: 300, text: 'guci raksasa itu.' },
];

const SvgStage: React.FC<{ children: React.ReactNode; zoom?: number; cx?: number; cy?: number; dx?: number; dy?: number }> = ({
  children, zoom = 1, cx = 540, cy = 960, dx = 0, dy = 0,
}) => (
  <AbsoluteFill>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <g transform={`translate(${cx + dx} ${cy + dy}) scale(${zoom}) translate(${-cx} ${-cy})`}>{children}</g>
    </svg>
  </AbsoluteFill>
);

// --- S01a: bola dipasang di mulut naga (3D, close-up) ---
const ShotPlace: React.FC = () => {
  const f = useCurrentFrame();
  const t = easeOut(f, 0, 40);
  const jar = defaultJar();
  jar.placing = f < 40 ? { index: 0, t } : undefined;
  jar.jaw[0] = f < 40 ? 0.45 : 0.45 - easeOut(f, 40, 46, 0, 0.37);
  const push = ease(f, 0, 70);
  return (
    <Jar3D
      state={jar}
      cam={{
        pos: [4.7 - 0.6 * push, MODULE.BALL_JAW_Y + 0.55 - 0.15 * push, 1.5 - 0.4 * push],
        target: [MODULE.FROG_R - 0.05, MODULE.BALL_JAW_Y + 0.08, 0],
        fov: 32,
      }}
    />
  );
};

// --- S01b: Kaisar di takhta ---
const ShotEmperor: React.FC = () => {
  const f = useCurrentFrame();
  const z = 1.0 + 0.06 * lin(f, 0, 35);
  return (
    <SvgStage zoom={z} cy={900}>
      <HallBack />
      <Throne />
      <Emperor x={540} y={1260} scale={1.55} face={{ eyes: 'smug', brows: 'skeptic', mouth: 'flat' }} />
      <ThroneFront />
    </SvgStage>
  );
};

// --- S01c: Penemu menunjuk ---
const ShotPoint: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <SvgStage zoom={1.0 + 0.04 * lin(f, 0, 13)}>
      <HallBack shift={-80} />
      <Inventor x={470} y={1900} scale={2.1} point={easeOut(f, 0, 8)} face={{ eyes: 'wide', brows: 'up', mouth: 'o' }} />
    </SvgStage>
  );
};

// --- S01d: bayangan bola jatuh ke katak (khayalan) ---
const ShotVision: React.FC = () => {
  const f = useCurrentFrame();
  const jar = defaultJar();
  jar.jaw[0] = 0.08 + easeOut(f, 0, 4, 0, 0.42);
  const t = easeIn(f, 3, 14);
  if (f >= 3 && f < 14) {
    jar.dragonBalls[0] = false;
    jar.falling = { index: 0, t };
  } else if (f >= 14) {
    jar.dragonBalls[0] = false;
    jar.frogBalls[0] = true;
  }
  const fade = lin(f, 0, 3) * lin(f, 15, 18, 1, 0);
  return (
    <AbsoluteFill>
      <Jar3D
        state={jar}
        cam={{ pos: [7.6, 1.8, 0.9], target: [MODULE.FROG_R, 1.6, 0], fov: 32 }}
      />
      {/* nuansa bayangan: biru pucat, vinyet lembut */}
      <AbsoluteFill style={{ background: '#8fb4ff', mixBlendMode: 'color', opacity: 0.75 }} />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, rgba(255,255,255,0) 45%, rgba(230,240,255,0.85) 100%)' }} />
      <AbsoluteFill style={{ background: '#fff', opacity: 0.35 * (1 - fade) }} />
    </AbsoluteFill>
  );
};

// --- S01e + S02a: "LARI!" lalu keringat ---
const ShotShout: React.FC = () => {
  const f = useCurrentFrame(); // 0 = frame 136
  const punch = f < 5 ? 1 : 1 + 0.18 * easeOut(f, 5, 9) - 0.06 * lin(f, 9, 14);
  const shake = f >= 5 && f < 16 ? Math.sin(f * 3.1) * 10 * (1 - (f - 5) / 11) : 0;
  const shouting = f < 16;
  const sweat = shouting ? 0 : lin(f, 16, 34);
  return (
    <SvgStage zoom={shouting ? punch * 1.0 : 1.12} cy={760} dx={shake}>
      <HallBack shift={-140} />
      <Inventor
        x={540}
        y={2080}
        scale={2.7}
        bob={shouting ? 0 : Math.sin(f * 2.2) * 3}
        face={
          shouting
            ? { eyes: 'wide', brows: 'down', mouth: f < 5 ? 'o' : 'shout' }
            : { eyes: 'wide', brows: 'up', mouth: 'o', sweat }
        }
      />
    </SvgStage>
  );
};

// --- S02b: Kaisar dan penjaga tertawa ---
const ShotLaugh: React.FC = () => {
  const f = useCurrentFrame(); // 0 = frame 172
  const k = easeOut(f, 0, 6);
  const hold = f >= 40;
  const bob = hold ? 0 : Math.abs(Math.sin(f * 0.55)) * -14 * k;
  const lean = 8 * k;
  const g1 = lin(f, 6, 10), g2 = lin(f, 9, 13);
  const laughFace = (amp: number, ph: number) => ({
    eyes: 'closed' as const,
    mouth: 'laugh' as const,
    laugh: hold ? 0.8 : 0.45 + 0.5 * Math.abs(Math.sin(f * 0.55 + ph)) * amp,
    blush: true,
  });
  return (
    <SvgStage zoom={1} cy={960}>
      <HallBack />
      <Throne />
      <Emperor x={540} y={1260} scale={1.45} rotate={lean} bob={bob} headTilt={-6 * k} face={k > 0.1 ? laughFace(1, 0) : { eyes: 'smug', brows: 'skeptic', mouth: 'flat' }} />
      <ThroneFront />
      <Guard x={165} y={1640} scale={0.95} rotate={-5 * g1} bob={hold ? 0 : Math.abs(Math.sin(f * 0.6 + 1)) * -10 * g1} face={g1 > 0 ? laughFace(1, 1) : { eyes: 'dot' }} />
      <Guard x={915} y={1640} scale={0.95} rotate={5 * g2} bob={hold ? 0 : Math.abs(Math.sin(f * 0.6 + 2)) * -10 * g2} face={g2 > 0 ? laughFace(1, 2) : { eyes: 'dot' }} />
    </SvgStage>
  );
};

// --- S03: kamera mengitari guci, lalu turun dari kepala naga ke katak ---
const ShotOrbit: React.FC = () => {
  const f = useCurrentFrame(); // 0 = frame 222
  const jar = defaultJar();
  const a = 1.25 - 1.05 * ease(f, 0, 44);
  const orbitPos: [number, number, number] = [Math.cos(a) * 11.5, 8.2, Math.sin(a) * 11.5];
  const orbitTgt: [number, number, number] = [0, 1.5, 0];
  const m = ease(f, 40, 62); // menuju kepala naga 0
  const d = ease(f, 56, 78); // turun ke katak
  const headPos: [number, number, number] = [5.0, MODULE.BALL_JAW_Y + 0.8, 1.9];
  const frogPos: [number, number, number] = [7.6, 1.8, 0.9];
  const headTgt: [number, number, number] = [MODULE.FROG_R, MODULE.BALL_JAW_Y, 0];
  const frogTgt: [number, number, number] = [MODULE.FROG_R, 1.35, 0];
  const mix = (p: number[], q: number[], t: number) => p.map((v, i) => v + (q[i] - v) * t) as [number, number, number];
  const pos = mix(mix(orbitPos, headPos, m), frogPos, d);
  const tgt = mix(mix(orbitTgt, headTgt, m), frogTgt, d);
  return <Jar3D state={jar} cam={{ pos, target: tgt, fov: 38 - 6 * m }} />;
};

export const Sample10: React.FC<{ subtitles: boolean }> = ({ subtitles }) => (
  <AbsoluteFill style={{ background: '#140808' }}>
    <Sequence from={0} durationInFrames={70} name="S01a pasang bola">
      <ShotPlace />
    </Sequence>
    <Sequence from={70} durationInFrames={35} name="S01b Kaisar">
      <ShotEmperor />
    </Sequence>
    <Sequence from={105} durationInFrames={13} name="S01c menunjuk">
      <ShotPoint />
    </Sequence>
    <Sequence from={118} durationInFrames={18} name="S01d bayangan">
      <ShotVision />
    </Sequence>
    <Sequence from={136} durationInFrames={36} name="S01e LARI / S02a keringat">
      <ShotShout />
    </Sequence>
    <Sequence from={172} durationInFrames={50} name="S02b tawa">
      <ShotLaugh />
    </Sequence>
    <Sequence from={222} durationInFrames={78} name="S03 delapan pasang">
      <ShotOrbit />
    </Sequence>
    {subtitles && <Subtitles cues={CUES} />}
  </AbsoluteFill>
);
