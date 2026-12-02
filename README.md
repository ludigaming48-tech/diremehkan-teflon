# teflon — serial "Yang Diremehkan, Ternyata…"

Komposisi: `TeflonShort` (Remotion 4 + Three.js, 1080×1920, 30 fps, 1889 frame = 62.967 dtk).
Dibuat dari template Kentang v3 (`../template/`, lihat `../SETUP.md`).

- Dunia 3D: `src/videos/teflon/` (world/paint/build/cast/lights/grade/story/words/Bridge).
- Audio: `../audio/mix.wav` — TIDAK ikut di repo ini; mux di VM setelah render.

## Cara render

1. Tab **Actions** > **Render TeflonShort chunks** > **Run workflow** > mode `test`
   (30 frame pertama — validasi pipeline: npm ci + Chrome + TeflonShort jalan).
2. Kalau test lolos, Run workflow > mode `full` (10 job paralel).
3. Download 10 artifact `teflon-p*.zip`, taruh di `out/teflon/frames-*/`,
   rakit mp4 bisu, lalu mux `../audio/mix.wav` di VM:
   `ffmpeg -framerate 30 -i out/teflon/frames-%04d.jpg -i ../audio/mix.wav -c:v libx264 -pix_fmt yuv420p -c:a aac -shortest teflon-final.mp4`
   (lalu loudnorm -14 LUFS seperti Kentang v3 bila perlu).

## Rentang chunk (dihitung dari TOTAL=1889, bukan copy-paste Kentang)

| chunk | range |
|-------|-------|
| p01 | 0-188 |
| p02 | 189-377 |
| p03 | 378-566 |
| p04 | 567-755 |
| p05 | 756-944 |
| p06 | 945-1133 |
| p07 | 1134-1322 |
| p08 | 1323-1511 |
| p09 | 1512-1700 |
| p10 | 1701-1888 |


Tidak ada mining / crypto — ini render video biasa (Remotion + Three.js).
