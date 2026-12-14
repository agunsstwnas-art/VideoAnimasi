# Guci Delapan Naga — Prompt Google Flow untuk S01–S02 (v2, disesuaikan dengan gaya referensi)

Target: 7,4 detik pertama versi produksi (S01 0,0–5,0 dtk, S02 5,0–7,4 dtk).
Gambar: **Nano Banana Pro**. Video: **Gemini Omni Flash 1.2**, menu Frames dengan start frame.
Prompt tetap berbahasa Inggris. Takarir, narasi Indonesia, dan musik ditambahkan saat penyuntingan.

## Yang berubah dari v1 (hasil membaca ulang referensi)

| Unsur | v1 (salah) | Referensi (v2) |
|---|---|---|
| Tokoh | Kartun bulat biasa, jubah lebar, tangan bulat | **Tokoh doodle**: kepala bulat putih bergaris tinta goyang, **badan kapsul tegak** seperti pil, **lengan satu garis tinta tipis** dengan tangan kecil, kaki lidi |
| Gaya campuran | Semua 2D | **Campuran**: tokoh 2D datar, naga emas dan katak berupa **render 3D realistis bersisik**, latar dilukis detail dengan depth of field |
| Aula | Aula istana Tiongkok merah-emas | **Aula kastil Romanesque-Gotik**: tiang batu abu-abu, lengkung batu, jendela mawar kaca patri biru-kuning, kanopi merah motif fleur-de-lis, takhta Gotik emas, karpet biru berbingkai belah ketupat merah-emas, kandil besi, anglo api |
| Guci | Perunggu dengan cincin emas | **Logam perak-abu-abu matte**, bentuk lonceng tegak, tutup kubah dengan kenop bulat |
| Katak | Perunggu kehijauan imut | **Katak batu abu-abu realistis** yang berjongkok, mulut bulat menganga |
| Bola | Perunggu gelap | **Kuningan mengilap** dengan kilau bintang |
| Efek | Tidak ada | **Garis kecepatan manga**, tetes keringat biru, bola "bayangan" berupa lingkaran emas transparan bergaris putus-putus |

Lambang perisai di takhta dan pola selempang tokoh referensi sengaja tidak disalin persis. Gayanya sama, tapi detail desainnya milik kita sendiri.

---

## 1. Blok yang ditempel ulang di setiap prompt

**STYLE BLOCK**
```
Style: mixed-media 2D/3D cartoon for a vertical short. Characters are flat hand-drawn doodle figures: a large perfectly round white head outlined in slightly wobbly black ink, simple line-drawn faces (short dash eyebrows, small dot or ring eyes, tiny mouth), soft pink blush when amused. Each body is a tall upright rounded capsule like a standing pill, filled with flat color and light cel shading. Arms are single thin black ink lines ending in tiny round hands; legs are thin black stick lines barely showing under the robe. Backgrounds are richly painted storybook castle interiors with soft depth of field. The gold dragon heads and the stone toads are rendered in realistic 3D with scaly texture and glossy highlights, deliberately contrasting with the flat doodle characters.
```

**HALL**
```
The hall: a Romanesque-Gothic stone throne hall. Grey stone columns with carved capitals, round stone arches, a large rose window of blue and amber stained glass high on the back wall. A raised throne platform under a red velvet canopy with scalloped gold-fringed valance, the wall behind covered in red fleur-de-lis wallpaper. A Gothic gilded throne with pointed spires and a crimson diamond-tufted backrest. Red drapes tied back with gold cords, wrought-iron candelabras with lit candles, a low iron brazier with yellow flames. A royal-blue carpet with a red and gold diamond border runs up to the throne. Warm candle and fire light against cool grey stone.
```

**INVENTOR**
```
The inventor: doodle figure with a round white head and deadpan half-lidded eyes. Black hair drawn as a tall rounded bun with thin vertical stripes, pierced horizontally by a long gold hairpin with a round jade-green bead on one end. Royal-blue capsule robe (#2E5BB8) with a white crossed collar forming a narrow V at the chest and a wide golden-yellow sash band (#F0B53A) at the waist.
```

**EMPEROR**
```
The Emperor: doodle figure with a round white head, half-closed bored eyes, a thin black drooping mustache drawn like an upside-down U, soft pink cheeks. Flat black rectangular mortarboard-style crown edged in gold, with short strings of small jade-green and red beads dangling at the corners. Dark indigo-purple capsule robe (#2D2550) with a single red-and-gold diagonal sash across the chest and a red band near the hem.
```

