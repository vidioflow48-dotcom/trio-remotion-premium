---
name: remotion-02-character-movement
description: Animate a Remotion character rig with non-stiff acting, walk/run cycle, squash/stretch, arcs, overshoot, blink, talking mouth, emotion gestures, and secondary motion. Test movement alone on a plain background. Anti-kaku rules learned from Episode 1 Sepatu Robek v1 (Indo: "masih kaku").
---

# 02 Character Movement (Anti-Kaku)

Test on plain background with no text. If it is stiff here, background/camera will not save it.
Kegagalan v1 yang tidak boleh terulang: pose diam berulang, ayunan kecil, mulut tidak bergerak
saat bicara, tidak ada kedip, badan tegak lurus terus, transisi pose patah/teleport.

## Aturan konkret (bisa dicek di frame)
- **Siluet berubah tiap 0,5 detik.** Contact sheet 0,5 dtk: tidak ada dua frame berurutan
  dengan pose sama persis. Karakter tidak pernah diam total >0,4 detik.
- **Idle breathing:** badan naik-turun halus ±4-8 unit (skala karakter ±740) dengan periode
  1,6-2,2 dtk + sway badan ±1-2 derajat, beda fase tiap karakter. Squash napas 0,99-1,015.
- **Jalan:** fase dari jarak, ayunan kaki ±70-90 unit, lengan berlawanan fase dengan kaki
  sisi yang sama (kaki kiri maju = lengan kanan maju), angkat kaki 40-55 unit, lutut menekuk
  (kaki dua segmen, lutut maju 25-45 unit), bob 12-18 unit mengikuti langkah, bahu berlawanan
  rotasi pinggul, kaki menapak tidak skating.
- **Lari:** ayunan kaki ±115-135 unit, angkat kaki 80-100 unit, lengan menekuk dan berayun
  berlawanan fase dengan amplitudo besar, bob 26-34 unit, lean badan ke depan 9-13 derajat
  (tampak samping) + goyang lean ±3 derajat mengikuti langkah, squash-stretch per langkah
  0,96-1,05. Debu langkah + speed lines secukupnya.
- **Anticipation -> aksi -> overshoot -> settle** untuk setiap beat: jongkok/squash 0,90-0,94
  selama 0,12-0,2 dtk sebelum lompat/point, stretch 1,04-1,08 saat meluncur, squash lagi
  0,92-0,96 saat mendarat lalu settle 0,2-0,3 dtk. Kepala tertinggal badan 2-4 frame.
- **Kedip mata:** tiap 2,4-3,6 dtk, tertutup 0,1-0,16 dtk, fase beda tiap karakter.
  Tanpa kedip = kaku = gagal.
- **Mulut bicara:** karakter yang sedang bicara mulutnya membuka-menutup mengikuti timing
  dialog (bukaan 0,3-1,0 berubah 6-10x per detik, tidak konstan). Yang tidak bicara mulut
  diam/ekspresi. Sinkron kasar dengan baris dialog wajib; mulut diam saat suara keluar = gagal.
- **Kepala & pandangan:** kepala menoleh/miring ke lawan bicara (tilt 3-8 derajat), pupil
  bergeser ke arah yang dibicarakan, anggukan kecil saat mendengar, menunduk saat sedih.
- **Gestur emosi:** sedih = menunduk pelan, bahu turun, gerakan melambat, lean ke depan kecil;
  semangat = tangan naik, lompat kecil, bob cepat; lucu/santai = goyang badan ritmis;
  terkejut = recoil mundur + tangan naik + mata membesar; menunjuk = anticipation tarik
  lengan dulu lalu hentak + overshoot.
- **Follow-through:** rambut panjang, syal, sayap, ransel, katana tertinggal 2-5 derajat
  dari gerakan badan (sway berlawanan arah akselerasi), tidak menempel kaku.
- **Transisi pose tidak patah:** semua sudut lengan/kaki/badan diinterpolasi dengan easing
  atau spring antar pose (min. 0,15-0,3 dtk), tidak ada pose teleport antar frame.
