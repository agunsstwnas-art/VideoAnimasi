# Guci Delapan Naga — Prompt Google Flow untuk S01–S02

Target: 7,4 detik pertama versi produksi (S01 Pesan untuk Kaisar 0,0–5,0 dtk, S02 Tawa pertama 5,0–7,4 dtk).
Gambar: **Nano Banana Pro** (Flow → Image). Video: **Gemini Omni Flash 1.2** (Flow → Video → Frames, start frame).
Semua prompt berbahasa Inggris karena model lebih patuh. Takarir, narasi Indonesia dan musik ditambahkan saat penyuntingan.

---

## 0. Lima jangkar (dipegang di semua klip)

| Jangkar | Isi |
|---|---|
| Emosi | Peringatan yang panik dibalas istana yang meremehkan |
| Motif | Kilau logam: satu titik cahaya tajam di bola perunggu dan di gigi naga |
| Objek jangkar | Bola perunggu |
| Patahan | Tawa Kaisar memotong teriakan "Lari!" |
| Gambar akhir | Kaisar membungkuk tertawa di takhta, diapit dua penjaga yang ikut tertawa |

Geometri ruang: takhta selalu di pusat atas dan menghadap kamera. Guci berdiri di tengah aula, lebih dekat ke kamera. Penemu selalu di **kiri** guci dan menunjuk ke **kanan atas**, ke arah kepala naga.

---

## 1. Blok yang ditempel ulang di setiap prompt

**STYLE BLOCK**
```
Style: 2D cartoon animation for a vertical short. Characters have perfectly round off-white heads (#FBF4EA) with thick clean black ink outlines, tiny black dot eyes, minimal mouths, simple tube-shaped robes and small round hands. Backgrounds are richly painted with fine carved ornament and soft depth haze. Metal props (gold dragons, bronze jar, bronze balls, bronze toads) are rendered with glossy semi-3D shading and sharp specular highlights so the eye lands on metal first. Palette: palace gold #D4A537, crimson #A3241E, deep shadow #3A1412, bronze #8A5F32, verdigris #6E7A4E.
```

**INVENTOR**
```
The inventor: slim man, round off-white head, black hair pulled into a tight topknot bun held by a thin gold pin, short black fringe, thin black eyebrows. Long royal-blue robe (#2F5FA8) with a darker navy belt, a white scarf (#F4F1EA) draped over both shoulders with one end hanging down the left side of his chest.
```

**EMPEROR**
```
The Emperor: heavy-set man, round off-white head, thick black handlebar mustache curling outward at both tips, heavy eyelids. Flat black rectangular crown board worn level on his head, with short strings of small jade-green and coral-red beads hanging from its front and back edges. Deep purple robe (#4B2A6E) with a gold collar, wide gold belt with a round red jade buckle at the center.
```

**GUARDS**
```
Two palace guards, clearly different from each other. Guard A: tall and thin. Guard B: short and round. Both have round off-white heads, steel-grey dome helmets with a gold band and a short red plume, dark red tunics with three horizontal steel armor bands across the chest, and each holds a tall wooden spear upright.
```

**JAR**
```
The jar: a massive bronze vessel twice the height of a man, egg-shaped body with a domed lid and a round knob on top, two thin gold rings around its body. Eight gold dragons are spaced evenly around its shoulder, every head pointing downward, each holding one polished bronze ball in its open jaws. Eight squat bronze toads sit on the floor in a ring directly below the dragons, each toad's wide mouth open and facing straight up.
```

---

## 2. Aset dasar (buat sekali, lalu dipakai sebagai referensi)

Buat 2–4 varian per aset di 1K, pilih yang terbaik, lalu ulangi di 2K. Kalau gambar sudah 80% benar, minta satu perubahan saja. Jangan generate ulang dari awal.

### A1 — Latar aula takhta (9:16)
```
Create an empty imperial throne hall background plate for a vertical 2D cartoon animation. In the upper center stands a raised golden throne with a tall crimson tufted backrest shaped like a pointed arch, carved gold dragons coiling up both of its sides. Three gold steps covered by a crimson carpet run from the throne toward the viewer. Tall red lacquer pillars with gold capitals line both sides. Lattice windows on the upper left let warm afternoon light fall in long diagonal shafts with floating dust. Crimson banners hang between the pillars, each with a round gold emblem of a coiled dragon. The floor is dark red and brown checkered stone. Warm gold key light from the upper-left windows, deep crimson shadows pooling in the corners. The hall stands completely empty and still, the throne seat bare.
[STYLE BLOCK]
Format: 9:16.
```