**GUARDS**
```
Two palace guards, doodle figures with round white heads. Grey segmented scale helmets with a gold headband and a small red tuft on top. Torso of grey-blue scale armor with a round polished steel mirror plate at the chest, a brown leather belt, a dark red skirt. Each holds a tall wooden halberd with a crescent steel blade. Guard A: stern face, one eyebrow pressed low. Guard B: smug sideways glance.
```

**JAR**
```
The jar: a massive matte pale silver-grey metal vessel shaped like a tall bell with straight sides, a domed lid and a round knob on top, about twice the inventor's height. Eight realistic gold dragon heads with long crocodile-like scaly snouts, sharp white teeth and small swept-back horns jut out from round sockets evenly spaced around its upper body; each grips one shiny brass ball in its open jaws. Eight realistic grey stone toads crouch on the floor in a ring around its base, each directly below a dragon, mouths stretched into wide round openings facing up.
```

---

## 2. Aset dasar (Nano Banana Pro)

Buat 2–4 varian per aset di 1K, pilih yang terbaik, lalu ulangi di 2K. Kalau gambar sudah 80% benar, minta satu perubahan saja. Jangan generate ulang dari awal.

### A1 — Aula takhta kosong (9:16)
```
Create an empty background plate for a vertical cartoon short: the throne hall seen from the floor near the entrance, looking straight up the blue carpet toward the throne platform in the upper center. Stone columns frame both sides, the rose window glows high above the canopy, a brazier burns at the lower left. Warm candle light pools on the carpet; the far stone walls fall into cool grey shadow. The hall stands empty, the throne bare.
[HALL]
[STYLE BLOCK]
Format: 9:16.
```

### A2 — Lembar karakter Penemu (16:9)
```
Create a character sheet on a plain light warm-grey background (#ECE8E2). Top row: the inventor full body in front, three-quarter and side views, standing on one baseline, head roughly as wide as the capsule body. Bottom row: four head close-ups of the same inventor — deadpan with half-lidded eyes and a flat mouth; alarmed with eyes turned into wide rings with tiny dot pupils and a blue sweat drop on his left temple; shouting with a wide open mouth; pointing with one thin ink-line arm and a tiny index finger.
[INVENTOR]
[STYLE BLOCK]
Format: 16:9.
```

### A3 — Lembar karakter Kaisar (16:9)
```
Create a character sheet on a plain light warm-grey background (#ECE8E2). Top row: the Emperor full body in front and three-quarter view, plus one full-body pose bent forward laughing. Bottom row: three head close-ups — bored with half-closed eyes and the drooping mustache; smug with one eyebrow raised; laughing with eyes squeezed into upward arcs, a wide toothy grin, pink cheeks and tears streaming from both eyes.
[EMPEROR]
[STYLE BLOCK]
Format: 16:9.
```

### A4 — Lembar karakter dua penjaga (16:9)
```
Create a character sheet on a plain light warm-grey background (#ECE8E2) showing the two guards side by side in front and three-quarter views, each holding his halberd upright, plus one head close-up of each laughing with eyes squeezed shut, a toothy grin and tears.
[GUARDS]
[STYLE BLOCK]
Format: 16:9.
```

### A5 — Guci di aula (9:16)
```
Create a medium-wide shot of the jar standing on the blue carpet in the middle of the hall from the attached background, seen from a slightly high three-quarter angle so all eight dragon heads and all eight toads can be counted. Candle light draws one bright star-shaped glint on each brass ball; the stone toads cast soft shadows on the carpet.
[JAR]
[STYLE BLOCK]
Format: 9:16.
```
Lampirkan A1, lalu tulis: "Use the attached image only as the hall background." Hitung hasilnya, harus tepat 8 naga dan 8 katak.

---

## 3. Start frame per klip (Nano Banana Pro, 9:16)

### K1 — Penemu memasang bola (untuk C1)
Referensi: A2 (Penemu), A5 (guci dan aula).
```
Use the first image only for the inventor's appearance. Use the second image only for the jar, dragons, toads and hall.
Create a medium shot: the inventor stands at the left third of the frame in front of the jar, which fills the right half. His thin ink-line arm reaches up and his tiny hand holds a shiny brass ball just in front of the open jaws of one gold dragon head at his eye level. His face is deadpan, eyes half-lidded on the dragon. A stone toad crouches on the carpet below the dragon, mouth gaping. Behind them, softly blurred, the throne platform under its red canopy and the glowing rose window; a brazier flickers at the left edge.
[STYLE BLOCK]
Format: 9:16.
```

