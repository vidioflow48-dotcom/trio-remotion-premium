import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {Nara, Raka, TrioExpression, TrioName, TrioPose, Zayn} from './TrioCharacters';

const FONT = 'Arial, Helvetica, sans-serif';
const INK = '#241A2E';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const easeOut = {...clamp, easing: Easing.out(Easing.cubic)};
const easeInOut = {...clamp, easing: Easing.inOut(Easing.cubic)};

// ---------- helper akting anti-kaku (skill 02) ----------
const blinkAt = (t: number, offset: number) => {
  const c = (t + offset) % 3.1;
  if (c > 0.16) return 0;
  return Math.sin((c / 0.16) * Math.PI);
};
const mouthAt = (t: number, speaking: boolean, phase: number) =>
  speaking ? 0.35 + 0.65 * Math.abs(Math.sin(t * 17 + phase)) : 0;

type ActProps = {
  name: TrioName;
  x: number;
  y: number;
  scale: number;
  t: number;
  frame: number;
  speaking?: boolean;
  pose?: TrioPose;
  expr?: TrioExpression;
  view?: 'front' | 'side';
  mood?: 'semangat' | 'sedih' | 'lucu' | 'tenang' | 'lari' | 'lambai' | 'tunjuk';
  look?: number;
  jumpAt?: number; // detik lokal mulai lompat
};

const Act: React.FC<ActProps> = ({
  name, x, y, scale, t, frame, speaking = false, pose = 'idle', expr = 'happy',
  view = 'front', mood = 'tenang', look = 0, jumpAt,
}) => {
  const phase = name === 'raka' ? 0 : name === 'nara' ? 2.1 : 4.2;
  const run = pose === 'run';
  const walk = pose === 'walk';
  // idle breathing + bob bicara
  let bob = Math.sin(t * 3.4 + phase) * 5;
  if (speaking && !run) bob -= Math.abs(Math.sin(t * 7.5 + phase)) * 13;
  if (mood === 'lucu') bob -= Math.abs(Math.sin(t * 6 + phase)) * 10;
  // lompat: anticipation squash -> parabola -> landing squash
  let squash = 1 + Math.sin(t * 3.4 + phase) * 0.012;
  let jumpBob = 0;
  if (jumpAt !== undefined) {
    const lt = t - jumpAt;
    if (lt >= -0.18 && lt < 0) squash = 1 - 0.09 * Math.sin(((lt + 0.18) / 0.18) * Math.PI * 0.5);
    else if (lt >= 0 && lt < 0.62) {
      const p = lt / 0.62;
      jumpBob = -Math.sin(p * Math.PI) * 120;
      squash = 1 + Math.sin(p * Math.PI) * 0.05;
    } else if (lt >= 0.62 && lt < 0.95) {
      squash = 1 - 0.07 * Math.sin(((lt - 0.62) / 0.33) * Math.PI);
    }
  }
  if (run) squash = 1 + Math.sin(frame * 0.62 + phase) * 0.035;
  // lengan gestur
  let armAngle: number | undefined;
  let armAngleL: number | undefined;
  if (mood === 'semangat' && speaking) {
    armAngle = 145 + Math.sin(t * 9 + phase) * 26;
    armAngleL = -38 + Math.sin(t * 9 + phase + 1.4) * 18;
  } else if (mood === 'tunjuk' && speaking) {
    armAngle = 88 + Math.sin(t * 5 + phase) * 7;
    armAngleL = -24 + Math.sin(t * 4 + phase) * 8;
  } else if (mood === 'sedih') {
    armAngle = 12 + Math.sin(t * 2 + phase) * 4;
    armAngleL = -12 + Math.sin(t * 2 + phase) * 4;
  } else if (mood === 'lucu') {
    armAngle = 52 + Math.sin(t * 6.5 + phase) * 30;
    armAngleL = -52 + Math.cos(t * 6.5 + phase) * 30;
  } else if (mood === 'lambai') {
    armAngle = 158 + Math.sin(t * 10 + phase) * 30;
    armAngleL = -30 + Math.sin(t * 5 + phase) * 10;
  } else if (!run && !walk && pose === 'idle') {
    armAngle = (name === 'zayn' ? 34 : 26) + Math.sin(t * 3 + phase) * 9;
    armAngleL = -26 + Math.cos(t * 3 + phase) * 9;
    if (speaking) armAngle = 62 + Math.sin(t * 8 + phase) * 24;
  }
  const lean =
    mood === 'sedih' ? 6 + Math.sin(t * 1.8 + phase) * 1.5
    : mood === 'lucu' ? Math.sin(t * 6.5 + phase) * 5
    : speaking ? Math.sin(t * 4.5 + phase) * 2.4
    : Math.sin(t * 2.2 + phase) * 1.4;
  const headTilt =
    mood === 'sedih' ? 9
    : speaking ? Math.sin(t * 5 + phase) * 4.5
    : look * 5 + Math.sin(t * 2.6 + phase) * 2;
  const sway = run ? Math.sin(frame * 0.62 + phase - 0.9) * 5 : Math.sin(t * 3 + phase - 0.8) * 2.2;
  const Comp = name === 'raka' ? Raka : name === 'nara' ? Nara : Zayn;
  return (
    <Comp
      x={x + (mood === 'lucu' ? Math.sin(t * 6.5 + phase) * 9 : 0)}
      y={y}
      scale={scale}
      view={view}
      pose={pose}
      expression={expr}
      walkPhase={frame * (run ? 0.62 : 0.4) + phase}
      bob={bob + jumpBob}
      armAngle={armAngle}
      armAngleL={armAngleL}
      lean={lean}
      blink={blinkAt(t, phase)}
      mouthOpen={mouthAt(t, speaking, phase)}
      squash={squash}
      headTilt={headTilt}
      look={look}
      sway={sway}
    />
  );
};

