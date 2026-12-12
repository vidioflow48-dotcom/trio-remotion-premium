import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {
  TRIO_COLORS, TrioCharacter, TrioExpression, TrioHead, TrioName, TrioPose,
} from './TrioCharacters';

const INK = '#241A2E';
const FONT = 'Arial, Helvetica, sans-serif';

const Label: React.FC<{x: number; y: number; text: string; size?: number; color?: string; weight?: number}> = ({
  x, y, text, size = 42, color = INK, weight = 800,
}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={weight}
    fontSize={size} fill={color}>{text}</text>
);

const CHARACTERS: {
  name: TrioName; title: string; role: string; accent: string; panel: string;
}[] = [
  {name: 'raka', title: 'RAKA', role: 'Karakter utama • berani • penasaran', accent: TRIO_COLORS.raka.accent, panel: '#FFF0EE'},
  {name: 'nara', title: 'NARA', role: 'Teman pintar • penemu petunjuk', accent: TRIO_COLORS.nara.accent, panel: '#F6EEFF'},
  {name: 'zayn', title: 'ZAYN', role: 'Teman misterius • lucu', accent: TRIO_COLORS.zayn.accent, panel: '#ECFFF3'},
];

const EXPRESSIONS: [TrioExpression, string][] = [
  ['happy', 'Senang'], ['surprised', 'Terkejut'], ['sad', 'Sedih'], ['scared', 'Takut'],
];
const POSES: {pose: TrioPose; label: string; expr: TrioExpression; view: 'front' | 'side'; phase: number}[] = [
  {pose: 'walk', label: 'Jalan', expr: 'happy', view: 'side', phase: 0.9},
  {pose: 'run', label: 'Lari', expr: 'happy', view: 'side', phase: 0.9},
  {pose: 'point', label: 'Menunjuk', expr: 'surprised', view: 'front', phase: 0},
  {pose: 'jump', label: 'Melompat', expr: 'happy', view: 'front', phase: 0},
];

export const TrioSheet: React.FC = () => {
  const heroY = 210;
  const heroH = 780;
  const sectionH = 1180;
  const startY = heroY + heroH + 46;
  return (
    <AbsoluteFill style={{background: '#181426'}}>
      <svg width="2160" height="4650" viewBox="0 0 2160 4650">
        <Label x={1080} y={104} text="TRIO KARAKTER TETAP" size={92} color="#FFFFFF" weight={900} />
        <Label x={1080} y={168} size={42} color="#CDC6E1" weight={600}
          text="Raka • Nara • Zayn — dipakai di setiap video" />

        {/* Hero bertiga */}
        <rect x={70} y={heroY} width={2020} height={heroH} rx={40} fill="#FFF7E8" />
        <ellipse cx={1080} cy={heroY + 392} rx={760} ry={330} fill="#FFE9C9" />
        <TrioCharacter name="nara" x={520} y={heroY + 648} scale={0.80} expression="happy" />
        <TrioCharacter name="zayn" x={1640} y={heroY + 648} scale={0.80} expression="happy" />
        <TrioCharacter name="raka" x={1080} y={heroY + 668} scale={0.92} expression="happy" />
        <Label x={520} y={heroY + 736} text="NARA" size={52} color={TRIO_COLORS.nara.accent} weight={900} />
        <Label x={1080} y={heroY + 748} text="RAKA" size={58} color={TRIO_COLORS.raka.accent} weight={900} />
        <Label x={1640} y={heroY + 736} text="ZAYN" size={52} color="#1CA058" weight={900} />

        {CHARACTERS.map((c, idx) => {
          const y0 = startY + idx * sectionH;
          return (
            <g key={c.name}>
              <rect x={70} y={y0} width={2020} height={sectionH - 36} rx={40}
                fill={c.panel} stroke={c.accent} strokeWidth={6} />
              <Label x={330} y={y0 + 92} text={c.title} size={76} color={c.accent} weight={900} />
              <text x={560} y={y0 + 88} fontFamily={FONT} fontWeight="700" fontSize="40" fill="#6B5B73">
                {c.role}
              </text>
              {/* tampak depan / samping / belakang */}
              {([['front', 'Depan'], ['side', 'Samping'], ['back', 'Belakang']] as const).map(([view, label], i) => {
                const cx = 300 + i * 360;
                const ground = y0 + 560;
                return (
                  <g key={view}>
                    <TrioCharacter name={c.name} x={cx} y={ground} scale={0.62} view={view}
                      pose={view === 'side' ? 'walk' : 'idle'} walkPhase={0.9} expression="happy" />
                    <Label x={cx} y={ground + 54} text={label} size={40} color="#6B5B73" />
                  </g>
                );
              })}
              {/* ekspresi 2x2 */}
              <Label x={1620} y={y0 + 168} text="Ekspresi" size={44} color="#6B5B73" />
              {EXPRESSIONS.map(([expr, label], i) => {
                const cx = 1420 + (i % 2) * 400;
                const cy = y0 + 300 + Math.floor(i / 2) * 248;
                return (
                  <g key={expr}>
                    <g transform={`translate(${cx} ${cy}) scale(0.54)`}>
                      <TrioHead name={c.name} expression={expr} />
                    </g>
                    <Label x={cx} y={cy + 112} text={label} size={38} color="#6B5B73" />
                  </g>
                );
              })}
              {/* pose */}
              {POSES.map((p, i) => {
                const cx = 320 + i * 520;
                const ground = y0 + 1046;
                return (
                  <g key={p.label}>
                    <TrioCharacter name={c.name} x={cx} y={ground - (p.pose === 'jump' ? 44 : 0)}
                      scale={0.42} view={p.view} pose={p.pose} walkPhase={p.phase} expression={p.expr} />
                    <Label x={cx} y={ground + 48} text={p.label} size={38} color="#6B5B73" />
                  </g>
                );
              })}
            </g>
          );
        })}
        <Label x={1080} y={4612} size={38} color="#CDC6E1" weight={600}
          text="Awal video bertiga • tiap adegan fokus 1–2 • akhir bertiga lagi" />
      </svg>
    </AbsoluteFill>
  );
};