### A2 — Lembar karakter Penemu (16:9)
```
Create a character turnaround sheet for a 2D cartoon animation on a plain warm off-white background (#F3EDE2). Top row: the inventor shown full body in four views — front, three-quarter, side profile, back — same size, standing on one baseline, head as wide as his shoulders, body two heads tall. Bottom row: four head close-ups of the same inventor — calm with a small closed mouth; alarmed with eyes stretched wide and pupils shrunk to dots; shouting with the mouth wide open showing a dark red interior; frozen and sweating with one blue drop on his left temple.
[INVENTOR]
[STYLE BLOCK]
Format: 16:9.
```

### A3 — Lembar karakter Kaisar (16:9)
```
Create a character turnaround sheet for a 2D cartoon animation on a plain warm off-white background (#F3EDE2). Top row: the Emperor full body in front, three-quarter and side views, same size on one baseline, plus one full-body pose doubled forward laughing with one hand slapping his knee. Bottom row: four head close-ups of the same Emperor — unimpressed with half-closed eyelids and right eyebrow arched; sneering with one mustache tip raised; laughing with eyes squeezed into upward arcs and mouth wide open; wiping a tear of laughter.
[EMPEROR]
[STYLE BLOCK]
Format: 16:9.
```

### A4 — Lembar karakter dua penjaga (16:9)
```
Create a character sheet for a 2D cartoon animation on a plain warm off-white background (#F3EDE2) showing two palace guards side by side, each in front view and three-quarter view, plus one head close-up of each laughing with eyes squeezed shut. Keep their body shapes clearly different throughout.
[GUARDS]
[STYLE BLOCK]
Format: 16:9.
```

### A5 — Guci (prop hero, 9:16)
```
Create a prop design image of the jar standing alone in the center of the throne hall from the attached background image, seen from a slightly high three-quarter angle so all eight dragons and all eight toads are countable. Warm gold light from the upper left draws one bright highlight on every bronze ball.
[JAR]
[STYLE BLOCK]
Format: 9:16.
```
Lampirkan A1 dengan peran: "Use the attached image only as the hall background." Sebelum lanjut, hitung naga dan katak di hasil. Jumlahnya harus tepat delapan pasang.

---

## 3. Start frame per klip (Nano Banana Pro, 9:16)

Lampirkan referensi dan tuliskan peran tiap gambar di awal prompt. Satu lembar karakter = satu orang.

### K1 — Bola dipasang (untuk C1)
Referensi: A5 (naga dan bola), A2 (tangan dan lengan baju Penemu).
```
Use the first image only for the dragon head, the bronze ball and the toad design. Use the second image only for the inventor's sleeve color and hand shape.
Create an extreme close-up: the open jaws of one gold dragon head fill the upper half of the frame, its fangs gleaming. A small round off-white cartoon hand, with the edge of a royal-blue sleeve (#2F5FA8), enters from the right and pinches a polished bronze ball, holding it one finger-width short of the gap between the dragon's teeth. Far below, softly out of focus, the open mouth of a bronze toad waits. A warm gold rim light runs along the dragon's snout and puts one sharp highlight on the top of the ball. Behind, the crimson hall dissolves into blur.
[STYLE BLOCK]
Format: 9:16.
```

### K2 — Kaisar di takhta (untuk C2)
Referensi: A3 (Kaisar), A1 (aula).
```
Use the first image only for the Emperor's face, crown and robe. Use the second image only for the throne and hall.
Create a medium shot from a slightly low angle: the Emperor sits centered on the throne, hands resting on his knees, chin raised, heavy eyelids, right eyebrow arched, lips pressed flat under his mustache. A warm light shaft from the upper left falls across his face and crown beads; the crimson tufted backrest glows behind his head like a halo. Dust drifts in the light.
[STYLE BLOCK]
Format: 9:16.
```