- **Exaggerate:** bounce, squash sebelum lompat, stretch saat point, hop-back recoil.
  Gerakan yang terasa "pas" di kode biasanya kurang besar di layar; naikkan 30-50%.

## Test gate
Render 5 detik plain-background: walk, stop/look, surprise jump, point, recoil, bicara.
Contact sheet tiap 0,5 dtk tidak boleh menunjukkan pose yang sama berulang; cek kedip dan
mulut bergerak di frame berurutan. Gagal = perbaiki modul ini saja, jangan tutupi kamera/latar.

## Standar "melebihi referensi" (Indo, 13 Des 2026)
Referensi @voynann (KreatorLab Motion Premium, diukur dari frame): karakter sederhana
bergerak terus, ekspresi berubah, kamera menyusuri diorama. Target kita MELEBIHI di yang
bisa dimenangi rig kita: 3 karakter tetap yang semuanya berakting (bukan 1 karakter +
narator), percakapan anak 3 suara berbeda, gestur/ekspresi/kedip/mulut tiap karakter,
hook benda di detik pertama. QC tes: bandingkan berdampingan dengan referensi; kalau
gerakan kita masih kalah jauh (diam/kaku/patah), JANGAN laporkan berhasil — perbaiki dulu.
Jujur: rig blok 2D kita bukan diorama 3D mereka; menangi di akting + suara + hook.

## Standar v3: akting di atas latar ilustrasi (13 Des 2026)
- Gerakan hidup v2 dipertahankan (ayunan berlawanan fase, bob, lean, squash-stretch,
  kedip, mulut bicara, gestur emosi, follow-through) tetapi karakter diperbesar
  (scale 1.1-1.5) dan diberi bayangan kontak + grade hangat agar menyatu dengan
  latar ilustrasi detail; karakter kecil di latar datar = kalah dari referensi.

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

## Standar gerak premium = gerak asli LTX (Indo 13 Des 2026)
- Indo menilai tes premium: latar/kamera membaik, tapi VIDEO GERAKNYA kurang — rig
  Remotion belum selancar referensi. Standar gerak premium: adegan utama memakai klip
  GERAK ASLI image-to-video (jalur terbukti: Hugging Face Space LTX Video Fast,
  Lightricks/ltx-video-distilled, gratis tanpa login; Kiko adegan 3-4 berhasil
  11 Des 2026, klip 6 dtk 512x704). Rig Remotion hanya cadangan/pengisi.
- Alur: still adegan karakter tetap di lokasi premium (framing medium-wide, utuh
  kepala-kaki) -> upload LTX, prompt gerak spesifik (ayunan lengan/kaki lari, gestur
  bicara, melambai, kamera dolly pelan tanpa crop), 5-6 dtk/klip, generate sekali
  (kuota ZeroGPU terbatas, bisa habis), unduh + QC frame awal/tengah/akhir (pose
  berubah nyata, karakter konsisten, wajah/gigi tidak aneh parah) -> rakit + dialog.
- Batas jujur LTX: resolusi kecil (512x704, perlu scale-up ke 1080x1920), kuota harian
  gratis tidak pasti, konsistensi karakter bisa drift. Laporkan apa adanya; jangan
  klaim gerak asli kalau yang dipakai rig/zoompan.

## Komposisi: jangan bertiga sejajar terus (Indo 13 Des 2026)
- Dilarang trio selalu bertiga sejajar di semua adegan ("posisi bertiga mulu").
- Fokus 1-2 karakter bergantian sesuai beat: karakter utama sendiri saat masalahnya,
  berdua saat dialog/reaksi, karakter lain sendiri untuk gestur lucu/kejutan.
- Bertiga hanya pembuka dan penutup/CTA (dan momen kemenangan bersama).
- Gerakan wajib LANCAR (siluet berubah tiap 0,5 dtk, tanpa pose diam kaku); untuk
  adegan utama pakai klip gerak asli LTX, rig hanya cadangan.
