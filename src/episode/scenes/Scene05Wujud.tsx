import React from 'react';
import { useCurrentFrame } from 'remotion';
import { ease, move } from '../../components/ThreeHelpers';
import { MicroPill, OpenCanvasHeader } from '../../components/MicroHUD';
import { EpisodeStage } from '../stage/EpisodeStage';

export const Scene05Wujud: React.FC<{ beats: number[]; durationInFrames: number }> = ({ beats, durationInFrames }) => {
  const f = useCurrentFrame();
  const b1 = beats[1] ?? 105;
  const b2 = beats[2] ?? 328;
  const b3 = beats[3] ?? 512;
  const progress = move(f, 0, durationInFrames - 12);
  const phase = ease(move(f, b1, b3 + 60));
  return (
    <>
      <EpisodeStage frame={f} view="bp-xray-detail" world="blueprint" progress={progress} level={0.6} xray={0.5} phase={phase} mode="phase" />
      <OpenCanvasHeader kicker="Suhu tetap, wujud berubah" headline="Es mencair · Air" accent="mendidih di 100 °C" />
      {f >= b1 && <MicroPill top={1080} accent="#38BDF8">Es 0 °C → air 0 °C · Air 100 °C → uap 100 °C</MicroPill>}
      {f >= b2 && <MicroPill top={1210} accent="#FACC15">Kalor ubah wujud: Q = m × L</MicroPill>}
      {f >= b3 && <MicroPill top={1340} accent="#22C55E">1 kg es 0 °C → 336.000 J untuk mencair</MicroPill>}
    </>
  );
};
