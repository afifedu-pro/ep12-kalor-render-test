import React from 'react';
import { useCurrentFrame } from 'remotion';
import { ease, mix, move } from '../../components/ThreeHelpers';
import { OpenCanvasHeader, StepMathCard, type MathStepRow } from '../../components/MicroHUD';
import { EpisodeStage } from '../stage/EpisodeStage';

const KALOR_STEPS: MathStepRow[] = [
  { label: '1. Rumus kalor (Q = m × c × ΔT)', expression: 'Q = 0,5 kg × 4.200 J/kg°C × 50 °C', tone: 'blue' },
  { label: '2. Perubahan suhu (ΔT = 75 − 25)', expression: 'ΔT = 50 °C', resultChip: '50 °C', tone: 'orange' },
  { label: '3. Kalor yang diserap air', expression: 'Q = 0,5 × 4.200 × 50 =', resultChip: '105.000 J', tone: 'green' },
];

export const Scene04Rumus: React.FC<{ beats: number[]; durationInFrames: number }> = ({ beats, durationInFrames }) => {
  const f = useCurrentFrame();
  const b1 = beats[1] ?? 242;
  const b2 = beats[2] ?? 350;
  const b3 = beats[3] ?? 551;
  const progress = move(f, 0, durationInFrames - 12);
  const level = mix(0.1, 0.95, ease(move(f, b2, b3 + 40)));
  const visibleSteps = f < b1 ? 1 : f < b2 ? 1 : f < b3 ? 2 : 3;
  return (
    <>
      <EpisodeStage frame={f} view="bp-math" world="blueprint" progress={progress} level={level} xray={0.85} phase={0.8} mode="math" />
      <OpenCanvasHeader kicker="Contoh hitung bertahap" headline="Q = m × c × ΔT" accent="0,5 kg air · 25 → 75 °C" />
      <StepMathCard title="HITUNG KALOR" badge="Q = m c ΔT" rows={KALOR_STEPS} visibleSteps={visibleSteps} top={620} left={72} right={92} />
    </>
  );
};
