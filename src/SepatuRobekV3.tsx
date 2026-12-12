import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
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

// ---------- v3: latar ilustrasi detail + kamera menyusuri ruang ----------
/** Panorama ilustrasi lebar; kamera pan/dolly melintasinya, tidak pernah diam. */
const Pano: React.FC<{
  src: string;
  panFrom: number; // 0..1 posisi horizontal awal
  panTo: number;
  lt: number;
  dur: number;
  zoomFrom?: number;
  zoomTo?: number;
  yShift?: number;
}> = ({src, panFrom, panTo, lt, dur, zoomFrom = 1, zoomTo = 1.08, yShift = 0}) => {
  const p = interpolate(lt, [0, dur], [0, 1], easeInOut);
  const zoom = zoomFrom + (zoomTo - zoomFrom) * p;
  const W = 3840 * zoom;
  const H = 1920 * zoom;
  const pan = panFrom + (panTo - panFrom) * p;
  const x = -(W - 1080) * pan;
  const y = -(H - 1920) / 2 + yShift * p;
  return (
    <Img
      src={staticFile(src)}
      style={{
        position: 'absolute', left: x, top: y, width: W, height: H,
        objectFit: 'cover',
      }}
    />
  );
};

/** Daun/tiang foreground blur lewat cepat = kedalaman diorama. */
const FgLeaves: React.FC<{frame: number; speed?: number; dark?: boolean}> = ({frame, speed = 26, dark = false}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
    <defs>
      <filter id="fgblur" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="14" />
      </filter>
    </defs>
    <g filter="url(#fgblur)" opacity={0.85}>
      {[0, 1, 2, 3].map((i) => {
        const x = (((i * 560 - frame * speed) % 1700) + 1700) % 1700 - 320;
        const top = i % 2 === 0;
        return (
          <g key={i} transform={`translate(${x} ${top ? -60 : 1980})`}>
            <ellipse cx={0} cy={0} rx={230} ry={130} fill={dark ? '#1E4A2A' : '#2E6B3C'} />
            <ellipse cx={150} cy={top ? 70 : -70} rx={170} ry={105} fill="#3E7D47" />
            <ellipse cx={-150} cy={top ? 60 : -60} rx={150} ry={95} fill="#265C33" />
          </g>
        );
      })}
    </g>
  </svg>
);

/** Cahaya sore menyatu: gradasi hangat + vignette + sinar matahari. */
const WarmGrade: React.FC<{t: number}> = ({t}) => (
  <div style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
    <div style={{
      position: 'absolute', inset: 0,
      background: `radial-gradient(ellipse 90% 55% at ${72 + Math.sin(t * 0.5) * 6}% 18%, rgba(255,190,90,0.34), rgba(255,140,60,0.10) 45%, rgba(60,20,60,0.16) 100%)`,
      mixBlendMode: 'overlay',
    }} />
    <div style={{
      position: 'absolute', inset: 0,
      background: 'linear-gradient(180deg, rgba(255,170,80,0.10) 0%, rgba(0,0,0,0) 35%, rgba(40,16,50,0.22) 100%)',
    }} />
  </div>
);

const ShoeBig: React.FC<{x: number; y: number; s: number; rot: number}> = ({x, y, s, rot}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={8} cy={108} rx={185} ry={30} fill="#3A1E10" opacity={0.35} />
    <path d="M-165 62 L-165 -78 Q-165 -118 -122 -118 L-44 -118 Q-4 -118 28 -68 L104 -20 Q165 8 165 44 L165 62 Z"
      fill="#D92332" stroke="#5E0F18" strokeWidth={9} strokeLinejoin="round" />
    <path d="M-165 -30 Q-60 -58 40 -34 L104 -20 Q165 8 165 44 L165 62 L-165 62 Z" fill="#B81424" opacity={0.55} />
    <rect x={-174} y={54} width={348} height={46} rx={20} fill="#FFF6EA" stroke="#5E0F18" strokeWidth={9} />
    <path d="M-104 -86 L-60 -52 M-76 -98 L-32 -64 M-48 -104 L-6 -70" stroke="#FFF6EA" strokeWidth={14} strokeLinecap="round" />
    <path d="M66 6 L100 -28 L112 4 L144 -22 L136 38 L102 20 L84 46 L74 14 Z"
      fill="#FFE0B0" stroke="#5E0F18" strokeWidth={7} strokeLinejoin="round" />
    <circle cx={106} cy={8} r={15} fill="#FFC696" stroke="#5E0F18" strokeWidth={5} />
    <path d="M-150 -100 Q-90 -132 -20 -124" stroke="#FF8A7A" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);

