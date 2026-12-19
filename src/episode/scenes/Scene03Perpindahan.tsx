import React from 'react';
import { useCurrentFrame } from 'remotion';
import { ease, move } from '../../components/ThreeHelpers';
import { MicroPill, OpenCanvasHeader } from '../../components/MicroHUD';
import { EpisodeStage } from '../stage/EpisodeStage';
import type { KalorMode } from '../stage/KalorInstruments3D';

export const Scene03Perpindahan: React.FC<{ beats: number[]; durationInFrames: number }> = ({ beats, durationInFrames }) => {
  const f = useCurrentFrame();
  const b1 = beats[1] ?? 77;
  const b2 = beats[2] ?? 230;
  const b3 = beats[3] ?? 398;
  const progress = move(f, 0, durationInFrames - 12);
  const demo: KalorMode = f < b1 ? 'conduction' : f < b2 ? 'conduction' : f < b3 ? 'convection' : 'radiation';
  const phase = f < b2 ? move(f, b1, b2) : f < b3 ? move(f, b2, b3) : move(f, b3, durationInFrames - 20);
  const label = f < b1 ? 'Tiga cara kalor berpindah' : f < b2 ? 'KONDUKSI · sentuhan langsung' : f < b3 ? 'KONVEKSI · aliran zat' : 'RADIASI · tanpa zat perantara';
  return (
    <>
      <EpisodeStage frame={f} view="bp-overview" world="blueprint" progress={progress} level={0.7} xray={f < b2 ? 0.6 : 0} phase={ease(phase)} mode={demo} />
      <OpenCanvasHeader kicker="Tiga cara berpindah" headline="Konduksi · Konveksi" accent="· Radiasi" />
      <MicroPill top={1180} accent="#F97316">{label}</MicroPill>
      {f >= b2 && <MicroPill top={1300} accent="#38BDF8">Panas merambat di sendok logam · Air panas naik saat mendidih · Panas matahari sampai ke bumi</MicroPill>}
    </>
  );
};
