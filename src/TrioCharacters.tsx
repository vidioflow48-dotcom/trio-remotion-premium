import React from 'react';

/**
 * Trio karakter tetap resmi Indo: RAKA + NARA + ZAYN.
 * Desain sama dengan kandidat v2 yang disetujui Indo
 * (~/workspace/karakter-tetap-baru/kandidat-karakter-v2.png).
 * Koordinat lokal: titik (0,0) = tanah di tengah karakter,
 * tinggi karakter ±740 unit sebelum scale.
 */

export type TrioName = 'raka' | 'nara' | 'zayn';
export type TrioView = 'front' | 'side' | 'back';
export type TrioPose = 'idle' | 'walk' | 'run' | 'point' | 'jump' | 'sit' | 'wave';
export type TrioExpression = 'happy' | 'surprised' | 'sad' | 'scared';

export const TRIO_COLORS = {
  skin: '#FFC696',
  skinShade: '#EEA870',
  ink: '#201A22',
  white: '#FCFCFF',
  raka: {
    accent: '#EB2D3C', hair: '#181822', headphone: '#E12837', headphoneDark: '#82101C',
    jacket: '#20202C', tee: '#FCFCFF', lightning: '#FFC628', chain: '#E1E6F2',
    backpack: '#CD2837', cargo: '#343440', shoe: '#E12837',
  },
  nara: {
    accent: '#9646DC', hair: '#803ACD', hairDark: '#582096', highlight: '#FF78C8',
    crown: '#FFC628', denim: '#78B9F0', denimDark: '#4C84C4', skirt: '#282434',
    wings: '#D6EEFF', wingEdge: '#8CB4E6', bag: '#FFC628', boots: '#24202E',
  },
  zayn: {
    accent: '#28D26E', hair: '#CDD4E2', hairShade: '#8C96AA', neon: '#3CE68C',
    hoodie: '#242430', hoodiePanel: '#30DC82', scarf: '#1C1C28', jeans: '#3A60A8',
    katana: '#262632', katanaHandle: '#784828', shoe: '#24202E',
  },
} as const;

export type TrioCharacterProps = {
  name: TrioName;
  x?: number;
  y?: number;
  scale?: number;
  flip?: boolean;
  view?: TrioView;
  pose?: TrioPose;
  expression?: TrioExpression;
  /** Fase ayunan jalan/lari/lambai, dalam radian. */
  walkPhase?: number;
  /** Geser vertikal badan (negatif = naik), unit lokal. */
  bob?: number;
  /** Sudut lengan kanan dari arah bawah, derajat. Menimpa pose. */
  armAngle?: number;
  armAngleL?: number;
  /** Kemiringan badan, derajat. */
  lean?: number;
  shadow?: boolean;
  /** 0 = mata terbuka, 1 = mata tertutup (kedip). */
  blink?: number;
  /** 0..1 bukaan mulut saat bicara. */
  mouthOpen?: number;
  /** Faktor squash vertikal (1 = normal, <1 gepeng, >1 melar). */
  squash?: number;
  /** Kemiringan kepala, derajat. */
  headTilt?: number;
  /** Arah pandangan pupil -1..1. */
  look?: number;
  /** Ayunan sekunder rambut/syal/sayap, derajat. */
  sway?: number;
};

const C = TRIO_COLORS;
const SKIN = C.skin;
const SKIN2 = C.skinShade;
const DARK = C.ink;

const starPoints = (cx: number, cy: number, r: number) => {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const ang = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? r : r * 0.45;
    pts.push(`${cx + rad * Math.cos(ang)},${cy + rad * Math.sin(ang)}`);
  }
  return pts.join(' ');
};

const Star: React.FC<{cx: number; cy: number; r: number; fill?: string; stroke?: string}> = ({
  cx, cy, r, fill = '#FFD228', stroke = '#B4820A',
}) => <polygon points={starPoints(cx, cy, r)} fill={fill} stroke={stroke} strokeWidth={3} strokeLinejoin="round" />;

const Face: React.FC<{cy: number; expression: TrioExpression; blink?: number; mouthOpen?: number; look?: number}> = ({cy, expression, blink = 0, mouthOpen = 0, look = 0}) => {
  const ex = 44;
  const ey = cy + 2;
  return (
    <g>
      {[-1, 1].map((sx) => (
        <ellipse key={sx} cx={sx * 72} cy={cy + 47} rx={18} ry={11} fill="#FF9696" opacity={0.65} />
      ))}
      {expression === 'surprised' || expression === 'scared' ? (
        <>
          {[-1, 1].map((sx) => (
            <g key={sx}>
              <ellipse cx={sx * ex} cy={ey} rx={17} ry={20} fill={C.white} stroke={DARK} strokeWidth={4} />
              <ellipse cx={sx * ex} cy={ey + 1} rx={7} ry={8} fill={DARK} />
              <ellipse cx={sx * ex} cy={ey - 8} rx={3} ry={3} fill={C.white} />
              <line x1={sx * ex - 24} y1={cy - (expression === 'scared' ? 58 : 46)}
                x2={sx * ex + 20} y2={cy - (expression === 'scared' ? 44 : 58)}
                stroke={DARK} strokeWidth={8} strokeLinecap="round" />
            </g>
          ))}
          {expression === 'surprised' ? (
            <g>
              <ellipse cx={0} cy={cy + 68} rx={18} ry={22} fill="#7D2A24" stroke={DARK} strokeWidth={4} />
              <ellipse cx={0} cy={cy + 80} rx={10} ry={8} fill="#EB6E6E" />
            </g>
          ) : (
            <path d={`M -34 ${cy + 72} q 11 -14 22 0 q 11 14 22 0 q 11 -14 22 0`}
              fill="none" stroke="#7D2A24" strokeWidth={8} strokeLinecap="round" />
          )}
        </>
      ) : expression === 'sad' ? (
        <>
          {[-1, 1].map((sx) => (
            <g key={sx}>
              <ellipse cx={sx * ex} cy={ey + 1} rx={10} ry={11} fill={DARK} />
              <ellipse cx={sx * ex - 1} cy={ey - 3} rx={3} ry={3} fill={C.white} />
              <line x1={sx * ex - 24} y1={cy - 34} x2={sx * ex + 20} y2={cy - 52}
                stroke={DARK} strokeWidth={8} strokeLinecap="round" />
            </g>
          ))}
          <path d={`M -36 ${cy + 88} A 40 40 0 0 1 36 ${cy + 88}`}
            fill="none" stroke="#7D2A24" strokeWidth={8} strokeLinecap="round" />
        </>
      ) : (
        <>
          {[-1, 1].map((sx) => (
            <g key={sx}>
              <ellipse cx={sx * ex} cy={ey} rx={12} ry={15} fill={DARK} />
              <ellipse cx={sx * ex} cy={ey - 5} rx={4} ry={5} fill={C.white} />
              <line x1={sx * ex - 22} y1={cy - 42} x2={sx * ex + 20} y2={cy - 48}
                stroke={DARK} strokeWidth={8} strokeLinecap="round" />
            </g>
          ))}
          <path d={`M -42 ${cy + 30} A 46 46 0 0 0 42 ${cy + 30} Z`} fill="#7D2A24" stroke={DARK} strokeWidth={4} />
          <rect x={-26} y={cy + 28} width={52} height={14} rx={5} fill={C.white} />
          <ellipse cx={0} cy={cy + 66} rx={16} ry={10} fill="#EB6E6E" />
        </>
      )}
      {blink > 0.05 && [-1, 1].map((sx) => (
        <g key={`blink${sx}`}>
          <rect x={sx * ex - 22} y={ey - 24} width={44} height={48 * blink} rx={10} fill={SKIN} />
          <line x1={sx * ex - 18} y1={ey + 2} x2={sx * ex + 18} y2={ey + 2}
            stroke={DARK} strokeWidth={7} strokeLinecap="round" opacity={blink} />
        </g>
      ))}
      {look !== 0 && blink < 0.5 && [-1, 1].map((sx) => (
        <ellipse key={`look${sx}`} cx={sx * ex + look * 7} cy={ey + 2} rx={4} ry={5} fill={DARK} opacity={0.85} />
      ))}
      {mouthOpen > 0.03 && (
        <g>
          <ellipse cx={0} cy={cy + 58} rx={17 + mouthOpen * 7} ry={6 + mouthOpen * 20}
            fill="#7D2A24" stroke={DARK} strokeWidth={4} />
          <ellipse cx={0} cy={cy + 58 + mouthOpen * 11} rx={10} ry={4 + mouthOpen * 6} fill="#EB6E6E" />
          <rect x={-13} y={cy + 42} width={26} height={9} rx={4} fill={C.white} />
        </g>
      )}
    </g>
  );
};