### K3 — Penemu menunjuk (untuk C3)
Referensi: A2 (Penemu), A5 (guci di aula).
```
Use the first image only for the inventor's appearance. Use the second image only for the jar and the hall.
Create a medium-wide shot: the inventor stands at the left third of the frame beside the massive jar, which fills the right two-thirds. His right arm is raised, finger pointing up at the nearest dragon head and its bronze ball. His eyes are wide, mouth half open, scarf ends swinging. Far in the background, small and centered, the empty golden throne glows. Warm light from the upper left; the inventor's shadow falls across the jar's bronze belly.
[STYLE BLOCK]
Format: 9:16.
```

### K4 — Bayangan bola jatuh (untuk C4)
Referensi: A5.
```
Use the attached image only for the dragon, ball and toad design.
Create a medium shot looking straight at one dragon head on the jar's shoulder and the bronze toad sitting directly below it on the floor, both fully in frame, the bronze ball still held in the dragon's jaws. The whole image is washed in a pale moonlit blue (#9DB8E8) with a soft white glow bleeding in from the frame edges, like a premonition seen behind closed eyes. Grain of light dust hangs in the air.
[STYLE BLOCK]
Format: 9:16.
```

### K5 — Wajah Penemu (untuk C5)
Referensi: A2, A1.
```
Use the first image only for the inventor's appearance. Use the second image only for the hall background.
Create a close-up: the inventor's round head fills the upper sixty percent of the frame, eyes stretched wide with pinpoint pupils, mouth opening to shout, eyebrows shot up. His white scarf frames the bottom of the frame. Red pillars and a hanging banner blur behind him. Warm light from the left, a cold edge of shadow on the right half of his face.
[STYLE BLOCK]
Format: 9:16.
```

### K6 — Takhta dan penjaga (untuk C6)
Referensi: A3 (Kaisar), A4 (penjaga), A1 (aula).
```
Use the first image only for the Emperor, the second image only for the two guards, the third image only for the throne hall.
Create a wide shot: the Emperor sits on the throne in the upper center, mustache tips just starting to twitch upward, eyes still half closed. Guard A (tall, thin) stands on the lower left, Guard B (short, round) on the lower right, both upright with spears, mouths pressed tight as if holding back a laugh. Crimson carpet leads from the bottom of the frame up the gold steps to the throne. Warm light shafts from upper-left windows.
[STYLE BLOCK]
Format: 9:16.
```

---

## 4. Klip video (Omni Flash 1.2 → Video → Frames, rasio 9:16, start frame = K1…K6)

Pengaturan: 9:16, buat 2–4 output, draf di 720p lalu upscale klip terpilih ke 1080p. Prompt hanya menjelaskan gerak, kamera, cahaya yang berubah dan suara. Isi start frame tidak diulang.

### C1 — S01a Bola terpasang · 4 dtk · start frame K1
```
Use the attached image as the opening frame and keep the dragon, ball and hand exactly as shown. Single continuous shot, no scene cuts.
Camera stays locked with a very slow push-in toward the dragon's jaws. The hand pushes the bronze ball forward and seats it between the gold fangs; the ball wobbles once and settles. The fingers open and the hand withdraws out of frame right. Dust motes drift through the warm light shaft; the highlight on the ball steadies into one bright point.
Final frame: the ball resting still between the fangs, the toad's open mouth blurred far below.
Audio: quiet stone-hall room tone, soft rustle of a silk sleeve, one crisp small metallic click the instant the ball seats. No music, no voices.
No subtitles, no on-screen text.
```

### C2 — S01b Kaisar · 4 dtk · start frame K2
```
Use the attached image as the opening frame and keep the Emperor's face, crown and robe exactly as shown. Single continuous shot, no scene cuts.
Slow push-in from medium shot to medium close-up, stopping on his face. The Emperor barely moves: his eyelids sink a little lower, his right eyebrow lifts a fraction, one tip of his mustache twitches as his lips press flatter. The bead strings on his crown sway and settle.
Final frame: his half-lidded, unimpressed stare straight into the lens.
Audio: hall room tone, a faint wooden creak of the throne, bead strings clicking softly. No music, no voices.
No subtitles, no on-screen text.
```

