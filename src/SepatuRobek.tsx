import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Nara, Raka, TrioExpression, TrioPose, Zayn} from './TrioCharacters';

const FONT = 'Arial, Helvetica, sans-serif';
const INK = '#241A2E';

// Timing dialog (detik) dari timing.json — suara percakapan anak v5.
const LINES: {id: string; who: string; start: number; end: number}[] = [
  {id: '00a', who: 'raka', start: 0.15, end: 2.003},
  {id: '00b', who: 'nara', start: 2.103, end: 3.918},
  {id: '00c', who: 'zayn', start: 4.018, end: 6.383},
  {id: '01', who: 'raka', start: 6.683, end: 9.443},
  {id: '01b', who: 'nara', start: 9.543, end: 12.276},
  {id: '02', who: 'nara', start: 12.376, end: 15.035},
  {id: '02b', who: 'raka', start: 15.135, end: 17.321},
  {id: '03', who: 'zayn', start: 17.421, end: 20.705},
  {id: '03b', who: 'nara', start: 20.805, end: 22.769},
  {id: '04', who: 'raka', start: 22.869, end: 25.586},
  {id: '05', who: 'raka', start: 25.686, end: 28.656},
  {id: '05b', who: 'nara', start: 28.756, end: 30.864},
  {id: '06', who: 'nara', start: 30.964, end: 33.518},
  {id: '06b', who: 'raka', start: 33.618, end: 35.681},
  {id: '07', who: 'nara', start: 35.781, end: 38.011},
  {id: '07b', who: 'zayn', start: 38.111, end: 40.948},
  {id: '08', who: 'zayn', start: 41.048, end: 43.968},
  {id: '08b', who: 'raka', start: 44.068, end: 46.653},
  {id: '08c', who: 'nara', start: 46.753, end: 49.504},
  {id: '09', who: 'raka', start: 49.604, end: 53.287},
  {id: '09b', who: 'zayn', start: 54.887, end: 56.875},
  {id: '10', who: 'nara', start: 56.975, end: 59.214},
  {id: '10b', who: 'raka', start: 59.314, end: 61.76},
  {id: '11', who: 'raka', start: 62.66, end: 65.051},
  {id: '11b', who: 'nara', start: 65.151, end: 67.481},
  {id: '12', who: 'raka', start: 67.581, end: 69.628},
  {id: '13', who: 'zayn', start: 69.728, end: 72.447},
  {id: '13b', who: 'raka', start: 72.547, end: 74.069},
  {id: '14', who: 'nara', start: 74.169, end: 76.935},
  {id: '14b', who: 'raka', start: 77.035, end: 79.097},
  {id: '15', who: 'zayn', start: 79.197, end: 81.32},
  {id: '15b', who: 'nara', start: 81.42, end: 83.562},
  {id: '16', who: 'raka', start: 83.662, end: 85.896},
  {id: '16b', who: 'zayn', start: 85.996, end: 87.76},
  {id: '17', who: 'raka', start: 88.11, end: 89.66},
  {id: '18', who: 'nara', start: 89.76, end: 91.515},
  {id: '19', who: 'zayn', start: 91.615, end: 93.963},
];

const TEXTS: Record<string, string> = {
  '00a': 'Sepatuku robek!',
  '00c': 'Episode 1',
  '04': 'Sepatuku robek!',
  '06': 'Bukan berarti kalah!',
  '08': 'Pakai hati aja!',
  '09': 'Tiga, dua, satu!',
  '11': 'Aku menang!',
  '13': 'Sepatu baru!',
  '14': 'Robek juga?!',
  '16': 'Saling menolong!',
  '17': 'Like dan follow!',
  '18': 'Besok Episode 2!',
};

const SAD = new Set(['04', '05', '06b']);
const SURPRISED = new Set(['00a', '00b', '13', '14', '14b']);