/** Rambut + aksesoris kepala tampak depan. top = tepi atas kepala. */
const HairFront: React.FC<{name: TrioName; top: number}> = ({name, top}) => {
  const hw = 118;
  if (name === 'raka') {
    return (
      <g>
        <polygon
          points={`${-hw},${top + 78} ${-hw},${top + 6} -88,${top - 34} -62,${top + 2} -34,${top - 58} -8,${top - 8} 22,${top - 66} 44,${top - 10} 78,${top - 46} 92,${top + 4} ${hw},${top - 16} ${hw},${top + 78} 82,${top + 48} 48,${top + 72} 10,${top + 44} -30,${top + 70} -68,${top + 46}`}
          fill={C.raka.hair} stroke="#0A0A10" strokeWidth={4} strokeLinejoin="round" />
        {[-58, -6, 48].map((dx) => (
          <line key={dx} x1={dx} y1={top - 24} x2={dx + 22} y2={top + 30}
            stroke="#465A96" strokeWidth={7} strokeLinecap="round" />
        ))}
        <path d={`M ${-hw - 16} ${top + 24} A ${hw + 16} 84 0 0 1 ${hw + 16} ${top + 24}`}
          fill="none" stroke="#DC2332" strokeWidth={20} />
        <path d={`M ${-hw - 16} ${top + 24} A ${hw + 16} 84 0 0 1 ${hw + 16} ${top + 24}`}
          fill="none" stroke="#FF6E78" strokeWidth={6} />
        {[-1, 1].map((sx) => (
          <g key={sx}>
            <rect x={sx * (hw + 8) - 30} y={top + 52} width={60} height={96} rx={20}
              fill={C.raka.headphone} stroke={C.raka.headphoneDark} strokeWidth={5} />
            <rect x={sx * (hw + 8) - 16} y={top + 74} width={32} height={52} rx={14} fill="#282430" />
            <ellipse cx={sx * (hw + 8)} cy={top + 100} rx={8} ry={8} fill="#FFD23C" />
          </g>
        ))}
        <line x1={hw + 22} y1={top + 140} x2={76} y2={top + 196} stroke="#282430" strokeWidth={9} strokeLinecap="round" />
        <ellipse cx={74} cy={top + 196} rx={14} ry={12} fill={C.raka.headphone} stroke={C.raka.headphoneDark} strokeWidth={4} />
      </g>
    );
  }
  if (name === 'nara') {
    const cxr = 62;
    const ty = top - 34;
    return (
      <g>
        <rect x={-hw - 8} y={top - 14} width={2 * hw + 16} height={80} rx={20}
          fill={C.nara.hair} stroke={C.nara.hairDark} strokeWidth={5} />
        {[-84, -42, 0, 42, 84].map((dx) => (
          <ellipse key={dx} cx={dx} cy={top + 61} rx={34} ry={31} fill={C.nara.hair} />
        ))}
        {[-62, 8, 66].map((dx) => (
          <line key={dx} x1={dx} y1={top - 2} x2={dx - 14} y2={top + 58}
            stroke={C.nara.highlight} strokeWidth={9} strokeLinecap="round" />
        ))}
        <polygon
          points={`${cxr - 52},${ty + 34} ${cxr - 58},${ty - 22} ${cxr - 26},${ty + 6} ${cxr - 4},${ty - 40} ${cxr + 20},${ty + 4} ${cxr + 50},${ty - 26} ${cxr + 46},${ty + 38}`}
          fill={C.nara.crown} stroke="#B98208" strokeWidth={5} strokeLinejoin="round" />
        <rect x={cxr - 52} y={ty + 30} width={100} height={22} rx={8}
          fill="#FFD650" stroke="#B98208" strokeWidth={4} />
        {([[-30, '#FF4670'], [0, '#46C8FF'], [30, '#78FFAA']] as const).map(([dx, col]) => (
          <ellipse key={dx} cx={cxr + dx} cy={ty + 42} rx={9} ry={8} fill={col} stroke="#B98208" strokeWidth={3} />
        ))}
      </g>
    );
  }
  return (
    <g>
      <polygon
        points={`${-hw},${top + 84} ${-hw - 6},${top + 10} -76,${top - 30} -52,${top + 16} -18,${top - 52} 6,${top - 2} 42,${top - 58} 62,${top - 4} 98,${top - 34} ${hw + 4},${top + 22} ${hw},${top + 84} 76,${top + 50} 38,${top + 78} -2,${top + 46} -44,${top + 76} -80,${top + 50}`}
        fill={C.zayn.hair} stroke={C.zayn.hairShade} strokeWidth={4} strokeLinejoin="round" />
      {[-54, 0, 54].map((dx) => (
        <line key={dx} x1={dx} y1={top - 20} x2={dx + 18} y2={top + 36}
          stroke="#F0F6FF" strokeWidth={8} strokeLinecap="round" />
      ))}
      {[-1, 1].map((sx) => (
        <g key={sx}>
          <rect x={sx * 52 - 44} y={top + 18} width={88} height={48} rx={16}
            fill="#1C1C26" stroke="#5AFFAA" strokeWidth={5} />
          <line x1={sx * 52 - 30} y1={top + 58} x2={sx * 52 + 6} y2={top + 26}
            stroke="#96DCFF" strokeWidth={7} strokeLinecap="round" />
        </g>
      ))}
      <line x1={-10} y1={top + 36} x2={10} y2={top + 36} stroke="#1C1C26" strokeWidth={9} />
    </g>
  );
};

