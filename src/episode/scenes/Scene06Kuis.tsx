import React from 'react';
import { useCurrentFrame } from 'remotion';
import { ease, move } from '../../components/ThreeHelpers';
import { MicroPill, OpenCanvasHeader } from '../../components/MicroHUD';
import { EpisodeStage } from '../stage/EpisodeStage';

export const Scene06Kuis: React.FC<{ beats: number[]; durationInFrames: number }> = ({ beats, durationInFrames }) => {
  const f = useCurrentFrame();
  const b1 = beats[1] ?? 40;
  const b2 = beats[2] ?? 321;
  const progress = move(f, 0, durationInFrames - 12);
  return (
    <>
      <EpisodeStage frame={f} view="quiz-table" world="grounded" progress={progress} level={0.7} xray={0} phase={0.5} mode="quiz" />
      <OpenCanvasHeader kicker="Tantangan Afif Edu" headline="Mana yang butuh" accent="kalor lebih besar?" dark={false} />
      {f >= b1 && (
        <>
          <MicroPill top={1080} left={72} right={560} accent="#38BDF8">A · 1 kg air naik 10 °C</MicroPill>
          <MicroPill top={1080} left={560} right={92} accent="#F97316">B · 2 kg air naik 10 °C</MicroPill>
        </>
      )}
      {f >= b2 && <MicroPill top={1340} accent="#22C55E">Tulis jawaban &amp; alasannya di komentar!</MicroPill>}
    </>
  );
};