### C3 — S01c Penemu menunjuk · 5 dtk · start frame K3
```
Use the attached image as the opening frame and keep the inventor and the jar exactly as shown. Single continuous shot, no scene cuts. Static camera.
The inventor jabs his pointing finger up at the dragon twice, then snaps his head toward the camera, toward the throne. His scarf ends swing with the motion and his topknot bobs. On the last word his eyes stretch wider and his raised arm freezes.
The inventor says urgently in Indonesian: "Baginda, kalau bolanya jatuh…"
Final frame: arm locked toward the dragon, mouth open on the trailing word, eyes wide.
Audio: his voice with a short stone-hall echo, robe rustle. No music.
No subtitles, no on-screen text.
```

### C4 — S01d Bayangan · 3 dtk · start frame K4
```
Use the attached image as the opening frame and keep the pale blue dreamlike tint for the whole clip. Single continuous shot, no scene cuts. Static camera.
The dragon's lower jaw hinges open; the bronze ball rolls off its teeth, drops straight down and lands in the toad's open mouth. The toad's body shivers once from the impact. The white glow at the frame edges pulses once on the landing.
Final frame: the ball resting inside the toad's mouth, the dragon's jaws empty above.
Audio: a soft airy whoosh, then one clear resonant bronze chime on impact with a long fading reverb. No music, no voices.
No subtitles, no on-screen text.
```

### C5 — S01e + S02a "Lari!" lalu membeku · 5 dtk · start frame K5
```
Use the attached image as the opening frame and keep the inventor's face exactly as shown. Single continuous shot, no scene cuts.
He sucks in a sharp breath, then shouts with full force; on the shout the camera punches in quickly and shakes for a moment. After the shout he freezes: eyes stay stretched wide, a single blue drop of sweat slides from his temple down to his jaw, his lower lip trembles.
The inventor shouts in Indonesian: "Lari!"
Final frame: his frozen alarmed face, the sweat drop at the jawline.
Audio: sharp inhale, the shout ringing through the stone hall, then sudden silence with only a fading echo. No music.
No subtitles, no on-screen text.
```

### C6 — S02b Tawa pertama · 6 dtk · start frame K6
```
Use the attached image as the opening frame and keep the Emperor, both guards and the throne exactly as shown. Single continuous shot, no scene cuts. Static wide camera.
The Emperor's mustache twitches twice, then he bursts out laughing: eyes squeeze shut into upward arcs, mouth opens wide, he doubles forward and slaps his knee, shoulders bouncing, crown beads swinging. One beat later Guard A throws his head back laughing; a beat after that Guard B leans on his spear, belly shaking. In the last second all three hold their laughing poses.
Final frame: the Emperor bent forward mid-laugh, a guard laughing on either side, all held still.
Audio: layered laughter — the Emperor's deep belly laugh first, the guards' higher laughs joining one after another, armor plates clinking, a spear butt knocking stone. No music.
No subtitles, no on-screen text.
```

---

## 5. Pemotongan ke 7,4 detik (dikerjakan saat penyuntingan)

| Versi produksi | Klip | Pakai | Titik penting |
|---|---|---|---|
| 0,0–1,5 | C1 | bola masuk + klik | — |
| 1,5–2,6 | C2 | tatapan Kaisar | — |
| 2,6–3,9 | C3 | menunjuk, "Baginda, kalau bolanya jatuh…" | — |
| 3,9–4,5 | C4 | bola jatuh ke katak (bayangan) | — |
| 4,5–5,6 | C5 | "LARI!" lalu keringat | teriakan di 4,7 dtk (frame 141), musik berhenti |
| 5,6–7,4 | C6 | tawa berlapis, pose ditahan | tawa mulai dari Kaisar |

## 6. Cek sebelum memilih take

- Jumlah naga dan katak tetap delapan pasang, dan bola ada di mulut naga (S01–S04: 8 di naga, 0 di katak; C4 hanya bayangan).
- Wajah, mahkota, kumis dan warna jubah sama di semua klip.
- Tangan tidak meleleh dan jari tidak bertambah.
- Tidak ada teks atau takarir bawaan.
- Ucapan bahasa Indonesia terdengar jelas. Kalau pengucapan meleset, generate ulang dengan "No dialogue, mouth moves silently", lalu suara diisi saat sulih suara.
- Kalau take sudah 80% benar, pakai edit Omni dengan satu perubahan saja dan tambahkan "Keep everything else the same."