### K2 — Close-up naga 3D (untuk C2)
Referensi: A5.
```
Use the attached image only for the dragon head, the brass ball and the jar surface.
Create an extreme close-up of one realistic gold dragon head jutting from the jar's matte silver side, seen in three-quarter profile, scaly snout pointing left, jaws open showing rows of sharp white teeth and a dark red mouth. The tip of a thin black ink-line doodle arm with a tiny hand enters from the lower left, holding a shiny brass ball just outside the gap between the teeth. Behind, out of focus, the warm orange blur of a burning brazier and the soft shapes of stone columns.
[STYLE BLOCK]
Format: 9:16.
```

### K3 — Kaisar dan penjaga (untuk C3)
Referensi: A3 (Kaisar), A4 (penjaga), A1 (aula).
```
Use the first image only for the Emperor, the second only for the two guards, the third only for the hall.
Create a wide shot looking up the blue carpet at the throne platform: the Emperor stands centered in front of the Gothic throne, bored, mustache drooping, eyes half closed. Guard A stands on his left, Guard B on his right, halberds upright. In the blurred lower foreground, the domed lid and knob of the silver jar fill the bottom quarter of the frame, framing the throne over its curve. Candles burn on tall candelabras at both edges.
[STYLE BLOCK]
Format: 9:16.
```

### K4 — Penemu menunjuk dengan bola bayangan (untuk C4)
Referensi: A2, A5.
```
Use the first image only for the inventor's appearance. Use the second image only for the jar, dragons, toads and hall.
Create a medium shot: the inventor stands at the left third beside the jar, one thin ink-line arm pointing down at the stone toad on the carpet, his other arm hanging. Eyebrows raised, mouth open mid-sentence. Between the dragon head and the toad's open mouth floats a translucent golden circle drawn with a dashed outline — a ghost of the ball showing where it would fall. Rose window and red canopy glow softly behind.
[STYLE BLOCK]
Format: 9:16.
```

### K5 — "Lari!" (untuk C5)
Referensi: A2, A1.
```
Use the first image only for the inventor's appearance. Use the second image only for the hall background.
Create a medium close-up: the inventor faces the camera, eyes turned into wide rings with tiny dot pupils, eyebrows pushed down hard, mouth open in a shout, a blue sweat drop on his left temple. One thin ink-line arm jabs sharply to the left, tiny index finger pointing off-frame. White manga speed lines burst radially from behind his head toward the frame edges. The stone columns and rose window blur behind him.
[STYLE BLOCK]
Format: 9:16.
```

### K6 — Tawa (untuk C6)
Referensi: A3, A4, A1.
```
Use the first image only for the Emperor, the second only for the two guards, the third only for the hall.
Create a medium-wide shot of the throne platform: the Emperor stands centered in front of the throne, just starting to crack — mustache tips twitching up, eyes squinting, cheeks turning pink. Guard A on the left and Guard B on the right press their lips tight, holding back laughter, halberds upright. Red drapes and gold candelabras frame both sides; the blue carpet with its red and gold diamond border fills the bottom of the frame.
[STYLE BLOCK]
Format: 9:16.
```

---

## 4. Klip video (Omni Flash 1.2 → Video → Frames, 9:16, start frame = K1…K6)

Pengaturan: 9:16, buat 2–4 output, draf di 720p lalu upscale klip terpilih ke 1080p.

### C1 — Penemu memasang bola · 4 dtk · K1
```
Use the attached image as the opening frame and keep the doodle character style, the jar and the hall exactly as shown. Single continuous shot, no scene cuts.
Slow push-in toward the dragon head. The inventor's thin ink-line arm pushes the brass ball forward into the dragon's open jaws; the ball clicks into place between the teeth and a small white star glints on it. His face stays deadpan, eyes moving from the ball to the camera. The brazier flames flicker at the left edge.
Final frame: the ball seated in the dragon's jaws, the inventor's half-lidded eyes on the camera.
Audio: low hall ambience, crackling brazier, one crisp metallic click, a tiny sparkle chime. No music, no voices.
No subtitles, no on-screen text.
```

### C2 — Close-up naga · 4 dtk · K2
```
Use the attached image as the opening frame and keep the realistic gold dragon head exactly as shown. Single continuous shot, no scene cuts.
Very slow push-in on the dragon's jaws. The tiny doodle hand pushes the brass ball between the teeth; the jaws close slightly to grip it; a white star-shaped glint flashes on the ball, then the hand withdraws out of frame. Warm brazier light shimmers across the gold scales.
Final frame: the ball gripped between the fangs, glint fading.
Audio: soft metallic scrape, one crisp click, a short sparkle chime, distant fire crackle. No music, no voices.
No subtitles, no on-screen text.
```

