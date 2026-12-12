---
name: remotion-03-camera-shots
description: Plan Remotion story-short shots with mandatory camera variety. Close-up, low angle, side tracking, run-toward-camera, wide, push-in. One fixed camera position for a whole video is forbidden. Learned from Episode 1 v1 (Indo: membosankan, kamera begitu-begitu saja).
---

# 03 Camera and Shots (Kamera Wajib Bervariasi)

Kegagalan v1 yang tidak boleh terulang: satu posisi kamera medium shot sepanjang video.
Kamera adalah pencerita, bukan tripod yang ditinggal.

## Aturan konkret (bisa dicek)
- **Shot plan tertulis sebelum kode:** daftar shot per bagian cerita (waktu, jenis shot,
  gerakan kamera, tempat). Tanpa shot plan = jangan render.
- **Minimal 5 jenis shot berbeda** dalam video >60 detik, minimal 4 jenis dalam tes 20 detik.
  Pilihan: extreme close-up benda penting (sepatu robek), close-up wajah dialog penting,
  low angle (karakter besar, tanah rendah, langit luas), medium shot dialog, wide shot
  establishing/finish, side tracking mengikuti lari/jalan, lari menghadap kamera
  (karakter membesar 0,8x -> 1,25x), push-in pelan saat plot twist/drama,
  pull-back saat reveal, over-shoulder sederhana bila rig memungkinkan.
- **Tidak ada shot diam >4 detik.** Cut atau gerakan kamera tiap 2,5-4 detik; tiap shot
  satu gerakan jelas: tracking, push-in, pull-back, pan mengikuti aksi, atau impact shake.
- **Skala karakter berubah antar shot** minimal 1,35x antara shot terdekat dan terjauh
  (mis. close-up skala 1,6 vs wide 0,8). Kalau semua shot karakter sama besar = gagal.
- **Hook 0-3 detik = shot paling menarik:** close-up masalah/kejutan, bukan wide pembuka lambat.
- **Dialog penting = close-up wajah** pembicara (mulut/kedip/ekspresi terbaca), bukan
  selalu bertiga sejajar medium.
- **Aksi lari/jalan = kamera bergerak:** side tracking dengan latar parallax 2-3 lapis
  kecepatan berbeda, atau menghadap kamera; dilarang karakter lari di tempat dengan
  latar dan kamera diam total.
- **Plot twist = push-in pelan** (skala 1,0 -> 1,18 selama baris twist) + jeda; finish/
  kemenangan = wide shot + confetti; CTA = medium shot bertiga melambai.
- **Easing semua gerakan kamera** (ease-out masuk, ease-in-out pan); zoom/pan linear
  mekanis terasa kaku. Shake hanya untuk impact/terkejut, amplitudo kecil, <0,4 dtk.
- **Jangan crop** kepala, kaki, tangan menunjuk, atau benda cerita tanpa sengaja;
  close-up benda boleh crop karakter asal benda terbaca penuh.
- Foreground parallax hanya setelah gerakan karakter lolos modul 02.

## Test gate
Storyboard still tiap shot: jenis shot terbaca tanpa caption, skala karakter jelas beda
antar shot, tidak ada dua shot berurutan dengan framing sama. Tes 20 detik wajib memuat
close-up, low angle, side tracking, menghadap kamera, dan close-up wajah.

## Kamera tidak pernah diam (referensi @voynann, diukur dari frame)
- Kamera virtual SELALU bergerak halus: dolly/pan/orbit kecil (scale berubah 3-20% dan/atau
  translate 20-90 unit per shot, easing) — tidak ada frame dengan kamera benar-benar diam
  >0,5 detik, termasuk saat dialog close-up (push-in pelan terus).
- Kedalaman diorama 2D: minimal 3 lapis parallax (latar jauh lambat, tengah, foreground
  cepat + sedikit blur/opacity) — tiang/pohon/daun foreground lewat di tepi frame saat
  kamera bergerak, memberi rasa kamera berjalan melewati adegan.