const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const lerp = (t: number, a: number, b: number, c: number, d: number) =>
  interpolate(t, [a, b], [c, d], clamp);
const smooth = (t: number, a: number, b: number, c: number, d: number) => {
  const u = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return c + (d - c) * (u * u * (3 - 2 * u));
};

export const TrioMotionTest: React.FC = () => {
  const frame = useCurrentFrame();
  const ground = 1560;
  // 0-75 masuk jalan bersama, 75-95 berhenti, 95-128 Raka menunjuk,
  // 128-158 Nara terkejut, 158-192 Zayn melompat, 192-240 melambai.
  const enter = smooth(frame, 0, 75, 0, 1);
  const walking = frame < 78;
  const phase = frame * 0.42;
  const settle = frame >= 75 && frame < 95 ? Math.sin((frame - 75) / 20 * Math.PI) * -8 : 0;

  const rakaX = lerp(enter, 0, 1, -110, 540);
  const naraX = lerp(enter, 0, 1, -440, 210);
  const zaynX = lerp(enter, 0, 1, 220, 870);
  const scaleIn = lerp(enter, 0, 1, 0.82, 1);

  const pointArm = frame >= 95 && frame < 132
    ? smooth(frame, 95, 108, 18, 60) - smooth(frame, 120, 132, 0, 42)
    : undefined;
  const rakaExpr: TrioExpression = frame >= 95 && frame < 132 ? 'surprised' : 'happy';

  const naraSurprised = frame >= 128 && frame < 162;
  const naraHop = naraSurprised ? -Math.sin(Math.min(1, (frame - 128) / 22) * Math.PI) * 46 : 0;
  const naraExpr: TrioExpression = naraSurprised ? 'surprised' : 'happy';

  const zaynCrouch = frame >= 158 && frame < 168 ? Math.sin((frame - 158) / 10 * Math.PI) * 26 : 0;
  const zaynJump = frame >= 168 && frame < 196
    ? -Math.sin((frame - 168) / 28 * Math.PI) * 190 : 0;
  const zaynPose: TrioPose = frame >= 168 && frame < 196 ? 'jump' : walking ? 'walk' : 'idle';

  const waving = frame >= 196;
  const wavePhase = frame * 0.55;
  const bounce = waving ? -Math.abs(Math.sin(frame * 0.32)) * 22 : 0;

  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#FFF3D9 0%,#FFE3EE 55%,#DFF3FF 100%)'}}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <circle cx={170} cy={300} r={120} fill="#FFFFFF" opacity={0.55} />
        <circle cx={910} cy={430} r={150} fill="#FFFFFF" opacity={0.45} />
        <circle cx={540} cy={210} r={90} fill="#FFFFFF" opacity={0.4} />
        <ellipse cx={540} cy={ground + 26} rx={520} ry={86} fill="#BFE8C9" />
        <ellipse cx={540} cy={ground + 10} rx={430} ry={62} fill="#D8F5DF" />
        <TrioCharacter name="nara" x={naraX} y={ground} scale={0.88 * scaleIn}
          pose={walking ? 'walk' : 'idle'}
          walkPhase={phase} bob={settle + naraHop + bounce}
          armAngleL={waving ? -138 - Math.sin(wavePhase) * 18 : undefined}
          expression={naraExpr} />
        <TrioCharacter name="zayn" x={zaynX} y={ground} scale={0.88 * scaleIn}
          pose={waving ? 'idle' : zaynPose}
          walkPhase={phase + 1.2}
          armAngle={waving ? 138 + Math.sin(wavePhase + 1.4) * 18 : undefined}
          bob={settle + zaynCrouch + zaynJump + bounce} expression="happy" />
        <TrioCharacter name="raka" x={rakaX} y={ground + 26} scale={0.98 * scaleIn}
          pose={walking ? 'walk' : frame >= 95 && frame < 132 ? 'point' : 'idle'}
          walkPhase={phase + 0.6}
          bob={settle + bounce} expression={rakaExpr}
          armAngle={waving ? 132 + Math.sin(wavePhase + 0.7) * 16 : pointArm} />
      </svg>
    </AbsoluteFill>
  );
};

/** Komposisi transparan untuk PNG (tanpa latar). */
export const TrioTogether: React.FC = () => (
  <AbsoluteFill>
    <svg width="1800" height="1200" viewBox="0 0 1800 1200">
      <TrioCharacter name="nara" x={430} y={1080} scale={1.18} expression="happy" shadow={false} />
      <TrioCharacter name="zayn" x={1370} y={1080} scale={1.18} expression="happy" shadow={false} />
      <TrioCharacter name="raka" x={900} y={1120} scale={1.38} expression="happy" shadow={false} />
    </svg>
  </AbsoluteFill>
);

const SingleFront: React.FC<{name: TrioName}> = ({name}) => (
  <AbsoluteFill>
    <svg width="900" height="1200" viewBox="0 0 900 1200">
      <TrioCharacter name={name} x={450} y={1120} scale={1.38} expression="happy" shadow={false} />
    </svg>
  </AbsoluteFill>
);
export const RakaFront: React.FC = () => <SingleFront name="raka" />;
export const NaraFront: React.FC = () => <SingleFront name="nara" />;
export const ZaynFront: React.FC = () => <SingleFront name="zayn" />;