### C3 — Kaisar tidak terkesan · 4 dtk · K3
```
Use the attached image as the opening frame and keep the Emperor, both guards, the jar lid and the hall exactly as shown. Single continuous shot, no scene cuts.
The camera cranes slowly up over the blurred curve of the jar lid toward the throne. The Emperor does not move except to let his eyelids sink lower and his mustache droop further. Guard A shifts his weight; Guard B rolls his eyes sideways. Candle flames sway.
Final frame: the Emperor's bored face centered above the jar lid's curve.
Audio: hall ambience, candle flutter, a faint armor clink. No music, no voices.
No subtitles, no on-screen text.
```

### C4 — Menunjuk dan bola bayangan · 5 dtk · K4
```
Use the attached image as the opening frame and keep the inventor, the jar and the dashed ghost circle style exactly as shown. Single continuous shot, no scene cuts. Static camera.
The inventor taps the air toward the toad twice. The translucent dashed golden ghost circle drifts down from the dragon's jaws and drops into the toad's open mouth, fading as it lands. He turns his head to the camera, eyebrows lifting.
The inventor says in Indonesian: "Baginda, kalau bolanya jatuh…"
Final frame: the inventor facing camera, mouth open on the trailing word, the toad's mouth empty again.
Audio: his voice with a short stone-hall echo, a soft ghostly whoosh as the circle falls. No music.
No subtitles, no on-screen text.
```

### C5 — "Lari!" · 4 dtk · K5
```
Use the attached image as the opening frame and keep the inventor and the manga speed lines exactly as shown. Single continuous shot, no scene cuts.
The camera punches in quickly as he shouts; the white speed lines pulse outward. After the shout he freezes, eyes still wide rings, the blue sweat drop sliding down his temple. The speed lines fade out.
The inventor shouts in Indonesian: "Lari!"
Final frame: his frozen face, sweat drop at the jaw, speed lines gone.
Audio: the shout ringing in the stone hall, a sharp whoosh on the punch-in, then sudden silence. No music.
No subtitles, no on-screen text.
```

### C6 — Tawa pertama · 6 dtk · K6
```
Use the attached image as the opening frame and keep the Emperor, both guards and the hall exactly as shown. Single continuous shot, no scene cuts. Static camera.
The Emperor's mustache twitches, then he bursts out laughing: eyes squeeze into upward arcs, a wide toothy grin opens, tears stream from both eyes, he bends forward with his capsule body shaking. Guard A cracks next, laughing with tears and leaning on his halberd; then Guard B leans in, shoulder to the Emperor, crying with laughter. In the last second all three hold the pose.
Final frame: the Emperor bent forward between two laughing guards, tears flying.
Audio: the Emperor's wheezing laugh first, the guards' laughs joining one after another, armor scales rattling, a halberd shaft knocking the floor. No music.
No subtitles, no on-screen text.
```

---

## 5. Pemotongan ke 7,4 detik (dikerjakan saat penyuntingan)

| Versi produksi | Klip | Isi | Titik penting |
|---|---|---|---|
| 0,0–1,4 | C1 | Penemu memegang bola di depan naga | — |
| 1,4–2,4 | C2 | close-up naga, bola terpasang, klik | — |
| 2,4–3,3 | C3 | Kaisar dan penjaga, tidak peduli | — |
| 3,3–4,5 | C4 | menunjuk, bola bayangan jatuh ke katak | — |
| 4,5–5,4 | C5 | "LARI!" dengan garis kecepatan | teriakan di 4,7 dtk (frame 141), musik berhenti |
| 5,4–7,4 | C6 | tawa berlapis sampai menangis | tawa mulai dari Kaisar |

## 6. Cek sebelum memilih take

- Tokoh tetap gaya doodle: badan kapsul dan lengan satu garis. Kalau berubah jadi kartun 3D, generate ulang dengan menambahkan "keep the flat hand-drawn doodle style of the characters".
- Naga dan katak tetap realistis 3D, guci tetap perak-abu-abu.
- Delapan naga dan delapan katak, bola masih di mulut naga (C4 hanya bayangan).
- Tidak ada teks bawaan.
- Kalau pengucapan bahasa Indonesia meleset, generate ulang dengan "No dialogue, mouth moves silently", lalu suaranya diisi saat sulih suara.
- Kalau take sudah 80% benar, pakai edit Omni dengan satu perubahan saja dan tambahkan "Keep everything else the same."