export const TrioHead: React.FC<{name: TrioName; expression?: TrioExpression}> = ({
  name, expression = 'happy',
}) => (
  <g>
    {name === 'nara' && [-1, 1].map((sx) => (
      <g key={sx}>
        <path d={`M ${sx * 132} -60 q ${sx * 26} 60 0 120 q ${-sx * 26} 60 0 110`}
          fill="none" stroke={C.nara.hair} strokeWidth={70} strokeLinecap="round" />
        <path d={`M ${sx * 118} -60 q ${sx * 26} 60 0 120 q ${-sx * 26} 60 0 110`}
          fill="none" stroke={C.nara.highlight} strokeWidth={11} />
      </g>
    ))}
    <rect x={-118} y={-110} width={236} height={222} rx={14} fill={SKIN} stroke={SKIN2} strokeWidth={6} />
    <HairFront name={name} top={-110} />
    <Face cy={12} expression={expression} />
  </g>
);

const Shoe: React.FC<{cx: number; base: number; main: string; accent: string; boot?: boolean}> = ({
  cx, base, main, accent, boot = false,
}) => {
  const h = boot ? 86 : 72;
  return (
    <g>
      <rect x={cx - 54} y={base - h} width={108} height={h - 4} rx={10}
        fill={main} stroke="#1E1A22" strokeWidth={5} />
      <rect x={cx - 58} y={base - 22} width={116} height={20} rx={8}
        fill={C.white} stroke="#1E1A22" strokeWidth={4} />
      <line x1={cx - 58} y1={base - 22} x2={cx + 58} y2={base - 22} stroke={accent} strokeWidth={7} />
      {[0, 1, 2].map((i) => {
        const yy = base - h + 16 + i * 17;
        return (
          <g key={i} stroke={accent} strokeWidth={6} strokeLinecap="round">
            <line x1={cx - 30} y1={yy} x2={cx + 30} y2={yy + 9} />
            <line x1={cx + 30} y1={yy} x2={cx - 30} y2={yy + 9} />
          </g>
        );
      })}
    </g>
  );
};

type Pt = {x: number; y: number};

const Arm: React.FC<{
  name: TrioName; side: -1 | 1; from: Pt; to: Pt;
}> = ({name, side, from, to}) => {
  const sleeve = name === 'raka' ? '#1E1E28' : name === 'nara' ? C.nara.denim : '#242430';
  const stripe = name === 'raka' ? C.raka.accent : name === 'nara' ? '#FFF0C8' : C.zayn.neon;
  return (
    <g>
      <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={sleeve}
        strokeWidth={64} strokeLinecap="round" />
      <line x1={from.x + side * 14} y1={from.y + 26} x2={to.x + side * 10} y2={to.y - 22}
        stroke={stripe} strokeWidth={11} strokeLinecap="round" />
      <ellipse cx={to.x} cy={to.y} rx={34} ry={34} fill={SKIN} stroke={SKIN2} strokeWidth={4} />
      {name === 'raka' && (
        <path d={`M ${to.x - 34} ${to.y} A 34 34 0 0 1 ${to.x + 34} ${to.y} Z`} fill="#1E1E28" />
      )}
      {name === 'nara' && (
        <path d={`M ${to.x - 38} ${to.y - 8} A 39 39 0 0 0 ${to.x + 30} ${to.y + 26}`}
          fill="none" stroke={side < 0 ? C.nara.crown : C.nara.highlight} strokeWidth={9} />
      )}
      {name === 'zayn' && side > 0 && (
        <g>
          <rect x={to.x - 42} y={to.y - 52} width={84} height={34} rx={8}
            fill="#1E1E28" stroke="#28DC82" strokeWidth={4} />
          <ellipse cx={to.x} cy={to.y - 35} rx={13} ry={11} fill="#C8FFE1" />
        </g>
      )}
    </g>
  );
};

const Behind: React.FC<{name: TrioName; shoulder: number; hip: number; headTop: number; view: TrioView}> = ({
  name, shoulder, hip, headTop, view,
}) => {
  if (name === 'raka') {
    const x = view === 'side' ? -168 : view === 'back' ? -104 : 96;
    const w = view === 'back' ? 208 : 100;
    return (
      <g>
        <rect x={x} y={shoulder + 30} width={w} height={hip - shoulder + 26} rx={30}
          fill={C.raka.backpack} stroke="#78101E" strokeWidth={6} />
        <rect x={x + 22} y={shoulder + 84} width={w - 44} height={hip - shoulder - 92} rx={20} fill="#2D2A3A" />
        <Star cx={x + w / 2} cy={shoulder + 150} r={20} fill="#FFDC50" />
        {view === 'back' && (
          <>
            <line x1={-70} y1={shoulder + 40} x2={-70} y2={hip + 30} stroke="#78101E" strokeWidth={16} />
            <line x1={70} y1={shoulder + 40} x2={70} y2={hip + 30} stroke="#78101E" strokeWidth={16} />
          </>
        )}
      </g>
    );
  }
  if (name === 'nara') {
    return (
      <g>
        {(view === 'side' ? [-1] : [-1, 1]).map((sx) => (
          <g key={sx}>
            {[0, 1, 2].map((i) => (
              <polygon key={i}
                points={`${sx * 96},${shoulder + 52 + i * 38} ${sx * (252 - i * 24)},${shoulder - 16 + i * 44} ${sx * (228 - i * 20)},${shoulder + 84 + i * 42} ${sx * 104},${shoulder + 112 + i * 34}`}
                fill={C.nara.wings} stroke={C.nara.wingEdge} strokeWidth={5} strokeLinejoin="round" />
            ))}
          </g>
        ))}
        {(view === 'side' ? [-1] : [-1, 1]).map((sx) => (
          <g key={`hair${sx}`}>
            <path d={`M ${sx * 138} ${headTop + 40} q ${sx * 32} 130 0 250 q ${-sx * 32} 120 0 230`}
              fill="none" stroke={C.nara.hair} strokeWidth={86} strokeLinecap="round" />
            <path d={`M ${sx * 122} ${headTop + 40} q ${sx * 32} 130 0 250 q ${-sx * 32} 120 0 230`}
              fill="none" stroke={C.nara.highlight} strokeWidth={13} />
          </g>
        ))}
      </g>
    );
  }
  return (
    <g>
      <line x1={view === 'side' ? -30 : 118} y1={headTop + 8} x2={view === 'side' ? -176 : -138}
        y2={hip + 100} stroke={C.zayn.katana} strokeWidth={34} strokeLinecap="round" />
      <line x1={view === 'side' ? -30 : 118} y1={headTop + 8} x2={view === 'side' ? 8 : 168}
        y2={headTop - 52} stroke={C.zayn.katanaHandle} strokeWidth={26} strokeLinecap="round" />
      <ellipse cx={view === 'side' ? 11 : 171} cy={headTop - 55} rx={13} ry={13}
        fill={C.nara.crown} stroke="#B98208" strokeWidth={4} />
      <rect x={view === 'side' ? -118 : -104} y={shoulder - 34} width={view === 'side' ? 158 : 208}
        height={100} rx={42} fill="#26C86E" stroke="#148C48" strokeWidth={6} />
    </g>
  );
};