// ---------- latar per tempat (skill 05) ----------
const Clouds: React.FC<{frame: number; speed?: number; tint?: string}> = ({frame, speed = 0.7, tint = '#FFFFFF'}) => (
  <g fill={tint} opacity={0.95}>
    {[0, 1, 2].map((i) => {
      const cx = (((frame * speed + i * 470) % 1350) - 140);
      const cy = 165 + i * 135;
      return (
        <g key={i}>
          <ellipse cx={cx} cy={cy} rx={122} ry={48} />
          <ellipse cx={cx + 82} cy={cy + 13} rx={92} ry={40} />
          <ellipse cx={cx - 86} cy={cy + 15} rx={80} ry={36} />
        </g>
      );
    })}
  </g>
);

const Flags: React.FC<{y?: number; frame: number}> = ({y = 430, frame}) => (
  <g>
    <path d={`M0 ${y} Q540 ${y + 110} 1080 ${y}`} fill="none" stroke={INK} strokeWidth={5} />
    {Array.from({length: 12}).map((_, i) => {
      const x = 30 + i * 92;
      const yy = y + 8 + Math.sin((i / 11) * Math.PI) * 52 + Math.sin(frame * 0.18 + i * 1.3) * 5;
      const colors = ['#EB2D3C', '#FFC628', '#30DC82', '#4AA8FF', '#FF78C8'];
      return <path key={i} d={`M${x} ${yy} L${x + 62} ${yy + 4} L${x + 31} ${yy + 74} Z`} fill={colors[i % 5]} stroke={INK} strokeWidth={4} />;
    })}
  </g>
);

const Tree: React.FC<{x: number; y: number; s?: number; frame: number}> = ({x, y, s = 1, frame}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-18} y={-210} width={36} height={210} fill="#8A5A33" />
    <g transform={`rotate(${Math.sin(frame * 0.05 + x) * 1.6} 0 -210)`}>
      <circle cx={0} cy={-270} r={105} fill="#3DBB5C" stroke="#2A8F45" strokeWidth={8} />
      <circle cx={-72} cy={-218} r={68} fill="#55CC72" />
      <circle cx={72} cy={-218} r={68} fill="#2FA84F" />
      <circle cx={-30} cy={-300} r={13} fill="#EB2D3C" />
      <circle cx={44} cy={-252} r={13} fill="#EB2D3C" />
    </g>
  </g>
);

