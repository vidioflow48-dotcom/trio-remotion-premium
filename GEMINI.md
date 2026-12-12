# GEMINI.md — untuk Gemini CLI / Antigravity (gratis, login Google)

Claude Code berbayar; repo ini tidak mewajibkannya. Gemini CLI dan
Antigravity (login Google, ada batas gratis) membaca file ini dan wajib
mengikuti aturan yang sama seperti `CLAUDE.md`:

1. **Skill dulu** — baca skill premium di `.claude/skills/` berurutan:
   `remotion-01-character-design` → `remotion-02-character-movement` →
   `remotion-03-camera-shots` → `remotion-04-text-captions` →
   `remotion-05-set-background` → `remotion-06-audio-sfx` →
   `remotion-07-qc-render` → `remotion-story-animation` (orchestrator).
   Tiap folder berisi `SKILL.md`; baca isinya sebagai aturan kerja.
2. **Tes 20 detik** — render tes bukti perbaikan (`npm run render:tes20`).
3. **Penilaian Indo** — berhenti dan tunggu Indo menilai; jangan lanjut sendiri.
4. **Episode penuh** — hanya setelah tes disetujui (`npm run render:episode1`).

Karakter tetap Raka, Nara, Zayn (urutan Nara–Raka–Zayn). Standar premium:
gerakan lancar gerak asli, kamera tidak terlalu dekat, sudut beda tiap klip,
tidak bertiga sejajar terus, efek kamera terasa, lokasi jelas berganti, suara
anak tiga beda percakapan bukan narator, SFX sinkron, teks maks 3 kata, hook
di awal, CTA di akhir. Satu modul satu waktu; berhenti setelah tiap modul dan
tunjukkan hasil tesnya. Jangan jalankan script dari paket `bikin-video` atau
script asing dari repo lain (lihat `CATATAN-SKILL-LUAR.md`).