const Shoe: React.FC<{x: number; y: number; s: number; color: string; torn?: boolean; rot?: number}> = ({
  x, y, s, color, torn, rot = 0,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-150 60 L-150 -70 Q-150 -105 -112 -105 L-40 -105 Q-5 -105 25 -62 L95 -18 Q150 8 150 42 L150 60 Z"
      fill={color} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <rect x={-158} y={52} width={316} height={42} rx={18} fill="#FFFFFF" stroke={INK} strokeWidth={9} />
    <path d="M-95 -78 L-55 -48 M-70 -88 L-30 -58 M-45 -92 L-8 -64" stroke="#FFFFFF" strokeWidth={13} strokeLinecap="round" />
    {torn && (
      <g>
        <path d="M62 8 L92 -22 L104 6 L132 -18 L126 34 L96 18 L78 42 L70 14 Z"
          fill="#FFE3B3" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <circle cx={98} cy={8} r={13} fill="#FFC696" stroke={INK} strokeWidth={5} />
      </g>
    )}
  </g>
);

const Background: React.FC<{frame: number; run: boolean; finish: boolean}> = ({frame, run, finish}) => {
  const scroll = run ? (frame * 14) % 360 : (frame * 0.6) % 360;
  const cloudX = (frame * 0.7) % 1300;
  return (
    <g>
      <rect width={1080} height={1920} fill="#8ED8FF" />
      <rect y={0} width={1080} height={980} fill="#AEE7FF" />
      <circle cx={920} cy={190} r={92} fill="#FFD93D" stroke="#F5A623" strokeWidth={10} />
      {[0, 1, 2].map((i) => {
        const cx = ((cloudX + i * 460) % 1300) - 120;
        const cy = 170 + i * 130;
        return (
          <g key={i} fill="#FFFFFF" opacity={0.95}>
            <ellipse cx={cx} cy={cy} rx={120} ry={48} />
            <ellipse cx={cx + 80} cy={cy + 12} rx={90} ry={40} />
            <ellipse cx={cx - 85} cy={cy + 14} rx={80} ry={36} />
          </g>
        );
      })}
      {/* bendera segitiga */}
      <path d="M0 430 Q540 540 1080 430" fill="none" stroke={INK} strokeWidth={5} />
      {Array.from({length: 12}).map((_, i) => {
        const x = 30 + i * 92;
        const y = 438 + Math.sin((i / 11) * Math.PI) * 52;
        const colors = ['#EB2D3C', '#FFC628', '#30DC82', '#4AA8FF', '#FF78C8'];
        return <path key={i} d={`M${x} ${y} L${x + 62} ${y + 4} L${x + 31} ${y + 74} Z`} fill={colors[i % 5]} stroke={INK} strokeWidth={4} />;
      })}
      {/* pohon */}
      {[-1, 0, 1, 2, 3].map((i) => {
        const x = i * 360 - scroll + 120;
        return (
          <g key={i}>
            <rect x={x - 18} y={800} width={36} height={210} fill="#8A5A33" />
            <circle cx={x} cy={740} r={105} fill="#3DBB5C" stroke="#2A8F45" strokeWidth={8} />
            <circle cx={x - 70} cy={790} r={68} fill="#55CC72" />
            <circle cx={x + 72} cy={790} r={68} fill="#2FA84F" />
          </g>
        );
      })}
      <rect y={980} width={1080} height={190} fill="#69D66F" />
      {/* lintasan */}
      <rect y={1170} width={1080} height={750} fill="#E8734A" />
      {[1300, 1480, 1660, 1840].map((y) => (
        <line key={y} x1={0} y1={y} x2={1080} y2={y} stroke="#FFFFFF" strokeWidth={9} opacity={0.9} />
      ))}
      {Array.from({length: 8}).map((_, i) => {
        const x = i * 220 - (run ? (frame * 18) % 220 : 0);
        return <rect key={i} x={x} y={1388} width={110} height={14} rx={7} fill="#FFFFFF" opacity={0.75} />;
      })}
      <rect x={finish ? 700 : 120} y={1170} width={46} height={750} fill="#FFFFFF" opacity={0.55} />
    </g>
  );
};

const Confetti: React.FC<{frame: number; startFrame: number}> = ({frame, startFrame}) => {
  const colors = ['#EB2D3C', '#FFC628', '#30DC82', '#4AA8FF', '#FF78C8', '#803ACD'];
  return (
    <g>
      {Array.from({length: 90}).map((_, i) => {
        const seed = (i * 137) % 1080;
        const speed = 5 + (i % 7);
        const y = ((frame - startFrame) * speed + (i * 211) % 900) % 1500;
        const x = seed + Math.sin(frame / 9 + i) * 26;
        return (
          <rect key={i} x={x} y={y} width={20} height={11} rx={3} fill={colors[i % 6]}
            transform={`rotate(${(frame * 6 + i * 40) % 360} ${x} ${y})`} />
        );
      })}
    </g>
  );
};

export const SepatuRobek: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const line = LINES.find((l) => t >= l.start - 0.05 && t <= l.end + 0.1)
    || [...LINES].reverse().find((l) => t > l.end) || LINES[0];
  const id = line.id;
  const speaking = t >= line.start && t <= line.end;
  const runMode = t > 53.3 && t < 62.66;
  const finishMode = t >= 61.76 && t < 69.6;
  const hook = id.startsWith('00');
  const cta = ['17', '18', '19'].includes(id) || t > 93.96;
  const text = TEXTS[id];
  const textPop = speaking
    ? interpolate(t - line.start, [0, 0.16], [0.6, 1], {extrapolateRight: 'clamp'})
    : 1;

  const poseFor = (who: string): {pose: TrioPose; expr: TrioExpression} => {
    if (runMode) return {pose: 'run', expr: who === 'raka' ? 'surprised' : 'happy'};
    if (cta) return {pose: 'wave', expr: 'happy'};
    if (who === 'raka' && SAD.has(id)) return {pose: 'idle', expr: 'sad'};
    if (SURPRISED.has(id) && (who === line.who || id === '00b')) return {pose: 'jump', expr: 'surprised'};
    if (speaking && who === line.who) {
      if (['06', '07', '01b', '14', '03b'].includes(id)) return {pose: 'point', expr: 'happy'};
      if (['08', '07b', '03', '15', '15b'].includes(id)) return {pose: 'jump', expr: 'happy'};
      if (['11', '11b'].includes(id)) return {pose: 'jump', expr: 'happy'};
      return {pose: 'idle', expr: SAD.has(id) ? 'sad' : 'happy'};
    }
    if (['11', '11b', '16'].includes(id)) return {pose: 'jump', expr: 'happy'};
    return {pose: 'idle', expr: who === 'raka' && SAD.has(id) ? 'sad' : 'happy'};
  };

  const bobFor = (who: string, phase: number) => {
    if (runMode) return -Math.abs(Math.sin(frame * 0.55 + phase)) * 26;
    if (speaking && who === line.who) return -Math.abs(Math.sin(frame * 0.42 + phase)) * 20;
    return Math.sin(frame * 0.09 + phase) * 6;
  };

  const walkIn = interpolate(t, [6.68, 8.2], [-260, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const zoom = id === '00a' ? 1.12 : SAD.has(id) ? 1.05 : 1;

  return (
    <AbsoluteFill style={{background: '#8ED8FF'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(540 1080) scale(${zoom}) translate(-540 -1080)`}>
          <Background frame={frame} run={runMode} finish={finishMode || ['12', '13', '13b', '14', '14b', '15', '15b', '16', '16b'].includes(id)} />

          {id === '00a' ? (
            <g>
              <circle cx={540} cy={900} r={360} fill="#FFF3D6" stroke={INK} strokeWidth={12} />
              <Shoe x={540} y={900} s={1.9} color="#E12837" torn rot={-7 + Math.sin(frame * 0.5) * 3} />
              <Raka x={262} y={1700} scale={0.92} pose="jump" expression="surprised"
                bob={-Math.abs(Math.sin(frame * 0.45)) * 30} />
              <Nara x={850} y={1700} scale={0.84} pose="idle" expression="surprised" bob={bobFor('nara', 2)} />
            </g>
          ) : runMode ? (
            <g>
              {/* debu langkah */}
              {Array.from({length: 14}).map((_, i) => {
                const x = 180 + ((i * 173 + frame * 16) % 760);
                const y = 1560 + (i % 4) * 62;
                return <ellipse key={i} cx={x} cy={y} rx={34} ry={15} fill="#F4C79B" opacity={0.65} />;
              })}
              <Nara x={250} y={1500} scale={0.98} view="side" pose="run" expression="happy"
                walkPhase={frame * 0.55} bob={bobFor('nara', 2)} />
              <Zayn x={810} y={1750} scale={1.02} view="side" pose="run" expression="happy"
                walkPhase={frame * 0.55 + 2.4} bob={bobFor('zayn', 4)} />
              <Raka x={540} y={1630} scale={1.18} view="side" pose="run" expression="surprised"
                walkPhase={frame * 0.58} bob={bobFor('raka', 0)} />
            </g>
          ) : (
            <g>
              <g transform={`translate(${id === '01' ? walkIn : 0} 0)`}>
                <Nara x={252} y={1710} scale={1.08} {...poseFor('nara')}
                  walkPhase={frame * 0.42} bob={bobFor('nara', 2)}
                  lean={id === '05b' || id === '06' ? 5 : 0} />
                <Zayn x={832} y={1710} scale={1.08} {...poseFor('zayn')}
                  walkPhase={frame * 0.42 + 2} bob={bobFor('zayn', 4)} />
                <Raka x={543} y={1745} scale={1.22} {...poseFor('raka')}
                  walkPhase={frame * 0.42 + 1} bob={bobFor('raka', 0)}
                  lean={SAD.has(id) ? 7 : 0} />
              </g>
              {/* insert sepatu robek Raka */}
              {['04', '05'].includes(id) && (
                <g>
                  <circle cx={855} cy={760} r={185} fill="#FFF3D6" stroke={INK} strokeWidth={10} />
                  <Shoe x={855} y={765} s={0.95} color="#E12837" torn rot={-6} />
                </g>
              )}
              {/* hadiah sepatu baru */}
              {['12', '13', '13b'].includes(id) && (
                <g>
                  <rect x={690} y={1585} width={300} height={150} rx={18} fill="#FFC628" stroke={INK} strokeWidth={9} />
                  <rect x={675} y={1552} width={330} height={52} rx={16} fill="#EB2D3C" stroke={INK} strokeWidth={9} />
                  <Shoe x={840} y={1485} s={0.78} color="#24202E" rot={-5 + Math.sin(frame * 0.3) * 3} />
                </g>
              )}
              {/* insert sepatu robek Zayn */}
              {['14', '14b'].includes(id) && (
                <g>
                  <circle cx={855} cy={740} r={190} fill="#EFFFF4" stroke={INK} strokeWidth={10} />
                  <Shoe x={855} y={745} s={0.98} color="#24202E" torn rot={-6} />
                </g>
              )}
            </g>
          )}

          {finishMode && <Confetti frame={frame} startFrame={Math.floor(61.76 * 30)} />}
          {cta && <Confetti frame={frame} startFrame={Math.floor(88.1 * 30)} />}
        </g>

        {text && (
          <g transform={`translate(540 300) scale(${textPop})`}>
            <rect x={-Math.max(250, text.length * 27)} y={-92} width={Math.max(500, text.length * 54)} height={150} rx={75} fill="#FFFFFF" stroke={INK} strokeWidth={10} />
            <text x={0} y={24} textAnchor="middle" fontFamily={FONT} fontWeight={900}
              fontSize={text.length > 16 ? 74 : 88} fill={INK}>{text}</text>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

export const SepatuRobekCover: React.FC = () => (
  <AbsoluteFill style={{background: '#8ED8FF'}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <Background frame={40} run={false} finish />
      <circle cx={540} cy={620} r={300} fill="#FFF3D6" stroke={INK} strokeWidth={12} />
      <Shoe x={540} y={625} s={1.55} color="#E12837" torn rot={-7} />
      <Nara x={268} y={1700} scale={0.96} pose="point" expression="happy" />
      <Zayn x={812} y={1700} scale={0.96} pose="wave" expression="happy" walkPhase={1.2} />
      <Raka x={543} y={1725} scale={1.08} pose="jump" expression="surprised" bob={-36} />
      <g>
        <rect x={190} y={90} width={700} height={150} rx={75} fill="#FFFFFF" stroke={INK} strokeWidth={10} />
        <text x={540} y={192} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={84} fill={INK}>
          Sepatu Robek!
        </text>
        <rect x={350} y={268} width={380} height={104} rx={52} fill="#EB2D3C" stroke={INK} strokeWidth={8} />
        <text x={540} y={340} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={64} fill="#FFFFFF">
          Episode 1
        </text>
      </g>
    </svg>
  </AbsoluteFill>
);