const Track: React.FC<{frame: number; scrollSpeed?: number; top?: number; color?: string}> = ({
  frame, scrollSpeed = 0, top = 1170, color = '#E8734A',
}) => (
  <g>
    <rect y={top} width={1080} height={1920 - top} fill={color} />
    {[0.18, 0.42, 0.66, 0.9].map((f) => (
      <line key={f} x1={0} y1={top + (1920 - top) * f} x2={1080} y2={top + (1920 - top) * f}
        stroke="#FFFFFF" strokeWidth={9} opacity={0.9} />
    ))}
    {Array.from({length: 8}).map((_, i) => {
      const x = i * 220 - ((frame * scrollSpeed) % 220);
      return <rect key={i} x={x} y={top + (1920 - top) * 0.3} width={112} height={15} rx={7} fill="#FFFFFF" opacity={0.8} />;
    })}
  </g>
);

/** Tempat 1: gerbang start, low angle. */
const GateBg: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect width={1080} height={1920} fill="#7FD2FF" />
    <circle cx={150} cy={180} r={86} fill="#FFD93D" stroke="#F5A623" strokeWidth={10} />
    <Clouds frame={frame} />
    <rect y={900} width={1080} height={280} fill="#69D66F" />
    <Tree x={90} y={1030} s={0.9} frame={frame} />
    <Tree x={1000} y={1030} s={0.9} frame={frame} />
    {/* gerbang */}
    <rect x={70} y={520} width={64} height={760} rx={16} fill="#EB2D3C" stroke={INK} strokeWidth={8} />
    <rect x={946} y={520} width={64} height={760} rx={16} fill="#EB2D3C" stroke={INK} strokeWidth={8} />
    <rect x={40} y={420} width={1000} height={150} rx={40} fill="#FFC628" stroke={INK} strokeWidth={10} />
    <text x={540} y={522} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={92} fill={INK}>START</text>
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <rect key={i} x={150 + i * 140} y={446} width={70} height={34} fill={i % 2 ? '#FFFFFF' : INK} />
    ))}
    <Flags y={640} frame={frame} />
    <Track frame={frame} top={1180} />
    <Sign x={185} y={1130} text="GERBANG" bg="#2A8F45" s={0.82} />
    <rect x={470} y={1180} width={52} height={740} fill="#FFFFFF" opacity={0.75} />
  </g>
);

/** Tempat 2: lintasan lurus + tribun bendera. */
const StraightBg: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect width={1080} height={1920} fill="#AEE7FF" />
    <circle cx={930} cy={175} r={88} fill="#FFD93D" stroke="#F5A623" strokeWidth={10} />
    <Clouds frame={frame} speed={0.9} />
    {/* tribun */}
    <rect x={60} y={560} width={960} height={300} rx={24} fill="#4AA8FF" stroke={INK} strokeWidth={8} />
    {[0, 1, 2].map((r) =>
      Array.from({length: 14}).map((_, i) => (
        <g key={`${r}-${i}`}>
          <circle cx={120 + i * 64} cy={640 + r * 78 + Math.abs(Math.sin(frame * 0.22 + i + r * 2)) * -12}
            r={21} fill={['#FFC696', '#F0B27E', '#C68642'][i % 3]} stroke={INK} strokeWidth={3} />
          <rect x={120 + i * 64 - 22} y={662 + r * 78} width={44} height={30} rx={9}
            fill={['#EB2D3C', '#FFC628', '#30DC82', '#FF78C8', '#803ACD'][(i + r) % 5]} />
        </g>
      )),
    )}
    <rect x={60} y={520} width={960} height={52} rx={20} fill="#EB2D3C" stroke={INK} strokeWidth={7} />
    <rect y={900} width={1080} height={270} fill="#69D66F" />
    <Flags y={950} frame={frame} />
    <Sign x={540} y={905} text="TRIBUN" bg="#EB2D3C" s={0.9} />
    <Track frame={frame} top={1170} />
  </g>
);