- Transisi antar tempat = kamera BERJALAN menyusuri lokasi: foreground menyapu frame
  (pohon/tiang/gerbang lewat), pan mengikuti arah jalan karakter, bukan ganti background
  statis + flash saja. Shot berganti tiap 2-4 detik: wide tempat, medium, close-up benda,
  close-up wajah, aerial/wide, tracking mengikuti lari.
- Standar QC "melebihi referensi": tes dibandingkan dengan referensi; kalau kamera kita
  masih terasa diam/tripod dibanding referensi, jangan laporkan berhasil — perbaiki dulu.
  Keunggulan kita yang harus terasa: hook lebih kuat + 3 karakter berakting bersama.

## Standar v3: kamera menyusuri panorama ilustrasi (13 Des 2026)
- Kamera virtual pan/dolly MELINTASI panorama lebar lokasi (pan 0.1-0.5 lebar panorama
  per shot + zoom 5-25%), arah pan mengikuti cerita (masuk gerbang, menyusuri tribun,
  tracking lari searah gerak karakter). Foreground daun/tiang blur lewat cepat di
  atas-bawah frame; wipe daun blur saat ganti lokasi, bukan flash.
- Karakter BESAR di frame (scale ≥1.1, close-up ≥1.4) di atas latar detail; shot
  berganti tiap 2-4 detik: CU benda, CU wajah, dolly menghadap kamera, pan lokasi,
  side tracking, run-to-camera, CTA medium.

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

## Koreksi framing: jangan terlalu dekat (Indo 13 Des 2026)
- Indo: di tes premium KAMERA TERLALU DEKAT. Ini MENGGANTIKAN aturan lama
  "karakter BESAR scale >=1.1, close-up >=1.4".
- Shot utama = MEDIUM-WIDE: karakter utuh kepala sampai kaki dengan ruang napas di
  sekelilingnya, lokasi terlihat jelas. Dilarang framing yang memotong kepala, kaki,
  atau karakter samping tanpa sengaja.
- Close-up hanya SINGKAT untuk benda cerita (sepatu robek) atau wajah saat beat
  penting, lalu kembali ke medium-wide. Push-in berhenti sebelum karakter terpotong.
- Tes gerak asli LTX: still input dan prompt wajib menjaga framing lebar ini
  ("full bodies head to feet, camera keeps distance, no zoom-in crop").

## Sudut kamera benar-benar beda tiap klip (Indo 13 Des 2026)
- Tiap klip/adegan sudutnya wajib beda nyata, bukan eye-level yang sama: aerial/wide
  lokasi dari atas, low angle dari tanah, side tracking sejajar lari, depan menghadap
  karakter berlari ke kamera, over-shoulder (dari belakang bahu satu karakter melihat
  karakter lain), close-up benda singkat (sepatu).
- Prompt LTX dan shot plan wajib menyebut gerakan kamera tiap klip secara eksplisit
  (low angle tilt-up, over-shoulder orbit, side tracking, dolly-back depan, aerial
  descend/pull-back).

## Efek kamera WAJIB terasa, bukan hiasan (Indo 13 Des 2026)
- Indo: "tidak ada efek kamera" di tes premium. Setiap tes/episode wajib memuat efek
  kamera yang terasa dan sinkron cerita: whip pan antar adegan, dolly zoom saat benda
  masalah/plot twist (sepatu robek), shake kecil saat hook panik/impact, speed ramp
  (lambat sesaat lalu cepat) saat mulai lari/finish, foreground blur lewat (daun/
  tiang) memberi kedalaman, transisi blur/daun menyapu antar lokasi.
- Efek diterapkan di prompt LTX (gerakan kamera) dan/atau di rakitan (whip pan, shake,
  speed ramp, blur transisi) — yang penting terasa di hasil akhir, bukan cuma di rencana.
- Tetap jaga framing medium-wide: efek tidak boleh memotong karakter utuh kepala-kaki
  kecuali close-up singkat yang disengaja.
