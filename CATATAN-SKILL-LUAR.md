# Catatan skill video dari GitHub (dibaca saja, script asing tidak dijalankan)

Dicek 13 Des 2026. Teknik di bawah dicatat sebagai ide untuk skill kita;
tidak ada kode/script dari repo lain yang disalin atau dijalankan.

## Diambil (tekniknya, ditulis ulang dengan kata sendiri)

### digitalsamba/claude-code-video-toolkit — lisensi MIT (Copyright (c) 2024 Digital Samba)
Repo toolkit video Claude Code (sekarang bernama agent-video-toolkit).
Yang berguna untuk trio kita:
- **Transisi antar adegan sebagai library** (7 transisi custom + 4 resmi
  Remotion: slide, fade, wipe, flip) → untuk kita: whip pan + wipe daun/blur
  antar lokasi wajib direncanakan per adegan di skill 03, bukan tempelan akhir.
- **SFX ditaruh di momen gerakan** dan dicek QC: titik terkeras bunyi harus
  bertemu gerakan (toleransi ±0,1 detik) → masuk skill 06/07: pop sepatu,
  whoosh kamera, langkah lari dicek sinkronnya sebelum render final.
- **QC sebelum dan sesudah render** termasuk loudness → sudah sejalan skill 07.
- **Musik di-ducking saat dialog bicara, pulih saat jeda**, dengan attack/release
  → skill 06 kita sudah mewajibkan ducking; catat attack/release halus.
- **SFX stok Creative Commons (Openverse)** sebagai sumber bunyi gratis →
  alternatif SoundKit CC0 yang sudah kita pakai; cek lisensi per file.
- **CLAUDE.md per proyek** supaya agen bisa lanjut antar sesi → sudah kita pakai.

### wilwaldon/Claude-Code-Video-Toolkit — tidak ada file LICENSE ditemukan
Repo kurasi/daftar skill & tool video. Yang diambil hanya petunjuknya:
- **Skill resmi Remotion** (`npx skills add remotion`) adalah fondasi kode
  Remotion yang benar (useCurrentFrame, interpolate, spring, Sequence) →
  sudah terpasang di proyek asal dan tetap dipakai.
- Daftar stack Remotion/Manim/FFmpeg sebagai referensi pilihan tool saja.

## Dilewati (beserta alasan)

- **Script/tool Python digitalsamba** (setup cloud GPU Modal/RunPod, TTS,
  musik ACE-Step, LTX-2.3, Blender 3D, publish YouTube): tidak dijalankan —
  script asing, butuh akun/biaya cloud GPU, dan di luar kebutuhan trio kita
  (gerak asli kita pakai LTX Space gratis yang sudah terbukti).
- **Template sprint review/demo produk/presenter** digitalsamba: bukan format
  cerita anak vertikal kita.
- **Manim, Playwright screen recording, YouTube clipping** dari daftar
  wilwaldon: tidak relevan untuk storytelling trio; lisensinya juga tidak jelas
  sehingga isinya tidak disalin, hanya dirujuk.
- **Skill what-if/stickman dan skill resmi Remotion yang sudah ada** tetap
  dipakai apa adanya di proyek asal; repo ini fokus trio premium.
