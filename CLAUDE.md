# Trio Remotion Premium — skill dulu, baru render

Proyek video cerita vertikal (1080×1920, 30fps) dengan trio karakter tetap
**Raka, Nara, Zayn** (urutan Nara–Raka–Zayn). Skill premium terbaru ada di
`.claude/skills/` format Claude Code. Urutan kerja WAJIB:

1. **Skill dulu** — baca/perbaiki skill sebelum render apa pun.
2. **Tes 20 detik** — render tes yang membuktikan perbaikan.
3. **Penilaian Indo** — tunggu Indo menilai tes; jangan lanjut sebelum dinilai.
4. **Episode penuh** — hanya setelah tes disetujui Indo.

## Skill (pakai berurutan, satu modul satu waktu)

1. `/remotion-01-character-design` — karakter tetap Raka/Nara/Zayn, tidak bertiga sejajar terus.
2. `/remotion-02-character-movement` — gerakan lancar gerak asli (LTX), rig kaku dilarang jadi standar premium.
3. `/remotion-03-camera-shots` — kamera tidak terlalu dekat (framing medium-wide utuh kepala–kaki), sudut beda tiap klip, efek kamera wajib terasa.
4. `/remotion-04-text-captions` — teks maks 3 kata satu layer, hook di awal, CTA di akhir.
5. `/remotion-05-set-background` — lokasi jelas detail diorama, berganti tiap bagian cerita.
6. `/remotion-06-audio-sfx` — suara anak 3 beda, percakapan bukan narator, SFX sinkron, musik ducking.
7. `/remotion-07-qc-render` — contact sheet, perbandingan lama–baru, ffprobe, jujur soal teknik.
8. `/remotion-story-animation` — orchestrator: gabungkan hanya setelah modul 1–7 lolos.

Berhenti setelah tiap modul dan tunjukkan hasil tesnya. Jangan render episode
penuh (>1 menit) sebelum tes 20 detik dinilai Indo. Kalau Indo bilang masih
kaku/membosankan: kembali ke modul yang gagal, perbaiki skill-nya dulu, tes
ulang 20 detik.

## Render (Remotion)

```bash
npm install
npm run studio          # pratinjau di browser
npm run render:tes20    # tes 20 detik premium (SepatuRobekTes20V3)
npm run render:episode1 # Episode 1 Sepatu Robek Raka (setelah tes disetujui)
```

Jangan menjalankan script dari paket `bikin-video` (gagal cek risiko eksekusi);
aturan isinya saja yang dipakai manual. Jangan upload ulang video referensi
milik orang lain; semua aset di proyek ini orisinal.