const TorsoFront: React.FC<{name: TrioName; shoulder: number; hip: number}> = ({name, shoulder, hip}) => {
  if (name === 'raka') {
    return (
      <g>
        <rect x={-126} y={shoulder} width={252} height={hip - shoulder + 30} rx={10}
          fill={C.white} stroke="#BEC3D2" strokeWidth={5} />
        <polygon points={`14,${shoulder + 58} -34,${shoulder + 150} -2,${shoulder + 150} -20,${shoulder + 226} 44,${shoulder + 122} 10,${shoulder + 122}`}
          fill={C.raka.lightning} stroke="#D79608" strokeWidth={4} strokeLinejoin="round" />
        <polygon points={`-126,${shoulder} -38,${shoulder + 26} -52,${hip + 30} -126,${hip + 30}`}
          fill={C.raka.jacket} stroke="#101018" strokeWidth={5} />
        <polygon points={`126,${shoulder} 38,${shoulder + 26} 52,${hip + 30} 126,${hip + 30}`}
          fill={C.raka.jacket} stroke="#101018" strokeWidth={5} />
        <line x1={-44} y1={shoulder + 30} x2={-58} y2={hip + 26} stroke={C.raka.accent} strokeWidth={10} />
        <line x1={44} y1={shoulder + 30} x2={58} y2={hip + 26} stroke={C.raka.accent} strokeWidth={10} />
        <polygon points={`-126,${shoulder} -40,${shoulder + 30} -84,${shoulder + 76} -126,${shoulder + 52}`}
          fill={C.raka.accent} stroke="#A01624" strokeWidth={4} />
        <polygon points={`126,${shoulder} 40,${shoulder + 30} 84,${shoulder + 76} 126,${shoulder + 52}`}
          fill={C.raka.accent} stroke="#A01624" strokeWidth={4} />
        {[-1, 1].map((sx) => (
          <rect key={sx} x={sx * 92 - 30} y={hip - 58} width={60} height={64} rx={10}
            fill="#303040" stroke="#101018" strokeWidth={4} />
        ))}
        <line x1={-104} y1={shoulder + 16} x2={96} y2={hip + 8} stroke={C.raka.backpack} strokeWidth={26} />
        <rect x={-16} y={shoulder + 112} width={46} height={36} rx={8}
          fill={C.raka.lightning} stroke="#B98208" strokeWidth={4} />
        {Array.from({length: 13}, (_, i) => {
          const ang = Math.PI * (0.12 + (0.76 * i) / 12);
          return (
            <ellipse key={i} cx={Math.cos(ang) * 74} cy={shoulder + 6 + Math.sin(ang) * 62}
              rx={8} ry={8} fill={C.raka.chain} stroke="#969EB4" strokeWidth={3} />
          );
        })}
        <Star cx={0} cy={shoulder + 82} r={17} fill={C.raka.chain} stroke="#969EB4" />
      </g>
    );
  }
  if (name === 'nara') {
    return (
      <g>
        <rect x={-122} y={shoulder} width={244} height={hip - shoulder + 6} rx={10}
          fill={C.white} stroke="#BEC3D2" strokeWidth={5} />
        <Star cx={0} cy={shoulder + 112} r={30} fill="#FF96C8" stroke="#DC5AA0" />
        <polygon points={`-122,${shoulder} -34,${shoulder + 30} -48,${hip + 6} -122,${hip + 6}`}
          fill={C.nara.denim} stroke={C.nara.denimDark} strokeWidth={5} />
        <polygon points={`122,${shoulder} 34,${shoulder + 30} 48,${hip + 6} 122,${hip + 6}`}
          fill={C.nara.denim} stroke={C.nara.denimDark} strokeWidth={5} />
        {[-1, 1].map((sx) => (
          <g key={sx}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <line key={i} x1={sx * (52 + i * 2)} y1={shoulder + 52 + i * 34}
                x2={sx * (52 + i * 2)} y2={shoulder + 68 + i * 34}
                stroke="#FFF0C8" strokeWidth={5} />
            ))}
            {[0, 1, 2].map((i) => (
              <ellipse key={i} cx={sx * 86} cy={shoulder + 95 + i * 58} rx={9} ry={9}
                fill={C.nara.crown} stroke="#B98208" strokeWidth={3} />
            ))}
            <polygon points={`${sx * 122},${shoulder} ${sx * 36},${shoulder + 34} ${sx * 78},${shoulder + 82} ${sx * 122},${shoulder + 56}`}
              fill="#96CDFA" stroke={C.nara.denimDark} strokeWidth={4} />
            <rect x={sx * 88 - 30} y={hip - 66} width={60} height={54} rx={10}
              fill="#8CC6F6" stroke={C.nara.denimDark} strokeWidth={4} />
          </g>
        ))}
        <polygon points={`-118,${hip - 6} 118,${hip - 6} 142,${hip + 86} -142,${hip + 86}`}
          fill={C.nara.skirt} stroke="#161420" strokeWidth={5} strokeLinejoin="round" />
        {[-84, -42, 0, 42, 84].map((dx) => (
          <line key={dx} x1={dx} y1={hip + 8} x2={dx * 1.18} y2={hip + 80} stroke="#564E6E" strokeWidth={6} />
        ))}
        <rect x={-122} y={hip - 30} width={244} height={32} rx={8} fill="#1E1C2A" />
        <rect x={-26} y={hip - 28} width={52} height={28} rx={6}
          fill={C.nara.crown} stroke="#B98208" strokeWidth={4} />
        <line x1={-96} y1={shoulder + 24} x2={104} y2={hip + 30} stroke={C.nara.bag} strokeWidth={14} />
        <Star cx={122} cy={hip + 58} r={52} fill={C.nara.bag} stroke="#B98208" />
        <Star cx={122} cy={hip + 58} r={24} fill="#FF96C8" stroke="#DC5AA0" />
      </g>
    );
  }
  return (
    <g>
      <rect x={-126} y={shoulder} width={252} height={hip - shoulder + 30} rx={12}
        fill={C.zayn.hoodie} stroke="#12121C" strokeWidth={6} />
      <polygon points={`-126,${shoulder} 0,${shoulder + 64} 126,${shoulder} 126,${shoulder + 74} 0,${shoulder + 138} -126,${shoulder + 74}`}
        fill={C.zayn.hoodiePanel} stroke="#1CA058" strokeWidth={4} />
      <line x1={0} y1={shoulder + 70} x2={0} y2={hip + 26} stroke="#C8FFE1" strokeWidth={8} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <line key={i} x1={-13} y1={shoulder + 92 + i * 26} x2={13} y2={shoulder + 92 + i * 26}
          stroke="#A0AABE" strokeWidth={5} />
      ))}
      <line x1={-34} y1={shoulder + 78} x2={-44} y2={shoulder + 158} stroke="#F0FFF8" strokeWidth={10} strokeLinecap="round" />
      <line x1={34} y1={shoulder + 78} x2={44} y2={shoulder + 158} stroke="#F0FFF8" strokeWidth={10} strokeLinecap="round" />
      <ellipse cx={-44} cy={shoulder + 161} rx={10} ry={11} fill={C.nara.crown} />
      <ellipse cx={44} cy={shoulder + 161} rx={10} ry={11} fill={C.nara.crown} />
      <polygon points={`-78,${hip - 72} 78,${hip - 72} 58,${hip + 24} -58,${hip + 24}`}
        fill="#303040" stroke="#12121C" strokeWidth={5} strokeLinejoin="round" />
      <line x1={-78} y1={hip - 72} x2={78} y2={hip - 72} stroke={C.zayn.neon} strokeWidth={9} />
      <line x1={-116} y1={shoulder + 90} x2={-116} y2={hip + 20} stroke={C.zayn.neon} strokeWidth={11} />
      <line x1={116} y1={shoulder + 90} x2={116} y2={hip + 20} stroke={C.zayn.neon} strokeWidth={11} />
      <rect x={-96} y={shoulder - 26} width={192} height={68} rx={30}
        fill={C.zayn.scarf} stroke="#0E0E16" strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={-80 + i * 8} y1={shoulder - 8} x2={80 - i * 8} y2={shoulder + 22}
          stroke="#46465C" strokeWidth={6} />
      ))}
      <polygon points={`-70,${shoulder + 26} -182,${shoulder + 92} -154,${shoulder + 148} -62,${shoulder + 86}`}
        fill={C.zayn.scarf} stroke="#0E0E16" strokeWidth={5} strokeLinejoin="round" />
      <line x1={-154} y1={shoulder + 148} x2={-168} y2={shoulder + 184} stroke={C.zayn.neon} strokeWidth={9} strokeLinecap="round" />
      <line x1={-130} y1={shoulder + 130} x2={-140} y2={shoulder + 168} stroke={C.zayn.neon} strokeWidth={9} strokeLinecap="round" />
    </g>
  );
};

