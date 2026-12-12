# Trio Remotion Premium

Proyek video cerita vertikal (1080×1920, 30fps) gaya Roblox storytelling
dengan trio karakter tetap **Raka, Nara, Zayn** — semua aset orisinal, tanpa
aset resmi Roblox dan tanpa video referensi milik orang lain.

## Urutan kerja (wajib)

1. **Skill dulu** — skill premium ada di `.claude/skills/` (format Claude Code,
   7 modul + orchestrator). Baca `CLAUDE.md` untuk urutannya.
2. **Tes 20 detik** — render tes sebagai bukti perbaikan.
3. **Penilaian Indo** — tunggu Indo menilai tesnya.
4. **Episode penuh** — render hanya setelah tes disetujui.

Standar premium: gerakan lancar gerak asli, kamera tidak terlalu dekat
(framing medium-wide utuh kepala–kaki), sudut kamera beda tiap klip, posisi
tidak bertiga sejajar terus, efek kamera terasa, lokasi jelas detail dan
berganti, suara anak tiga beda percakapan bukan narator, sound efek sinkron,
teks maks 3 kata, hook di awal, CTA di akhir.

## Agen yang bisa membaca skill ini (jujur soal gratis/berbayar)

Claude Code **tetap berbayar** — tidak ada versi gratis resminya di GitHub.
Skill di repo ini hanya file `SKILL.md`, jadi agen gratis pun bisa membacanya:

- **OpenCode** (gratis) — membaca `AGENTS.md`. Catatan jujur: sudah dicoba
  dari server Muse dan kuota model gratisnya menolak ("free usage limit
  reached" / model tidak tersedia), jadi belum terbukti jalan di sini.
- **Gemini CLI** (gratis, login Google, ada batas kuota) — membaca `GEMINI.md`.
- **Antigravity** (gratis, login Google, ada batas kuota) — membaca `GEMINI.md`.
- **Claude Code** (berbayar) — membaca `CLAUDE.md` + `.claude/skills/`.

Keempatnya menunjuk skill premium yang sama dan urutan yang sama:
skill dulu → tes 20 detik → penilaian Indo → episode penuh.

Teknik dari repo skill video lain di GitHub dicatat di
`CATATAN-SKILL-LUAR.md` (dibaca saja, script asing tidak dijalankan).

## Cara render (Remotion)

Butuh Node.js 18+.

```bash
npm install
npm run studio          # pratinjau semua komposisi di browser
npm run render:tes20    # tes 20 detik premium -> out/tes-20detik-premium.mp4
npm run render:episode1 # Episode 1 Sepatu Robek Raka (setelah tes disetujui)
npm run render:cover    # gambar cover Episode 1
npm run typecheck       # cek TypeScript
```

Audio dialog/musik/SFX episode dirakit terpisah (ffmpeg) di luar repo ini;
render Remotion di sini adalah visualnya. Klip gerak asli (LTX) untuk tes
gerak asli menyusul dan dirakit dengan efek kamera + SFX sesuai skill 03/06.

## Isi repo

- `.claude/skills/` — skill premium: `remotion-01-character-design` sampai
  `remotion-07-qc-render` + `remotion-story-animation` (orchestrator).
- `CLAUDE.md` — aturan urutan kerja untuk Claude Code.
- `src/TrioCharacters.tsx` — komponen karakter tetap Raka, Nara, Zayn.
- `src/TrioShowcase.tsx` — sheet trio, tes gerakan, PNG transparan per karakter.
- `src/SepatuRobek.tsx` — Episode 1 "Sepatu Robek Raka" + cover.
- `src/SepatuRobekV2.tsx` — tes 20 detik v2.
- `src/SepatuRobekV3.tsx` — tes 20 detik versi premium (latar ilustrasi diorama).
- `public/v3bg/` — 3 latar panorama premium (gerbang start, tikungan/tribun, gapura finish).
- `src/Root.tsx`, `src/index.ts` — daftar komposisi Remotion.