const Confetti3: React.FC<{frame: number; startFrame: number}> = ({frame, startFrame}) => {
  const colors = ['#EB2D3C', '#FFC628', '#30DC82', '#4AA8FF', '#FF78C8', '#FF9A3C'];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
      {Array.from({length: 90}).map((_, i) => {
        const seed = (i * 137) % 1080;
        const y = ((frame - startFrame) * (6 + (i % 7)) + (i * 211) % 900) % 1600;
        const x = seed + Math.sin(frame / 9 + i) * 30;
        return <rect key={i} x={x} y={y} width={22} height={12} rx={3} fill={colors[i % 6]}
          transform={`rotate(${(frame * 6 + i * 40) % 360} ${x} ${y})`} />;
      })}
    </svg>
  );
};

const Caption3: React.FC<{text: string; pop: number}> = ({text, pop}) => (
  <div style={{
    position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center',
    transform: `scale(${pop})`,
  }}>
    <div style={{
      fontFamily: FONT, fontWeight: 900, fontSize: text.length > 16 ? 76 : 92, color: '#FFF8EC',
      textShadow: '0 6px 0 #7A2E12, 0 12px 28px rgba(60,20,0,0.55), -3px 0 0 #7A2E12, 3px 0 0 #7A2E12, 0 -3px 0 #7A2E12',
      letterSpacing: 1, whiteSpace: 'nowrap',
    }}>{text}</div>
  </div>
);

const Chars: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
    {children}
  </svg>
);

/**
 * TES 20 DETIK v3 — latar ilustrasi detail hasil generate + kamera menyusuri ruang.
 * Audio sama dengan tes v2 (potongan Episode 1, percakapan anak 3 suara).
 *  0.00-3.92  hook CU sepatu, pan gerbang kampung
 *  3.92-6.68  CU Zayn, kamera geser menyusuri jalan
 *  6.68-9.54  trio jalan menghadap kamera, dolly masuk gerbang
 *  9.54-12.38 pan tribun tikungan, Nara menunjuk
 * 12.38-15.98 side tracking lari, panorama bergerak cepat + fg blur
 * 15.98-18.44 lari menghadap kamera ke gapura finish/toko sepatu
 * 18.44-20.00 CTA taman sore, confetti
 */
