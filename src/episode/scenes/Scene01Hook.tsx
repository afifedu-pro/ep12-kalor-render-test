import React from 'react';
import { useCurrentFrame } from 'remotion';
import { ease, move } from '../../components/ThreeHelpers';
import { MicroCallout, MiniTelemetryGauge, OpenCanvasHeader } from '../../components/MicroHUD';
import { episodeCamera, EpisodeStage } from '../stage/EpisodeStage';

export const Scene01Hook: React.FC<{ beats: number[]; durationInFrames: number }> = ({ beats, durationInFrames }) => {
  const f = useCurrentFrame();
  const b1 = beats[1] ?? 255;
  const b2 = beats[2] ?? 306;
  const progress = move(f, 0, durationInFrames - 12);
  const level = ease(move(f, 16, b1));
  const cam = episodeCamera('hook-wide', progress);
  const headerAlpha = 1 - ease(move(f, durationInFrames - 20, durationInFrames - 3));
  return (
    <>
      <EpisodeStage frame={f} view="hook-wide" world="grounded" progress={progress} level={level} xray={0} mode="spoons" />
      <OpenCanvasHeader kicker="Eksperimen sendok panas" headline={f < b1 ? 'Suhunya sama,' : 'Yang berpindah'} accent={f < b1 ? 'rasanya beda?' : 'adalah kalor'} dark={false} opacity={headerAlpha} />
      <MicroCallout camera={cam} point3D={[-1.15, 2.5, 0.15]} boxAt={[245, 1280]} title="SENDOK LOGAM" detail="panas merambat cepat" dotColor="#F97316" opacity={headerAlpha} />
      <MicroCallout camera={cam} point3D={[1.15, 2.5, 0.15]} boxAt={[800, 1280]} title="GAGANG KAYU" detail="panas merambat lambat" dotColor="#38BDF8" opacity={ease(move(f, 60, 74)) * headerAlpha} />
      {f >= b1 && (
        <MiniTelemetryGauge valueText="80 °C" label="Suhu air sama" fraction={0.8} accent="#F97316" top={475} left={72} opacity={ease(move(f, b1, b1 + 12)) * headerAlpha} />
      )}
      {f >= b2 && (
        <MiniTelemetryGauge valueText="Kalor" label="Energi berpindah" fraction={1} accent="#FACC15" top={475} left={300} opacity={ease(move(f, b2, b2 + 12)) * headerAlpha} />
      )}
    </>
  );
};
