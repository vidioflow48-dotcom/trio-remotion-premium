---
name: remotion-05-set-background
description: Build layered Remotion sets with mandatory place variety per story beat. One place for a whole episode is forbidden. Learned from Episode 1 v1 (Indo: membosankan, cuma 1 tempat).
---

# 05 Set and Background (Tempat Wajib Berganti)

Kegagalan v1 yang tidak boleh terulang: satu latar lintasan dari awal sampai akhir.
Cerita bergerak, tempat ikut bergerak.

## Aturan konkret (bisa dicek)
- **Tempat berganti tiap bagian cerita.** Video >60 detik: minimal 5 tempat berbeda.
  Tes 20 detik: minimal 3 tempat. Contoh pola episode lomba: gerbang start ->
  lintasan lurus -> tikungan pohon/penonton -> tribun/bendera -> gapura finish ->
  depan toko -> taman sore penutup.
- **Tiap tempat beda identitas visual:** warna langit/tanah dominan beda, elemen khas
  beda (gerbang, tribun, gapura, etalase toko, pohon taman), bukan latar sama digeser.
  Freeze frame dari dua tempat berbeda harus langsung terasa beda tempat tanpa caption.
- **Latar berlapis:** langit, elemen jauh (pohon/gedung/tribun), props tengah,
  lantai aksi, tepi foreground. Parallax 2-3 lapis saat kamera/karakter bergerak,
  kecepatan lapis jauh < tengah < foreground.
- **Waktu/hari boleh berubah** mengikuti cerita (pagi cerah -> sore oranye untuk
  penutup) asal transisinya masuk akal.
- **Transisi antar tempat halus:** pan/wipe mengikuti arah gerak karakter, confetti,
  atau push-through benda (zoom ke sepatu lalu keluar di tempat baru) selama 0,3-0,6 dtk.
  Dilarang lompat kasar tanpa jembatan visual kecuali cut shot yang disengaja <4 dtk.
- Gaya ilustrasi, ketebalan outline, arah cahaya, suhu warna sama dengan karakter.
  Satu sumber cahaya kuat, bayangan kontak di bawah karakter selalu ada.
- Props yang bisa disentuh/dipegang karakter; jalur aksi bersih. Benda cerita
  (sepatu robek, hadiah) terbaca jelas, diberi insert close-up bila penting.
- Latar mendukung cerita, tidak mengisi semua ruang kosong, tidak lebih selesai
  dari karakternya. Karakter tetap terbaca di ukuran thumbnail.

## Test gate
Still tiap tempat berjajar: tempat terasa beda, karakter terbaca, tidak ada tempat
yang dipakai >25 detik berturut-turut dalam episode >60 detik.

## Lokasi harus JELAS dan detail (referensi @voynann, diukur dari frame)
Referensi menang di lokasi terbaca: rumah, warung dengan dagangan, lapangan bola aerial,
atap rumah, kalender dinding — tiap tempat langsung dikenali. Aturan kita:
- Tiap lokasi punya PENANDA jelas: papan nama terbaca (START, TRIBUN, TIKUNGAN, FINISH,
  TOKO SEPATU, TAMAN), properti khas tempat itu (etalase + dagangan di warung/toko,
  tribun + penonton, gapura, pos, bangku taman, pohon + bunga), bukan latar polos generik.
- Detail hangat: palet sore hangat boleh untuk penutup; tekstur sederhana (genteng,
  garis lapangan, rak dagangan) lebih baik dari bidang warna kosong besar.
- Kamera menyusuri lokasi (lihat skill 03): foreground properti lewat di tepi frame,
  parallax kedalaman, transisi berjalan antar tempat yang berurutan masuk akal
  (gerbang -> lintasan -> tikungan -> finish -> toko -> taman).
- Standar QC "melebihi referensi": freeze frame tiap lokasi harus sejelas referensi
  tempatnya apa; kalau masih generik/polos, jangan laporkan berhasil — tambah penanda
  dan properti dulu. Keunggulan kita: lokasi lomba yang konsisten + 3 karakter tetap.

## Standar v3: latar ILUSTRASI DETAIL (Indo menolak v2 "kalah jauh", 13 Des 2026)
- Latar vektor datar satu lapis (langit biru polos, pohon lingkaran, tribun titik-titik)
  DILARANG untuk tes/episode. Standar baru: latar ilustrasi detail hasil generate gambar,
  panorama lebar (≥2:1, mis. 3840x1920 saat ditampilkan) per lokasi, gaya painterly
  diorama hangat sore hari, properti banyak (warung+dagangan, sepeda, genteng, tiang
  listrik, tribun berkursi, gapura, toko+etalase, bangku, lampu), tanpa karakter dan
  tanpa teks acak di gambar (penanda dari bentuk lokasi, bukan papan vektor).
- Tanah/lantai lokasi harus kosong di bagian bawah untuk karakter berdiri; karakter
  overlay dengan bayangan kontak + grade cahaya hangat (overlay oranye + vignette)
  supaya menyatu, bukan tempelan.
- Diagnosis v2 vs referensi: referensi menang di detail lokasi, kedalaman, cahaya
  hangat, dan kamera menyusuri ruang; v2 kalah karena bidang warna jenuh datar.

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