const TorsoSide: React.FC<{name: TrioName; shoulder: number; hip: number}> = ({name, shoulder, hip}) => {
  const torso = name === 'raka' ? C.raka.jacket : name === 'nara' ? C.nara.denim : C.zayn.hoodie;
  return (
    <g>
      <rect x={-88} y={shoulder} width={180} height={hip - shoulder + 30} rx={10}
        fill={torso} stroke="#14141E" strokeWidth={6} />
      {name === 'raka' && (
        <>
          <polygon points={`30,${shoulder + 10} 92,${shoulder + 10} 92,${hip + 30} 44,${hip + 30}`} fill={C.white} />
          <polygon points={`66,${shoulder + 70} 38,${shoulder + 140} 58,${shoulder + 140} 48,${shoulder + 204} 88,${shoulder + 122} 66,${shoulder + 122}`}
            fill={C.raka.lightning} stroke="#D79608" strokeWidth={3} strokeLinejoin="round" />
          <line x1={-70} y1={shoulder + 16} x2={70} y2={hip + 10} stroke={C.raka.backpack} strokeWidth={24} />
        </>
      )}
      {name === 'nara' && (
        <>
          <polygon points={`34,${shoulder + 10} 92,${shoulder + 10} 92,${hip + 6} 48,${hip + 6}`} fill={C.white} />
          <Star cx={68} cy={shoulder + 110} r={24} fill="#FF96C8" stroke="#DC5AA0" />
          <polygon points={`-92,${hip - 4} 96,${hip - 4} 116,${hip + 84} -112,${hip + 84}`}
            fill={C.nara.skirt} stroke="#161420" strokeWidth={5} strokeLinejoin="round" />
          <line x1={-60} y1={shoulder + 24} x2={78} y2={hip + 34} stroke={C.nara.bag} strokeWidth={13} />
          <Star cx={92} cy={hip + 62} r={46} fill={C.nara.bag} stroke="#B98208" />
        </>
      )}
      {name === 'zayn' && (
        <>
          <rect x={-88} y={shoulder} width={180} height={70} fill={C.zayn.hoodiePanel} />
          <rect x={-96} y={shoulder - 24} width={180} height={64} rx={28}
            fill={C.zayn.scarf} stroke="#0E0E16" strokeWidth={5} />
          <polygon points={`-60,${shoulder + 30} -172,${shoulder + 108} -146,${shoulder + 160} -52,${shoulder + 92}`}
            fill={C.zayn.scarf} stroke="#0E0E16" strokeWidth={5} strokeLinejoin="round" />
          <line x1={70} y1={shoulder + 90} x2={70} y2={hip + 20} stroke={C.zayn.neon} strokeWidth={11} />
        </>
      )}
    </g>
  );
};

const TorsoBack: React.FC<{name: TrioName; shoulder: number; hip: number}> = ({name, shoulder, hip}) => {
  if (name === 'nara') {
    return (
      <g>
        <rect x={-122} y={shoulder} width={244} height={hip - shoulder + 6} rx={10}
          fill={C.nara.denim} stroke={C.nara.denimDark} strokeWidth={6} />
        <Star cx={0} cy={shoulder + 120} r={34} fill="#FF96C8" stroke="#DC5AA0" />
        <polygon points={`-118,${hip - 6} 118,${hip - 6} 142,${hip + 86} -142,${hip + 86}`}
          fill={C.nara.skirt} stroke="#161420" strokeWidth={5} strokeLinejoin="round" />
        <line x1={96} y1={shoulder + 24} x2={-104} y2={hip + 30} stroke={C.nara.bag} strokeWidth={14} />
        <Star cx={-122} cy={hip + 58} r={46} fill={C.nara.bag} stroke="#B98208" />
      </g>
    );
  }
  const fill = name === 'raka' ? C.raka.jacket : C.zayn.hoodie;
  return (
    <g>
      <rect x={-126} y={shoulder} width={252} height={hip - shoulder + 30} rx={12}
        fill={fill} stroke="#12121C" strokeWidth={6} />
      {name === 'raka' ? (
        <>
          <line x1={-110} y1={shoulder + 60} x2={110} y2={shoulder + 60} stroke={C.raka.accent} strokeWidth={14} />
          <rect x={-104} y={shoulder + 34} width={208} height={hip - shoulder + 22} rx={32}
            fill={C.raka.backpack} stroke="#78101E" strokeWidth={7} />
          <rect x={-72} y={shoulder + 92} width={144} height={hip - shoulder - 84} rx={22} fill="#2D2A3A" />
          <Star cx={0} cy={shoulder + 156} r={28} fill="#FFDC50" />
          <line x1={-70} y1={shoulder + 40} x2={-70} y2={hip + 44} stroke="#78101E" strokeWidth={15} />
          <line x1={70} y1={shoulder + 40} x2={70} y2={hip + 44} stroke="#78101E" strokeWidth={15} />
        </>
      ) : (
        <>
          <rect x={-126} y={shoulder} width={252} height={76} fill={C.zayn.hoodiePanel} />
          <line x1={-116} y1={shoulder + 100} x2={-116} y2={hip + 20} stroke={C.zayn.neon} strokeWidth={11} />
          <line x1={116} y1={shoulder + 100} x2={116} y2={hip + 20} stroke={C.zayn.neon} strokeWidth={11} />
          <rect x={-96} y={shoulder - 26} width={192} height={68} rx={30}
            fill={C.zayn.scarf} stroke="#0E0E16" strokeWidth={5} />
          <line x1={118} y1={shoulder - 196} x2={-138} y2={hip + 100}
            stroke="#45455E" strokeWidth={38} strokeLinecap="round" />
          <line x1={104} y1={shoulder - 188} x2={-124} y2={hip + 84}
            stroke={C.zayn.neon} strokeWidth={7} strokeLinecap="round" />
          <line x1={118} y1={shoulder - 196} x2={168} y2={shoulder - 256}
            stroke={C.zayn.katanaHandle} strokeWidth={27} strokeLinecap="round" />
          <ellipse cx={171} cy={shoulder - 259} rx={14} ry={14}
            fill={C.nara.crown} stroke="#B98208" strokeWidth={4} />
          <line x1={-40} y1={shoulder + 96} x2={30} y2={shoulder + 36} stroke={C.zayn.neon} strokeWidth={10} />
        </>
      )}
    </g>
  );
};

