---
name: remotion-story-animation
description: Combined Remotion story-short workflow. Build and test seven modules one by one, then a 20-second test judged by Indo before any full episode render over 1 minute.
---

# Remotion Story Animation (Combined)

Do not build everything at once. Build one module, test it, fix it, then move to the next.
Combine only at the end. Pelajaran Episode 1 v1 (Indo: "masih kaku" + "membosankan,
cuma 1 tempat, kamera begitu-begitu saja"): gerakan hidup, variasi tempat, dan variasi
kamera adalah syarat lolos, bukan hiasan.

## Order

1. `remotion_01_character_design` — character alone on plain background. Person must look normal.
2. `remotion_02_character_movement` — movement alone, plain background, no text. Anti-kaku:
   ayunan berlawanan fase, bob, lean, squash-stretch, anticipation, follow-through,
   kedip, mulut bicara, gestur emosi, idle breathing, transisi pose spring.
3. `remotion_03_camera_shots` — shot plan tertulis; kamera wajib bervariasi (close-up,
   low angle, side tracking, menghadap kamera, wide, push-in). Satu posisi kamera
   sepanjang video dilarang.
4. `remotion_04_text_captions` — maximum 3 words, one text layer.
5. `remotion_05_set_background` — tempat wajib berganti tiap bagian cerita (episode
   >60 dtk min. 5 tempat); 1 tempat membosankan dilarang.
6. `remotion_06_audio_sfx` — voice, ducked music, verified SFX, loudness.
7. `remotion_07_qc_render` — contact sheet, old-vs-new comparison, ffprobe, honest technique report.

## Gerbang tes 20 detik (WAJIB sebelum render penuh)

- Sebelum render episode penuh >1 menit, buat dulu **tes 20 detik** yang memuat bukti
  perbaikan: gerakan hidup (ayunan, bob, lean, kedip, mulut bicara), minimal 3 tempat
  berganti, minimal 4 jenis kamera (close-up benda, low angle, side tracking,
  menghadap kamera, close-up wajah dialog).
- Tes memakai potongan dialog/audio asli episode, format final (1080x1920 30fps).
- **Laporkan tes ke Indo dan tunggu penilaiannya.** Jangan render versi penuh sebelum
  Indo menilai tes; render penuh yang ditolak = buang waktu dan token.
- Kalau Indo bilang masih kaku/membosankan: kembali ke modul yang gagal (02/03/05),
  perbaiki skill-nya dulu bila aturannya yang kurang, baru tes ulang 20 detik.

## Combination rule

- A later module must never hide a failed earlier module. Background, camera, captions, and music do not fix a weird character or stiff movement.
- If a combined version looks worse, return to the failing module alone instead of adding more effects.
- Compare old and new contact sheets side by side before claiming improvement.
- Default format for Indo TikTok/Shorts: vertical 1080x1920, rigged 3/4 character, cuts every 2.5-4 seconds, maximum 3 words on screen.
- Measure a supplied reference first: character proportions, movement, cuts, palette, caption amount, loudness. Rebuild format with original content; never re-upload reference.
- State technique honestly: rig, pose-sprite, zoom/pan, or AI motion.

## Standar VERSI PREMIUM kita (wajib episode berikutnya, Indo 13 Des 2026)
Versi premium = kualitas visual tertinggi kita, dibuktikan tes
`~/workspace/sepatu-robek-raka/out/tes-20detik-premium.mp4`:
latar ilustrasi detail diorama hasil generate (panorama lebar per lokasi, hangat sore,
properti banyak, lokasi jelas berpenanda bentuk), kamera virtual terus menyusuri ruang
(pan/dolly panorama + zoom, tidak pernah diam), parallax foreground daun/tiang blur,
wipe daun antar lokasi, karakter framing medium-wide utuh kepala-kaki berakting hidup
(ayunan, bob, lean, squash-stretch, kedip, mulut bicara, gestur), bayangan kontak +
grade cahaya hangat menyatu, hook benda detik pertama, percakapan anak 3 suara bersih,
teks maks 3 kata satu layer, CTA. Di bawah standar ini (latar vektor datar, kamera
diam, kamera terlalu dekat memotong karakter) = bukan premium, jangan dirender sebagai episode.

## Koreksi premium: gerak asli + framing lebar (Indo 13 Des 2026)
- Latar/kamera premium diterima membaik, tetapi gerak rig dinilai kurang; standar
  gerak premium = klip gerak asli LTX untuk adegan utama (lihat modul 02), rig cadangan.
- Kamera tes premium terlalu dekat: shot utama medium-wide utuh kepala-kaki, lokasi
  jelas, close-up hanya singkat (lihat modul 03). Aturan karakter besar scale 1.1-1.5
  di standar premium di atas TIDAK berlaku lagi bila memotong karakter.

## Checklist koreksi Indo 13 Des 2026 (semua wajib, skill dibuat dulu sebelum render)
1. Gerakan lancar gerak asli LTX untuk adegan utama; rig kaku dilarang sebagai standar premium (modul 02).
2. Kamera tidak terlalu dekat: framing medium-wide, karakter utuh kepala-kaki, lokasi terlihat (modul 03).
3. Posisi tidak bertiga sejajar terus: fokus 1-2 bergantian, bertiga pembuka/penutup (modul 01/02).
4. Sudut kamera benar-benar beda tiap klip: aerial, low angle, side tracking, depan, over-shoulder, close-up singkat (modul 03).
5. Efek kamera wajib terasa: whip pan, dolly zoom, shake hook, speed ramp, foreground blur, transisi blur/daun (modul 03).
6. Sound efek sinkron: whoosh, pop, langkah, peluit, sorak, ding, musik ducking (modul 06).
7. Lokasi jelas, detail diorama, berganti tiap bagian cerita (modul 05).
8. Gerbang tes 20 detik dinilai Indo dulu sebelum episode penuh dirender.
9. Karakter tetap Raka/Nara/Zayn, suara anak 3 beda percakapan bukan narator, hook+CTA, teks maks 3 kata (modul 01/04/06).
Urutan kerja: perbaiki/tulis skill DULU, baru buat tes 20 detik, tunggu penilaian Indo, baru episode penuh.