export const SepatuRobekTes20V3: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const cuts = [3.92, 6.68, 9.54, 12.38, 15.98, 18.44];
  let caption: string | null = null;
  let captionStart = 0;
  let scene: React.ReactNode;

  if (t < 3.92) {
    caption = 'Sepatuku robek!';
    captionStart = 0.15;
    const shake = t > 0.7 && t < 1.15 ? Math.sin(frame * 2.4) * 6 : 0;
    const shoeIn = interpolate(t, [0, 0.5], [0.4, 1], {...clamp, easing: Easing.out(Easing.back(1.6))});
    scene = (
      <>
        <Pano src="v3bg/bg-start.jpg" panFrom={0.62} panTo={0.34} lt={t} dur={3.92} zoomFrom={1.12} zoomTo={1.02} />
        <Chars>
          <circle cx={540 + shake} cy={820} r={360} fill="#FFF3D6" opacity={0.92} />
          <circle cx={540 + shake} cy={820} r={360} fill="none" stroke="#FFB03A" strokeWidth={14} opacity={0.9} />
          <ShoeBig x={540 + shake} y={825} s={1.85 * shoeIn} rot={-7 + Math.sin(t * 9) * 3.5} />
          <Act name="raka" x={235} y={1830} scale={1.22} t={t} frame={frame}
            speaking={t >= 0.15 && t < 2.0} expr="surprised" mood="semangat" look={1} jumpAt={0.55} />
          <Act name="nara" x={855} y={1830} scale={1.14} t={t} frame={frame}
            speaking={t >= 2.1 && t < 3.92} expr="surprised" mood="tunjuk" look={-1} jumpAt={2.15} />
        </Chars>
        <FgLeaves frame={frame} speed={16} />
      </>
    );
  } else if (t < 6.68) {
    const lt = t - 3.92;
    caption = 'Episode 1';
    captionStart = 4.1;
    scene = (
      <>
        <Pano src="v3bg/bg-start.jpg" panFrom={0.34} panTo={0.08} lt={lt} dur={2.76} zoomFrom={1.02} zoomTo={1.16} />
        <Chars>
          <Act name="nara" x={205} y={1850} scale={1.02} t={t} frame={frame} look={1} mood="tenang" />
          <Act name="raka" x={885} y={1850} scale={1.08} t={t} frame={frame} look={-1} expr="surprised" />
          <Act name="zayn" x={545} y={1905} scale={1.52} t={t} frame={frame}
            speaking={t >= 4.02 && t < 6.38} mood="lucu" look={0} jumpAt={5.6} />
        </Chars>
        <FgLeaves frame={frame} speed={20} />
      </>
    );
  } else if (t < 9.54) {
    const lt = t - 6.68;
    const grow = interpolate(lt, [0, 2.86], [0.86, 1.18], easeInOut);
    const groundY = interpolate(lt, [0, 2.86], [1620, 1880], easeInOut);
    scene = (
      <>
        <Pano src="v3bg/bg-start.jpg" panFrom={0.08} panTo={0.5} lt={lt} dur={2.86} zoomFrom={1.16} zoomTo={1.34} yShift={40} />
        <Chars>
          <Act name="nara" x={540 - 315 * grow} y={groundY - 50} scale={1.02 * grow} t={t} frame={frame}
            pose="walk" look={1} mood="semangat" jumpAt={1.7} />
          <Act name="zayn" x={540 + 320 * grow} y={groundY - 50} scale={1.02 * grow} t={t} frame={frame}
            pose="walk" look={-1} mood="lucu" />
          <Act name="raka" x={540} y={groundY} scale={1.18 * grow} t={t} frame={frame}
            pose="walk" speaking={t >= 6.83 && t < 9.44} mood="semangat" jumpAt={1.25} />
        </Chars>
        <FgLeaves frame={frame} speed={30} />
      </>
    );
  } else if (t < 12.38) {
    const lt = t - 9.54;
    scene = (
      <>
        <Pano src="v3bg/bg-track.jpg" panFrom={0.02} panTo={0.42} lt={lt} dur={2.84} zoomFrom={1.05} zoomTo={1.14} />
        <Chars>
          <Act name="zayn" x={835} y={1820} scale={1.08} t={t} frame={frame} look={-1} mood="lucu" jumpAt={1.9} />
          <Act name="raka" x={560} y={1860} scale={1.2} t={t} frame={frame} look={-1} mood="semangat" />
          <Act name="nara" x={255} y={1820} scale={1.12} t={t} frame={frame}
            speaking={t >= 9.64 && t < 12.28} mood="tunjuk" look={1} jumpAt={0.35} />
        </Chars>
        <FgLeaves frame={frame} speed={22} />
      </>
    );
  } else if (t < 15.98) {
    const lt = t - 12.38;
    caption = 'Ayo lari!';
    captionStart = 12.5;
    const shakeY = Math.sin(frame * 1.15) * 4;
    scene = (
      <>
        <Pano src="v3bg/bg-track.jpg" panFrom={0.42} panTo={0.98} lt={lt} dur={3.6} zoomFrom={1.14} zoomTo={1.22} yShift={30} />
        <div style={{position: 'absolute', inset: 0, transform: `translateY(${shakeY}px)`}}>
          <Chars>
            {Array.from({length: 14}).map((_, i) => (
              <line key={i} x1={((i * 211 + frame * 38) % 1300) - 110} y1={560 + (i % 6) * 180}
                x2={((i * 211 + frame * 38) % 1300) + 70} y2={560 + (i % 6) * 180}
                stroke="#FFE9C9" strokeWidth={9} strokeLinecap="round" opacity={0.5} />
            ))}
            {Array.from({length: 18}).map((_, i) => {
              const x = 80 + ((i * 173 + frame * 24) % 920);
              const y = 1580 + (i % 4) * 78;
              return <ellipse key={i} cx={x} cy={y} rx={44} ry={17} fill="#F7CD9E" opacity={0.65} />;
            })}
            <Act name="nara" x={240} y={1560} scale={1.12} t={t} frame={frame}
              view="side" pose="run" mood="lari" />
            <Act name="zayn" x={830} y={1830} scale={1.16} t={t} frame={frame}
              view="side" pose="run" mood="lari" speaking={lt >= 2.5} />
            <Act name="raka" x={545} y={1700} scale={1.34} t={t} frame={frame}
              view="side" pose="run" mood="lari" expr="surprised" />
          </Chars>
        </div>
        <FgLeaves frame={frame} speed={52} dark />
      </>
    );
  } else if (t < 18.44) {
    const lt = t - 15.98;
    caption = 'Aku bisa!';
    captionStart = 16.1;
    const grow = interpolate(lt, [0, 2.46], [0.8, 1.3], easeInOut);
    const groundY = interpolate(lt, [0, 2.46], [1580, 1890], easeInOut);
    scene = (
      <>
        <Pano src="v3bg/bg-finish.jpg" panFrom={0.72} panTo={0.44} lt={lt} dur={2.46} zoomFrom={1.0} zoomTo={1.26} yShift={50} />
        <Chars>
          <Act name="nara" x={540 - 315 * grow} y={groundY - 55} scale={1.0 * grow} t={t} frame={frame}
            pose="run" mood="lari" />
          <Act name="zayn" x={540 + 320 * grow} y={groundY - 55} scale={1.0 * grow} t={t} frame={frame}
            pose="run" mood="lari" />
          <Act name="raka" x={540} y={groundY} scale={1.2 * grow} t={t} frame={frame}
            pose="run" mood="lari" expr="surprised" speaking={lt >= 0.1 && lt < 2.3} />
        </Chars>
        <FgLeaves frame={frame} speed={40} />
      </>
    );
  } else {
    const lt = t - 18.44;
    caption = 'Like dan follow!';
    captionStart = 18.55;
    scene = (
      <>
        <Pano src="v3bg/bg-finish.jpg" panFrom={0.44} panTo={0.2} lt={lt} dur={1.56} zoomFrom={1.26} zoomTo={1.12} />
        <Chars>
          <Act name="nara" x={255} y={1830} scale={1.12} t={t} frame={frame} mood="lambai" jumpAt={0.55} />
          <Act name="zayn" x={830} y={1830} scale={1.12} t={t} frame={frame} mood="lambai" jumpAt={0.8} />
          <Act name="raka" x={545} y={1870} scale={1.26} t={t} frame={frame}
            mood="lambai" speaking={lt >= 0.05 && lt < 1.5} jumpAt={0.3} />
        </Chars>
        <Confetti3 frame={frame} startFrame={Math.floor(18.44 * 30)} />
        <FgLeaves frame={frame} speed={18} />
      </>
    );
  }

  const pop = caption
    ? interpolate(t - captionStart, [0, 0.16, 0.3], [0.55, 1.12, 1], {...clamp, easing: Easing.out(Easing.back(2))})
    : 1;
  // wipe daun menyapu saat ganti lokasi
  const wipeCut = cuts.find((c) => Math.abs(t - c) < 0.2);
  const wipeP = wipeCut !== undefined ? (t - (wipeCut - 0.2)) / 0.4 : -1;

  return (
    <AbsoluteFill style={{background: '#2A1A2E', overflow: 'hidden'}}>
      {scene}
      <WarmGrade t={t} />
      {wipeP >= 0 && (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
          <defs>
            <filter id="wipeblur" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="18" />
            </filter>
          </defs>
          <g filter="url(#wipeblur)" transform={`translate(${-420 + wipeP * 1920} 0)`} opacity={0.97}>
            <ellipse cx={0} cy={500} rx={360} ry={560} fill="#265C33" />
            <ellipse cx={0} cy={1400} rx={380} ry={600} fill="#1E4A2A" />
            <ellipse cx={-220} cy={960} rx={260} ry={520} fill="#2E6B3C" />
          </g>
        </svg>
      )}
      {caption && <Caption3 text={caption} pop={pop} />}
    </AbsoluteFill>
  );
};