const HeadSide: React.FC<{name: TrioName; headTop: number; expression: TrioExpression}> = ({
  name, headTop, expression,
}) => (
  <g>
    <rect x={-104} y={headTop} width={216} height={220} rx={14} fill={SKIN} stroke={SKIN2} strokeWidth={6} />
    {name === 'raka' && (
      <>
        <polygon points={`-104,${headTop + 80} -100,${headTop + 4} -58,${headTop - 38} -34,${headTop + 8} 2,${headTop - 54} 30,${headTop} 72,${headTop - 40} 112,${headTop + 16} 112,${headTop + 80} 70,${headTop + 48} 24,${headTop + 74} -28,${headTop + 46} -70,${headTop + 72}`}
          fill={C.raka.hair} stroke="#0A0A10" strokeWidth={4} strokeLinejoin="round" />
        <path d={`M -118 ${headTop + 24} A 120 90 0 0 1 122 ${headTop + 24}`}
          fill="none" stroke="#DC2332" strokeWidth={19} />
        <rect x={-42} y={headTop + 52} width={60} height={98} rx={20}
          fill={C.raka.headphone} stroke={C.raka.headphoneDark} strokeWidth={5} />
        <rect x={-28} y={headTop + 74} width={32} height={54} rx={14} fill="#282430" />
        <line x1={8} y1={headTop + 142} x2={82} y2={headTop + 194} stroke="#282430" strokeWidth={9} strokeLinecap="round" />
        <ellipse cx={82} cy={headTop + 194} rx={14} ry={12} fill={C.raka.headphone} stroke={C.raka.headphoneDark} strokeWidth={4} />
      </>
    )}
    {name === 'nara' && (
      <>
        <rect x={-112} y={headTop - 12} width={194} height={140} rx={28}
          fill={C.nara.hair} stroke={C.nara.hairDark} strokeWidth={5} />
        <rect x={-112} y={headTop - 12} width={228} height={78} rx={22}
          fill={C.nara.hair} stroke={C.nara.hairDark} strokeWidth={5} />
        {[-40, 20, 76].map((dx) => (
          <ellipse key={dx} cx={dx} cy={headTop + 63} rx={32} ry={29} fill={C.nara.hair} />
        ))}
        <line x1={-20} y1={headTop} x2={-38} y2={headTop + 58} stroke={C.nara.highlight} strokeWidth={9} strokeLinecap="round" />
        <polygon points={`4,${headTop + 2} -2,${headTop - 52} 30,${headTop - 26} 52,${headTop - 70} 76,${headTop - 28} 102,${headTop - 56} 98,${headTop + 6}`}
          fill={C.nara.crown} stroke="#B98208" strokeWidth={5} strokeLinejoin="round" />
        <rect x={4} y={headTop - 2} width={96} height={22} rx={8} fill="#FFD650" stroke="#B98208" strokeWidth={4} />
      </>
    )}
    {name === 'zayn' && (
      <>
        <polygon points={`-104,${headTop + 84} -106,${headTop + 8} -62,${headTop - 34} -38,${headTop + 14} 4,${headTop - 50} 34,${headTop} 78,${headTop - 36} 116,${headTop + 20} 112,${headTop + 84} 68,${headTop + 50} 20,${headTop + 78} -32,${headTop + 48} -72,${headTop + 74}`}
          fill={C.zayn.hair} stroke={C.zayn.hairShade} strokeWidth={4} strokeLinejoin="round" />
        <rect x={6} y={headTop + 18} width={98} height={50} rx={16}
          fill="#1C1C26" stroke="#5AFFAA" strokeWidth={5} />
        <line x1={24} y1={headTop + 60} x2={62} y2={headTop + 28} stroke="#96DCFF" strokeWidth={7} strokeLinecap="round" />
        <line x1={6} y1={headTop + 38} x2={-72} y2={headTop + 30} stroke="#1C1C26" strokeWidth={8} />
      </>
    )}
    {expression === 'surprised' || expression === 'scared' ? (
      <>
        <ellipse cx={66} cy={headTop + 121} rx={13} ry={16} fill={C.white} stroke={DARK} strokeWidth={4} />
        <ellipse cx={66} cy={headTop + 122} rx={6} ry={7} fill={DARK} />
        <ellipse cx={84} cy={headTop + 166} rx={11} ry={14} fill="#7D2A24" stroke={DARK} strokeWidth={3} />
      </>
    ) : expression === 'sad' ? (
      <>
        <ellipse cx={66} cy={headTop + 122} rx={9} ry={11} fill={DARK} />
        <path d={`M 52 ${headTop + 180} A 26 26 0 0 1 98 ${headTop + 180}`}
          fill="none" stroke="#7D2A24" strokeWidth={8} strokeLinecap="round" />
      </>
    ) : (
      <>
        <ellipse cx={66} cy={headTop + 121} rx={10} ry={13} fill={DARK} />
        <ellipse cx={63} cy={headTop + 116} rx={4} ry={4} fill={C.white} />
        <path d={`M 40 ${headTop + 140} A 34 34 0 0 0 104 ${headTop + 140}`}
          fill="none" stroke="#7D2A24" strokeWidth={8} strokeLinecap="round" />
      </>
    )}
    <ellipse cx={84} cy={headTop + 155} rx={18} ry={11} fill="#FF9696" opacity={0.65} />
  </g>
);

