# Guci Delapan Naga — animasi vertikal

Project Remotion + three.js untuk animasi 65 detik (1080 × 1920, 30 fps) sesuai PRD v1.0.
Saat ini berisi **sampel 10 detik** (frame 0000–0299: S01, S02, awal S03).

## Struktur
- `src/Sample10.tsx` — susunan bidikan S01–S03 dan takarir
- `src/components/Jar3D.tsx` — guci 3D: 8 modul naga/katak berjarak 45°, rahang berengsel, bola jatuh
- `src/components/Characters.tsx` — Kaisar, Penemu, Penjaga (SVG 2D)
- `src/components/Hall.tsx` — latar aula takhta berlapis
- `src/components/Subtitles.tsx` — takarir 72 px, tepi 6 px, pusat 70% tinggi
- `audio/make_sample_audio.py` — audio sementara (musik, klik, denting, tawa, desir)

## Render
```bash
npm install
npx remotion studio                       # pratinjau
npx remotion render src/index.ts Sample10 out/seq --sequence --image-format=png --concurrency=1 --gl=swangle
python3 audio/make_sample_audio.py out/sample_audio.wav
ffmpeg -framerate 30 -i out/seq/element-%03d.png -i out/sample_audio.wav -map 0:v -map 1:a \
  -c:v libx264 -crf 18 -pix_fmt yuv420p -af loudnorm=I=-14:TP=-1.5 -ar 48000 -c:a aac -shortest out/Sample10.mp4
```
Komposisi `Sample10NoText` menghasilkan versi tanpa takarir.