/** Tempat 3: tikungan pohon + penonton, parallax lari. */
const CurveBg: React.FC<{frame: number; running: boolean}> = ({frame, running}) => {
  const far = running ? (frame * 6) % 420 : 0;
  const mid = running ? (frame * 13) % 380 : 0;
  return (
    <g>
      <rect width={1080} height={1920} fill="#8ED8FF" />
      <Clouds frame={frame} speed={running ? 2.2 : 0.7} />
      {[-1, 0, 1, 2, 3].map((i) => (
        <Tree key={i} x={i * 420 - far + 140} y={1010} s={0.72} frame={frame} />
      ))}
      <rect y={950} width={1080} height={230} fill="#57C95E" />
      {/* penonton di tepi */}
      {Array.from({length: 9}).map((_, i) => {
        const x = i * 150 - ((frame * (running ? 13 : 0)) % 150) + 40;
        const bounce = Math.abs(Math.sin(frame * 0.3 + i * 1.7)) * 16;
        return (
          <g key={i} transform={`translate(${x} ${1085 - bounce})`}>
            <circle cx={0} cy={-52} r={27} fill={['#FFC696', '#F0B27E', '#C68642'][i % 3]} stroke={INK} strokeWidth={4} />
            <rect x={-30} y={-26} width={60} height={62} rx={14}
              fill={['#EB2D3C', '#FFC628', '#30DC82', '#4AA8FF', '#FF78C8'][i % 5]} stroke={INK} strokeWidth={4} />
            <line x1={-30} y1={-8} x2={-58} y2={-52 - bounce} stroke={INK} strokeWidth={11} strokeLinecap="round" />
            <line x1={30} y1={-8} x2={58} y2={-52 - bounce} stroke={INK} strokeWidth={11} strokeLinecap="round" />
          </g>
        );
      })}
      <Track frame={frame} scrollSpeed={running ? 26 : 0} top={1180} color="#E0653F" />
      <Sign x={880} y={1090} text="TIKUNGAN" bg="#8A5A33" s={0.85} />
      {[-1, 0, 1, 2, 3, 4].map((i) => (
        <Tree key={`fg${i}`} x={i * 380 - mid + 60} y={1960} s={0.55} frame={frame} />
      ))}
    </g>
  );
};

/** Tempat 4: taman sore penutup/CTA. */
const ParkBg: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect width={1080} height={1920} fill="#FFB37A" />
    <rect width={1080} height={760} fill="#FFC98F" />
    <circle cx={540} cy={700} r={150} fill="#FF8C42" stroke="#E86A17" strokeWidth={10} />
    <Clouds frame={frame} speed={0.5} tint="#FFE3C2" />
    <rect y={980} width={1080} height={940} fill="#4FA653" />
    <path d="M330 1920 L500 1120 L590 1120 L790 1920 Z" fill="#E8C79A" />
    <Tree x={120} y={1250} s={1.25} frame={frame} />
    <Tree x={970} y={1250} s={1.25} frame={frame} />
    {Array.from({length: 26}).map((_, i) => (
      <circle key={i} cx={(i * 173) % 1080} cy={1250 + ((i * 211) % 560)} r={10}
        fill={['#FF78C8', '#FFC628', '#FFFFFF'][i % 3]} />
    ))}
    <Flags y={420} frame={frame} />
    <Sign x={540} y={1085} text="TAMAN" bg="#2A8F45" s={0.9} />
    <rect x={120} y={1500} width={250} height={34} rx={14} fill="#8A5A33" stroke={INK} strokeWidth={6} />
    <rect x={140} y={1534} width={30} height={90} fill="#6E4525" />
    <rect x={320} y={1534} width={30} height={90} fill="#6E4525" />
  </g>
);