const HeadBack: React.FC<{name: TrioName; headTop: number}> = ({name, headTop}) => (
  <g>
    <rect x={-118} y={headTop} width={236} height={220} rx={14} fill={SKIN} stroke={SKIN2} strokeWidth={6} />
    {name === 'raka' && (
      <>
        <rect x={-118} y={headTop} width={236} height={190} rx={14} fill={C.raka.hair} />
        <polygon points={`-118,${headTop + 40} -88,${headTop - 34} -62,${headTop + 10} -34,${headTop - 58} -8,${headTop} 22,${headTop - 66} 44,${headTop - 2} 78,${headTop - 46} 92,${headTop + 12} 118,${headTop - 16} 118,${headTop + 40}`}
          fill={C.raka.hair} stroke="#0A0A10" strokeWidth={4} strokeLinejoin="round" />
        <path d={`M -134 ${headTop + 24} A 134 84 0 0 1 134 ${headTop + 24}`}
          fill="none" stroke="#DC2332" strokeWidth={20} />
        {[-1, 1].map((sx) => (
          <rect key={sx} x={sx * 126 - 30} y={headTop + 52} width={60} height={96} rx={20}
            fill={C.raka.headphone} stroke={C.raka.headphoneDark} strokeWidth={5} />
        ))}
      </>
    )}
    {name === 'nara' && (
      <>
        <rect x={-126} y={headTop - 14} width={252} height={300} rx={36}
          fill={C.nara.hair} stroke={C.nara.hairDark} strokeWidth={6} />
        {[-70, 0, 70].map((dx) => (
          <path key={dx} d={`M ${dx} ${headTop} q 18 130 0 260`} fill="none"
            stroke={C.nara.highlight} strokeWidth={12} />
        ))}
        <polygon points={`10,${headTop - 2} 4,${headTop - 56} 36,${headTop - 30} 58,${headTop - 74} 82,${headTop - 32} 108,${headTop - 60} 104,${headTop + 2}`}
          fill={C.nara.crown} stroke="#B98208" strokeWidth={5} strokeLinejoin="round" />
        <rect x={10} y={headTop - 6} width={98} height={22} rx={8} fill="#FFD650" stroke="#B98208" strokeWidth={4} />
      </>
    )}
    {name === 'zayn' && (
      <>
        <rect x={-118} y={headTop} width={236} height={196} rx={14} fill={C.zayn.hair} />
        <polygon points={`-118,${headTop + 44} -76,${headTop - 30} -52,${headTop + 16} -18,${headTop - 52} 6,${headTop - 2} 42,${headTop - 58} 62,${headTop - 4} 98,${headTop - 34} 118,${headTop + 22} 118,${headTop + 44}`}
          fill={C.zayn.hair} stroke={C.zayn.hairShade} strokeWidth={4} strokeLinejoin="round" />
        <line x1={-118} y1={headTop + 42} x2={118} y2={headTop + 42} stroke="#1C1C26" strokeWidth={16} />
      </>
    )}
  </g>
);

