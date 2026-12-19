# Ep12 Kalor 3D — Tes Render GitHub Actions

Proyek Remotion + Three.js mandiri untuk episode **Ep12 Kalor — "Kenapa Sendok Logam Terasa Lebih Panas?"** (Afif Edu).

- 7 scene, 3.757 frame, 1080×1920, 30 fps, MP4 H.264 + AAC, ±125 detik
- Narasi Bahasa Indonesia sudah digenerate (Muse TTS) di `public/audio/vo/1.mp3`–`7.mp3`
- Panggung 3D modular di `src/episode/stage/KalorInstruments3D.tsx`

## Cara render

Workflow `.github/workflows/render.yml` jalan otomatis tiap push ke `main`:

1. 4 job paralel merender masing-masing 1 chunk (`--frames` 0–939, 940–1879, 1880–2819, 2820–3756).
2. Job `stitch` menggabung 4 chunk dengan ffmpeg concat, mengunggah MP4 jadi artifact `ep12-kalor-3d`, dan mem-publish-nya ke branch `output`.

Render lokal (VM Muse, SwiftShader, `--concurrency=1`):

```bash
npm ci --ignore-scripts --no-audit --no-fund
npx remotion render AfifEduEpisode out/ep12-kalor-3d.mp4 \
  --concurrency=1 --codec=h264 --crf=18 --pixel-format=yuv420p --gl=angle
```

Pembanding yang sudah diukur (17 Des 2026): Simular Box merender penuh ±23 menit (4 vCPU, 8 GB RAM), tapi end-to-end ±50 menit karena unduhan base64.
