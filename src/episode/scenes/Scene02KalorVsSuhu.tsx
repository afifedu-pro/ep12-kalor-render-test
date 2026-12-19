import React from 'react';
import { useCurrentFrame } from 'remotion';
import { ease, mix, move } from '../../components/ThreeHelpers';
import { MicroCallout, MiniTelemetryGauge, MythFactBadge, OpenCanvasHeader } from '../../components/MicroHUD';
import { episodeCamera, EpisodeStage } from '../stage/EpisodeStage';

export const Scene02KalorVsSuhu: React.FC<{ beats: number[]; durationInFrames: number }> = ({ beats, durationInFrames }) => {
  const f = useCurrentFrame();
  const b1 = beats[1] ?? 201;
  const b2 = beats[2] ?? 330;
  const progress = move(f, 0, durationInFrames - 12);
  const phase = ease(move(f, 20, b1));
  const cam = episodeCamera('bp-overview', progress);
  return (
    <>
      <EpisodeStage frame={f} view="bp-overview" world="blueprint" progress={progress} level={0.6} xray={0} phase={phase} mode="hotcold" />
      <OpenCanvasHeader kicker="Kalor bukan suhu" headline="Kalor = energi" accent="yang berpindah" />
      <MicroCallout camera={cam} point3D={[-0.95, 1.9, 0.3]} boxAt={[250, 1250]} title="PANAS · 80 °C" detail="suhu tinggi" dotColor="#F97316" opacity={1} />
      <MicroCallout camera={cam} point3D={[0.95, 1.9, 0.3]} boxAt={[800, 1250]} title="DINGIN · 20 °C" detail="suhu rendah" dotColor="#38BDF8" opacity={ease(move(f, b1, b1 + 14))} />
      {f >= b1 && <MythFactBadge mythText="Kalor = suhu" factText="Kalor = energi, suhu = ukurannya" flipProgress={move(f, b1, b2)} top={468} />}
      {f >= b2 && <MiniTelemetryGauge valueText="1 kal" label="= 4,2 J" fraction={0.42} accent="#FACC15" top={700} left={72} opacity={ease(move(f, b2, b2 + 12))} />}
    </>
  );
};