export const TrioCharacter: React.FC<TrioCharacterProps> = ({
  name, x = 0, y = 0, scale = 1, flip = false, view = 'front', pose = 'idle',
  expression = 'happy', walkPhase = 0, bob = 0, armAngle, armAngleL, lean = 0, shadow = true,
  blink = 0, mouthOpen = 0, squash = 1, headTilt = 0, look = 0, sway = 0,
}) => {
  const sit = pose === 'sit';
  const upperDy = sit ? 88 : 0;
  const hip = -205 + upperDy;
  const shoulder = -452 + upperDy;
  const headTop = -672 + upperDy;
  const moving = pose === 'walk' || pose === 'run';
  const amp = pose === 'run' ? 128 : pose === 'walk' ? 84 : 0;
  const swing = Math.sin(walkPhase) * amp;
  const liftL = Math.max(0, Math.sin(walkPhase + 0.7)) * (pose === 'run' ? 92 : 46);
  const liftR = Math.max(0, -Math.sin(walkPhase + 0.7)) * (pose === 'run' ? 92 : 46);
  const bodyBob = bob + (moving ? -Math.abs(Math.sin(walkPhase)) * (pose === 'run' ? 30 : 15) : 0);
  const poseLean = lean + (pose === 'run' && view === 'side' ? 11 : 0) + (moving ? Math.sin(walkPhase) * (pose === 'run' ? 3.2 : 2) : 0);

  // Kaki
  let footL: Pt = {x: -60, y: 0};
  let footR: Pt = {x: 88, y: 0};
  if (view === 'side') {
    footL = {x: -96 + (moving ? -swing : 0), y: moving ? -liftR : 0};
    footR = {x: 106 + (moving ? swing : 0), y: moving ? -36 - liftL : -36};
    if (pose === 'jump') { footL = {x: -80, y: -70}; footR = {x: 90, y: -96}; }
    if (sit) { footL = {x: -130, y: 0}; footR = {x: 140, y: 0}; }
  } else if (moving) {
    footL = {x: -60 + swing * 0.82, y: -liftL};
    footR = {x: 70 - swing * 0.82, y: -liftR};
  } else if (pose === 'jump') {
    footL = {x: -104, y: -86};
    footR = {x: 112, y: -104};
  } else if (sit) {
    footL = {x: -168, y: -6};
    footR = {x: 176, y: -6};
  } else if (view === 'back') {
    footL = {x: -60, y: 0};
    footR = {x: 60, y: 0};
  }

  const legColor = name === 'nara' ? SKIN : name === 'raka' ? C.raka.cargo : C.zayn.jeans;
  const legDark = name === 'nara' ? SKIN2 : name === 'raka' ? '#22222C' : '#28467E';
  const hipL: Pt = {x: view === 'side' ? -8 : -56, y: hip + (name === 'nara' ? 30 : 0)};
  const hipR: Pt = {x: view === 'side' ? 22 : 58, y: hip + (name === 'nara' ? 30 : 0)};

  // Lengan
  const shL: Pt = {x: view === 'side' ? -30 : -128, y: shoulder + 52};
  const shR: Pt = {x: view === 'side' ? 34 : 128, y: shoulder + 52};
  let handL: Pt = {x: -182, y: hip + 46};
  let handR: Pt = {x: 190, y: hip + 40};
  if (name === 'raka' && pose === 'idle' && view === 'front') handR = {x: 182, y: shoulder - 88};
  if (name === 'nara' && pose === 'idle' && view === 'front') handR = {x: 206, y: shoulder - 84};
  if (name === 'zayn' && pose === 'idle' && view === 'front') handR = {x: 200, y: shoulder + 74};
  if (moving) {
    handL = {x: shL.x - 40 + swing * 0.95, y: hip + 26 - Math.max(0, swing) * 0.55};
    handR = {x: shR.x + 40 - swing * 0.95, y: hip + 26 - Math.max(0, -swing) * 0.55};
    if (pose === 'run') {
      handL = {x: shL.x - 30 + swing * 0.92, y: shoulder + 196 - Math.max(0, swing) * 0.9};
      handR = {x: shR.x + 30 - swing * 0.92, y: shoulder + 196 - Math.max(0, -swing) * 0.9};
    }
  }
  if (pose === 'point') handR = {x: 268, y: shoulder + 66};
  if (pose === 'jump') { handL = {x: -196, y: shoulder - 96}; handR = {x: 204, y: shoulder - 110}; }
  if (pose === 'wave') handR = {x: 196 + Math.sin(walkPhase) * 34, y: shoulder - 118};
  if (sit) { handL = {x: -150, y: hip + 66}; handR = {x: 58, y: hip + 84}; }
  if (view === 'side' && pose !== 'point' && pose !== 'jump' && pose !== 'wave') {
    handR = {x: 110 - (moving ? swing * 0.85 : 0), y: (pose === 'run' ? shoulder + 205 : hip + 8) - (moving ? Math.max(0, -swing) * 0.7 : 0)};
  }
  if (view === 'back') { handL = {x: -176, y: hip + 46}; handR = {x: 184, y: hip + 46}; }
  const fromAngle = (sh: Pt, deg: number): Pt => {
    const rad = (deg * Math.PI) / 180;
    return {x: sh.x + Math.sin(rad) * 208, y: sh.y + Math.cos(rad) * 208};
  };
  if (armAngle !== undefined) handR = fromAngle(shR, armAngle);
  if (armAngleL !== undefined) handL = fromAngle(shL, armAngleL);

  const shoeMain = name === 'raka' ? C.raka.shoe : name === 'nara' ? C.nara.boots : C.zayn.shoe;
  const shoeAccent = name === 'raka' ? '#1E1A22' : name === 'nara' ? C.nara.highlight : C.zayn.neon;

  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * scale} ${scale})`}>
      {shadow && <ellipse cx={0} cy={4} rx={168} ry={19} fill="#000000" opacity={0.14} />}
      <g transform={`translate(0 ${bodyBob}) scale(${2 - squash > 1.12 ? 1.12 : 2 - squash < 0.9 ? 0.9 : 1 + (1 - squash) * 0.55} ${squash}) rotate(${poseLean} 0 -360)`}>
        <g transform={`rotate(${sway} 0 ${shoulder + 40})`}>
          <Behind name={name} shoulder={shoulder} hip={hip} headTop={headTop} view={view} />
        </g>
        {/* kaki */}
        {([[hipL, footL, liftL], [hipR, footR, liftR]] as const).map(([hipP, footP, lift], i) => {
          const kneeBend = moving ? 26 + lift * 0.75 : pose === 'jump' ? 44 : 8;
          const knee = {
            x: (hipP.x + footP.x) / 2 + (view === 'side' ? kneeBend : (i === 0 ? -1 : 1) * kneeBend * 0.35),
            y: (hipP.y + footP.y - 52) / 2 - (moving ? lift * 0.22 : 0),
          };
          const w = name === 'nara' ? 62 : 76;
          return (
            <g key={i}>
              <line x1={hipP.x} y1={hipP.y} x2={knee.x} y2={knee.y}
                stroke={legColor} strokeWidth={w} strokeLinecap="round" />
              <line x1={knee.x} y1={knee.y} x2={footP.x} y2={footP.y - 52}
                stroke={legColor} strokeWidth={w - 8} strokeLinecap="round" />
            </g>
          );
        })}
        {name === 'raka' && view !== 'side' && !moving && !sit && (
          <>
            <rect x={-106} y={hip + 62} width={68} height={66} rx={10} fill="#424252" stroke={legDark} strokeWidth={4} />
            <rect x={38} y={hip + 62} width={68} height={66} rx={10} fill="#424252" stroke={legDark} strokeWidth={4} />
          </>
        )}
        {name === 'zayn' && view === 'front' && (
          <>
            <polygon points={`-92,${hip + 70} -32,${hip + 78} -46,${hip + 104} -84,${hip + 98}`}
              fill="#E1EBF8" stroke="#96AFD2" strokeWidth={3} />
            <polygon points={`42,${hip + 96} 102,${hip + 104} 88,${hip + 130} 50,${hip + 124}`}
              fill="#E1EBF8" stroke="#96AFD2" strokeWidth={3} />
          </>
        )}
        <Shoe cx={footL.x} base={footL.y} main={shoeMain} accent={shoeAccent} boot={name === 'nara'} />
        <Shoe cx={footR.x} base={footR.y} main={shoeMain} accent={shoeAccent} boot={name === 'nara'} />
        {/* lengan belakang (kiri) di belakang torso untuk tampak depan */}
        {view !== 'side' && <Arm name={name} side={-1} from={shL} to={handL} />}
        {view === 'front' && <TorsoFront name={name} shoulder={shoulder} hip={hip} />}
        {view === 'side' && <TorsoSide name={name} shoulder={shoulder} hip={hip} />}
        {view === 'back' && <TorsoBack name={name} shoulder={shoulder} hip={hip} />}
        <Arm name={name} side={1} from={shR} to={handR} />
        {name === 'zayn' && pose === 'idle' && view === 'front' && (
          <rect x={186} y={shoulder + 18} width={28} height={46} rx={12} fill={SKIN} stroke={SKIN2} strokeWidth={4} />
        )}
        {view === 'front' && (
          <g transform={`rotate(${headTilt} 0 ${headTop + 220})`}>
            <rect x={-118} y={headTop} width={236} height={220} rx={14} fill={SKIN} stroke={SKIN2} strokeWidth={6} />
            <HairFront name={name} top={headTop} />
            <Face cy={headTop + 122} expression={expression} blink={blink} mouthOpen={mouthOpen} look={look} />
          </g>
        )}
        {view === 'side' && (
          <g transform={`rotate(${headTilt} 0 ${headTop + 220})`}>
            <HeadSide name={name} headTop={headTop} expression={expression} />
            {mouthOpen > 0.03 && (
              <ellipse cx={84} cy={headTop + 160} rx={10 + mouthOpen * 5} ry={5 + mouthOpen * 15}
                fill="#7D2A24" stroke={DARK} strokeWidth={3} />
            )}
            {blink > 0.05 && (
              <line x1={50} y1={headTop + 121} x2={82} y2={headTop + 121}
                stroke={DARK} strokeWidth={7} strokeLinecap="round" opacity={blink} />
            )}
          </g>
        )}
        {view === 'back' && <HeadBack name={name} headTop={headTop} />}
      </g>
    </g>
  );
};

export const Raka: React.FC<Omit<TrioCharacterProps, 'name'>> = (p) => <TrioCharacter {...p} name="raka" />;
export const Nara: React.FC<Omit<TrioCharacterProps, 'name'>> = (p) => <TrioCharacter {...p} name="nara" />;
export const Zayn: React.FC<Omit<TrioCharacterProps, 'name'>> = (p) => <TrioCharacter {...p} name="zayn" />;