const Shoe: React.FC<{x: number; y: number; s: number; rot?: number}> = ({x, y, s, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-150 60 L-150 -70 Q-150 -105 -112 -105 L-40 -105 Q-5 -105 25 -62 L95 -18 Q150 8 150 42 L150 60 Z"
      fill="#E12837" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <rect x={-158} y={52} width={316} height={42} rx={18} fill="#FFFFFF" stroke={INK} strokeWidth={9} />
    <path d="M-95 -78 L-55 -48 M-70 -88 L-30 -58 M-45 -92 L-8 -64" stroke="#FFFFFF" strokeWidth={13} strokeLinecap="round" />
    <path d="M62 8 L92 -22 L104 6 L132 -18 L126 34 L96 18 L78 42 L70 14 Z"
      fill="#FFE3B3" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <circle cx={98} cy={8} r={13} fill="#FFC696" stroke={INK} strokeWidth={5} />
  </g>
);

const Confetti: React.FC<{frame: number; startFrame: number}> = ({frame, startFrame}) => {
  const colors = ['#EB2D3C', '#FFC628', '#30DC82', '#4AA8FF', '#FF78C8', '#803ACD'];
  return (
    <g>
      {Array.from({length: 80}).map((_, i) => {
        const seed = (i * 137) % 1080;
        const y = ((frame - startFrame) * (5 + (i % 7)) + (i * 211) % 900) % 1500;
        const x = seed + Math.sin(frame / 9 + i) * 26;
        return <rect key={i} x={x} y={y} width={20} height={11} rx={3} fill={colors[i % 6]}
          transform={`rotate(${(frame * 6 + i * 40) % 360} ${x} ${y})`} />;
      })}
    </g>
  );
};

const Sign: React.FC<{x: number; y: number; text: string; bg?: string; fg?: string; s?: number}> = ({
  x, y, text, bg = '#8A5A33', fg = '#FFFFFF', s = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-14} y={30} width={28} height={150} fill="#6E4525" stroke={INK} strokeWidth={5} />
    <rect x={-Math.max(120, text.length * 30)} y={-58} width={Math.max(240, text.length * 60)}
      height={96} rx={20} fill={bg} stroke={INK} strokeWidth={8} />
    <text x={0} y={8} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={54} fill={fg}>{text}</text>
  </g>
);

/** Foreground lewat cepat di tepi frame = rasa kamera berjalan (parallax diorama). */
const Foreground: React.FC<{frame: number; speed?: number}> = ({frame, speed = 30}) => (
  <g opacity={0.92}>
    {[0, 1, 2].map((i) => {
      const x = ((i * 620 - frame * speed) % 1500) - 220;
      return (
        <g key={i} transform={`translate(${x} 0)`}>
          <rect x={-26} y={620} width={52} height={1300} rx={20} fill="#5E4630" opacity={0.85} />
          <circle cx={0} cy={560} r={190} fill="#2A7A3E" opacity={0.8} />
          <circle cx={-110} cy={680} r={120} fill="#35924B" opacity={0.75} />
        </g>
      );
    })}
  </g>
);

const Caption: React.FC<{text: string; pop: number}> = ({text, pop}) => (
  <g transform={`translate(540 285) scale(${pop})`}>
    <rect x={-Math.max(250, text.length * 27)} y={-92} width={Math.max(500, text.length * 54)}
      height={150} rx={75} fill="#FFFFFF" stroke={INK} strokeWidth={10} />
    <text x={0} y={24} textAnchor="middle" fontFamily={FONT} fontWeight={900}
      fontSize={text.length > 16 ? 74 : 88} fill={INK}>{text}</text>
  </g>
);

/**
 * TES 20 DETIK v2 — bukti perbaikan skill 02/03/05.
 * Segmen (audio dipotong dari Episode 1 v1):
 *  0.00-3.92  CU sepatu robek (hook)         audio 0-3.92
 *  3.92-6.68  CU wajah Zayn dialog           audio 3.92-6.68
 *  6.68-9.54  low angle gerbang start        audio 6.68-9.54
 *  9.54-12.38 lintasan+tribun, Nara tunjuk  audio 9.54-12.38
 * 12.38-15.98 tikungan side tracking lari    audio 53.30-56.90
 * 15.98-18.44 lari menghadap kamera          audio 59.30-61.76
 * 18.44-20.00 taman sore CTA lambai          audio 88.11-89.66 (+ekor)
 */
export const SepatuRobekTes20: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;

  // transisi halus antar segmen: flash putih + geser
  const cuts = [3.92, 6.68, 9.54, 12.38, 15.98, 18.44];
  const cutDist = Math.min(...cuts.map((c) => Math.abs(t - c)));
  const flash = cutDist < 0.14 ? (1 - cutDist / 0.14) * 0.55 : 0;

  let scene: React.ReactNode;
  let caption: string | null = null;
  let captionStart = 0;

  if (t < 3.92) {
    // 1) CLOSE-UP sepatu robek, push-in + shake kecil saat "robek!"
    const zoom = interpolate(t, [0, 3.92], [1.0, 1.22], easeInOut);
    const shake = t > 0.7 && t < 1.15 ? Math.sin(frame * 2.4) * 7 : 0;
    caption = 'Sepatuku robek!';
    captionStart = 0.15;
    scene = (
      <g transform={`translate(${540 + shake} 980) scale(${zoom}) translate(-540 -980)`}>
        <GateBg frame={frame} />
        <circle cx={540} cy={880} r={372} fill="#FFF3D6" stroke={INK} strokeWidth={13} />
        <Shoe x={540} y={885} s={2.0} rot={-7 + Math.sin(t * 9) * 3.5} />
        {t > 0.7 && t < 2.1 && (
          <g stroke="#FFC628" strokeWidth={13} strokeLinecap="round">
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const a = (i / 6) * Math.PI * 2 + 0.4;
              return <line key={i} x1={540 + Math.cos(a) * 395} y1={880 + Math.sin(a) * 395}
                x2={540 + Math.cos(a) * 455} y2={880 + Math.sin(a) * 455} />;
            })}
          </g>
        )}
        <Act name="raka" x={250} y={1745} scale={1.0} t={t} frame={frame}
          speaking={t >= 0.15 && t < 2.0} expr="surprised" mood="semangat" look={1} jumpAt={0.55} />
        <Act name="nara" x={845} y={1745} scale={0.94} t={t} frame={frame}
          speaking={t >= 2.1 && t < 3.92} expr="surprised" mood="tunjuk" look={-1} jumpAt={2.15} />
      </g>
    );
  } else if (t < 6.68) {
    // 2) CLOSE-UP wajah Zayn dialog (mulut + kedip terbaca), push-in pelan
    const lt = t - 3.92;
    const zoom = interpolate(lt, [0, 2.76], [1.55, 1.78], easeInOut);
    caption = 'Episode 1';
    captionStart = 4.1;
    scene = (
      <g>
        <GateBg frame={frame} />
        <g transform={`translate(540 1150) scale(${zoom}) translate(-540 -1150)`}>
          <Act name="nara" x={215} y={1760} scale={0.78} t={t} frame={frame} look={1} mood="tenang" />
          <Act name="raka" x={868} y={1760} scale={0.82} t={t} frame={frame} look={-1} expr="surprised" />
          <Act name="zayn" x={540} y={1830} scale={1.26} t={t} frame={frame}
            speaking={t >= 4.02 && t < 6.38} mood="lucu" look={0} jumpAt={5.6} />
        </g>
      </g>
    );
  } else if (t < 9.54) {
    // 3) LOW ANGLE gerbang start: karakter besar, jalan masuk + lompat semangat
    const lt = t - 6.68;
    const walkIn = interpolate(lt, [0, 1.1], [-340, 0], easeOut);
    const zoom = interpolate(lt, [0, 2.86], [1.14, 1.04], easeInOut);
    scene = (
      <g transform={`translate(540 1250) scale(${zoom}) translate(-540 -1250)`}>
        <GateBg frame={frame} />
        <g transform={`translate(${walkIn} 0)`}>
          <Act name="nara" x={252} y={1800} scale={0.97} t={t} frame={frame}
            pose={lt < 1.1 ? 'walk' : 'idle'} look={1} mood="semangat" jumpAt={1.7} />
          <Act name="zayn" x={832} y={1800} scale={0.97} t={t} frame={frame}
            pose={lt < 1.1 ? 'walk' : 'idle'} look={-1} mood="lucu" />
          <Act name="raka" x={543} y={1855} scale={1.13} t={t} frame={frame}
            pose={lt < 1.1 ? 'walk' : 'idle'} speaking={t >= 6.83 && t < 9.44}
            mood="semangat" jumpAt={1.25} />
        </g>
      </g>
    );
  } else if (t < 12.38) {
    // 4) LINTASAN + TRIBUN medium, Nara menunjuk garis start, kamera pan kanan
    const lt = t - 9.54;
    const pan = interpolate(lt, [0, 2.84], [46, -46], easeInOut);
    scene = (
      <g transform={`translate(${pan} 0)`}>
        <StraightBg frame={frame} />
        <Act name="zayn" x={818} y={1740} scale={0.9} t={t} frame={frame} look={-1} mood="lucu" jumpAt={1.9} />
        <Act name="raka" x={548} y={1775} scale={1.0} t={t} frame={frame} look={-1} mood="semangat" />
        <Act name="nara" x={268} y={1740} scale={0.93} t={t} frame={frame}
          speaking={t >= 9.64 && t < 12.28} mood="tunjuk" look={1} jumpAt={0.35} />
      </g>
    );
  } else if (t < 15.98) {
    // 5) TIKUNGAN pohon+penonton: SIDE TRACKING lari, parallax, debu, speed lines
    const lt = t - 12.38;
    const shakeY = Math.sin(frame * 1.15) * 4;
    caption = 'Ayo lari!';
    captionStart = 12.5;
    scene = (
      <g transform={`translate(0 ${shakeY})`}>
        <CurveBg frame={frame} running />
        {Array.from({length: 12}).map((_, i) => (
          <line key={i} x1={((i * 211 + frame * 34) % 1250) - 90} y1={640 + (i % 5) * 165}
            x2={((i * 211 + frame * 34) % 1250) + 60} y2={640 + (i % 5) * 165}
            stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.55} />
        ))}
        {Array.from({length: 16}).map((_, i) => {
          const x = 120 + ((i * 173 + frame * 21) % 840);
          const y = 1575 + (i % 4) * 68;
          return <ellipse key={i} cx={x} cy={y} rx={38} ry={16} fill="#F4C79B" opacity={0.7} />;
        })}
        <Foreground frame={frame} speed={34} />
        <Act name="nara" x={252} y={1510} scale={1.0} t={t} frame={frame}
          view="side" pose="run" mood="lari" />
        <Act name="zayn" x={818} y={1765} scale={1.04} t={t} frame={frame}
          view="side" pose="run" mood="lari" speaking={lt >= 2.5} />
        <Act name="raka" x={545} y={1645} scale={1.2} t={t} frame={frame}
          view="side" pose="run" mood="lari" expr="surprised" />
      </g>
    );
  } else if (t < 18.44) {
    // 6) LARI MENGHADAP KAMERA: karakter membesar, lintasan perspektif
    const lt = t - 15.98;
    const grow = interpolate(lt, [0, 2.46], [0.78, 1.24], easeInOut);
    const groundY = interpolate(lt, [0, 2.46], [1560, 1860], easeInOut);
    caption = 'Aku bisa!';
    captionStart = 16.1;
    scene = (
      <g>
        <rect width={1080} height={1920} fill="#8ED8FF" />
        <Clouds frame={frame} speed={1.6} />
        <rect y={880} width={1080} height={200} fill="#69D66F" />
        <Tree x={80} y={1020} s={0.95} frame={frame} />
        <Tree x={1010} y={1020} s={0.95} frame={frame} />
        <Flags y={560} frame={frame} />
        {/* lintasan perspektif */}
        <polygon points="390,1080 690,1080 1080,1920 0,1920" fill="#E8734A" />
        {[0, 1, 2].map((i) => {
          const p = ((lt * 1.6 + i / 3) % 1);
          const y = 1080 + p * p * 840;
          const w = 60 + p * 480;
          return <rect key={i} x={540 - w} y={y} width={w * 2} height={10 + p * 26} fill="#FFFFFF" opacity={0.85} />;
        })}
        <rect x={330} y={700} width={42} height={390} fill="#EB2D3C" stroke={INK} strokeWidth={6} />
        <rect x={708} y={700} width={42} height={390} fill="#EB2D3C" stroke={INK} strokeWidth={6} />
        <rect x={300} y={620} width={480} height={96} rx={28} fill="#FFC628" stroke={INK} strokeWidth={8} />
        <text x={540} y={688} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={62} fill={INK}>FINISH</text>
        <line x1={470} y1={1080} x2={250} y2={1920} stroke="#FFFFFF" strokeWidth={12} />
        <line x1={610} y1={1080} x2={830} y2={1920} stroke="#FFFFFF" strokeWidth={12} />
        <Act name="nara" x={540 - 300 * grow} y={groundY - 60} scale={0.92 * grow} t={t} frame={frame}
          pose="run" mood="lari" />
        <Act name="zayn" x={540 + 305 * grow} y={groundY - 60} scale={0.92 * grow} t={t} frame={frame}
          pose="run" mood="lari" />
        <Act name="raka" x={540} y={groundY} scale={1.12 * grow} t={t} frame={frame}
          pose="run" mood="lari" expr="surprised" speaking={lt >= 0.1 && lt < 2.3} />
      </g>
    );
  } else {
    // 7) TAMAN SORE CTA medium shot, lambai + confetti
    const lt = t - 18.44;
    const zoom = interpolate(lt, [0, 1.56], [1.1, 1.0], easeOut);
    caption = 'Like dan follow!';
    captionStart = 18.55;
    scene = (
      <g transform={`translate(540 1150) scale(${zoom}) translate(-540 -1150)`}>
        <ParkBg frame={frame} />
        <Act name="nara" x={262} y={1750} scale={0.93} t={t} frame={frame} mood="lambai" jumpAt={0.55} />
        <Act name="zayn" x={822} y={1750} scale={0.93} t={t} frame={frame} mood="lambai" jumpAt={0.8} />
        <Act name="raka" x={543} y={1785} scale={1.05} t={t} frame={frame}
          mood="lambai" speaking={lt >= 0.05 && lt < 1.5} jumpAt={0.3} />
        <Confetti frame={frame} startFrame={Math.floor(18.44 * 30)} />
      </g>
    );
  }

  const pop = caption
    ? interpolate(t - captionStart, [0, 0.16, 0.3], [0.55, 1.12, 1], {...clamp, easing: Easing.out(Easing.back(2))})
    : 1;

  // kamera virtual selalu bergerak: dolly napas + pan halus tanpa henti
  const driftScale = 1.035 + Math.sin(t * 0.9) * 0.016;
  const driftX = Math.sin(t * 0.55) * 17;
  const driftY = Math.cos(t * 0.7) * 11;
  // wipe menyusuri tempat: pohon foreground menyapu frame saat cut
  const wipeCut = cuts.find((c) => Math.abs(t - c) < 0.22);
  const wipeP = wipeCut !== undefined ? (t - (wipeCut - 0.22)) / 0.44 : -1;

  return (
    <AbsoluteFill style={{background: '#8ED8FF'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(${540 + driftX} ${1010 + driftY}) scale(${driftScale}) translate(-540 -1010)`}>
          {scene}
        </g>
        <rect width={1080} height={1920} fill="#FF9A3C" opacity={0.07} />
        {wipeP >= 0 && (
          <g transform={`translate(${-320 + wipeP * 1720} 0)`} opacity={0.96}>
            <rect x={-60} y={480} width={120} height={1440} rx={44} fill="#5E4630" />
            <circle cx={0} cy={430} r={330} fill="#2A7A3E" />
            <circle cx={-190} cy={620} r={210} fill="#35924B" />
            <circle cx={190} cy={620} r={210} fill="#2FA84F" />
          </g>
        )}
        {caption && <Caption text={caption} pop={pop} />}
        {flash > 0 && <rect width={1080} height={1920} fill="#FFFFFF" opacity={flash * 0.5} />}
      </svg>
    </AbsoluteFill>
  );
};
