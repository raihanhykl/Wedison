# Brief Codex — Halaman Produk Bees Pro & Tank

> Dokumen kerja kolaborasi **Claude Code ↔ ChatGPT Codex**. Disusun Claude, 16 Nov 2026.
> Branch: `feature/new-products-beespro-tank` (dari `staging`).
> **Codex: baca dokumen ini sampai habis sebelum mulai, lalu centang checklist di §1 setiap kali satu item selesai.**

> **Revisi terbaru Tank — 3 Des 2026:** gunakan foto asli `New real assets`, foreground motor tidak direkonstruksi. Lihat audit checker, metode komposit dan pengecualian home charging di §7.10.

> **Arahan visual Tank diperbarui user 17 Nov 2026 — lihat §7.4.** Hero outdoor dramatis sedikit warm dengan karakter lensa 50mm dan rider telah **disetujui user**. Tema diterapkan ke seluruh set gambar Tank, dengan tiga highlight menampilkan motor utuh.

> **Revisi Bees Pro — 4 Des 2026:** gunakan referensi Bees Pro silver dan konsep studio tersendiri. Foto asli untuk tiga highlight. Lihat sumber, port charging, dan hasil QA di §7.15.

> **Revisi model Tank — 4 Des 2026:** katalog baru menggantikan acuan geometri Tank untuk seluruh aset web. Gunakan Grey dan Black. Lihat perbedaan model, sumber, dan pemeriksaan di §7.17.

---

## 0. Konteks singkat

Wedison menambah dua model motor listrik: **Bees Pro** (`/products/bees-pro`) dan **Tank** (`/products/tank`). Keduanya mendukung SuperCharge.
Struktur halaman, navigasi, admin harga, perbandingan, dan copy draf **sudah dibuat Claude**. Yang belum ada: **semua gambar**, review copy, dan SEO final.

| | Bees Pro | Tank |
|---|---|---|
| Slug / id | `bees-pro` | `tank` |
| Tagline resmi (situs Bali) | "Sharp lines. A sporty presence." | "Rugged character. Utility in every detail." |
| Karakter | Skuter sporty, garis tajam | Skuter utilitas, tangguh, rak belakang |
| Warna di aset mentah | Hitam (glossy) | Abu-abu gunmetal / slate |
| Harga Cash Jabodetabek | OTR Rp36.900.000 → net Rp32.000.000 | OTR Rp45.900.000 → net Rp39.500.000 |
| Baterai (daftar harga) | Standard (satu varian) | Extended (satu varian) |
| SuperCharge | Didukung | Didukung |
| Spesifikasi teknis | **BELUM ADA DATA RESMI** | **BELUM ADA DATA RESMI** |

Status: kedua model `launched: false` di [`src/lib/products/catalog.ts`](../../src/lib/products/catalog.ts). Artinya halaman bisa dibuka lewat URL langsung (untuk review) tetapi `noindex`, tidak masuk sitemap, dan tidak muncul di navbar/footer/beranda/`/products`/Bandingkan.

### Aturan main untuk Codex

1. **Jangan mengarang angka.** Spesifikasi (jarak, kecepatan, daya, baterai, dimensi, berat) tidak boleh ditebak, baik di copy, SEO, alt text, maupun gambar (mis. angka di layar dasbor). Nilai `"-"` di kamus sengaja dibiarkan.
2. **Jangan mengubah desain motor.** Bentuk bodi, lampu, emblem, rak, warna, dan logo harus sama dengan aset mentah. Gambar yang "mengarang" motor (proporsi salah, logo berubah, jumlah lampu berbeda) dianggap gagal.
3. **Simpan gambar langsung di `public/`** dengan nama & ukuran persis seperti §3. Kode sudah memanggil path tersebut; nama berbeda = gambar tidak tampil.
4. Lingkup file yang boleh diubah Codex: `public/**` (gambar), `src/app/lib/seo-strings.ts` (2 entri model baru), `src/app/lib/dictionaries/{id,en}.tsx` (**hanya** kunci `bees-pro.*` dan `tank.*`, setelah review copy), dan dokumen ini. Perubahan lain → tulis usulan di §7, jangan langsung diubah.
5. Commit terpisah per tugas, pesan conventional commit (deskripsi boleh Bahasa Indonesia), mis. `feat(assets): gambar halaman produk Bees Pro`. **Jangan push, merge, atau ubah flag `launched`**: itu keputusan user.
6. Hapus file sementara (crop, variasi gagal, screenshot) sebelum commit.

---

## 1. Checklist Codex

Centang `[x]` saat selesai; tambahkan catatan singkat di belakang bila perlu (mis. "v2, bodi dirapikan").

### A. Gambar Bees Pro (`public/bees-pro/`, sumber revisi: katalog foto silver di §7.15)
- [x] `bees-pro-product-hero.webp` (1920×1080) + `bees-pro-product-hero-mobile.webp` (768×960)
- [x] `bees-pro-product-overview.webp` (1920×706) + `-mobile` (768×960)
- [x] `bees-pro-product-card1.webp` lampu depan bersudut (1920×1080) + `-mobile`
- [x] `bees-pro-product-card2.webp` bagasi di bawah jok (1920×1080) + `-mobile`
- [x] `bees-pro-product-card3.webp` port SuperCharge (1920×1080) + `-mobile`
- [x] `bees-pro-charging-overview.webp` (1920×706) + `-mobile`
- [x] `bees-pro-charging-card1.webp` SuperCharge (1920×706) + `-mobile`
- [x] `bees-pro-charging-card2.webp` charger rumah (1920×706) + `-mobile`
- [x] `public/navbar-product/bees-pro.webp` cutout transparan (1380×1380)
- [x] `public/lifestyle/model-card-bees-pro.webp` kartu beranda (3840×2160)
- [x] `public/og/bees-pro.jpg` (1200×630)

### B. Gambar Tank (`public/tank/`, sumber: `/Users/raihanhaykal/wedison/asset/tank`)
- [x] `tank-product-hero.webp` (1920×1080) + `tank-product-hero-mobile.webp` (768×960)
- [x] `tank-product-overview.webp` (1920×706) + `-mobile`
- [x] `tank-product-card1.webp` rak belakang & sandaran (1920×1080) + `-mobile`
- [x] `tank-product-card2.webp` rangka pelindung depan (1920×1080) + `-mobile`
- [x] `tank-product-card3.webp` port SuperCharge (1920×1080) + `-mobile`
- [x] `tank-charging-overview.webp` (1920×706) + `-mobile`
- [x] `tank-charging-card1.webp` SuperCharge (1920×706) + `-mobile`
- [x] `tank-charging-card2.webp` charger rumah (1920×706) + `-mobile`
- [x] `public/navbar-product/tank.webp` cutout transparan (1380×1380)
- [x] `public/lifestyle/model-card-tank.webp` kartu beranda (3840×2160)
- [x] `public/og/tank.jpg` (1200×630)

### C. QA gambar (keduanya)
- [x] Semua 38 file ada, nama & dimensi persis (cek dengan skrip di §3.3)
- [x] Ukuran file: desktop ≤ 300 KB, mobile ≤ 150 KB, cutout ≤ 120 KB, kartu beranda ≤ 900 KB
- [x] Motor identik dengan aset mentah (bandingkan berdampingan; catat penyimpangan di §7)
- [x] Tidak ada teks/angka palsu, watermark, atau logo merek lain di gambar
- [x] Dicek di halaman nyata (`/id/products/bees-pro/`, `/id/products/tank/`) di lebar 360, 768, 1440 px: subjek tidak terpotong, teks hero tetap terbaca

### D. Review copywriting (§5)
- [x] Review copy Bees Pro (ID + EN) dan tulis temuan di §5.3
- [x] Review copy Tank (ID + EN) dan tulis temuan di §5.3
- [x] Usulan perbaikan ditulis sebagai *before → after* (jangan langsung menimpa sebelum user setuju, kecuali typo/tata bahasa)

### E. SEO / GEO / AEO (§6)
- [x] Finalisasi `seoContent["/products/bees-pro"]` & `["/products/tank"]` (title, description, keywords ID/EN)
- [x] OG image (sudah di A/B) dan alt text kamus diperiksa ulang — revisi alt Bees Pro ada di usulan §5.3 nomor 9, disimpan sebagai usulan sesuai keputusan user 17 Nov 2026.
- [x] Draf teks llms.txt & FAQ untuk saat peluncuran ditulis di §6.4 (belum dipasang ke kode)
- [x] Hasil cek: tidak ada klaim angka yang tidak ada di kamus spesifikasi

---

## 2. Analisis visual foto halaman produk yang sudah ada

Sumber analisis: semua gambar di `public/{bees,athena,victory,edpower}/`, `public/navbar-product/`, `public/lifestyle/model-card-*.webp`, `public/og/`. **Buka gambar Victory sebagai acuan utama**: struktur section dan gaya foto Victory paling dekat dengan dua model baru (sama-sama skuter SuperCharge; panel instrumen dan port SuperCharge Bees Pro bahkan identik dengan Victory).

### 2.1 Bahasa visual umum
- **Fotografi produk realistis**, bukan ilustrasi. Gaya render studio 3D/CGI yang bersih dengan pencahayaan fisik yang meyakinkan.
- **Palet netral dingin**: abu beton, hitam, putih. Warna hanya dari cat motor dan aksen lampu. Tidak ada filter hangat, kecuali kartu beranda (golden hour).
- Motor selalu **tajam, bersih, tanpa pengendara** di halaman produk. Pengendara hanya ada di kartu beranda.
- **Ruang negatif besar**: motor tidak memenuhi frame (kecuali close-up), dengan banyak udara di sekitarnya.
- Logo Wedison (gunung hijau + wordmark) hanya muncul pada objek yang memang ber-logo: motor, stasiun SuperCharge, plat. **Jangan menambah logo melayang atau teks.**

### 2.2 Per section (urutan di halaman)

| # | Section & file | Dipakai di UI sebagai | Gaya yang konsisten di semua model |
|---|---|---|---|
| 1 | **Hero** `*-product-hero` 1920×1080 / mobile 768×960 | Layar penuh (`100svh`), `object-cover` tengah, **gradien hitam 80% di bawah**: kicker, judul besar, deskripsi, dan 2 tombol duduk di **sepertiga bawah tengah** | Studio/terowongan **gelap sinematik**: lantai beton basah memantul, lampu garis LED (Victory/EdPower: lampu plafon linear + lorong simetris, motor **tampak depan tepat di tengah**; Bees: ruang biru gelap dengan 2 tabung cahaya vertikal cyan, motor 3/4 depan). Motor di **tengah-atas frame**, sepertiga bawah gelap & tenang untuk teks. Gambar OG adalah crop dari gambar ini. |
| 2 | **Overview** `*-product-overview` 1920×706 / mobile 768×960 | Blok gambar rounded, rasio tampil **16:8 (desktop) dan 16:10 (mobile)**, `object-cover`, jadi sisi kiri-kanan file 1920×706 ikut terpotong | Studio **dinding beton abu muda yang bertekstur/lapuk + lantai semen gelap halus**, spot light lembut membentuk genangan cahaya dan bayangan di bawah motor. Motor **tampak samping (profil kanan, depan menghadap kanan)** di tengah, tinggi motor ±45% tinggi frame. |
| 3–5 | **Product highlight** `*-product-card1..3` 1920×1080 / mobile 768×960 | Carousel; kartu tinggi 370/404/580 px dan lebar ±70vw, jadi tampil **sangat lebar** (crop atas-bawah). Isi penting harus di **pita tengah horizontal** | **Close-up makro satu detail** (dasbor dari sudut pengendara, port SuperCharge, rem/ban/suspensi, bagasi, jok). Latar dinding beton yang sama atau gelap, DOF dangkal, pencahayaan studio lembut, grading abu dingin. Detail mengisi 60–80% frame. |
| 6 | **Charging overview** `*-charging-overview` 1920×706 / mobile 768×960 | Blok gambar seperti #2 | **Ruang putih bersih (white box render)**: dinding & lantai putih, pintu **rolling door abu di tengah dinding belakang**, lampu strip di atas pintu. Motor **tampak depan tepat di tengah**, **charger rumah** (kotak hitam kecil di lantai, kabel ke stopkontak dinding) di kiri, dan **pile SuperCharge berdiri** (unit putih tinggi di atas tiang abu, layar biru, logo Wedison, 2 kabel tergantung) di kanan. |
| 7 | **Charging card 1** `*-charging-card1` 1920×706 / mobile | Carousel SuperCharge | Ruang putih yang sama; motor **profil samping menghadap kiri**, parkir di depan **unit SuperCharge dinding** (putih, logo Wedison di atas, layar), kabel tersambung ke motor. |
| 8 | **Charging card 2** `*-charging-card2` 1920×706 / mobile | Carousel SuperCharge | Ruang putih yang sama; motor **profil samping menghadap kanan**, **charger rumah** di lantai kiri tersambung ke stopkontak dan ke motor. |
| — | **Navbar / kartu /products / kolom Bandingkan / JSON-LD** `public/navbar-product/<id>.webp` 1380×1380 | `object-contain` di kotak 4:3 | **Cutout PNG→WebP transparan**, motor 3/4 depan **menghadap kiri**, lebar motor ±85% kanvas, di tengah, tanpa bayangan, tanpa latar. |
| — | **Kartu beranda** `public/lifestyle/model-card-<id>.webp` 16:9 | Kartu 16:10 (desktop) / 4:5 (mobile, sementara pakai file yang sama), `object-cover`, **gradien hitam dari bawah**: label, nama model, harga, dan tautan di **kiri bawah** | **Lifestyle Jakarta CBD**: gedung kaca tinggi, trotoar granit/aspal, **golden hour** dengan sun flare hangat, pengendara Indonesia (helm, jaket, celana panjang) mengendarai atau berdiri di samping motor, beberapa menampilkan pile SuperCharge Wedison. Fotorealistis, sinematik, kontras tinggi. Kiri bawah relatif tenang. |
| — | **OG** `public/og/<id>.jpg` 1200×630 | Pratinjau share sosial | Crop/ulang komposisi dari hero (#1), motor di tengah, tanpa teks. |

### 2.3 Versi mobile (768×960, 4:5)
Versi mobile **bukan sekadar crop**: adegan disusun ulang vertikal. Motor lebih besar (±60–70% lebar), latar diperpanjang ke atas/bawah (plafon, lantai). Untuk close-up: detail di tengah, ruang di atas dan bawah. Lihat `public/victory/*-mobile.webp` sebagai acuan.

### 2.4 Cara paling aman menjaga konsistensi (sangat disarankan)
Section **#6–#8 (ruang putih)** dan **#2 (studio beton)** identik di semua model. **Pakai gambar Victory sebagai base lalu ganti motornya** (edit/inpaint), jangan generate ruangan baru:
- `public/victory/victory-charging-overview*.webp` → ganti Victory dengan Bees Pro/Tank tampak depan
- `public/victory/victory-charging-card1*.webp` → ganti motor (profil menghadap kiri), kabel SuperCharge tetap tersambung ke port
- `public/victory/victory-charging-card2*.webp` → ganti motor (profil menghadap kanan)
- `public/victory/victory-product-overview*.webp` → ganti motor (profil menghadap kanan)
- Hero: `public/victory/victory-product-hero*.webp` (terowongan lampu plafon) sebagai base untuk **Tank**; `public/bees/bees-product-hero*.webp` (tabung cahaya cyan) sebagai base untuk **Bees Pro** (keluarga Bees).

Ukur skala motor baru terhadap motor lama: tinggi spion dan diameter roda harus masuk akal di ruangan yang sama.

---

## 3. Spesifikasi file

### 3.1 Format
| Jenis | Dimensi | Format | Kualitas | Catatan |
|---|---|---|---|---|
| Hero, product card | 1920×1080 | WebP | q 80–85 | opaque |
| Overview, charging overview, charging card | 1920×706 | WebP | q 80–85 | opaque boleh (file lama ber-alpha, tidak wajib) |
| Semua `-mobile` | 768×960 | WebP | q 80 | opaque |
| Cutout navbar | 1380×1380 | WebP | q 85, **alpha** | latar transparan |
| Kartu beranda | 3840×2160 | WebP | q 82 | opaque |
| OG | 1200×630 | JPEG | q 85 | opaque, sRGB |

Konversi: `sharp` tersedia di `node_modules` (lihat skrip di §3.3). Profil warna sRGB, tanpa metadata EXIF.

### 3.2 Aset mentah yang tersedia
- **Tank** (`/Users/raihanhaykal/wedison/asset/tank/1.png … 12.png`, 3375×6000 / 6000×3375, latar putih): tampak 3/4 depan kiri & kanan, depan lurus, samping penuh (kanan) dengan rak & sandaran, samping depan/belakang terpotong, close-up port SuperCharge di apron depan (`4.png`), close-up setang & layar digital lebar (`10.png`). Ciri wajib: bodi abu gunmetal, **sangkar/rangka pelindung hitam di depan** (melingkari lampu & sepatbor), crash bar samping, **rak belakang besar + sandaran penumpang tinggi**, panel samping bertekstur dengan tulisan "TANK", lampu depan persegi ganda, plat depan "WEDISON".
- **Bees Pro** (`/Users/raihanhaykal/wedison/asset/beespro/`, 5472×3648 foto showroom): `WhatsApp Image…jpeg` (profil samping kanan penuh, satu-satunya foto bodi utuh, bodi hitam glossy, decal "WEDISON BEES PRO" di panel belakang), `IMG_5245` (tampak belakang di studio putih, lampu belakang LED merah, plat Wedison), `IMG_5258` (port SuperCharge), `IMG_5264` (kunci kontak ber-ring biru + tombol SEAT), `IMG_5279` (panel instrumen: WEDISON, READY, angka 0 km/h, GEAR 2, bingkai krom), `IMG_5368` (jok dengan jahitan merah, grab rail, lampu belakang).
  - ⚠️ **Risiko**: hanya ada satu foto Bees Pro bodi utuh (profil kanan). Untuk tampak depan, 3/4, dan profil kiri, model generatif harus menyimpulkan bentuk. Bila hasil tidak bisa dipastikan akurat, **pakai sudut yang ada (profil kanan / belakang) dan tulis di §7**. Jangan memaksakan tampak depan yang mengarang. Opsi lain: minta user memotret ulang tampak depan & 3/4.

### 3.3 Skrip cek dimensi & ukuran (jalankan dari root repo)
```bash
node -e '
const sharp=require("sharp"),fs=require("fs");
const exp={"product-hero":[1920,1080],"product-overview":[1920,706],"product-card1":[1920,1080],"product-card2":[1920,1080],"product-card3":[1920,1080],"charging-overview":[1920,706],"charging-card1":[1920,706],"charging-card2":[1920,706]};
(async()=>{for(const m of ["bees-pro","tank"]){
 const list=[];for(const [k,[w,h]] of Object.entries(exp)){list.push([`public/${m}/${m}-${k}.webp`,w,h]);list.push([`public/${m}/${m}-${k}-mobile.webp`,768,960]);}
 list.push([`public/navbar-product/${m}.webp`,1380,1380],[`public/lifestyle/model-card-${m}.webp`,3840,2160],[`public/og/${m}.jpg`,1200,630]);
 for(const [f,w,h] of list){ if(!fs.existsSync(f)){console.log("MISSING",f);continue;}
  const md=await sharp(f).metadata(); const kb=Math.round(fs.statSync(f).size/1024);
  console.log((md.width===w&&md.height===h?"OK  ":"SIZE")+" "+f+" "+md.width+"x"+md.height+" "+kb+"KB");}}})()'
```

---

## 4. Prompt gambar per model per section

Cara pakai: setiap prompt **wajib disertai gambar referensi** (aset mentah motor + gambar base Victory/Bees bila disebut). Kalimat "**Keep the motorcycle exactly as in the reference**" tidak boleh dihapus. Untuk versi mobile, pakai prompt yang sama + blok **MOBILE** di bawahnya.

**Blok gaya bersama (tempel di akhir setiap prompt):**
> Photorealistic studio product photography, physically accurate lighting and reflections, crisp focus on the motorcycle, neutral cool grading, no people, no text, no watermark, no extra logos, no lens distortion. Keep the motorcycle exactly as in the reference photos: same body shape, panels, lights, mirrors, wheels, decals, colour and proportions. Do not invent new parts.

**Blok MOBILE (untuk semua `-mobile`):**
> Recompose the same scene as a vertical 4:5 frame (768×960). Extend the environment upward and downward instead of cropping the motorcycle. The motorcycle occupies about 65% of the frame width, centred, with breathing room above and below.

### 4.1 Bees Pro (hitam glossy, sporty)
Referensi motor: `asset/beespro/WhatsApp Image 2026-10-26 at 17.31.10.jpeg` (profil), `IMG_5245.JPG` (belakang), plus detail sesuai section.

1. **Hero**, base `public/bees/bees-product-hero.webp`:
   > Replace the scooter in the base image with the black Wedison Bees Pro from the reference. Dark cinematic concrete chamber in deep blue-black, two thin vertical cyan light tubes on the back wall, glossy wet concrete floor with soft reflections of the lights and the scooter. Scooter in three-quarter front view facing right, placed in the upper-middle of the frame; the bottom third stays dark and calm for headline text. Rim light catches the sharp body lines and the LED lights. 16:9, 1920×1080.
2. **Overview**, base `public/victory/victory-product-overview.webp`:
   > Replace the motorcycle with the black Wedison Bees Pro, exact right side profile (front facing right) as in the reference photo, same scale as the original scooter. Weathered light-grey concrete wall, dark smooth concrete floor, soft overhead spotlight creating a pool of light and a natural contact shadow. Keep wide empty space left and right; the scooter is centred and about 45% of the frame height. 1920×706.
3. **Card 1, panel instrumen**, referensi `IMG_5279.png`:
   > Rider's-eye close-up of the Bees Pro instrument cluster and handlebar centre: chrome-framed LCD with the WEDISON label, "READY", speed reading "0 km/h" and "GEAR 2" exactly as in the reference, dark tinted visor above. Blurred weathered concrete wall behind. Keep all important content within the central horizontal band (the card crops top and bottom). 1920×1080.
4. **Card 2, jok & lampu belakang**, referensi `IMG_5368.JPG`, `IMG_5245.JPG`:
   > Three-quarter rear close-up of the Bees Pro seat with red contrast stitching, black grab rail and the angular red LED tail light glowing softly. Glossy black bodywork, the WEDISON lettering on the side panel partly visible. Dark studio with blurred concrete wall, low-key lighting that traces the sharp body edges. Central horizontal band holds the detail. 1920×1080.
5. **Card 3, port SuperCharge**, referensi `IMG_5258.JPG`:
   > Macro close-up of the Bees Pro SuperCharge inlet in the front apron: black five-pin connector with the protective cap flipped open, textured black plastic surround, chrome trim edge on the right, exactly as in the reference. Soft studio light, shallow depth of field, dark neutral background. 1920×1080.
6. **Charging overview**, base `public/victory/victory-charging-overview.webp`:
   > Replace the Victory with the black Wedison Bees Pro seen straight from the front, standing in the centre in front of the grey roller shutter. Keep everything else in the white room unchanged: the black home charger on the floor at left plugged into the wall socket, the free-standing white Wedison SuperCharge pile on a grey post at right, the light strip above the shutter. Match scale and floor shadow. 1920×706.
   > ⚠️ Tampak depan Bees Pro tidak ada di referensi. Bila tidak yakin, minta user foto tampak depan atau ganti dengan tampak 3/4 belakang dan catat di §7.
7. **Charging card 1, SuperCharge**, base `public/victory/victory-charging-card1.webp`:
   > Replace the Victory with the black Bees Pro in left side profile (front facing left), parked in front of the wall-mounted white Wedison SuperCharge unit; the charging cable runs from the unit into the scooter's front-apron SuperCharge inlet. Keep the white room, roller shutter and lighting unchanged. 1920×706.
8. **Charging card 2, charger rumah**, base `public/victory/victory-charging-card2.webp`:
   > Replace the Victory with the black Bees Pro in right side profile (front facing right). The small black home charger on the floor at left is plugged into the wall socket with its cable leading to the scooter. Keep the white room unchanged. 1920×706.
9. **Cutout navbar**:
   > Isolated black Wedison Bees Pro, three-quarter front view facing left, on a fully transparent background, no shadow, centred, scooter width about 85% of a 1380×1380 canvas. Match the framing of `public/navbar-product/victory.webp`.
   > (Bila sudut 3/4 tidak bisa akurat: pakai profil samping dari foto WhatsApp, latar dihapus, dan **dicerminkan** agar menghadap kiri. Pastikan decal tidak terbalik; tulisan cermin harus diperbaiki.)
10. **Kartu beranda**:
    > Cinematic lifestyle photo in Jakarta's central business district at golden hour: glass office towers, warm low sun flare between buildings, clean granite sidewalk. A young Indonesian rider in a full-face helmet, dark jacket and jeans rides the black Wedison Bees Pro in three-quarter front view, slight motion blur on the road. Keep the lower-left area calmer and darker for text overlay. Photorealistic, high contrast, matching the style of `public/lifestyle/model-card-victory.webp`. 16:9, 3840×2160.
11. **OG**: crop/komposisi ulang hero ke 1200×630, motor di tengah, tanpa teks.

### 4.2 Tank (abu gunmetal, utilitas)
Referensi motor: `asset/tank/1.png` (3/4 depan), `3.png` (depan lurus), `7.png` (profil samping penuh), `12.png` (3/4 belakang), `4.png` (port), `10.png` (setang & layar).

1. **Hero**, base `public/victory/victory-product-hero.webp`:
   > Replace the motorcycle with the grey Wedison Tank from the reference: front protective cage, twin square headlights, crash bars, tall passenger backrest and large rear rack visible. Dark cinematic underground corridor with linear ceiling LED strips converging in perspective, wet reflective concrete floor. Tank stands dead centre, front view turned slightly (about 15°) so the rear rack and backrest silhouette read. Upper-middle placement; the bottom third stays dark and calm for headline text. 1920×1080.
2. **Overview**, base `public/victory/victory-product-overview.webp`:
   > Replace the motorcycle with the grey Wedison Tank in exact right side profile (front facing right) as in reference 7.png, showing the rear rack, backrest, side crash bars and textured side panel with the TANK lettering. Same concrete studio, spotlight pool and contact shadow; centred, about 45% of frame height, wide empty space left and right. 1920×706.
3. **Card 1, rak belakang & sandaran**, referensi `7.png`, `12.png`:
   > Three-quarter rear close-up of the Tank's large black tubular rear rack and tall padded passenger backrest, seat and grey textured rear bodywork. Low-key studio light emphasising the rack's sturdy tubing; blurred weathered concrete wall behind. Keep the rack and backrest inside the central horizontal band. 1920×1080.
4. **Card 2, rangka pelindung depan**, referensi `1.png`, `3.png`:
   > Front three-quarter close-up of the Tank's black protective cage around the twin square headlights and front fender, with the side crash bars and the WEDISON front plate. Grey gunmetal bodywork, rugged texture, hard side light with deep shadows on a dark concrete background. Central horizontal band holds the detail. 1920×1080.
5. **Card 3, port SuperCharge**, referensi `4.png`:
   > Macro close-up of the Tank's SuperCharge inlet in the front apron, exactly as in the reference: black five-pin connector with cap, surrounding grey panels and black protective tube nearby. Soft studio light, shallow depth of field, dark neutral background. 1920×1080.
6. **Charging overview**, base `public/victory/victory-charging-overview.webp`:
   > Replace the Victory with the grey Wedison Tank seen straight from the front (reference 3.png), centred in front of the grey roller shutter. Keep the home charger at left, the free-standing SuperCharge pile at right and the white room unchanged; match scale and floor shadow. 1920×706.
7. **Charging card 1, SuperCharge**, base `public/victory/victory-charging-card1.webp`:
   > Replace the Victory with the grey Tank in left side profile (front facing left; mirror reference 7.png and fix any mirrored lettering so "TANK" reads correctly), parked in front of the wall-mounted white Wedison SuperCharge unit, cable connected to the front-apron inlet. White room unchanged. 1920×706.
8. **Charging card 2, charger rumah**, base `public/victory/victory-charging-card2.webp`:
   > Replace the Victory with the grey Tank in right side profile (reference 7.png). Home charger on the floor at left plugged into the wall socket, cable to the scooter. White room unchanged. 1920×706.
9. **Cutout navbar**:
   > Isolated grey Wedison Tank, three-quarter front view facing left (reference 1.png), transparent background, no shadow, centred, about 85% of a 1380×1380 canvas width. Match the framing of `public/navbar-product/victory.webp`.
10. **Kartu beranda**:
    > Cinematic golden-hour lifestyle photo on a Jakarta CBD street with glass towers. An Indonesian courier-style rider in a helmet and work jacket stands beside the grey Wedison Tank, with a delivery box strapped to the rear rack, next to a white Wedison SuperCharge pile on the sidewalk. Warm sun flare, long shadows, photorealistic and high contrast, matching `public/lifestyle/model-card-edpower.webp`. Lower-left area calmer for text. 16:9, 3840×2160.
11. **OG**: crop/komposisi ulang hero ke 1200×630.

### 4.3 Negative prompt (bila tool mendukung)
`cartoon, illustration, CGI plastic look, extra wheels, extra mirrors, distorted handlebars, melted parts, wrong logo, misspelled text, random text, watermark, people (except landing card), oversaturated, warm colour cast (except landing card), fisheye`

---

## 5. Tugas: verifikasi copywriting

### 5.1 Lokasi copy
- `src/app/lib/dictionaries/id.tsx` & `en.tsx`, cari blok `// ===================== BEES PRO` dan `// ===================== TANK`: hero, 3 angka spesifikasi, overview, 3 highlight, charging overview, 2 charging highlight, alt text, dan nilai spesifikasi (`-`).
- Tagline navbar: kunci `nav.model.bees-pro.tagline` ("Tajam dan sporty" / "Sharp and sporty") dan `nav.model.tank.tagline` ("Kokoh dan serbaguna" / "Rugged and practical").
- Label kartu beranda: `Sport`/`Sporty` dan `Utility`/`Utilitas` di `src/app/_home/landing.tsx`.

### 5.2 Kriteria review (mohon jujur, termasuk kalau copy-nya lemah)
1. **Nada** sama dengan model lain (bandingkan blok `victory.productPage.*` & `bees.productPage.*`): sapaan "Anda", hangat-profesional, kalimat pendek, paralel, tanpa superlatif ("terbaik", "nomor 1", "paling"), tanpa menakut-nakuti.
2. **Akurasi**: setiap klaim harus bisa dibuktikan dari foto aset mentah atau klaim resmi Wedison (SuperCharge 15%→95% dalam 15 menit; lokasi SuperCharge showroom Jakarta, Bandung Barat, Bekasi). Tandai klaim yang berisiko.
   - Catatan Claude: daftar harga dari user menulis "10% to 80% in 15 mins, 100km*", sedangkan situs memakai "15% ke 95% dalam 15 menit" (keputusan 21 Okt 2026). Copy mengikuti situs. **Jangan diubah** tanpa konfirmasi user; cukup tandai.
3. **Diferensiasi**: Bees Pro vs Victory (keduanya sporty) dan Tank vs EdPower ("tangguh") jangan terdengar sama.
4. **Paritas ID ↔ EN**: makna sama, EN natural (British/neutral, mengikuti EN yang ada), tidak kaku hasil terjemahan.
5. **Alt text** mendeskripsikan gambar yang akan Codex buat (sesuaikan bila komposisi akhir berbeda).
6. Panjang: judul highlight ±2–6 kata, deskripsi 1–2 kalimat (lihat Victory).

### 5.3 Temuan & usulan (diisi Codex)

**Keputusan user — 17 Nov 2026:** “Simpan sebagai usulan dahulu”. Kesembilan usulan ID/EN di bawah tetap menjadi bahan review dan belum diterapkan ke kamus, termasuk revisi alt text. Penerapannya memerlukan instruksi lanjutan dari user.
| # | Kunci | Masalah | Before | After (usulan) | Status |
|---|---|---|---|---|---|
| 1 | `bees-pro.productPage.productOverview.description` ID/EN | Draf panjang dan generik; belum cukup berbeda dari Victory. Foto membuktikan bingkai krom dan jahitan merah. | ID: “Bees Pro dirancang untuk Anda yang ingin tampil tegas di jalanan kota. Garis bodinya tajam, detailnya rapi, dan baterainya siap diisi ulang di SuperCharge saat jadwal sedang padat. Satu motor untuk rutinitas harian maupun rencana yang datang mendadak.” EN: “Bees Pro is made for riders who want to stand out on city streets. Its lines are sharp, its details are clean, and its battery is ready for SuperCharge when your day gets busy. One motorcycle for the daily routine and for plans that come up at short notice.” | ID: “Wedison Bees Pro memadukan garis bodi tajam, panel instrumen berbingkai krom, dan jok berjahitan merah. Pilih SuperCharge atau pengisian di rumah sesuai rutinitas Anda.” EN: “Wedison Bees Pro pairs sharp body lines with a chrome-framed instrument panel and red seat stitching. Choose SuperCharge or home charging to suit your routine.” | Disimpan sebagai usulan; belum diterapkan |
| 2 | `bees-pro.productPage.productHighlight2.title` ID/EN | “Dibuat teliti” terdengar kaku dan tidak menyebut detail yang ditampilkan. | ID: “Detail yang Dibuat Teliti”; EN: “Details, Carefully Finished” | ID: “Jahitan Merah, Lampu LED”; EN: “Red Stitching, LED Tail Light” | Disimpan sebagai usulan; belum diterapkan |
| 3 | `tank.productPage.productOverview.description` ID/EN | Narasi fungsi masih generik dan berulang; pembeda visual bisa dinyatakan langsung dalam dua kalimat. | ID: “Tank dirancang untuk Anda yang membawa lebih banyak setiap hari: barang dagangan, perlengkapan kerja, atau bekal perjalanan. Rak belakang, sandaran penumpang, dan rangka pelindung sudah menjadi bagian dari desainnya, sementara SuperCharge membuat jeda pengisian tetap singkat.” EN: “Tank is made for riders who carry more every day: stock for the shop, work equipment or supplies for the road. The rear rack, passenger backrest and protective frame are part of the design, while SuperCharge keeps charging stops short.” | ID: “Wedison Tank hadir dengan rak belakang, sandaran penumpang, serta rangka pelindung depan dan samping. SuperCharge dan charger rumah memberi Anda dua pilihan mengisi daya.” EN: “Wedison Tank has a rear rack, passenger backrest, and protective bars at the front and sides. SuperCharge and a home charger give you two ways to charge.” | Disimpan sebagai usulan; belum diterapkan |
| 4 | `tank.productPage.productHighlight1.title` ID/EN | Judul dapat menyebut dua objek yang terlihat tanpa mengisyaratkan kapasitas muatan. | ID: “Rak Belakang untuk Muatan Harian”; EN: “A Rear Rack for Everyday Loads” | ID: “Rak Belakang dan Sandaran”; EN: “Rear Rack and Passenger Backrest” | Disimpan sebagai usulan; belum diterapkan |
| 5 | `tank.productPage.productHighlight1.description` ID/EN | Ukuran boks/tas serta membawa barang sekaligus penumpang belum dibuktikan data kapasitas/konfigurasi resmi. | ID: “Rak yang kokoh di bagian belakang siap menampung boks, keranjang, atau tas besar. Sandaran penumpang tetap terpasang, jadi Anda tidak perlu memilih antara barang dan boncengan.” EN: “A sturdy rear rack takes a box, a basket or a large bag. The passenger backrest stays in place, so you do not have to choose between cargo and a pillion.” | ID: “Rak belakang menyediakan area untuk perlengkapan harian. Sandaran penumpang yang tinggi menjadi bagian dari desainnya.” EN: “A rear rack provides space for everyday essentials, with a tall passenger backrest built into the design.” | Disimpan sebagai usulan; belum diterapkan |
| 6 | `tank.productPage.productHighlight2.title` ID/EN | “Di sekeliling bodi” / “all around” lebih luas dari bagian depan dan samping yang dibuktikan foto. | ID: “Rangka Pelindung di Sekeliling Bodi”; EN: “A Protective Frame All Around” | ID: “Rangka Depan dan Samping”; EN: “Front and Side Bars” | Disimpan sebagai usulan; belum diterapkan |
| 7 | `tank.productPage.productHighlight2.description` ID/EN | Keefektifan terhadap benturan atau jalan kasar bukan sesuatu yang dapat diverifikasi dari foto rangka. | ID: “Rangka pelindung di depan dan samping membantu menjaga bodi dari benturan ringan, saat parkir di tempat sempit maupun saat melintasi jalan yang kurang mulus.” EN: “Protective bars at the front and sides help guard the bodywork against minor knocks, whether you are parking in a tight spot or riding over rough roads.” | ID: “Rangka hitam membingkai area lampu depan dan memanjang ke sisi bodi. Detail ini menegaskan karakter utilitas Tank.” EN: “Black bars frame the headlights and extend along the bodywork. They give Tank its distinctive utility character.” | Disimpan sebagai usulan; belum diterapkan |
| 8 | `tank.productPage.chargingOverview.description` ID/EN | “Mengisi baterai” / “fills the battery” dalam 15 menit dapat dipahami sebagai pengisian penuh. | ID: “Saat jadwal sedang padat, SuperCharge di showroom Wedison mengisi baterai dalam 15 menit. Di luar jam kerja, cukup isi daya di rumah.” EN: “When the day is packed, SuperCharge at a Wedison showroom fills the battery in 15 minutes. Outside working hours, simply charge at home.” | ID: “Saat waktu terbatas, SuperCharge mengisi daya dari 15% ke 95% dalam 15 menit. Anda juga dapat mengisi daya di rumah saat beristirahat.” EN: “When time is short, SuperCharge charges from 15% to 95% in 15 minutes. You can also charge at home while you rest.” | Disimpan sebagai usulan; belum diterapkan |
| 9 | `bees-pro.productPage.chargingOverview.imageAlt` ID/EN | Foto depan tidak tersedia; komposisi produksi memakai profil kanan yang dapat diverifikasi. | ID: “Bees Pro tampak depan di garasi putih, di antara charger rumah dan stasiun SuperCharge”; EN: “Bees Pro front view in a white garage, between a home charger and a SuperCharge station” | ID: “Wedison Bees Pro hitam tampak samping di garasi putih, di antara charger rumah dan stasiun SuperCharge”; EN: “Black Wedison Bees Pro side view in a white garage, between a home charger and a SuperCharge station” | Disimpan sebagai usulan; belum diterapkan |

**Hasil review:** tagline resmi kedua model dipertahankan. Panel instrumen Bees Pro, jahitan jok, lampu belakang, rak/sandaran Tank, rangka depan/samping, dan keberadaan port tampak pada foto. Draf tidak mengarang jarak tempuh, kecepatan, daya, kapasitas baterai, dimensi, berat, atau durasi charging rumah; semua nilai `"-"` tetap kosong. Kunci lain telah dibaca untuk nada dan paritas bahasa; tidak ditemukan typo yang memerlukan perubahan langsung. Dukungan charging mengikuti brief, sementara angka 15%→95% tetap mengikuti keputusan situs dan bukan hasil pengujian baru terhadap kedua model. Angka yang terlihat di foto dasbor adalah keadaan layar pada foto sumber, bukan spesifikasi produk.

**Diferensiasi yang disarankan:** Bees Pro menonjolkan bingkai krom, jahitan merah, dan lampu belakang; Tank menonjolkan rak, sandaran, dan rangka. Hindari menjadikan kata “sporty” atau “tangguh” satu-satunya pembeda dari Victory/EdPower. Status tabel mengikuti keputusan user 17 Nov 2026 untuk menyimpan seluruh revisi sebagai usulan dahulu.

---

## 6. Tugas: SEO / GEO / AEO

### 6.1 Yang sudah ada (draf Claude)
- `src/app/lib/seo-strings.ts` → entri `"/products/bees-pro"` dan `"/products/tank"` (title ≤ 60, description 120–155, keywords), **tanpa angka spesifikasi**.
- Metadata halaman: `getSEOMetadata(..., noIndex: !launched)`. Canonical + hreflang id/en/x-default otomatis.
- JSON-LD `Product` + `Motorcycle` + `BreadcrumbList` otomatis dari kamus spesifikasi & modul Pricing (`src/lib/seo/product-page.ts`). Nilai `-` otomatis tidak dimasukkan; `AggregateOffer` dari harga Cash. `Product.color` kosong sampai katalog warna diisi.
- Sitemap & llms.txt otomatis **mengecualikan** model yang belum diluncurkan, lalu menyertakannya saat `launched: true`.

### 6.2 Yang perlu Codex kerjakan
1. Riset kata kunci yang wajar untuk pasar Indonesia (mis. "motor listrik sporty", "motor listrik angkut barang", "motor listrik untuk usaha", "motor listrik fast charging"). Pilih 1 kata kunci utama + 2–4 pendukung per bahasa. **Jangan keyword stuffing.**
2. Finalisasi title & description ID/EN di `seo-strings.ts` mengikuti aturan di kepala file itu (title ≤ 60 karakter, description 120–155, klaim angka harus sama dengan kamus; saat ini tidak ada angka spesifikasi, jadi jangan menambah). Pola title model lain: `Wedison <Model> – <Kategori>, <pembeda>`.
3. Periksa alt text (§5) untuk deskriptif + kata kunci alami.
4. Pastikan OG image (§1 A/B) sesuai 1200×630 dan tidak ada teks kecil yang tak terbaca.

### 6.3 Aturan GEO/AEO
- Jawaban faktual, ringkas, mudah dikutip mesin jawaban: satu kalimat definisi per model ("Wedison Tank adalah motor listrik utilitas dengan rak belakang dan dukungan SuperCharge.").
- Konsisten dengan data di halaman (harga dari modul Pricing, klaim SuperCharge resmi). Tidak ada klaim yang tidak ada di halaman.
- Gunakan entitas yang jelas: merek "Wedison", nama model lengkap "Wedison Bees Pro" / "Wedison Tank".

### 6.4 Draf untuk saat peluncuran (diisi Codex, BELUM dipasang ke kode)
Tulis di sini agar Claude/user memasangnya setelah spesifikasi resmi tersedia:
- Baris llms.txt (EN & ID) untuk kedua model, mengikuti pola di `src/app/llms.txt/route.ts` (baris "[Wedison Victory](...): ...").
- 2–3 pertanyaan FAQ per model (mis. "Apakah Bees Pro bisa SuperCharge?", "Apa bedanya Bees dan Bees Pro?", "Berapa harga Wedison Tank?").
- Usulan perubahan deskripsi situs (`src/app/layout.tsx`, `src/lib/seo/site.ts`, `src/app/manifest.ts`) yang saat ini menyebut 4 model.

**Riset dan pilihan kata kunci — 16 Nov 2026**

Riset bersifat kualitatif; tidak tersedia data Keyword Planner/Search Console untuk mengklaim volume, tingkat persaingan, atau tren. Penggunaan frasa “motor listrik sporty” ditemukan pada [artikel resmi ALVA](https://www.alvaauto.com/blog/iims-surabaya/). Pilihan “motor listrik utilitas”, “untuk usaha”, dan padanan EN merupakan keputusan editorial berdasarkan positioning brief dan foto rak/rangka; ini bukan bukti volume pencarian. Istilah pengisian cepat mengikuti [halaman resmi SuperCharge Wedison](https://wedison.co/id/super-charge/). Tidak mengambil angka teknis produk lain untuk model baru.

| Model / bahasa | Utama | Pendukung |
|---|---|---|
| Bees Pro ID | motor listrik sporty | wedison bees pro; motor listrik pengisian cepat; harga bees pro; supercharge wedison |
| Bees Pro EN | sporty electric scooter | wedison bees pro; fast charging electric scooter; bees pro price; wedison supercharge |
| Tank ID | motor listrik utilitas | wedison tank; motor listrik untuk usaha; motor listrik dengan rak belakang; supercharge wedison |
| Tank EN | utility electric scooter | wedison tank; electric scooter with rear rack; tank electric scooter price; wedison supercharge |

Metadata memakai nama model lengkap, pembeda visual, dan ajakan melihat harga/test ride. Ajakan melihat spesifikasi dihapus karena spesifikasi teknis masih kosong. Keyword tidak harus diulang semuanya dalam title/description. Tidak menambahkan angka kecepatan, jarak, daya, kapasitas, atau janji kapasitas angkut.

**Baris llms.txt saat peluncuran** — pasang hanya setelah model diluncurkan, memakai helper URL locale yang sudah ada:

```text
- [Wedison Bees Pro](https://wedison.co/en/products/bees-pro/): Wedison Bees Pro is a sporty electric scooter with sharp body lines, a chrome-framed instrument panel, red seat stitching and SuperCharge support.
- [Wedison Tank](https://wedison.co/en/products/tank/): Wedison Tank is a utility electric scooter with a rear rack, passenger backrest, front and side protective bars, and SuperCharge support.
- [Wedison Bees Pro](https://wedison.co/id/products/bees-pro/): Wedison Bees Pro adalah motor listrik sporty dengan garis bodi tajam, panel instrumen berbingkai krom, jahitan jok merah, dan dukungan SuperCharge.
- [Wedison Tank](https://wedison.co/id/products/tank/): Wedison Tank adalah motor listrik utilitas dengan rak belakang, sandaran penumpang, rangka pelindung depan dan samping, serta dukungan SuperCharge.
```

Definisi di atas perlu selaras dengan penerapan usulan copy §5.3. Saat dipasang, isi teknis hanya ditambahkan dari spesifikasi resmi. Pertahankan helper URL agar origin mengikuti environment; URL produksi di draf ini hanya memperjelas tujuan link.

**FAQ Bees Pro (draf ID ↔ EN)**

1. **Apa itu Wedison Bees Pro? / What is Wedison Bees Pro?**
   - ID: Wedison Bees Pro adalah motor listrik sporty dengan garis bodi tajam, panel instrumen berbingkai krom, jahitan jok merah, dan dukungan SuperCharge.
   - EN: Wedison Bees Pro is a sporty electric scooter with sharp body lines, a chrome-framed instrument panel, red seat stitching and SuperCharge support.
2. **Apakah Bees Pro mendukung SuperCharge? / Does Bees Pro support SuperCharge?**
   - ID: Ya. Bees Pro mendukung SuperCharge dengan klaim pengisian dari 15% ke 95% dalam 15 menit. Pengisian di rumah juga didukung.
   - EN: Yes. Bees Pro supports SuperCharge, with a stated charging time of 15 minutes from 15% to 95%. Home charging is also supported.
3. **Berapa harga Wedison Bees Pro? / How much does Wedison Bees Pro cost?**
   - ID: Draf harga Cash Jabodetabek mencantumkan OTR Rp36.900.000 dengan potongan Rp4.900.000, sehingga harga net Rp32.000.000.
   - EN: The draft Jabodetabek cash price lists Rp36,900,000 OTR with a Rp4,900,000 discount, giving a net price of Rp32,000,000.

**FAQ Tank (draf ID ↔ EN)**

1. **Apa itu Wedison Tank? / What is Wedison Tank?**
   - ID: Wedison Tank adalah motor listrik utilitas dengan rak belakang, sandaran penumpang, rangka pelindung depan dan samping, serta dukungan SuperCharge.
   - EN: Wedison Tank is a utility electric scooter with a rear rack, passenger backrest, front and side protective bars, and SuperCharge support.
2. **Apakah Tank mendukung SuperCharge? / Does Tank support SuperCharge?**
   - ID: Ya. Tank mendukung SuperCharge dengan klaim pengisian dari 15% ke 95% dalam 15 menit. Anda juga dapat mengisi daya di rumah.
   - EN: Yes. Tank supports SuperCharge, with a stated charging time of 15 minutes from 15% to 95%. You can also charge at home.
3. **Berapa harga Wedison Tank? / How much does Wedison Tank cost?**
   - ID: Draf harga Cash Jabodetabek mencantumkan OTR Rp45.900.000 dengan potongan Rp6.400.000, sehingga harga net Rp39.500.000.
   - EN: The draft Jabodetabek cash price lists Rp45,900,000 OTR with a Rp6,400,000 discount, giving a net price of Rp39,500,000.

**Pemasangan FAQ harga:** harga di atas berasal dari brief; saat peluncuran, render nilainya dari modul Pricing sesuai wilayah dan skema, tanpa menyalin nominal statis ke kamus/FAQ. Tinjau ulang promo dan syarat. FAQ harus terlihat di halaman bila kelak dipakai sebagai structured data; sesi ini hanya menyiapkan draf.

**Usulan deskripsi situs saat peluncuran** (`src/app/layout.tsx`, `src/lib/seo/site.ts`, `src/app/manifest.ts`, serta metadata beranda/produk/perbandingan yang masih menyebut empat model):
- ID: “Motor listrik Wedison: Bees, Bees Pro, Athena, Victory, Tank, dan EdPower. Pilih model Anda dan kenali jaringan pengisian cepat SuperCharge.”
- EN: “Wedison electric motorcycles: Bees, Bees Pro, Athena, Victory, Tank and EdPower. Explore the range and discover the SuperCharge fast-charging network.”
- Daftar kompatibilitas SuperCharge menjadi **Bees Pro, Athena, Victory, Tank, EdPower** setelah peluncuran; Bees tetap tidak mendukungnya. Perbarui semua daftar statis llms.txt bersamaan, sebagaimana catatan §7.2.

---

## 7. Catatan, penyimpangan, dan pertanyaan untuk user (diisi Codex)

### 7.1 Rencana kerja Codex — 16 Nov 2026

Status saat rencana ini ditulis: **perencanaan**. Pelaksanaan pada sesi lanjutan dicatat di §7.3; checklist §1 mengikuti hasil yang sudah diverifikasi.

**Hasil pemeriksaan awal**
- Branch aktif sesuai brief: `feature/new-products-beespro-tank`. Kedua route sudah memakai komponen produk bersama dan metadata `noIndex: !launched`; kedua model masih `launched: false`.
- Semua **38 file keluaran belum ada**: 19 Bees Pro + 19 Tank. Sumber tersedia: 6 foto Bees Pro dan 12 PNG Tank. Base Victory/Bees yang diperiksa tersedia; `sharp` dapat membaca aset.
- Koreksi §3.2: foto profil utuh Bees Pro (`WhatsApp Image 2026-10-26 at 17.31.10.jpeg`) berukuran **1600×1200**, sedangkan lima foto detail/belakang berukuran 5472×3648. Kualitas foto profil perlu dinilai pada hasil akhir, terutama kartu beranda 3840×2160.
- Semua PNG Tank memiliki kanal alpha. Periksa isi alpha dan tepi objek sebelum dipakai; transparansi sumber dapat dipertahankan untuk cutout.
- Worktree sudah berisi perubahan Claude/user, termasuk kamus dan SEO. Saat implementasi, batasi perubahan ke file/kunci yang diizinkan §0; staging commit hanya memuat pekerjaan sesi ini yang dapat dipisahkan dari perubahan tersebut.

**Urutan pelaksanaan**

| Tahap | Pekerjaan | Hasil / syarat selesai |
|---|---|---|
| 1. Audit visual lengkap | Buka seluruh sumber dan pasangan referensi desktop/mobile; petakan foto, sudut, detail, dan area aman crop untuk setiap slot §1. Bandingkan copy Bees Pro/Tank dengan Victory, Bees, dan EdPower. | Pemetaan 38 file, batas akurasi visual, dan temuan copy awal tercatat. |
| 2. Uji pendekatan visual | Mulai dari Tank, lalu Bees Pro: cutout + hero desktop/mobile per model (**6 file pertama**). Gunakan `imagegen` bawaan dengan referensi yang sudah dibuka, pertahankan bentuk/warna/decal, dan periksa hasil berdampingan dengan sumber. | Pendekatan lolos pemeriksaan bentuk motor, logo, komposisi, transparansi cutout, dan ruang teks sebelum diterapkan ke aset lain. |
| 3. Produksi gambar lengkap | Selesaikan overview dan charging memakai base Victory, kemudian close-up sesuai foto detail. Buat komposisi mobile tersendiri; lanjutkan kartu beranda dan OG dari hero final. | **19 file per model**, nama dan dimensi mengikuti §1/§3. Centang item hanya setelah file terkait lolos pemeriksaan. |
| 4. Review copy ID/EN | Catat temuan dan usulan *before → after* di §5.3: akurasi, diferensiasi, nada, panjang, kesetaraan bahasa, serta alt text sesuai gambar final. | Review kedua model lengkap. Perubahan substantif menunggu persetujuan user sesuai §5; typo/tata bahasa dapat diperbaiki langsung. |
| 5. SEO / GEO / AEO | Riset istilah pencarian Indonesia dari sumber web, simpan sumber dan alasan pemilihan; pilih 1 keyword utama + 2–4 pendukung per model/bahasa tanpa mengklaim volume pencarian yang tidak tersedia. Finalisasi hanya dua entri SEO baru; susun definisi model, baris llms.txt ID/EN, 2–3 FAQ per model, dan usulan deskripsi situs di §6.4. | Title ≤60 karakter, description 120–155, klaim terverifikasi, OG/alt sesuai aset. llms.txt/FAQ tetap berupa draf dokumentasi. |
| 6. Ekspor dan QA akhir | Gunakan `sharp` untuk dimensi tepat, WebP/JPEG, sRGB, penghapusan EXIF, dan kompresi. Jalankan pemeriksaan file lalu buka halaman nyata ID/EN dan periksa crop/teks pada lebar 360, 768, 1440 px. | Semua 38 file lolos nama/dimensi/format/batas ukuran §1 C; cutout benar-benar transparan. Tidak ada bentuk, logo, watermark, teks, atau angka rekaan. |
| 7. Serah terima | Perbarui checklist dan catatan, bersihkan hanya file sementara sesi ini, tinjau diff, lalu commit terpisah per tugas yang sudah selesai. | Catatan hasil dan keterbatasan jelas; perubahan di luar lingkup hanya berupa usulan di §7. |

**Keputusan produksi dan penanganan risiko**
- **Bees Pro:** gunakan profil kanan/belakang yang dapat dibuktikan foto untuk sudut yang tidak tersedia. Hero dan adegan charging boleh menyimpang dari sudut prompt §4 agar bentuk tetap akurat; setiap penyimpangan dicatat dan alt text diusulkan mengikuti hasilnya. Jangan menambahkan detail yang tidak terlihat pada referensi. Untuk arah kiri pada cutout, evaluasi opsi mirror §4; tulisan dan komponen sisi yang asimetris harus tetap dapat dibuktikan, atau gunakan arah sumber dan catat penyimpangan.
- **Resolusi Bees Pro:** uji hasil pada ukuran tampil sebelum memperbanyak gambar. Pembesaran tidak boleh menjadi alasan menggambar ulang detail motor. Jika hasil tidak memadai, catat slot yang membutuhkan foto resolusi lebih tinggi sambil melanjutkan slot yang sumbernya cukup.
- **Mobile dan crop:** hero harus menyisakan area teks di bawah; overview harus aman pada rasio tampil 16:8/16:10, dan detail carousel tetap terbaca pada crop horizontal. Kartu beranda harus aman pada 16:10 dan 4:5 dari satu file.
- **Copy yang perlu ditelaah:** kemampuan membawa barang sekaligus penumpang dan manfaat perlindungan benturan pada Tank tidak dapat disimpulkan hanya dari keberadaan rak/rangka. Kalimat charging yang dapat terkesan menjanjikan baterai penuh dalam 15 menit juga perlu usulan penajaman. Ini temuan awal; review dan usulan lengkap akan ditulis di §5.3.
- **Angka charging:** perbedaan daftar harga 10%→80% dan copy situs 15%→95% tetap dicatat; rencana ini mengikuti keputusan situs dalam brief. Spesifikasi `"-"` tetap menunggu data resmi.

**Validasi yang direncanakan**
- Lengkapi pemeriksaan §3.3 saat eksekusi dengan pengecekan format, batas byte, profil warna/EXIF, dan transparansi cutout; skrip §3.3 saat ini baru melaporkan keberadaan, dimensi, dan ukuran.
- Periksa keempat URL produk ID/EN: gambar 200, title/description, canonical/hreflang, OG, JSON-LD tanpa spesifikasi rekaan, serta `noindex`. Pastikan kedua model tetap tidak masuk sitemap dan konten publik llms.txt sebelum peluncuran.
- `scripts/seo-check.mjs` saat ini belum mencakup kedua route baru dan mengasumsikan halaman production dapat diindeks. Gunakan pemeriksaan khusus route baru tanpa mengubah skrip di luar lingkup; jangan menganggap hasil skrip umum sudah membuktikan kedua route lolos.
- Jalankan build setelah perubahan kode SEO/kamus untuk memeriksa integrasi; pisahkan kegagalan yang berasal dari pekerjaan sesi ini dan temuan pada perubahan lain di worktree. Pemeriksaan visual dan inventaris aset tetap diperlukan walaupun build berhasil.

### 7.2 Usulan di luar lingkup untuk Claude / peluncuran

- **`src/app/llms.txt/route.ts`:** ringkasan harga/tarif memakai `LIVE_PRODUCT_IDS`, tetapi deskripsi lineup, daftar kompatibilitas SuperCharge, dan paragraf model masih statis. Karena itu, `launched: true` saja belum menambahkan deskripsi Bees Pro/Tank sebagaimana tersirat di §6.1. Saat peluncuran, pasang draf §6.4 dan perbarui daftar statis tersebut, atau turunkan semuanya dari katalog. Codex tidak mengubah route ini dalam lingkup brief.
- **Tagline navbar dan label beranda:** kunci `nav.model.*.tagline` serta `src/app/_home/landing.tsx` ikut dibaca untuk konsistensi, tetapi berada di luar izin perubahan kunci `bees-pro.*`/`tank.*`. Jika perlu revisi, tulis usulannya untuk Claude.
- **Optimasi ketajaman hero portrait:** pada QA DPR 1, detail hero terlihat lebih lunak ketika file landscape menutup viewport tablet yang tinggi. Dugaan penyebabnya adalah `sizes="100vw"` pada `ArtDirectedImage`, sedangkan `object-cover` memperbesar gambar berdasarkan tinggi viewport. Usulan untuk Claude: periksa resolusi `currentSrc` terhadap ukuran gambar setelah cover dan sesuaikan `sizes` khusus hero; komponen ini berada di luar lingkup Codex. Peran `sizes` dalam pemilihan sumber dijelaskan di [dokumentasi Next.js 15](https://nextjs.org/docs/15/app/api-reference/components/image#sizes). Ini usulan optimasi, bukan perubahan pada file master aset.

### 7.3 Pelaksanaan Codex — 16 Nov 2026

**Keluaran:** 38 gambar final di path §1, dua entri metadata SEO ID/EN di `seo-strings.ts`, review dan sembilan usulan copy di §5.3, serta riset kata kunci dan draf peluncuran di §6.4. Kamus belum ditimpa; pada 17 Nov 2026 user memilih menyimpan seluruh revisi sebagai usulan dahulu (lihat §5.3). Nilai spesifikasi `"-"` dan status peluncuran tetap mengikuti pekerjaan Claude.

**Metode dan sumber gambar final**

| Bagian | Bees Pro | Tank |
|---|---|---|
| Hero desktop/mobile | Foto profil WhatsApp, cutout dari foto yang sama; ruang cyan Bees sebagai base. | `1.png`/`11.png`; lorong gelap Victory sebagai base. |
| Product overview | Profil kanan yang tersedia, studio beton Victory. | Profil menghadap kiri dari `7.png`, studio beton Victory. |
| Product card 1 | Crop/resize foto dasbor `IMG_5279.png`, mempertahankan angka dan teks sumber. | `5.png`/`7.png`, detail rak dan sandaran dalam studio beton. |
| Product card 2 | `IMG_5368.JPG`, detail jahitan merah/grab rail/lampu belakang. | `1.png`, detail rangka dan lampu depan. |
| Product card 3 | Crop/resize foto port `IMG_5258.JPG`, mempertahankan susunan kontak sumber. | `4.png`, komposisi ulang detail port dengan susunan kontak mengikuti foto. |
| Charging overview | Profil kanan; base ruang putih Victory. | Tampak depan `11.png`; base ruang putih Victory. |
| Charging card 1/2 | Profil kanan; pasangan base charging Victory desktop/mobile. | Profil kiri `7.png`; pasangan base charging Victory desktop/mobile. |
| Cutout | Ekstraksi latar dari foto profil; menghadap kanan agar tulisan dan sisi motor tetap sesuai sumber. | Alpha dari `1.png`, trim dan resize tanpa menggambar ulang motor. |
| Lifestyle | Pengendara berhelm berdiri di samping profil kanan, lingkungan CBD golden hour mengikuti kartu Victory. | Pengendara berhelm berdiri di samping Tank, boks pada rak dan pile SuperCharge; acuan kartu EdPower. |
| OG | Crop hero final ke 1200×630. | Crop hero final ke 1200×630. |

Editing/generasi menggunakan **imagegen bawaan** dengan gambar referensi, bukan CLI/API. `sharp` dipakai untuk crop foto detail asli, trim/penataan kanvas cutout, dimensi akhir, sRGB, WebP/JPEG, kompresi, dan penghapusan EXIF. File master terpilih dari imagegen berada di folder keluaran bawaan Codex; file yang dipanggil aplikasi semuanya disalin/diekspor ke `public/`.

**Prompt set final:** gunakan prompt per-section §4 dengan blok pengunci desain yang sama, lalu terapkan penyesuaian produksi berikut:

```text
Keep the motorcycle exactly as in the reference photos: same body shape, panels,
lights, mirrors, wheels, decals, colour and proportions. Do not invent new parts.
```

- Untuk Bees Pro selalu pertahankan **photographed full side profile, front wheel facing right** pada gambar bodi utuh; jangan menyimpulkan tampak depan/3/4 atau menambahkan spion yang tidak tampak pada foto profil.
- Hero Bees Pro desktop: motor seluruhnya di pusat ±35% lebar frame agar aman pada tablet portrait. Mobile disusun ulang dengan motor lebih kecil di tengah dan lantai gelap di bawah; tujuan framing adalah ruang headline/tombol dan seluruh roda tetap terlihat.
- Hero Tank desktop: kendaraan diperkecil dalam lorong, posisi tengah-atas, tinggi sekitar 46% frame, bagian bawah tenang untuk teks. Mobile mengikuti pose referensi 3/4 depan.
- Untuk Tank overview dan charging samping gunakan **front wheel facing left**, mengikuti `7.png`; jangan mencerminkan tulisan atau mengarang sisi sebaliknya.
- Untuk overview mobile, **semua objek penting harus berada di pita tengah horizontal**, karena file 4:5 tampil sebagai panel 16:10. Charging overview dikomposisi ulang untuk menyisakan lantai di bawah ban/stand.
- Detail dasbor dan port Bees Pro memakai piksel foto sumber, bukan angka/tulisan hasil generasi. Pada port Tank, prompt mengunci susunan kontak yang terlihat pada foto, tanpa menebak standar konektor atau pinout. Penyebutan “five-pin” di prompt awal §4 tidak dipakai sebagai fakta teknis.
- Kartu beranda: pengendara berhelm berdiri di samping motor dalam sudut yang tersedia. Motor dipusatkan dan diperkecil agar tetap utuh pada crop 16:10 maupun 4:5; area kiri bawah tenang. Detail tambahan/label model yang tidak sesuai sumber dibuang dari hasil terpilih.

**Penyimpangan dan batas hasil**

- Bees Pro memakai profil kanan pada hero, charging overview/card 1, dan cutout; berbeda dari sudut depan/3/4 kiri pada prompt awal. Ini mengikuti opsi menjaga akurasi §3.2. Revisi alt charging overview sudah menjadi usulan nomor 9 di §5.3.
- Tank overview dan charging rumah menghadap kiri mengikuti sumber. Cutout Tank dibatasi tinggi kotak aman agar seluruh motor/rak/stand utuh. Lebar cutout Bees Pro sekitar 76% kanvas untuk mempertahankan q85 dalam batas 120 KB; lebih kecil dari target awal ±85%.
- Mobile dasbor dan port Bees Pro menggunakan crop foto resolusi tinggi untuk menjaga angka dan konektor asli. Adegan motor utuh serta close-up lain dikomposisi ulang dengan referensi.
- Kartu beranda diekspor pada 3840×2160 dari render terpilih sekitar 1672×941; ukuran file memenuhi kontrak web, tetapi ini bukan master fotografi 4K native. Foto profil asli Bees Pro sendiri hanya 1600×1200.
- Referensi Tank memiliki beberapa tepi alpha yang kasar dan foto yang sudah dicerminkan. Cutout final memakai alpha sumber `1.png`; varian generatif yang mengubah branding/detail tidak dipakai.

**Bukti validasi**

- Pemeriksaan kontrak aset: **38/38 lulus** untuk keberadaan, nama, dimensi, format, sRGB, EXIF kosong, batas byte, dan alpha nyata pada kedua cutout. Desktop terbesar sekitar **276 KB**, mobile **114 KB**; kartu beranda **668 KB / 625 KB**. Total seluruh aset sekitar **4 MB**.
- Build produksi: **`npm run build` lulus**, termasuk pemeriksaan lint/type Next. Terdapat dua warning pada `_product/structure.tsx` (`MapPin` tidak dipakai dan dependency `useEffect`), di luar perubahan Codex.
- API lokal `127.0.0.1:4000` tidak berjalan saat build/QA; aplikasi memakai fallback CMS/Pricing. Data DB/admin/production tidak diverifikasi dalam sesi ini.
- Browser Chrome/Playwright: **12 kombinasi** dua model × ID/EN × lebar 360/768/1440 px, masing-masing memuat delapan gambar produk, status 200, satu H1, tanpa overflow horizontal, canonical/hreflang, `noindex`, dan JSON-LD produk tersedia. Pemeriksaan gambar/crop menggunakan screenshot; banner cookie ditutup melalui tombol tolak. Request pihak ketiga diblokir selama QA.
- Pemeriksaan HTML Googlebot pada keempat URL: title **50–55** karakter, description **144–152**, canonical/hreflang/robots berada di head, OG **200**. Kedua model tidak muncul pada sitemap maupun llms.txt sebelum peluncuran.
- Kamus ID/EN masih identik dengan snapshot awal sesi Codex. Di file SEO, bagian di luar blok kedua model baru dan komentar bloknya tetap identik dengan snapshot awal.
- File sementara QA dan 13 varian gambar yang tidak dipakai sudah dibersihkan. Master terpilih tetap berada di direktori hasil imagegen; hanya 38 aset final yang masuk commit aset.
- Commit lokal hasil kerja: bees-pro `8b796cd`, tank `16802d3`, seo `f2847a9`. Dokumentasi/review dicatat dalam commit tersendiri.

---

### 7.4 Revisi arah visual Tank — 17 Nov 2026

- **Persetujuan user:** “Nice! gua suka. lanjutkan pasang di hero image, dan buat gambar lainnya”. Hero rider v3 menjadi acuan final untuk seluruh set Tank, menggantikan lorong/studio pada arahan awal §2/§4.2. Aturan foto tanpa orang diperbarui untuk hero dan kartu beranda.
- **18 aset Tank diperbarui:** delapan pasangan desktop/mobile, kartu beranda, dan OG. File final memakai nama kontrak §3, sehingga halaman langsung menggunakan gambar baru. Cutout transparan navbar tetap menggunakan foto motor asli. Aset Bees Pro tidak berubah.
- Tema: jalur alam berbatu kering, perbukitan dan rerumputan tawny, cahaya sore dramatis sedikit warm, debu tipis yang menangkap backlight; karakter fotografi kamera profesional full-frame dengan lensa 50mm dan depth of field natural. Tema lokasi tidak ditambahkan sebagai klaim spesifikasi atau ketahanan resmi.
- Hero: rider dewasa dengan helm/goggles hitam, jaket cokelat tanah, sarung tangan dan boots, kedua roda menyentuh tanah, stand terlipat. Komposisi hero disusun ulang dari konsep v3 agar motor dan helm masuk crop desktop/tablet/mobile; posisi mobile dinaikkan agar roda tidak tertutup judul. OG diturunkan dari hero responsif final.
- **Tiga product highlight memperlihatkan seluruh motor utuh**, termasuk kedua roda, bagian depan/belakang, rak dan sandaran. Tidak ada bodi yang hilang, dissolve, transparan atau diganti latar. Fokus rak, cage depan, dan port diarahkan melalui sudut dan cahaya, bukan makro yang menghilangkan motor. Port menjadi detail kecil dalam adegan motor utuh sesuai arahan user.
- Charging kini memakai SPKLU mini di bay beraspal/paving tepi jalan raya dengan marka, guardrail, fasilitas meter/panel listrik dan conduit, berlatar bukit berbatu. Bentuk unit SuperCharge mengikuti lampiran asli user `SUPERCHARGE FRONT.png`. Koreksi posisi port serta sumber hardware terbaru dijelaskan di §7.6; tidak menambahkan angka pada layar atau klaim performa.
- Identitas motor dikunci lewat foto asli `asset/tank/1.png`, `7.png`, detail rak `5.png`, dan port `4.png`; tidak memakai `12.png` yang tulisannya tercermin. Ban, velg, bodi, cage dan lampu tidak mengambil desain dirt bike dari foto mood user. Foto port menjadi acuan bentuk, tanpa menebak standar/pinout konektor.
- **Alt text:** hanya delapan kunci `tank.productPage.*.imageAlt` per bahasa diperbarui untuk mendeskripsikan gambar baru. Sembilan usulan copy §5.3 tetap sebagai usulan; semua nilai kamus lainnya, SEO dan katalog dibandingkan dengan snapshot sebelum pekerjaan ini dan tidak berubah. `launched: false` dipertahankan.
- Kandidat v1/v2 adalah riwayat iterasi; preview sementara v2/v3 di `public/tank/` dibersihkan setelah file final dipasang. Master v3 terpilih tetap tersimpan di direktori hasil bawaan imagegen (lihat prompt dan inventory di bawah).
- **Status:** selesai dipasang dan lolos QA. Halaman ID/EN diperiksa pada lebar 360, 768, dan 1440 px; hero mobile diperiksa ulang setelah posisi rider dinaikkan.

<details>
<summary>Prompt kandidat hero outdoor 50mm v2</summary>

```text
Use case: photorealistic-natural / exact-product-reference location photography.
Create ONE new landscape16:9 hero candidate for Wedison Tank. This must look indistinguishable from a real professional camera photograph taken outdoors, not a CGI product render or an AI landscape. Target1920x1080.
References: Image1 is the actual grey Tank in the exact front three-quarter angle to preserve. Image2 documents the original side body, wheels, rear rack and tall passenger backrest. Use only this motorcycle design, with the front wheel pointing slightly left. No prior generated landscape is a style reference.
REAL LOCATION: a modest real rocky forest service trail on a green Indonesian hillside, a mixture of packed earth, uneven small gravel and weathered dark rocks. A natural rocky embankment along one side, ordinary tropical woodland and scattered ferns behind, a little soft blue sky through the canopy. Believable local terrain, not a spectacular fantasy vista. No giant volcano panorama, no perfectly staged symmetric boulders, no artificial landscaping. Outdoor adventurous and assertive atmosphere, bright natural daylight with fresh green surroundings.
CAMERA: one single RAW-style exposure from a professional full-frame camera with a true50mm PRIME LENS, f/5.6, ISO100, 1/500s. Camera approximately headlamp height and several metres from the vehicle. Natural normal-lens perspective, believable proportions and compressed but not flattened distance. Focus on the motorcycle with real optical depth of field: the entire solid vehicle remains visible and well resolved, the further-away woodland is gently out of focus with physically plausible modest bokeh. The foreground gravel gradually loses focus naturally. Absolutely no uniform pin-sharp mountains/background, no focus-stacking look, no tilt-shift miniature effect.
LIGHT: believable late-morning sun filtered softly by sparse nearby foliage, from one consistent direction. The SAME ambient light, white balance and exposure must act on the motor, rocks and vegetation. Subtle natural leafy-sky reflections in the gunmetal paint, restrained real-world highlights, correct contact shadows under tyres and stand. No showroom-lit motorcycle pasted onto an outdoor scene, no artificial rim light, no excessively shiny plastics or polished CGI finish. Preserve authentic fine tyre rubber grain, metal/paint texture and lightly used-looking real surface details present in the source. Normal fresh clean product, not damaged or muddied. Natural vibrant colour with restrained saturation and normal photographic contrast, true greens and neutral grey, not electric greens/cyan grading, not HDR, not clarity sharpening, no crunchy microcontrast, no synthetic glow. Very subtle real-camera sensor texture, not a grain overlay.
POSE AND FRAME: a proper stationary product photoshoot, complete scooter safely parked on a firm level patch of the stony path. Exact photographed front-three-quarter stance from reference1. Both wheels, entire front and rear body, front mudguard, handlebar, protective cage, rack, backrest and stand must all remain solid and fully inside the image, with natural breathing room and no foreground occlusion. Centre the motorcycle slightly above the image middle; around35% of the image width and50% of image height. Leave the bottom quarter as an uncomplicated stretch of naturally shaded trail for future website copy. Do not draw typography or bake in a UI gradient.
EXACT PRODUCT LOCK: Keep the motorcycle exactly as in the reference photos: same body shape, panels, lights, mirrors, wheels, decals, colour and proportions. Do not invent new parts. Retain the original grey gunmetal paint, original wind deflector and handlebar configuration, original WEDISON plate with green mountain emblem, TANK side lettering, exact original main headlight assembly and two lower auxiliary light housings, exact black front and side bars, original street tyres and wheel shapes, original plain black saddle, tubular rear rack and tall backrest. Do not add stalk mirrors, knobby tyres, off-road modifications, luggage, another model name, extra lights, or fake specifications. No people, chargers, buildings, text overlays or watermark.
Final result should feel like an unretouched high-quality50mm commercial automotive location photograph: solid physical bike in one believable real place, natural light, real lens rendering, no computer-generated visual cues.
```

</details>

<details>
<summary>Prompt kandidat hero outdoor rider v3 — dramatic, warm, 50mm</summary>

```text
Create ONE ultra-photorealistic outdoor action HERO photograph of the Wedison TANK electric scooter with a rider. Landscape16:9, target1920x1080. It must read as an authentic professional automotive campaign photograph, not a3D render or illustration.
INPUT ROLES: Of the five included images, images1,2,3 are the USER'S STYLE REFERENCES ONLY: use their dramatic late-afternoon lighting, restrained warm brown/ochre palette, rough dirt/gravel location, active rider attitude and backlit dust. NEVER copy their dirt-bike design. Images4 and5 are the AUTHORITATIVE WEDISON TANK PRODUCT REFERENCES: use this exact gunmetal grey utility scooter, its exact panels, original wheels and street tyres, front protective bars, original headlight assembly/two lower auxiliary light housings, WEDISON plate, small wind deflector, flat footboard, large tubular rear rack and tall passenger backrest. This must remain recognisably the Tank scooter, not become a motocross bike.
SCENE AND MOOD: a real dry rocky hillside trail with weathered volcanic stones, sparse tawny grass and layered foothills. Late-afternoon sun low behind and to the side of rider; warm amber rim illumination in a small natural dust wake behind the rear tyre. Rich darker foreground earth, soft dusty warm distance, slightly cooler neutral shadow tones, gently sunlit edges on original grey paint. Dramatic, a little warm, physically plausible exposure, grounded and gritty like the supplied riding photographs. Subtle dust catches backlight; it must NOT hide the motorcycle. No lush fluorescent forest, no postcard-perfect mountain vista, no oversaturated orange filter.
RIDER AND ACTION: one adult Indonesian rider, full-face black motocross-style helmet with goggles, muted earth-brown technical riding jacket, charcoal riding trousers, black gloves and boots. All clothing unbranded. The rider is naturally riding the original Tank along the loose gravel trail, torso leaning forward slightly, elbows relaxed outward, both gloved hands correctly holding original handlebar grips, knees naturally bent and both boots planted on the original scooter footboard. An alert athletic stance adapted to THIS scooter. Both tyres remain in contact with the ground. Centre stand is folded into its real normal riding position, not dragging. Small believable dust wake behind, slight rotational wheel blur and very subtle ground motion, but the body, original branding, cage and rack remain crisp and solid. No airborne jump or wheelie.
CAMERA AND FRAME: professional full-frame camera with a TRUE50mm prime lens at f/4, action exposure around1/800s. Shoot from roughly headlamp/waist height, three-quarter front angle consistent with product image4, front wheel pointing slightly left. Real normal-lens perspective and natural optical depth of field: entire motorcycle clearly readable and physically present, background gently softer, a little foreground softness. Natural textures of rubber, woven clothing, weathered rock and painted metal; subtle real-camera sensor texture. No uniform hyper-sharp background, HDR glow, sharpened CGI plastic surfaces, unreal perfect material or fake compositing. The rider and motorcycle must share the SAME sunlight, shadow direction, ambient fill and dust light. Expose enough shadow detail that the scooter remains visible, not a black silhouette.
HERO COMPOSITION: full rider including helmet AND full motorcycle from the front wheel to the rear wheel and rack visible within the frame, no cropped wheels/head/backrest, no dissolved or feathered body parts. A strong central subject in the middle approximately50% image width, helmet near top10% and tyre contact near72% frame height; keep modest natural margins around all extremities and an uncluttered lower quarter of shaded earthy trail for future headline/buttons. The motorcycle is the hero; rear rack and tall backrest must remain visible behind the rider. No UI, no text overlay, no baked gradient, no watermark.
EXACT PRODUCT LOCK: Keep the motorcycle exactly as in the reference photos: same body shape, panels, lights, mirrors, wheels, decals, colour and proportions. Do not invent new parts. Preserve ONLY actual correctly readable WEDISON and TANK branding, gunmetal grey body colour under warm natural reflections, original street tyre tread and alloy wheels, original body and protective cage geometry and headlight positions. Do not borrow thin motocross frames, long-travel exposed forks, wire-spoke wheels, knobby tyres, saddle shapes or high white fenders from style images1–3. Do not add accessories or stalk mirrors. No new model name or fabricated labels. Original headlight housings may emit a restrained realistic natural white light; no extra lamps or explosive glare.
```

</details>


### 7.5 Handoff set outdoor Tank yang disetujui

**Riwayat set awal, commit `10be79d`.** Delapan file port/charging pada inventory di bagian ini telah diganti mengikuti feedback user; inventory dan prompt yang berlaku untuk delapan file tersebut ada di §7.6. Aset hero, overview produk, highlight1/2, navbar, beranda dan OG tetap memakai versi yang disetujui sebelumnya.

Validasi 17 Nov 2026: `npm run build` berhasil (dua warning lint yang sudah ada di shared product structure: import `MapPin` dan dependency `useEffect`). Seluruh 38 aset dua model lolos kontrak dimensi/ukuran, sRGB, alpha sesuai jenis, dan tanpa EXIF. Playwright pada build produksi: enam kombinasi bahasa/viewport + dua cek ulang mobile final; HTTP200, delapan gambar halaman termuat, satu H1, tanpa overflow horizontal, canonical tetap sesuai locale, dan `noindex, nofollow`. Tiga highlight serta overview/charging diperiksa dari screenshot halaman nyata; crop portrait kartu beranda juga memuat helm, kedua roda dan rak. Tidak ada perubahan pada shared UI, spesifikasi, flag peluncuran atau sembilan usulan copy.

Dibuat menggunakan **imagegen bawaan**, satu panggilan per adegan/varian. Referensi mood berasal dari hero v3 yang disetujui; foto motor asli mengunci desain. `sharp` hanya dipakai untuk resize, crop aman, konversi sRGB dan encoding WebP/JPEG tanpa EXIF. Resampling Mitchell dipakai pada charging overview mobile agar detail latar memenuhi anggaran q80; kualitas desktop q80–85, mobile q80, lifestyle q82, OG JPEG q85.

Master terpilih berada di direktori berikut; nama pada kolom master relatif terhadap direktori ini:

```text
/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25
```

| File final | Dimensi | KiB | q | Master PNG |
|---|---:|---:|---:|---|
| `public/tank/tank-product-hero.webp` | 1920×1080 | 253.3 | 85 | `exec-f70ffe53-82de-4ea4-90dd-1a08513d783a.png` |
| `public/tank/tank-product-hero-mobile.webp` | 768×960 | 122.6 | 80 | `exec-21b932ae-4636-45b2-9db2-7562bf2086e4.png` |
| `public/tank/tank-product-overview.webp` | 1920×706 | 273.9 | 85 | `exec-1980ddb3-8bf1-4554-93e6-a8ecdd5a3bf4.png` |
| `public/tank/tank-product-overview-mobile.webp` | 768×960 | 119.6 | 80 | `exec-f9d990e1-2619-4191-8a6b-9649947ae72f.png` |
| `public/tank/tank-product-card1.webp` | 1920×1080 | 267.8 | 85 | `exec-69b711fc-b778-47d4-97e3-302d2218f4e4.png` |
| `public/tank/tank-product-card1-mobile.webp` | 768×960 | 114.7 | 80 | `exec-e60437bc-75e9-427d-9fbd-f0540e8fabda.png` |
| `public/tank/tank-product-card2.webp` | 1920×1080 | 256.2 | 85 | `exec-659355c0-2fad-4f9e-98e9-8daf11914435.png` |
| `public/tank/tank-product-card2-mobile.webp` | 768×960 | 134.7 | 80 | `exec-559c8e24-01b7-4b2d-9d7a-463cfa0b2b5c.png` |
| `public/tank/tank-product-card3.webp` | 1920×1080 | 296.6 | 85 | `exec-a8022999-7ea7-4134-9dd0-21f60401a903.png` |
| `public/tank/tank-product-card3-mobile.webp` | 768×960 | 122.8 | 80 | `exec-8ea25ca4-5baa-415e-bfe0-ff8e03089316.png` |
| `public/tank/tank-charging-overview.webp` | 1920×706 | 293.4 | 80 | `exec-bb929215-8f73-454d-aa7e-411a7806bb53.png` |
| `public/tank/tank-charging-overview-mobile.webp` | 768×960 | 139.1 | 80 | `exec-0c6fd287-d62c-421e-9db8-5fafe387424f.png` |
| `public/tank/tank-charging-card1.webp` | 1920×706 | 246.6 | 85 | `exec-0d0b20af-81f0-437d-89b6-1e4ab5caa6cf.png` |
| `public/tank/tank-charging-card1-mobile.webp` | 768×960 | 120.9 | 80 | `exec-09ee1332-b2c5-4b6d-afb7-b74b87677edf.png` |
| `public/tank/tank-charging-card2.webp` | 1920×706 | 257.9 | 85 | `exec-70eceed8-319d-4769-9129-fd0d3de2e994.png` |
| `public/tank/tank-charging-card2-mobile.webp` | 768×960 | 107.2 | 80 | `exec-dbc66649-1e7c-40c4-ae95-6599cbc3b949.png` |
| `public/lifestyle/model-card-tank.webp` | 3840×2160 | 466.2 | 82 | `exec-e0e75750-ec99-4262-8edd-09f45378272d.png` |
| `public/og/tank.jpg` | 1200×630 | 152.7 | 85 | `exec-f70ffe53-82de-4ea4-90dd-1a08513d783a.png` |

<details>
<summary>Prompt set outdoor: blok bersama, adegan, dan framing</summary>

Blok gaya dan produk yang dipakai bersama:

```text
Use case: photorealistic-natural. Create ONE professional photographic campaign image, not a render. Image1 is the APPROVED lighting/location reference: match that real dry rocky hillside, late-afternoon dramatic slightly warm sunlight, restrained amber backlight, detailed neutral grey shadows, natural dust atmosphere, genuine full-frame 50mm lens rendering. Subsequent raw white-background photos are the authoritative exact Tank design. Preserve the gunmetal grey utility scooter body, original alloy wheels and STREET tyres, small wind deflector, exact main lamp and two lower auxiliary lamp housings, black tubular front/side crash cage, smooth plain saddle, rear cargo rack and tall passenger backrest. Correct actual WEDISON / TANK branding only. No redesign, knobby tyres, spokes, dirt-bike frame, invented labels, extra accessories or tall stalk mirrors. Whole motorcycle always opaque and physically present: BOTH complete wheels, entire front/rear body, rack, backrest, handlebar and stand fully inside frame. No cropping, missing/faded/dissolved parts, foreground occlusion, montage, close-up inset, UI, typography or watermark. Natural shared sunlight/contact shadows, subtle real rubber/paint texture, optical depth of field; no CGI gloss, HDR, artificial glow, oversharpening or extreme blur hiding vehicle. Keep enough shadow detail to read the product.
```

Adegan individual (ditambahkan ke blok di atas; foto asli dan hardware disertakan sesuai fitur):

- `tank-product-overview`: Full side-profile view, front facing LEFT (do not mirror labels), parked on firm level gravel in dry rocky foothills. No rider. Plain saddle, rear rack/backrest and protective cage unobstructed. Eye-level 50mm f/5.6 photograph, authentic product photoshoot with subtle rocky hills softly behind.
- `tank-product-card1`: Rear three-quarter product photograph: rear cargo rack and tall passenger backrest nearest camera and lit by warm side sunlight; show their actual structure clearly. The ENTIRE front body and front wheel must still exist, sharp enough to recognise, within the same frame. No rider or cargo. Bike parked solidly on gravel at same rocky hillside. 50mm f/6.3, moderate depth of field, NOT a rack macro.
- `tank-product-card2`: Front three-quarter product photograph emphasising the original black protective front cage around the headlamp and two lower lamp housings. Camera at headlamp height, front angled slightly LEFT, full vehicle continuing solidly through saddle, rear wheel, rack and backrest. No rider, no ghosting rear body. Parked on firm gravel in same dry hillside. 50mm f/5.6, cage caught by natural warm rim light.
- `tank-product-card3`: Product photograph of the COMPLETE parked motorcycle from a gently elevated front-side three-quarter angle looking into the open step-through/inner front apron where the real charging inlet resides. Open port flap, accurate inlet from final close-up reference (3 large gold contacts and 4 smaller round openings). Entire bike and BOTH wheels remain within image. The port is a small real detail in a full-vehicle scene, not an enlarged floating port or macro. No cable, no rider. Natural warm side light picks out inner apron and original protective cage. 50mm f/6.3. Same dry stony trail.
- `tank-charging-overview`: Outdoor charging scene at a credible trailhead rest stop: grey Tank parked on a modest flat stone/concrete pad beside a low weathered stone retaining wall, dry rocky hillside and tawny grass behind. Include the actual tall white WEDISON SuperCharge pedestal from final hardware reference standing to the RIGHT, and a compact black home charger resting on pad LEFT beside a real weatherproof wall outlet. Hardware reference is ONLY for actual charger designs, do NOT copy indoor white garage. Both charging options visible and separate; SuperCharge cable correctly routed to original inner-front-apron inlet, no cable through saddle or headlight; home charger unplugged from motorcycle, cable neatly resting. No people. Entire bike, both chargers and cable endpoints fully framed, no invented screen claims/numbers.
- `tank-charging-card1`: Outdoor SuperCharge product scene at a real trailhead: COMPLETE grey Tank parked on a level stone pad near low weathered retaining wall, tall white WEDISON SuperCharge pedestal from final hardware reference immediately beside and just behind the bike to RIGHT, charging cable realistically plugged into original inner front apron port, natural cable sag and no intersecting panels. Actual charger design/logo and dark screen, no fake numbers/claims. Same warm rocky hills landscape behind, natural evening sunlight, no rider. No portable home charger. Whole motorcycle AND entire pedestal within frame.
- `tank-charging-card2`: Outdoor home-charging product photo: COMPLETE parked grey Tank on level stone paving at an open-air rural hillside courtyard, low rough stone wall and small weatherproof wall socket. Actual compact BLACK portable home charger from final hardware reference lies securely on ground to LEFT of bike, plugged to wall outlet; charging lead naturally reaches actual inner front apron charging inlet, no cables through body/headlight/seat. No tall charging pedestal. Warm dramatic evening sun lights the original grey body; dry rocky hills and sparse tawny grass beyond open terrace. No enclosed garage, no rider, no fake text/claims. Entire motorcycle, charger, socket and real cable endpoints visible.

Framing final:

- Hero desktop: edit v3 dengan menarik kamera menjauh, rider/motor dalam x32–68%, helm sekitar y10–14%, kontak roda sekitar y65%; sepertiga bawah menjadi tanah teduh untuk UI.
- Hero mobile: edit varian portrait dengan menaikkan rider/motor utuh, mempertahankan ukuran dan pose, memberi ruang tanah di separuh bawah untuk judul/tombol.
- Overview dan charging desktop: reframe adegan terpilih ke **1920×706, 2.72:1**, seluruh motor/charger masuk dengan margin langit dan tanah; tidak memotong roda/stand/rak/charger saat ekspor.
- Product card desktop: 16:9, motor utuh, detail fitur ditonjolkan lewat sudut pengambilan dan side light, tanpa inset atau dissolving.
- Tujuh varian mobile fitur/charging: portrait **4:5, 768×960**, perluas lingkungan atas/bawah dan tempatkan motor/charger di pita tengah (target y31–68%) karena overview di UI mencrop vertikal ke16:10.
- Kartu beranda: reframe v3 ke16:9 dengan subjek utuh di x32–68% sehingga crop portrait4:5 tetap memuat helm, kedua roda dan rak.
- Semua edit: “Keep the motorcycle exactly as in the reference photos: same body shape, panels, lights, mirrors, wheels, decals, colour and proportions. Do not invent new parts.” Tidak ada UI, watermark, spesifikasi atau teks promosi di bitmap.

</details>


### 7.6 Koreksi port, bentuk stasiun, dan lokasi charging — 17 Nov 2026

**Koreksi lanjutan user:** posisi dashboard pada bagian ini berlaku untuk **SuperCharge**. Home charger memakai port berbeda **di bawah jok**; dua gambar home charging dan arahan yang berlaku diganti di §7.7. Inventory/prompt home charging di §7.6 merupakan riwayat sebelum koreksi tersebut.

- **Feedback user diterapkan pada delapan file:** product highlight3 desktop/mobile dan seluruh tiga adegan charging desktop/mobile. Hero serta gambar lain yang telah disetujui dipertahankan.
- **Posisi port:** acuan Athena ditinjau melalui `public/athena/athena-product-card2.webp` dan `athena-charging-card1.webp`. Port berada pada panel dashboard bagian dalam di bawah setang, menghadap pengendara. Sisi kiri mengikuti arahan eksplisit user. Gambar Tank sebelumnya keliru menampilkan port pada fairing luar di dekat tulisan TANK/lampu. Foto baru memakai sudut belakang-kiri agar port dashboard kiri terlihat dalam konteks motor utuh; konektor charging juga masuk ke lokasi tersebut. Bentuk soket mengikuti foto detail Tank `asset/tank/4.png`, tanpa menebak standar/pinout.
- **Stasiun asli:** sumber utama adalah lampiran user `/Users/raihanhaykal/Downloads/SUPERCHARGE FRONT.png`. Ciri yang dikunci: boks putih rounded yang terpisah dari tiang putih ramping, logo gunung hijau dan WEDISON navy, panel depan hitam dengan dua bar status horizontal dan layar kecil, handle vertikal di kanan, dua kabel dengan handle konektor putih, serta baseplate ber-baut dengan penguat. Referensi ini menggantikan interpretasi perangkat dari gambar Victory.
- **Lokasi charging:** tiga adegan kini di SPKLU mini/rest stop tepi jalan aspal, dengan marka/kerb/guardrail dan bukit berbatu yang sama. Bangunan fasilitas menampilkan meter, panel listrik dan conduit. Stopkontak charger portabel terpasang pada kolom/dinding bangunan fasilitas. Tidak ada stopkontak pada batu alam. Overview memperlihatkan SuperCharge tersambung dan charger rumah sebagai alternatif dengan kabel tergulung; kedua charger tidak dipasang bersamaan ke motor.
- **Keutuhan motor:** kedua roda, bagian depan/belakang, rak, sandaran dan stand tetap solid dan masuk frame. Highlight3 tidak memakai makro atau bodi yang dihilangkan. Depth of field desktop disesuaikan secara optik lewat imagegen; detail motor tetap tajam sementara latar/foreground lebih lembut.
- **Integrasi:** nama dan dimensi tetap sesuai kontrak §3; hanya empat kunci alt Tank per locale diperbarui untuk posisi dashboard kiri dan lokasi tepi jalan. Sembilan usulan copy §5.3 tetap disimpan sebagai usulan. Shared UI, spesifikasi, SEO dan flag peluncuran tidak diubah.
- **Status:** selesai dipasang dan lolos QA. Build produksi berhasil, termasuk typecheck/lint (dua warning shared structure yang sudah ada). Browser produksi ID/EN diperiksa pada lebar 360, 768 dan 1440 px; delapan gambar termuat, HTTP200, satu H1, tanpa overflow horizontal, canonical sesuai locale dan tetap `noindex, nofollow`. Framing charging card2 diperiksa ulang di desktop/tablet setelah koreksi crop. Semua delapan file lolos dimensi, anggaran byte, sRGB, opaque dan tanpa EXIF; 30 aset lainnya identik byte dengan snapshot sebelum feedback ini.

Catatan shared UI yang tetap menjadi usulan §7.2: pada QA DPR1, carousel tablet mengambil sumber optimizer640w sementara gambar ultrawide dicrop ke kartu sekitar592×404; resolusi berdasarkan lebar saja membuat detail agak lembut saat cover dihitung dari tinggi. Sumber final tetap1920px sesuai kontrak. Perbaikan `sizes` pada komponen bersama belum diterapkan dalam tugas aset ini.

Dibuat dengan **imagegen bawaan**, kemudian resize/encoding menggunakan `sharp` (desktop q80–85, mobile q80). Resampling Mitchell digunakan untuk highlight3 mobile dan charging card2 mobile agar memenuhi anggaran. Master PNG terpilih tetap tersimpan di direktori hasil bawaan imagegen:

| File final | Dimensi | KiB | q | Master PNG |
|---|---:|---:|---:|---|
| `public/tank/tank-charging-card1-mobile.webp` | 768×960 | 140.5 | 80 | `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/exec-c4f57ab2-6325-49ef-8495-e2dc15d5ecd8.png` |
| `public/tank/tank-charging-card1.webp` | 1920×706 | 285.3 | 85 | `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/exec-f11fc04d-abea-405d-8f12-4c0e4b711ed9.png` |
| `public/tank/tank-charging-card2-mobile.webp` | 768×960 | 138.8 | 80 | `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/exec-37acc899-ab51-408e-8f94-c89f018357d1.png` |
| `public/tank/tank-charging-card2.webp` | 1920×706 | 289.0 | 80 | `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/exec-cec64022-e80f-48c4-802f-176cc0723af8.png` |
| `public/tank/tank-charging-overview-mobile.webp` | 768×960 | 110.1 | 80 | `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/exec-76d1887b-94d6-41d0-bc84-62f6f4d420af.png` |
| `public/tank/tank-charging-overview.webp` | 1920×706 | 259.9 | 85 | `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/exec-6072619b-142d-445a-9b24-8284c21dfe62.png` |
| `public/tank/tank-product-card3-mobile.webp` | 768×960 | 143.3 | 80 | `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/exec-1e3e9331-6210-4d67-bce9-db13e733b320.png` |
| `public/tank/tank-product-card3.webp` | 1920×1080 | 183.1 | 85 | `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/exec-33c2a864-11aa-412f-b9d1-7bb0a6b434f5.png` |

<details>
<summary>Prompt set koreksi: produk/port, stasiun, lokasi dan framing</summary>

Blok produk dan posisi port:

```text
Use case: photorealistic-natural, accurate-product campaign photograph. Make ONE real-looking professional full-frame50mm lens photo, natural f/6.3 depth of field, subtle real materials, dramatic slightly warm low afternoon sunlight, neutral gunmetal shadows, consistent physical contact shadows. Match dry rocky ochre hills from existing Tank photos, not CGI, oversharpened HDR or fake glow. No people, promotional text, watermark, invented specifications or new model names.
PRODUCT LOCK: Keep the motorcycle exactly as in the reference photos: same body shape, panels, lights, mirrors, wheels, decals, colour and proportions. Do not invent new parts. Grey WEDISON TANK utility scooter, original main headlamp plus two lower auxiliary housings, black front/side protective cage, smooth plain seat, large cargo rack/tall padded backrest, original alloy wheels and STREET tyres, small wind deflector, exact body panels. Entire bike must remain opaque and intact: both wheels, front and rear, backrest/rack, handlebar and stand all within frame. No cropping/fading/dissolving parts, no enlarged fake port, macro inset or montage.
CRITICAL CORRECT PORT: user confirms charging inlet on RIDER'S LEFT INNER DASHBOARD just below the LEFT handlebar, facing BACKWARD toward seated rider inside the step-through, like Athena charging-position reference. It is NOT on the outward side fairing beside TANK lettering/headlight, NOT on outside cheek, front-facing nose, seat or lower body. Outer side panels remain intact/closed. Small realistic recessed black socket and hinged cap, accurate connector face from Tank detail photo. Camera must look from REAR-LEFT THREE-QUARTER, slightly elevated over seat toward handlebars, to actually see INSIDE the rider-facing dashboard. Show entire bike in this physically credible view rather than relocating port to an exterior surface. Do NOT mirror any lettering. The Athena picture illustrates port placement only, never copy its green colour/body.
```

Blok stasiun untuk adegan SuperCharge:

```text
HARDWARE LOCK: the uploaded SUPERCHARGE FRONT.png is AUTHORITATIVE. Match its exact WIDE WHITE rounded rectangular upper enclosure, green triangular mountain logo above large DARK NAVY WEDISON wordmark; recessed vertical glossy BLACK front panel containing two short horizontal pale-pink status lights ABOVE a small inset touchscreen. Small vertical grey door handle/locks at front right. TWO thick black cables, one on EACH side, loop naturally, with WHITE angled plug handles and dark tips. Enclosure on a SLENDER WHITE rectangular POST ending in bolted metal BASEPLATE with gussets. Upper enclosure is a separate broad box (width about70% of its height) occupying about half total station height; lower half is slim white support post. Do NOT make a tall narrow tombstone, grey post, cylindrical pile, generic EV screen or pedestal with body extended to floor. Keep screen inconspicuous, no invented readable numbers/claims. Natural warm sunlight on actual white hardware.
```

Blok lokasi untuk seluruh adegan charging:

```text
LOCATION: a believable MINI PUBLIC EV CHARGING REST STOP BESIDE AN ASPHALT HIGHWAY through the SAME dry rocky brown hills. A safe recessed paved charging bay with kerb, separate from road traffic, asphalt lane with a white painted lane/edge stripe clearly visible and a modest metal highway guardrail further away; rocky desert hills behind. A small purpose-built roadside service pavilion/utility wall at one side, with real electrical distribution cabinet, meter/service entry and tidy metal conduit from ground to facility. Chargers mounted/bolted on paved bay, supplied by that roadside infrastructure. Power outlets mounted ONLY on BUILT utility column/service wall with conduit, never in bare rock or a boulder. No raw gravel charging spot in unpowered wilderness, stone-wall outlet or cables disappearing into nature. Keep it a modest functional rest stop, not an enormous futuristic station. No additional signs/text/advertising. Bright photographic detail under warm dramatic late-afternoon sun.
```

Arahan per adegan:

- Highlight3: motor lengkap dari belakang-kiri, sedikit elevated untuk melihat dashboard bagian dalam; cap port kiri dibuka, tanpa kabel. Lokasi jalur berbatu warm tetap mengikuti hero. Panel luar dekat lampu/tulisan TANK tertutup utuh. Desktop16:9, seluruh motor dalam x18–82%, y15–85%. Edit berikutnya hanya melembutkan latar dan foreground dengan karakter lensa50mm f/4; seluruh motor dan port tetap tajam, utuh dan pada posisi yang sama.
- Charging card1: motor lengkap dan stasiun asli di bay tepi highway, stasiun dekat bagian depan motor dengan muka panel terlihat; handle putih masuk port dashboard kiri. Sumber unit mengikuti lampiran asli, bukan stasiun tinggi generik. Desktop2.72:1, seluruh motor/stasiun termasuk base masuk frame.
- Charging overview: edit adegan charging card1 yang telah dikoreksi dengan menambahkan charger portabel hitam dan kabel tergulung pada service ledge di dekat outlet bangunan. Pertahankan unit, motor, koneksi port, cahaya, jalan raya, guardrail dan fasilitas listrik. Charger portabel tidak tersambung ke motor pada overview.
- Charging card2: charger portabel hitam di service ledge terhubung ke outlet terlindung di kolom fasilitas dan ke port dashboard kiri motor; meter/panel/conduit terlihat. Bay tepi jalan raya dan bukit berbatu sama, tanpa unit SuperCharge di frame. Desktop direframe agar seluruh motor, kotak charger, stopkontak dan panel/meter listrik masuk x26–74% kanvas ultrawide; ini mempertahankan perangkat saat crop tablet hanya menampilkan pita tengah lebar gambar.
- Semua mobile: recompose adegan desktop menjadi portrait4:5 768×960, perluas lingkungan atas/bawah, seluruh motor serta perangkat charging/outlet berada dalam x12–88%, y29–71%. Posisi port kiri bagian dalam dan jalur kabel dipertahankan. Pada overview, portable charger dan keseluruhan top/base stasiun ikut masuk pita tengah agar crop16:10 halaman tidak memotongnya. Tidak ada makro inset, ghosting, dissolve, UI/watermark atau klaim angka baru.

Referensi setiap varian: adegan terpilih sebagai edit target; foto Tank asli/detail soket untuk bentuk produk; Athena hanya untuk posisi panel bagian dalam, tidak menyalin bodi/warna Athena; lampiran SuperCharge sebagai acuan hardware; foto charger portabel Victory hanya untuk perangkat, tidak menyalin garasi putih.

</details>


### 7.7 Port home charger di bawah jok — 17 Nov 2026

**Riwayat asumsi sebelum foto detail tersedia.** Foto asli user pada25 Nov memperjelas bahwa port regular ada di panel DEPAN dudukan jok, di bawah handle recessed dan di atas tiga kisi ventilasi; jok TETAP TERTUTUP. Metode sambungan di celah jok dan jok sedikit terbuka pada bagian ini sudah diganti di §7.8.

- **Arahan user:** port charger rumah berbeda dari SuperCharge; letak yang benar **di bawah jok**. Posisi dashboard kiri tetap khusus SuperCharge.
- Dua file `tank-charging-card2` desktop/mobile diedit dengan imagegen bawaan: sambungan/kabel di dashboard dilepas dan cap SuperCharge ditutup; kabel charger rumah dirutekan ke sambungan di bawah jok. Jok dibuat sedikit terbuka, sambungan berada dalam bayangan di bawah bibir jok. Bentuk muka konektor/pinout dan isi baterai tidak dikarang karena tidak tersedia foto detailnya.
- Motor utuh, posisi/komposisi, perangkat listrik, lokasi SPKLU mini tepi aspal, latar bukit dan pencahayaan warm dipertahankan. Seluruh perangkat tetap masuk crop tablet dan mobile.
- Overview diperiksa: SuperCharge terhubung ke dashboard, sementara kabel charger rumah tergulung dan tidak terhubung ke motor, sehingga overview tidak perlu diubah. Seluruh 36 aset lainnya dipertahankan.
- Hanya `tank.productPage.chargingHighlight2.imageAlt` pada ID/EN diperbarui untuk menyebut port bawah jok. Copy lain, sembilan usulan §5.3, SEO, shared UI dan flag peluncuran tetap.
- **Status:** selesai dipasang dan lolos QA. `NEXT_TELEMETRY_DISABLED=1 npm run build` berhasil, dengan dua warning shared structure yang sudah ada. Browser produksi ID/EN pada lebar360,768,1440 memuat varian gambar yang sesuai, alt bawah jok benar, HTTP200 dan tanpa overflow horizontal. Screenshot mobile/tablet diperiksa: seluruh motor, charger, sumber listrik dan kabel tetap terlihat. Kedua file lolos dimensi/anggaran byte, sRGB, opaque dan tanpa EXIF; 36 aset lainnya identik byte dengan snapshot sebelum koreksi ini.

| File final | Dimensi | KiB | q | Master PNG |
|---|---:|---:|---:|---|
| `public/tank/tank-charging-card2-mobile.webp` | 768×960 | 142.0 | 80 | `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/exec-7d1318a2-4a5e-4457-94a8-586d3dcc9ee3.png` |
| `public/tank/tank-charging-card2.webp` | 1920×706 | 298.5 | 83 | `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/exec-cc0a3b6d-bc16-4514-8e5b-a13c0067986c.png` |

<details>
<summary>Prompt imagegen bawaan — koreksi koneksi home charger</summary>

Edit target: master home charging desktop/mobile pada §7.6. Blok edit yang sama dipakai untuk keduanya:

```text
Use case: precise-object-edit. Make ONE narrowly targeted correction to this existing professional50mm warm late-afternoon photograph of the grey WEDISON TANK scooter charging with a compact black HOME CHARGER.
USER HARDWARE CORRECTION: the HOME CHARGER connects UNDER THE SEAT (beneath the saddle), a DIFFERENT charging inlet from the SuperCharge inlet on the left inner dashboard. The existing HOME cable plugged into the dashboard is WRONG.
EDIT ONLY THE CHARGING CONNECTION: remove the plug/cable from the dashboard and CLOSE the original SuperCharge inlet's protective cap there. Keep that dashboard inlet in its original place, closed and unused. Reroute the same black portable charger OUTPUT lead naturally over the pavement to the motorcycle's UNDER-SEAT area, then up the near side into a discreet connection directly BENEATH the saddle. Gently lift the REAR edge of the ORIGINAL saddle just slightly ajar so the cable clearly disappears into the dark space UNDER the seat. Preserve the original saddle shape/upholstery, front mounting and entire original seat/body geometry. The plug itself is mostly obscured by the seat lip/shadow; do NOT invent connector face/pin details, battery internals, charging standards, new sockets or a big external adaptor. No SuperCharge white pistol handle on this home-charging lead. There must be NO cable or plug at the dashboard, headlights, footboard or front outer fairing. Cable must not intersect wheels, panels or stand; realistic gentle sag and ground contact, clear physical path from portable charger to beneath seat.
PRESERVE EVERYTHING ELSE EXACTLY: whole original gunmetal Tank, original alloy wheels/street tyres, front and side cage, rack/tall backrest, decals only WEDISON/TANK, lights, stand, camera angle and subject size/placement. Same compact black home charger on service ledge and mains lead plugged into real covered outlet on the utility column; same meter/cabinet/conduit, pavilion, marked paved roadside bay, asphalt highway/guardrail and rocky hills. Same slightly warm natural dramatic sunlight,50mm lens, photographic materials, optical depth of field and shadows. No new people, charging pedestal, vehicle accessories, labels, UI, watermarks or claimed numbers.
Keep the motorcycle exactly as in the reference photos: same body shape, panels, lights, mirrors, wheels, decals, colour and proportions. Do not invent new parts. Keep the ENTIRE motorcycle solid and completely inside frame with BOTH wheels, handlebar, rack/backrest, stand and slightly raised saddle. No cropped/faded/dissolved body parts.
```

Framing masing-masing varian:

- `tank-charging-card2`:  retain existing ultrawide2.72:1 composition, target1920x706. Whole motorcycle AND portable charger, outlet/meter/cabinet remain grouped within CENTRAL x26–74%, including full cable path. Do not zoom in or move group to edges, because tablet crops to central54% image width.
- `tank-charging-card2-mobile`:  retain existing portrait4:5 composition, target768x960. Whole motorcycle, raised seat, charger, outlet and cable remain within central x12–88%, y29–71%, preserving enough real sky and pavement. Do not zoom in or crop product.

</details>


### 7.8 Revisi mengikuti foto Tank asli — 25–26 Nov 2026

- **Lingkup user:** product highlight1 dan3 serta seluruh charging overview/SuperCharge/home charger, masing-masing desktop/mobile (**10 file**). Warna gunmetal dan tema outdoor warm yang telah disetujui dipertahankan; geometri/detail motor mengikuti foto nyata terbaru.
- **Sumber primer:** lima foto unggahan user tersedia sebagai `/Users/raihanhaykal/Downloads/IMG_9244.JPG` sampai `IMG_9248.JPG` dan cocok dengan lampiran. Foto9244 menunjukkan socket SuperCharge terbuka/cockpit,9245–9246 menunjukkan plug tersambung,9247 menunjukkan jok/pedestal,9248 menunjukkan socket regular. Referensi dinormalisasi orientasi EXIF dan ukurannya untuk input imagegen; tidak mengubah geometri foto.
- **Bentuk asli:** spion bertangkai sepasang, setang/kontrol/visor dan kompartemen dashboard yang nyata, jok hitam bergaris/jahitan, dudukan jok dengan handle recessed dan tiga ventilasi. Foto raw Tank1/5/7 dipakai untuk melengkapi siluet motor utuh, roda/ban/cage/rak/sandaran, bukan mengalahkan detail foto terbaru. Aksesori lepas/phone clamp, tangan, helm dan motor tetangga tidak disalin.

| Jenis port | Lokasi sesuai foto | Keadaan saat charging |
|---|---|---|
| SuperCharge | Panel dalam kiri, **di bawah kompartemen/cubby kiri dashboard**, menghadap pengendara | Plug putih dari unit SuperCharge masuk ke socket asli; regular cap tertutup |
| Regular / home charger | **Panel depan dudukan jok**, di bawah handle recessed dan di atas tiga ventilasi, menghadap footwell | Jok **tertutup**, cap kecil dibuka ke atas dan konektor hitam masuk port depan pedestal; SuperCharge cap tertutup |

- Highlight1 menonjolkan rak/sandaran dengan jok asli dan motor utuh; highlight3 menampilkan socket SuperCharge pada lokasi nyata. Tidak ada bagian depan/belakang/roda/spion yang hilang atau dissolve. Untuk highlight3 desktop, hanya DOF latar/foreground diperhalus lewat imagegen, seluruh motor tetap tajam dan utuh.
- Seluruh adegan charging tetap di mini SPKLU/rest stop tepi aspal dengan marka/guardrail, fasilitas meter/panel/conduit/outlet dan bukit berbatu. Unit mengikuti lampiran asli SuperCharge; dua indikator status dibuat hijau sesuai foto unit yang sedang digunakan. Overview menampilkan charger rumah berkabel tergulung sebagai alternatif, tidak menyambungkan dua charger sekaligus.
- Koneksi regular memakai plug hitam kecil yang benar-benar terpasang, bagian belakang plug menutup mating face sehingga lubang kontak tidak terlihat dalam keadaan tersambung. Bentuk port/cap/dua sekrup mengikuti foto9248. Tidak menebak nama standar/pinout atau menambahkan klaim spesifikasi.
- Hanya lima kunci `tank.productPage.*.imageAlt` yang sesuai adegan per locale diperbarui. Seluruh isi kamus lainnya dibandingkan dengan snapshot awal; sembilan usulan copy §5.3, spesifikasi, SEO, shared UI dan flag peluncuran dipertahankan.
- **Status:** selesai dipasang dan lolos QA. `NEXT_TELEMETRY_DISABLED=1 npm run build` berhasil. Browser produksi ID/EN pada lebar360,768,1440: HTTP200, delapan gambar termuat, satu H1, canonical sesuai locale, `noindex, nofollow`, tanpa overflow horizontal. Crop kelima adegan diperiksa dari screenshot; kedua spion, roda, stand dan perangkat charging tetap masuk frame. Sepuluh file memenuhi dimensi/anggaran, sRGB opaque tanpa EXIF; 28 aset lain identik byte dengan snapshot sebelum tugas ini.
- **Progres branch:** saat pemeriksaan awal tugas ini,35 path pekerjaan yang pernah disimpan dalam stash24 Nov sudah hadir kembali, termasuk route Bees Pro/Tank dan katalog. Stash `8189938afe35bc5d8461a28a21fb1106ef61220b` tetap tersimpan; tidak diterapkan ulang ke working tree yang sudah dipulihkan. Perubahan halaman lain tetap terpisah dari commit aset ini.

Metode: **imagegen bawaan** untuk membuat/edit tiap foto; `sharp` untuk normalisasi referensi, resize/konversi sRGB tanpa EXIF dan encoding WebP. Master terpilih tetap tersimpan di direktori hasil bawaan imagegen. Versi mobile disusun ulang, bukan crop yang menghilangkan motor. Anggaran desktop≤300KiB/mobile≤150KiB tetap dipenuhi.

| File final | Dimensi | KiB | q | Resampling | Master PNG |
|---|---:|---:|---:|---|---|
| `public/tank/tank-charging-card1-mobile.webp` | 768×960 | 145.2 | 80 | lanczos3 | `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/exec-5094c4ce-4287-4fb1-a2cc-f2d463b49b59.png` |
| `public/tank/tank-charging-card1.webp` | 1920×706 | 292.6 | 84 | lanczos3 | `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/exec-add74225-2740-41f2-999f-374940402a80.png` |
| `public/tank/tank-charging-card2-mobile.webp` | 768×960 | 147.9 | 80 | lanczos2 | `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/exec-cb7704c2-5e95-4bcd-8453-dab0811dc3a8.png` |
| `public/tank/tank-charging-card2.webp` | 1920×706 | 297.3 | 84 | lanczos3 | `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/exec-d5e8d398-9519-4def-ae13-cb10d2c38303.png` |
| `public/tank/tank-charging-overview-mobile.webp` | 768×960 | 142.4 | 80 | lanczos3 | `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/exec-01715b71-3aee-4e47-9cdd-8a512067086d.png` |
| `public/tank/tank-charging-overview.webp` | 1920×706 | 273.8 | 85 | lanczos3 | `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/exec-991625b6-4c02-4b09-8bbd-461598ee49f8.png` |
| `public/tank/tank-product-card1-mobile.webp` | 768×960 | 137.3 | 80 | lanczos3 | `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/exec-b6c5ca86-488f-4158-a34f-93251be432dd.png` |
| `public/tank/tank-product-card1.webp` | 1920×1080 | 290.3 | 84 | lanczos3 | `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/exec-747da448-add3-441a-a3ba-0f904f70a7a5.png` |
| `public/tank/tank-product-card3-mobile.webp` | 768×960 | 148.9 | 80 | mitchell | `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/exec-c37f520d-79fd-4df8-9954-49cb12ed0751.png` |
| `public/tank/tank-product-card3.webp` | 1920×1080 | 254.7 | 85 | lanczos3 | `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/exec-dff2c99a-6021-4a2a-a1be-e44915633bfb.png` |

<details>
<summary>Prompt set foto asli: produk/dua port, lokasi dan framing</summary>

Blok bersama yang dipakai untuk lima adegan desktop:

```text
Use case: photorealistic-natural / exact-product-reference photography. Create ONE ultra-real professional full-frame50mm prime-lens product photo with natural f/5.6 depth of field. Dramatic slightly warm late-afternoon natural sun, real painted metal/rubber/textured plastic, restrained colour, detailed neutral shadows and real contact shadows. The previously approved location/mood is dry rocky ochre hills, sparse tawny vegetation. Do not copy the city/showroom background from real reference photos.
AUTHORITATIVE PRODUCT: the NEW real photos IMG_9244–9248 define the actual Tank hardware and OVERRIDE discrepancies in older generated images: real swept black handlebar, TWO tall black-stalk rounded rectangular mirrors, small upright black wind deflector, original instrument cluster/control housings, correct sculpted inner legshield with open cubby LEFT, ignition RIGHT and lower open pocket, actual black RIBBED/stitched seat, actual seat pedestal with recessed lifting handle on its FRONT FACE and THREE horizontal vent slots below its charging socket. Existing whole-bike raw reference is ONLY for complete original utility-scooter silhouette/panels, original alloy wheels and STREET tyres, actual protective front/side cage, large tubular rear rack and padded tall passenger backrest. Keep approved gunmetal exterior paint, actual matte black inner plastic and black upholstery. No invented design, thin motocross frame, knobby tyres/spoke wheels, extra lights, featureless flat seat, fake large side-port, or added accessories.
PORTS ARE TWO DIFFERENT PLACES: SuperCharge is the LARGE real socket recessed in RIDER'S LEFT INNER DASHBOARD, immediately BELOW LEFT open cubby, facing seated rider. Match new real open/plugged photo, including surrounding sculpted panel; not a hole on exterior fairing beside TANK or headlamp. Regular HOME charger is a separate SMALL real socket on FRONT-FACING SEAT PEDESTAL below CLOSED saddle, BELOW recessed lifting handle and ABOVE THREE horizontal vent slots, facing forward into step-through/footwell. Match real IMG_9247/9248 including small upward-hinged cap; it is NOT inside a lifted seat, not on side below rear rack, and not at SuperCharge dashboard inlet. SADDLE ALWAYS CLOSED. Copy actual socket shapes from appropriate photo; do not infer connector standards or invent pinout labels.
Keep the motorcycle exactly as in the reference photos: same body shape, panels, lights, mirrors, wheels, decals, colour and proportions. Do not invent new parts. Both complete wheels, entire front/rear body, handlebar+both mirrors, complete saddle, rack/backrest and stand must stay opaque/solid and fully inside frame. Entire motorcycle exists; focus feature through angle/light rather than deleting/fading any other part. No cropped wheels/mirrors, ghosting, dissolve, macro inset, UI, watermark, fake text/numbers or new model names. Only actual correctly readable WEDISON/TANK branding. No people, hands, loose helmets, neighbouring scooters or temporary phone clamp from reference photos. Natural optical depth of field keeps WHOLE bike recognisable, background/near foreground gently softer, not grainy HDR/CGI.
```

Blok lokasi/hardware untuk tiga adegan charging:

```text
CHARGING LOCATION: SAME dry rocky hills, at a credible MINI PUBLIC EV rest stop beside an ASPHALT highway with clear white road/parking markings and guardrail. Bike safely parked off traffic in a recessed paved bay. Small roadside service pavilion with manufactured utility column, visible meter/distribution cabinet and metal conduit supplying real protected outlet. Chargers on proper paved base or service ledge. No socket in bare rock, no powered equipment stranded on an unserviced dirt trail. Same warm dramatic50mm natural photographic light.
STATION HARDWARE (only when a SuperCharge unit appears): follow uploaded SUPERCHARGE FRONT.png and real station visible in user's photos, white broad rounded upper enclosure on a slender WHITE post/bolted gusset base, green mountain logo above DARK NAVY WEDISON, recessed BLACK panel with TWO horizontal GREEN status lights like the live photos, small screen without fake legible numbers, narrow grey right-side lock handle, two black leads with WHITE angled handles. Separate box+slim post, not a tall narrow tombstone. Portable home charger is the existing small BLACK rectangular box with normal thin black lead and SMALL matching regular plug, never a white SuperCharge pistol handle.
```

Adegan individual:

- `tank-product-card1`: Product highlight REAR RACK / BACKREST: proper rear-left three-quarter view of COMPLETE authentic Tank parked on firm gravel at original dry rocky hillside, full original cargo rack/backrest nearest camera lit by warm side light; whole front body and both tall mirrors still inside frame. Match actual ribbed closed saddle, real frame/tubular rack and proportions. Both charging caps closed; no cables/chargers. Inputs1/2 are actual detail authority,3 full raw bike silhouette,4 actual rear rack,5 mood/location ONLY (ignore its old generated motorcycle errors).
- `tank-product-card3`: Product highlight SUPERCHARGE PORT: COMPLETE authentic Tank in rear-left three-quarter view, camera slightly elevated looking into step-through and left inner dashboard. The proper large SuperCharge socket is OPEN below LEFT cubby, exactly as real input1. No cable attached. Saddle stays CLOSED, regular small seat-pedestal cap closed. Correct ribbed seat, both mirrors and real cockpit. Full bike including front/rear wheels, rack/backrest/stand. Original dry rocky hillside/warm sun, no charging station or highway required for this product photo. Input5 is ONLY approved outdoor lighting/location; ignore old generated hardware/port geometry.
- `tank-charging-overview`: Charging OVERVIEW: complete authentic Tank viewed from rear-left side so real SuperCharge left-inner-dash socket below LEFT cubby is visible. ONE white station plug inserted EXACTLY where live real input1 shows it; cable natural sag, no routing through body. Correct white SuperCharge box/post near motorcycle front-left, with its front visible. Also small black portable HOME charger on utility service ledge near covered mains outlet, lead neatly coiled and NOT connected to bike, small black regular plug. Only station attached to bike. Both mirrors, ribbed saddle CLOSED and original rack/backrest. Regular small socket on front face of seat pedestal stays closed. Input5 supplies existing roadside facility context/charger placement ONLY, not motorcycle geometry.
- `tank-charging-card1`: SUPERCHARGE charging card: complete authentic Tank from rear-left three-quarter, large LEFT INNER-dashboard SuperCharge socket immediately below LEFT open cubby receives WHITE station handle in same orientation/position as live real input1. No external fairing socket. Correct white broad-box/slim-post station next to front half of bike, front panel visible and second handle docked. Whole bike and entire station/base/cable endpoints fully framed. Saddle ribbed and CLOSED; regular front-seat-pedestal socket CLOSED. No portable charger in this photo. Input5 is roadside mood/context ONLY, never authority for old generated motor shape.
- `tank-charging-card2`: REGULAR/HOME charging card: choose a front-left SIDE three-quarter view slightly elevated into the OPEN STEP-THROUGH, so FRONT FACE OF SEAT PEDESTAL faces camera and is actually visible, not hidden behind side panel. Entire authentic Tank, ribbed saddle completely CLOSED. Small black regular plug seats in actual SMALL socket on FRONT of seat base BELOW recessed lifting handle and ABOVE THREE vent slats, exactly real inputs1/2. Small round cap flipped UP; copy actual fitting, no white EV pistol grip. Charger output lead runs from small BLACK portable charger on service ledge over pavement and into open footwell to this FRONT-facing seat-base socket, physically visible path, not through panels/wheel/cage. SuperCharge dashboard socket CLOSED/unused. No cable disappearing into saddle seam, no seat raised, no connection near rear wheel. Mains lead plugs into service column's protected socket with meter/cabinet/conduit. No SuperCharge pedestal. Input5 is roadside environment/portable charger hardware ONLY. Full bike, mirrors/rack and all power items visible.

Framing dan edit akhir:

- Highlight desktop16:9, motor utuh termasuk kedua spion dalam x18–82%, y14–84%; charging desktop2.72:1, seluruh motor+perangkat listrik dalam x27–73% agar crop tablet tetap memuat produk.
- Mobile portrait4:5 768×960: tarik kamera menjauh dan perluas lingkungan atas/bawah, seluruh motor+charger/outlet/cable endpoints dalam x12–88%, y28–72%. Posisi/bentuk kedua port, jok tertutup, ribbing, spion dan hardware lain mengikuti adegan desktop terpilih serta foto asli; tidak menyalin asumsi lama tentang celah jok.
- Home charger: connector kecil berwarna hitam, benar-benar masuk ke socket depan pedestal; bagian belakang plug opaque menutupi muka kontak, strain relief/kabel keluar ke bawah, cap hitam terangkat dan dua sekrup tetap terlihat. Hindari plug industrial biru, adaptor besar atau handle pistol putih. Kabel dari kotak charger melewati paving dan open footwell ke port ini, tidak menembus panel atau mengarah ke celah jok.
- Highlight3 desktop ditarik menjauh sekitar20% dengan margin atas/bawah14% agar kedua spion dan stand tetap masuk crop carousel desktop. DOF highlight3:50mm f/4; hanya latar batu jauh/foreground dekat dibuat lebih lembut, semua panel/roda/rak/spion/port tetap tajam, solid dan pada posisi yang sama. Tidak ada cutout/ghosting/fade pada bagian motor.

</details>

### 7.9 Koreksi port dan kedua jalur kabel SuperCharge — 26 Nov 2026

- **Lingkup:** hanya `tank-charging-overview`, `tank-charging-card1` dan masing-masing versi `-mobile` (**4 file**). Empat master pada §7.8 untuk adegan ini digantikan oleh tabel berikut. Highlight produk dan home-charging card2 tetap memakai aset sebelumnya.
- **Referensi port:** foto Tank asli `IMG_9244.JPG` (socket terbuka) dan `IMG_9245.JPG` (plug terpasang) di Downloads. Port besar berada pada **panel dalam dashboard kiri, tepat di bawah cubby kiri, menghadap pengendara**. Plug diarahkan ke belakang ke dalam ruang footwell; tidak dipasang pada pipi luar bertuliskan TANK/di samping lampu depan. Jok tetap tertutup; port regular depan pedestal tidak dipakai.
- **Referensi kabel/stasiun saja:** `/Users/raihanhaykal/wedison/asset/EdPower x SuperCharge/IMG_9285.JPG`. Model/port motor EdPower tidak disalin. Tata letak motor di kiri dan stasiun di kanan dipilih agar koneksi dashboard dan kedua jalur kabel dapat terlihat.
- **Kabel aktif:** pangkal hitam terpasang permanen pada **bawah kiri enclosure**, turun di samping post, membentuk U panjang rendah mendekati paving, lalu naik ke strain relief pada belakang satu handle putih yang tersambung ke port Tank. Tidak ada handle kedua pada ujung stasiun, sambungan bercabang, atau kabel menembus panel/cage.
- **Kabel cadangan:** kabel terpisah dari bawah kanan enclosure disimpan melintasi penyangga tinggi di sisi kanan dekat ventilasi, menggantung dalam lengkungan, lalu kembali ke handle putih yang tersimpan pada holster sisi kanan bawah. Penyangga atas adalah **penahan kabel**, bukan sumber listrik/port keluaran. Total dua handle: satu pada motor, satu tersimpan pada stasiun.
- Gunmetal Tank, jok bergaris, sepasang spion, roda/ban jalan, cage/rak/sandaran dan stand tetap utuh. Tema cahaya natural dramatic sedikit warm, fotografi50mm dan SPKLU mini tepi aspal dengan pavilion/meter/panel/conduit/guardrail serta bukit berbatu dipertahankan. Overview juga memuat portable home charger hitam dengan kabel tergulung, tidak tersambung ke motor.
- **Metode:** skill `imagegen`, tool bawaan untuk edit/refinement dan komposisi mobile; `sharp` hanya normalisasi orientasi/ukuran referensi serta resize/encoding WebP sRGB opaque tanpa EXIF. Master PNG asli tetap tersimpan di direktori bawaan `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/`.

| File final | Dimensi | KiB | q | Master PNG di direktori di atas |
|---|---:|---:|---:|---|
| `public/tank/tank-charging-card1.webp` | 1920×706 | 292 | 83 | `exec-ded2d6dc-1efd-4229-bb56-15df621b9f55.png` |
| `public/tank/tank-charging-overview.webp` | 1920×706 | 291.8 | 83 | `exec-71749d08-1459-4d49-b0c1-ae226b2991e5.png` |
| `public/tank/tank-charging-card1-mobile.webp` | 768×960 | 149.3 | 80 | `exec-e856e1e3-2f21-4ea9-8282-e3ff1e40c0cc.png` |
| `public/tank/tank-charging-overview-mobile.webp` | 768×960 | 137.7 | 80 | `exec-fde6d8e5-23e6-41be-9c38-edba4dda6c4a.png` |

Seluruh output memakai resampling `lanczos3`, memenuhi batas desktop≤300KiB/mobile≤150KiB. **28 aset lain** pada folder Tank/Bees Pro identik byte dengan snapshot sebelum revisi. Seluruh27 file WIP yang telah berubah sebelum tugas ini juga identik, termasuk kamus/SEO/katalog/shared UI; sembilan usulan copy §5.3 tetap usulan.

**Verifikasi:** browser Chrome terhadap server produksi lokal memakai build yang sudah berhasil pada §7.8, dengan keempat public asset baru disalin dan cache optimizer gambar dihapus. Tidak ada perubahan kode yang memerlukan build ulang. ID/EN masing-masing pada360,768,1440px: HTTP200, delapan gambar termuat, satu H1, canonical sesuai locale, tetap `noindex, nofollow`, tanpa overflow horizontal atau error JavaScript. Keempat respons file publik identik byte dengan file kerja. Crop overview/card1 pada ketiga ukuran diperiksa: motor/dua roda/spion/stand, station/base, handle dan lengkungan kabel tetap terbingkai. Catatan kualitas `sizes`/sumber optimizer DPR1 tablet di §7.2 tetap merupakan pekerjaan shared UI terpisah.

<details>
<summary>Prompt set koreksi kabel: anchor, desktop dan mobile</summary>

Input anchor berurutan: Tank plugged (primer port), Tank open socket (primer panel), EdPower (jalur kabel/stasiun saja), card1 lama (bentuk seluruh motor dan lingkungan; koneksi lamanya ditolak). Referensi foto asli dinormalisasi EXIF/ukuran tanpa perubahan geometri.

```text
Use case: precise-object-edit / photorealistic-natural.
Make ONE corrected ultra-wide 2.72:1 professional full-frame 50mm product photograph for WEDISON TANK SuperCharge charging card.
INPUT ROLES: image1 actual TANK plugged cockpit is PRIMARY AUTHORITY for the socket position, orientation and plug. Image2 actual TANK open socket confirms the exact inner dashboard structure. Image3 EdPower at charger is ONLY AUTHORITY FOR STATION AND TWO CABLE ROUTES, never its scooter model or its socket location. Image4 existing generated Tank scene is EDIT TARGET for authentic complete Tank body, gunmetal paint, rear rack/backrest, wheels and warm roadside setting; its socket and cables are WRONG and must be replaced.
Compose complete Tank on LEFT and correct white SuperCharge station on RIGHT, like spatial arrangement in image3, to expose both cables without obstruction. Camera from rear-left, modestly elevated looking into Tank step-through so the RIDER-FACING INNER dashboard is visible. Tank rear toward left, nose toward right. Show full intact original utility scooter: original gunmetal panels, actual ribbed black CLOSED saddle, BOTH tall rectangular mirrors, alloy wheels/street tyres, protective front/side tubular cage, rear rack/tall padded backrest and stand. No EdPower body or temporary phone clamp/helmets/people.
CRITICAL TANK CONNECTION: copy image1 exactly. Large white handle inserts into the LARGE socket in the RIDER'S LEFT INNER legshield, just BELOW the LEFT open cubby, on the rider-facing sloping panel. Socket is INSIDE the step-through, not on the outward-facing cheek marked TANK, not beside the headlamp, not under saddle. Connector points rearward into footwell; its thick black strain relief/cable arches out toward rider then falls down. Correct left cubby above, ignition on opposite RIGHT inner panel; port not invented on outside plastic. Regular small socket on FRONT seat pedestal stays CLOSED.
TWO CABLES: reproduce routing on the RIGHTMOST station in image3, physically traceable end to end. Active cable A is FIXED/HARDWIRED at UNDERSIDE LEFT of station box, travels DOWN next to post almost to pavement, hangs in a broad long loose U between station and motorcycle, then rises to the BACK of the ONE WHITE handle actually plugged into Tank's INNER dashboard socket. Only ONE white handle on this cable, at bike; station end is black cable gland, NEVER another handle plugged into station. No cable from station's screen/front face/upper hook directly into bike. Natural weight/gravity/bend radius, no rigid short arc spanning air, no intersections through cage/wheel/plastic.
Unused cable B remains entirely at station RIGHT: fixed black lead beneath RIGHT underside of box, naturally stored over the HIGH RIGHT-SIDE cable saddle/hook beside side vents, hanging down in a long loose loop and returning to its white angled handle PARKED in the LOW RIGHT-SIDE HOLSTER, exactly like photo3. Retain full hanging length and black cable behind/alongside station; the upper hook is a support, NOT an electrical exit. One separate continuous lead, no branching/merging, no loose connector on ground. Exactly TWO white handles total: ONE at Tank, ONE docked on right side of station. All cable endpoints and full low U loops clearly visible.
Station same actual WEDISON: broad WHITE rounded upper box, recessed BLACK centre panel, two horizontal GREEN light bars, small screen, green mountain above navy WEDISON, right vertical grey lock, side vents, slim WHITE post and bolted gusset base. White angled handle dimensions faithful to real photos. Not a generic tall pedestal.
Same credible paved roadside mini SPKLU with timber service shelter, meter/distribution cabinet/conduit, asphalt highway/markings/guardrail behind and dry rocky warm hills. Dramatic slightly warm late-afternoon natural sunlight, neutral detailed shadows, real textured materials and photographic f/5.6 depth, not CGI/HDR.
Framing true ultrawide 1920x706 target: WHOLE Tank and WHOLE station including both mirrors, both full wheels, rack/backrest, stand, box top/base and entire active/spare cable loops grouped within CENTRAL x27–73%, y10–88%. Plenty scenery on both sides for tablet crop. Bike opaque and intact, no fade/dissolve/cut parts. No extra bike/charger/portable home box in this card. No inset diagrams, captions, watermarks, fake claims or unreadable extra branding.
```

Master anchor terpilih: `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/exec-52c81533-f428-4484-bfd2-ccd8e5e5797f.png`. Input refinement berikutnya: anchor/desktop terpilih, Tank plugged, Tank open socket, EdPower (kabel saja).

Blok bersama untuk dua desktop:

```text
Use case: precise-object-edit. This image1 is the CORRECTED anchor photograph. Preserve its exact Tank product, actual port and TWO continuous cable routes. Image2 actual Tank plugged cockpit and image3 actual Tank open socket are primary authority for rider-left INNER dashboard socket BELOW left cubby; image4 EdPower photo is only cable topology/station hardware, not bike or its port.
Preserve ONE handle at INNER rider-facing Tank port, cable drops to near pavement in broad long U and rises to fixed black gland on LEFT UNDERSIDE of station. Exactly second handle parked in LOW RIGHT side holster of station; its separate continuous black cable starts at RIGHT UNDERSIDE, hangs, is supported over HIGH RIGHT side saddle beside vents then drops in stored loop to docked handle as anchor. High side saddle is support not power outlet. No electrical cables attached at high hooks, no connector at station end of active lead, no branching/merging or cable passing through bike. Keep port below left cubby INSIDE step-through with handle projecting rearward; no port on exterior TANK cheek or headlight panel. Correct Tank gunmetal silhouette/ribbed CLOSED seat, both tall mirrors, alloy wheels/street tyres, cage/rack/tall backrest, stand, authentic inner cubby/ignition.
Retain same ultrareal professional50mm natural slightly warm dramatic late-afternoon photograph, same paved roadside bay/service pavilion, meter/cabinet/conduit, asphalt road/guardrail and rocky hills.
Framing ULTRAWIDE 2.72:1 for1920x706. Pull camera BACK about18% compared with image1, revealing additional same setting around subject. Group entire bike+station and both complete cable loops between x27% and73%, y12% and87%. Both full wheels, both mirrors, stand, rack, entire station box top and bolted base and all cable sag stay inside frame even centre54%width tablet crop. Do not crop or fade any product portion. No people, inset, newlabels/watermark, false claims.
```

- Card1: change ONLY framing as above; no portable home charger. Preserve exact corrected connection and cable shapes from anchor.
- Overview: add small BLACK portable HOME charger on service ledge beside utility column covered mains outlet, thin lead neatly COILED and small regular plug visible, fully disconnected from motorcycle. Only SuperCharge connects to Tank. Accessory/outlet also within central group; no third station cable. Preserve two station cable paths.

Prompt mobile card1 (overview memakai adegan desktop overview sebagai input1):

```text
Use case: precise-object-edit. Create PORTRAIT 4:5 MOBILE version of image1, target768x960. Image1 is selected corrected card1 desktop. Image2 actual Tank plugged cockpit and image3 open socket remain primary hardware authorities. Image4 EdPower ONLY demonstrates two station cable routes; never copy that motor or its port.
Preserve same complete authentic gunmetal WEDISON TANK utility scooter: rear-left viewpoint looking into rider-facing inner dashboard, original actual ribbed CLOSED saddle, both tall mirrors, handlebars/visor/controls, cubby/ignition, protective front/side cage, original alloy wheels/street tyres, rear rack/tall padded backrest and stand. Nose faces RIGHT; rear LEFT. Do not reverse sides/lettering. Port is on RIDER'S LEFT INNER dashboard BELOW LEFT open cubby, facing seated rider and INSIDE footwell, exactly real images2/3, not on outward TANK cheek or front headlamp panel. White plug inserted in same location/angle; small regular seat-pedestal cap stays closed.
Preserve two distinct CONTINUOUS cables exactly image1: active A FIXED BLACK exit from LEFT UNDERSIDE of station box descends beside post to a broad LOW loose U sag almost at paving, rises to back/strain relief of ONE WHITE handle inserted into Tank INNER DASHBOARD. No white handle at active station-end; black gland only. Spare B fixed beneath RIGHT UNDERSIDE, supported over HIGH RIGHT-SIDE cable saddle beside vent, hangs in stored loops and returns to the ONE WHITE handle parked in LOW RIGHT-SIDE HOLSTER. High hook only support, not electrical exit. Exactly two white handles total. Both full cable paths visible and separated, never branched/merged, never through cage/wheel/body or hiding the actual port.
Recompose by pulling camera BACK and slightly clustering subjects closer horizontally: Tank LEFT, station RIGHT/behind front half but both cables/plug unobstructed. Entire motorcycle+entire station+base+two FULL cable sag loops fit within x10–90%, y29–71%. Leave generous real sky/pavilion and hillside above and empty realistic paved parking foreground below, to withstand central50%height crop. All full wheels/mirrors/rack/stand, station top/base and cable lowpoints inside this compact middle band. Never crop, ghost, dissolve or remove bike parts. Correct white broad rounded station on slim white bolted post, green mountain/navy WEDISON, recessed black panel/twoGREENbars/small screen/right lock/sidevents.
Same ultra-real professional50mm slightly warm dramatic natural late-afternoon sunlight, roadside MINI SPKLU timber service shelter/meter/panel/conduit, marked paved bay, asphalt highway/guardrail and rocky hills. No CGI/HDR, people, newbranding, diagrams, captions/watermark.
No portable charger in this card; keep exact current SuperCharge-only scene.
```

Untuk overview mobile, ganti instruksi terakhir “No portable charger” dengan: retain small BLACK portable HOME charger beside covered outlet on service ledge with thin lead COILED and regular plug disconnected; only station connects to motor. Keep accessory/outlet inside central y29–71% band; move shelf lower/near Tank rear if needed. No third station cable/simultaneous home connection. Semua aturan port dan kedua kabel tetap sama.

</details>

### 7.10 Foto asli dan visual checker independen — 3 Des 2026

**Arahan user terbaru ini menggantikan asumsi bentuk/pose pada hasil generatif §7.4–7.9.** Referensi utama adalah14 foto di `/Users/raihanhaykal/wedison/asset/tank/New real assets/`; PNG lama hanya pembanding tambahan. Lingkungan bukit berbatu kering/jalur gravel dan SPKLU mini tepi highway tetap dipakai, dengan cahaya sore sedikit warm.

**Audit independen:** agent `tank_visual_checker` membandingkan19 aset Tank dengan foto asli.18 aset lama gagal kemiripan model yang ketat: roda belakang hitam berjari menggantikan hub silver, spion tinggi tambahan, geometri rak/panel/jok/lampu dan dashboard berubah. Navbar cutout berasal dari foto dan tetap dipertahankan. Dua uji awal edit generatif langsung terhadap foto asli juga **ditolak**: satu membuat tapak ban berblok, satu menghilangkan visor. Keduanya bukan aset final.

**Keputusan user tentang home charging:** user menyatakan tidak ada foto koneksi lengkap tambahan dan versi home charging sebelumnya sudah benar. Karena itu **kedua `tank-charging-card2*.webp` dipertahankan byte-for-byte**. Ini pengecualian yang disetujui user, bukan klaim bahwa kedua gambar lama dibuat dengan metode foreground asli di bawah.

**Hasil dan metode final:**16 aset diganti —14 gambar halaman selain pasangan home charging, ditambah lifestyle dan OG. Bentuk motor memakai **RGB dari foto asli**, bukan RGB motor hasil imagegen. Imagegen bawaan hanya menghasilkan stencil alpha dan pelat lingkungan kosong. Komposit `sharp` memakai sudut sumber, translasi dan resize seragam, tanpa mirror, warp perspektif, atau menggambar ulang komponen. Warna memakai grading ringan RGB×`[1.025,1.008,0.985]`; background diberi blur0.7px sebelum foreground asli ditempatkan. Piksel interior matte sebelum resize/grading diverifikasi sama persis dengan JPEG sumber yang telah dinormalisasi orientasi/ukuran. Ekspor yang sudah diresize/grading/WebP tentu bukan klaim kesamaan RGB literal.

| Foreground | Foto primer di New real assets | Stencil imagegen |
|---|---|---|
| front | `IMG_9437.jpeg` | `exec-266f9680-0525-4060-a764-7398807af3bd.png` |
| side | `IMG_9436.jpeg` | `exec-62fbc352-d75a-44e3-9756-743d0ac6bddb.png` |
| rear | `IMG_9435.jpeg` | `exec-7521bbf7-9922-4f37-9b34-c49efed1a6e7.png` |
| charging | `IMG_9443.jpeg` | `exec-cffead8c-85f0-492d-a06f-291d395641bb.png` |

- Front9437: hero, rangka depan, lifestyle; OG diturunkan dari hero. **Hero kini terparkir tanpa rider**, mengikuti pose asli dan stand; tidak mengarang posisi komponen saat berkendara.
- Side9436: overview. Roda belakang yang terangkat oleh centre stand dibiarkan sesuai foto, tanpa bayangan kontak ban palsu di tanah.
- Rear9435: rak/sandaran dan highlight port. **Penutup port tetap tertutup**, persis foto, tanpa menambahkan socket lain atau memindahkan posisi port. Alt text mengikuti keadaan ini.
- Charging9443: motor, stasiun kanan dan kedua kabel dipertahankan sebagai **satu assembly foto**. Port ada di **dalam satu ceruk dashboard kiri, pada dasar ceruk yang miring**, menghadap pengendara; bukan socket kedua di luar/bawah cubby terpisah. Foto9441/9442 dipakai untuk verifikasi struktur tertutup/terbuka, relatif terhadap ignition kanan dan hook tengah.
- Jalur aktif/handle asli tidak direkonstruksi; kabel cadangan mempertahankan penyangga atas dan holster bawah asli. Display hitam, ventilasi dan bukaan hitam pada post dipertahankan opaque sesuai foto. Pantulan spion motor tetangga dan serpihan bodi merah tetangga dikeluarkan dari alpha, sambil mempertahankan kontrol oranye Tank. Tepi mask dibersihkan1px sumber untuk mengurangi fringe showroom; lubang nyata di rak/roda tetap transparan.
- Bayangan kontak ditempatkan pada batas alpha ban/stand/base yang diukur, ditambah bayangan tapak lembut; bukan tebakan posisi kontak. Checker menolak versi awal yang tampak melayang sebelum posisi kontak diperbaiki.
- Overview charging menambahkan portable charger hitam berkabel tergulung pada ledge/outlet utilitas sebagai alternatif **tidak terhubung**. Fasilitas listrik tetap di shelter/paving tepi aspal; tidak ada stopkontak pada batu.

**Gate checker final:** PASS untuk fitur produk yang terlihat, matte, ketiadaan anomali bentuk/kabel dan bayangan kontak pada15 master komposit; OG adalah turunan dari hero yang sama. Pencahayaan dinilai sebagai foreground teduh/netral dengan lingkungan warm, paling menyatu pada bay bershelter. Hasil ini adalah komposit dari foto, bukan klaim pengambilan foto aksi di lokasi baru atau sertifikasi detail yang terhalang. Home pair dan navbar mengikuti pengecualian di atas.

| File final | Dimensi | KiB | q | Foreground |
|---|---:|---:|---:|---|
| `public/tank/tank-product-hero.webp` | 1920×1080 | 291.2 | 85 | front |
| `public/tank/tank-product-hero-mobile.webp` | 768×960 | 100.9 | 80 | front |
| `public/tank/tank-product-overview.webp` | 1920×706 | 231.6 | 85 | side |
| `public/tank/tank-product-overview-mobile.webp` | 768×960 | 96.3 | 80 | side |
| `public/tank/tank-product-card1.webp` | 1920×1080 | 289.5 | 85 | rear |
| `public/tank/tank-product-card1-mobile.webp` | 768×960 | 98.3 | 80 | rear |
| `public/tank/tank-product-card2.webp` | 1920×1080 | 291.0 | 85 | front |
| `public/tank/tank-product-card2-mobile.webp` | 768×960 | 98.7 | 80 | front |
| `public/tank/tank-product-card3.webp` | 1920×1080 | 291.0 | 85 | rear |
| `public/tank/tank-product-card3-mobile.webp` | 768×960 | 98.5 | 80 | rear |
| `public/tank/tank-charging-card1.webp` | 1920×706 | 219.0 | 85 | charging |
| `public/tank/tank-charging-card1-mobile.webp` | 768×960 | 90.9 | 80 | charging |
| `public/tank/tank-charging-overview.webp` | 1920×706 | 207.3 | 85 | charging |
| `public/tank/tank-charging-overview-mobile.webp` | 768×960 | 87.1 | 80 | charging |
| `public/lifestyle/model-card-tank.webp` | 3840×2160 | 653.0 | 82 | front |
| `public/og/tank.jpg` | 1200×630 | 157.2 | 85 | hero crop |

Master final, matte, input JPEG ternormalisasi, resep komposit, manifest provenance dan laporan checker disimpan di `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/tank-real-20261203/`. Master final memakai basename aset `.png`; OG berasal dari `tank-product-hero.png`. Foto user asli tidak diubah. Stencil/pelat asli imagegen tetap pada direktori induk hasil bawaan. Pelat terpilih:

- nature: `exec-d3f86473-4f9b-4d05-8c14-a3c1ccac6c5d.png`
- charging: `exec-36cfc6e7-4804-4b92-a769-6bf07f994a4c.png`
- natureMobile: `exec-df70568c-ce10-4b48-acf4-2accdf794d96.png`
- chargingMobile: `exec-38c4767e-243d-4eb1-b154-9bffe9eed34f.png`
- overview: `exec-c8744de4-eca7-417c-9fdb-0b84c60c27d3.png`
- overviewMobile: `exec-87aaeab4-f7ef-4c3d-b309-d414b9dc8514.png`

**Verifikasi teknis:** `NEXT_TELEMETRY_DISABLED=1 npm run build` lulus. Dua warning lama di shared `_product/structure.tsx` (MapPin/useEffect) tetap di luar perubahan. Chrome produksi lokal: ID/EN masing-masing360,768,1440px, HTTP200, delapan gambar termuat, satu H1, canonical sesuai locale, `noindex, nofollow`, tanpa overflow horizontal/error JavaScript.16 respons aset publik identik byte dengan file kerja. Agent checker meninjau42 screenshot adegan ID/EN (7 adegan ×3 lebar ×2 locale) dan2 crop lifestyle16:10/4:5: **PASS**, motor/stand/rak, station/base/plug dan jalur kabel terbingkai; teks hero/CTA terbaca. Catatan sumber `sizes` DPR1 tablet pada §7.2 tetap di luar lingkup.

Hanya tiga imageAlt Tank per locale disesuaikan: hero terparkir, highlight port berpenutup, dan port charging di dalam ceruk. Seluruh copy body, sembilan usulan §5.3, spesifikasi/SEO/flags dan shared UI tidak diubah. Navbar Tank, pasangan home charging dan seluruh aset Bees Pro tidak diubah.

<details>
<summary>Prompt set final: stencil dan lingkungan kosong</summary>

Stencil memakai foto primer sebagai input1; tidak menyalin RGB motor hasil generatif:

```text
Use case: background-extraction. Create only a PRECISE binary ALPHA MASK for the actual foreground WEDISON TANK in image1, using image2 as rough segmentation prior. WHITE exactly covers actual motorcycle pixels including thin rack/cage/handlebar/visor/stand, both tyres/rims/body/backrest. BLACK exactly covers all background INCLUDING the holes between cage tubes, holes in rack plate, front wheel spoke gaps and empty spaces under/around stand. Preserve canvas4:3, source1400x1050, EXACT original coordinates of every object and exact object scale. Output a 1408x1056 PNG black/white mask aligned with original image1 (only uniform scaling from source); NOT a photo of scooter, no colours/no grey scene/no text. This mask will be used to retain the ORIGINAL photographed motorcycle pixels without any generative reconstruction. Do not move/rotate/reframe/smooth/modify motorcycle outlines. Do not include neighbouring scooters or showroom. Follow exact fine source silhouette, not coarse blobs of prior.
```

Untuk side/rear, pilih hanya Tank utama dan keluarkan semua motor tetangga. Untuk charging, stencil mencakup Tank + stasiun paling kanan + dua kabel milik stasiun itu pada koordinat foto asli. Semua interior solid stasiun harus opaque; lubang nyata antartube/spoke tetap transparan. Kekeliruan stencil diperbaiki pada alpha, bukan dengan menggambar ulang RGB produk.

Pelat alam, input kandidat generatif hanya sebagai acuan latar; seluruh motor generatif dibuang:

```text
Use case: precise-object-edit / background plate. Remove ENTIRE motorcycle from this landscape including all its parts, tyres, handlebar, rack, stand and shadows. Preserve only the SAME real dry rocky hillside/gravel turnout background and warm natural afternoon atmosphere. Reconstruct clean empty firm fine-gravel ground where bike was, with same camera position/perspective. This is EMPTY BACKGROUND PLATE for compositing a source photograph of a real scooter afterwards. Absolutely no vehicle, person, cables, devices, text, graphics, ground markings or object-shaped shadows. Keep centre of frame level and clear, soft neutral open-sky fill lighting on foreground, slight warm side light, believable photographic depth. Landscape16:9 1920x1080. Quiet shaded lower quarter for future page copy; rugged dry hills/tawny grass, not desert fantasy or forest. No change of camera angle or design.
```

Pelat charging:

```text
Use case: precise-object-edit / background plate. Remove ENTIRE motorcycle and ENTIRE charging station, ALL black cables, post/base, white handle, and every product-shaped cast shadow from this source photo. Reconstruct clean uninterrupted pavement where they were. Keep exact warm timber service pavilion, utility meter/distribution cabinet/conduit, inset paved parking bay, highway/guardrail and dry rocky hills. This is EMPTY BACKGROUND for later compositing an exact actual source photograph of Tank+station, therefore NO vehicles, NO chargers/devices, NO cables, NO people, NO writing/UI/watermark. Preserve source camera perspective and same scene. Natural slightly warm late-afternoon diffuse side light, open-sky neutral fill on foreground, ground texture proportional. Landscape2.72:1 1920x706; broad clear LEVEL central paved area x20–85% with pavement continuing foreground; fixed utility column towards LEFT. The later whole bike+station will cast their own grounding shadows.
```

Varian pelat vertikal/overview (tetap tanpa motor/stasiun/kabel utama):


nature-mobile:

```text
Recompose this EMPTY rocky-hills gravel-turnout BACKGROUND as portrait4:5 target768x960. Same dry rocky ochre hills, sparse tawny grass, dramatic slightly warm late-afternoon atmosphere. Keep central x10–90%, y28–76% as clear level firm fine gravel for later actual motorcycle cutout; open sky/distant hills upper third and empty subdued ground lower quarter. Natural diffuse sky fill in foreground, restrained warm side light, correct normal photographic perspective/DOF. Absolutely NO motorcycle/vehicle/person/charger/cable/text or object-shaped shadow. Background plate only, no invented foreground products.
```

charging-mobile:

```text
Recompose this EMPTY roadside charging-bay BACKGROUND as portrait4:5 target768x960. Same warm timber service shelter, left-side utility meter/distribution cabinet/metal conduit, paved bay beside asphalt highway, road markings/guardrail and dry rocky hills. Clear central x10–90%, y28–75% paved area for later real Tank+station cutout. Generous sky/shelter above and empty natural pavement below. Slight warm afternoon diffuse sunlight, neutral open-sky fill beneath shelter, no extreme sunset cast. Absolutely NO vehicles/charging station/black cable/people/type/UI/object-shaped shadow. Background only, keep plausible electrical infrastructure.
```

overview:

```text
Use case: precise-object-edit, BACKGROUND PLATE ONLY. Preserve this EMPTY roadside shelter/highway/rocky-hills environment and lighting. Add a shallow service ledge at the left utility column holding one small black portable home charger with its thin output cable neatly coiled, small black connector disconnected, and covered mains outlet. Keep this whole small accessory at x24–29%, y45–54%, beside the actual meter/cabinet/conduit. Do NOT add any motorcycle, SuperCharge station or thick cables: an original photographed charging assembly will be composited later across central frame. Clear paved bay remains empty. Same slightly warm dramatic natural afternoon with neutral sky fill. Landscape2.72:1 target1920x706. No text/people/graphics. Accessory is alternative kit, NOT a second charger connected to a bike.
```

overview-mobile:

```text
Use case: precise-object-edit, BACKGROUND PLATE ONLY. Preserve this EMPTY roadside shelter/highway/rocky-hills environment and lighting. Add a shallow manufactured service ledge by left utility column holding one small BLACK portable home charger with neatly COILED thin lead and small disconnected black connector, real covered mains outlet alongside metre/cabinet/conduit. Keep entire accessory within x13–26%, y31–40% of portrait so it stays above/left of later photographed bike and central50%height crop still includes it. No motorcycle, no SuperCharge, no thick cables, no people/labels/type. Same natural warm afternoon with neutral sky fill, portrait4:5 target768x960; rest of paved bay remains empty for later source-locked foreground.
```

</details>

### 7.11 Finishing cahaya dan bayangan Tank

Playwright di `localhost:3000` memperlihatkan perbedaan pantulan dingin pada motor terhadap latar sore, stand hero di peralihan rumput dan gravel, serta bayangan yang terlalu tipis pada motor dan stasiun. Revisi mencakup 14 gambar halaman, lifestyle dan OG. Dua varian home charging mengikuti pilihan user sebelumnya.

Empat hasil imagegen bawaan dipakai sebagai referensi cahaya. Komposit mengambil perubahan warna dan terang dalam area permukaan, memakai silhouette dan detail foto Tank dari matte §7.10, memindahkan bagian latar hero agar gravel berada di bawah stand, lalu menambahkan bayangan arah matahari dan kontak pada permukaan tanah. Bentuk motor, komponen dan jalur kedua kabel mengikuti sumber yang sama. Bayangan tetap merupakan hasil komposit. Master, prompt lengkap dan resep ada di `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/tank-local-finishing`.

Putaran akhir Playwright di `localhost:3000` pada ID/EN × 360/768/1440 px memuat delapan gambar per halaman, HTTP 200, satu H1, tanpa overflow atau error JavaScript. Entri cache optimizer yang terkait dengan varian Tank yang diuji dibersihkan. Ada 42 screenshot adegan revisi yang berubah dari baseline dan enam screenshot home charging yang sama. Crop dan keterbacaan diperiksa pada halaman. Screenshot dan file sementara pengujian dihapus setelah selesai.

### 7.12 Regenerasi adegan Tank dan pemulihan hero rider

Arahan user menggantikan metode komposit di §7.10–7.11. Imagegen bawaan membuat ulang 14 gambar halaman dan satu gambar lifestyle sebagai adegan utuh, mengikuti referensi asli `New real assets` untuk bodi, lampu, visor, roda/hub, rak, dan proporsi. Foto `IMG_9442` dan `IMG_9443` jadi acuan port di ceruk dashboard kiri dan dua jalur kabel SuperCharge. `IMG_9247` dan `IMG_9248` jadi acuan port home charging pada panel depan dudukan jok. Pemeriksaan visual menolak kandidat dengan peralatan charging tambahan pada highlight atau koneksi yang hilang, dan memilih framing yang menampilkan komponen di dalam crop halaman. Ekspor memakai resize, crop dan encoding gambar saja. Hasil generatif dibandingkan secara visual dengan foto sumber, tanpa klaim identik sampai setiap detail kecil.

Hero desktop, hero mobile dan OG dipulihkan persis dari commit `10be79d` yang memuat adegan rider awal yang disetujui. Alt hero kembali menjelaskan rider. Alt highlight SuperCharge menjelaskan port yang terbuka di ceruk dashboard kiri.

Playwright di localhost memverifikasi ID/EN pada 390, 768, dan 1440 px dengan DPR 3, 1 dan 2. Masing-masing HTTP 200 dengan delapan gambar termuat, satu H1, tanpa overflow dan tanpa event pageerror. Respons file publik dari server cocok dengan file kerja. Crop hero, produk dan charging diperiksa pada ketiga lebar. Screenshot pengujian dihapus.

Prompt final dan pemetaan semua master PNG tersedia di `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/tank-regenerasi-utuh/selected.json`. File dan parameter ekspor tersedia di `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/tank-regenerasi-utuh/export-report.json`.

### 7.13 Koreksi kanopi SuperCharge Tank

Imagegen bawaan mengedit kanopi pada empat gambar `tank-charging-overview*` dan `tank-charging-card1*`. Bentuk baru memakai satu bidang atap logam, dua tiang baja dengan penyangga diagonal dan dudukan beton. Motor, stasiun, letak port dan jalur kabel mengikuti adegan sumber. Pengecekan crop menunjukkan sambungan dan kaki kedua tiang tetap terlihat, begitu juga motor serta stasiun. Rekaman prompt dan master tersedia di `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/tank-kanopi/selected.json`.

Playwright di localhost memverifikasi ID/EN pada 390, 768 dan 1440 px. Semua aset yang direvisi cocok byte dengan file kerja. Varian responsif sesuai, seluruh gambar termuat, tanpa overflow atau page error. Screenshot sementara dihapus.

### 7.14 Skala visual Tank dan orientasi SuperCharge

Imagegen bawaan memperbarui delapan gambar desktop dan mobile. Pada highlight rak dan port SuperCharge, sudut kamera diturunkan mendekati tinggi jok, pencahayaan dihaluskan, dan fokus diperluas agar motor terbaca pada skala nyata. Foto asli Tank tetap menjadi acuan geometri, rak, dan port di ceruk kiri dashboard.

Pada overview dan kartu SuperCharge, aspal berada di depan dan sisi kanan area pengisian. Panel depan charger dan sisi terbuka kanopi menghadap jalan, dua tiang berada di sisi bukit, dan seluruh area parkir memakai beton polos tanpa garis kuning. Overview menampilkan charger rumah tergulung dan tidak tersambung. Prompt terpilih dan master dicatat di `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/tank-skala-dan-orientasi-jalan/selected.json`.

Playwright di localhost memeriksa ID/EN pada 390, 768 dan 1440 px. Delapan gambar termuat per halaman dan setiap respons untuk aset revisi cocok byte dengan file kerja. Crop keempat section diperiksa pada ketiga ukuran dan screenshot sementara dihapus.

### 7.15 Bees Pro silver, studio baru dan tiga highlight

Referensi utama ada di `/Users/raihanhaykal/Downloads/BeesPro - 02 Sep 2026 (BLACK, BLUE, RED, SILVER)`. Lampiran `侧面.png` dan `mini PRO新配色.png` serta `BeesPro.png` menjadi acuan model. ImageGen bawaan membuat adegan utuh dengan dinding mineral warna gading dan cahaya hangat dari kiri. Kartu lifestyle memakai pintu masuk berpalet sama. Foto katalog asli dipakai untuk navbar transparan. Detail kecil pada adegan generatif dapat berbeda dari foto katalog.

Tiga highlight memakai foto katalog `IMG_3990.JPG` (lampu depan bersudut), `IMG_3997.JPG` (bagasi di bawah jok), dan `IMG_4017.JPG` (port SuperCharge pada panel kiri). Copy dan alt ID/EN mengikuti fitur yang terlihat di foto.

Charging memakai area pengisian beratap dan carport rumah dengan material serta pencahayaan yang selaras dengan studio. `SUPERCHARGE FRONT.png` menjadi referensi kabinet dan `IMG_9443.jpeg` dari foto asli Tank menjadi acuan proporsinya terhadap motor. Pada adegan SuperCharge, kabel aktif terhubung ke panel dalam kiri sesuai `IMG_4017.JPG` dan kabel cadangan kembali ke dudukan samping stasiun. Pada adegan home charging, kabelnya terhubung ke panel depan di bawah jok sesuai `IMG_3985.JPG`.

Playwright di localhost memeriksa ID/EN pada 390, 768, dan 1440 px. Masing-masing memuat delapan gambar dan tiga judul highlight dengan HTTP 200, tanpa overflow atau event `pageerror`. Respons file publik cocok byte dengan file kerja. Hero mobile diperbaiki setelah pengecekan crop. Screenshot sementara dihapus. Seluruh 19 aset memenuhi dimensi dan batas ukuran di §3. Pemeriksaan TypeScript lulus.

Prompt, referensi, dan pemetaan master final ada di `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/bees-pro-silver/selected.json`.

### 7.16 Koreksi foto Sporty di Setiap Sudut

ImageGen bawaan memakai profil samping asli Bees Pro silver dari `mini PRO新配色.png` sebagai acuan geometri. Foto baru menampilkan setang dan roda depan dalam posisi lurus, jarak antarsumbu roda dan pijakan mengikuti referensi, serta pencahayaan studio yang sama. Satu master dipakai untuk crop desktop dan mobile, dengan motor utuh dari spion sampai ban dan standar. Alt ID dan EN mengikuti sudut baru.

Playwright memeriksa crop dan respons aset di localhost untuk ID/EN pada 390, 768, dan 1440 px. Prompt, sumber, dan master tersimpan di `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/bees-pro-overview-profile/selected.json`.

Restorasi berikutnya memakai ImageGen bawaan pada crop yang disetujui. Siluet, framing, dan pencahayaan menjadi acuan tetap. Master desktop 2067×761 dan mobile 1122×1402 diekspor sebagai WebP 1920×706 (132 KiB) dan 768×960 (59 KiB). Atribut `sizes` khusus overview Bees Pro memperhitungkan bagian gambar yang dipotong oleh `object-cover`. Pada viewport 1440 px dengan DPR 1, Playwright mengonfirmasi Next.js mengirim AVIF 1920 px dengan ukuran 40 KiB. Uji ID/EN pada 390, 768, dan 1440 px lulus. Screenshot sementara dihapus. Sumber, prompt, master, dan ukuran ekspor tersimpan di `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/bees-pro-overview-hd/selected.json`.

### 7.17 Pembaruan model Tank berdasarkan katalog September 2026

Sumber utama ada di `/Users/raihanhaykal/Downloads/TANK-01 Sep 2026  (BLACK and GREY)`. Pemeriksaan mencakup enam foto motor utuh pada subfolder 01 Sep serta 20 foto detail pada subfolder 02 Sep. Foto utuh menunjukkan rak tubular terbuka yang menonjol di atas lampu utama asimetris, dua spion, rangka samping yang berlanjut ke pijakan, hub tertutup dan cover belakang hitam, dua bantalan jok, dan sandaran penumpang yang lebih pendek. Lampu belakang memiliki bagian tengah smoked dan ujung merah, dengan dua sein bening terpisah. Foto SuperCharge menunjukkan port di dashboard dalam kiri dengan tutup berengsel kiri. Port reguler berada di depan dudukan jok di atas tiga ventilasi.

Seluruh 21 aset Tank diperbarui. Enam belas gambar halaman, kartu lifestyle, dan OG memakai Tank Grey. ImageGen bawaan memperbarui motor dalam adegan outdoor yang sudah disetujui, termasuk hero dengan rider dan charging di pinggir jalan. SuperCharge dilihat dari belakang-kiri agar konektor putih pada panel dalam kiri terbaca. Kabel cadangan kembali ke dudukan stasiun. Adegan home charging menunjukkan charger portabel dengan kabel tipis menuju dudukan jok. Detail kecil pada adegan generatif dapat berbeda dari foto katalog.

Navbar memakai foto katalog `4.png` dari subfolder 01 Sep. Color picker Grey dan Black memakai foto asli `5.png` dari subfolder yang sama. Warna merah pada panel cat diubah secara selektif. Kedua swatch memiliki dimensi, posisi dan alpha identik, dengan perubahan piksel hanya pada warna panel. Alt highlight depan mengikuti rak yang terlihat. Spesifikasi dan copy penjualan mengikuti data sebelumnya.

Pemeriksaan visual memeriksa rak depan, lampu asimetris, roda belakang, tail lamp, lokasi konektor dan kedua jalur kabel. Bagian muka port SuperCharge tertutup oleh konektor saat pengisian. Playwright membuka halaman Tank ID dan EN di localhost pada 390, 768, dan 1440 px. Delapan gambar per halaman dan pergantian kedua warna termuat dari aset final. Aset navbar, lifestyle, OG, dan kedua cutout juga cocok byte dengan respons localhost. TypeScript lulus. Screenshot pengujian dihapus. Master, prompt, dan laporan ekspor tersimpan di `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/tank-catalog-sep-2026/selected.json`.

---

### 7.18 Bees Pro dan Tank di katalog publik

Kedua model aktif di katalog bersama untuk navbar, kartu beranda, `/products`, footer, dan Bandingkan. Tautan halaman produk tersedia juga di Bandingkan versi mobile. Daftar kompatibilitas SuperCharge, sitemap, `llms.txt`, dan metadata situs mengikuti katalog. Spesifikasi yang masih berupa placeholder disembunyikan dari kartu katalog dan ringkasan produk.

Kedua model tersedia di pengaturan teaser showroom dan tampil sesuai pilihan model masing-masing acara. Harga, tarif, dan penawaran per program mengikuti pengaturan masing-masing. Validasi teaser menerima data lama dengan empat model dan data baru dengan enam model.

ImageGen membuat dua versi portrait untuk kartu beranda mobile dengan latar masing-masing model. Ekspor WebP 1080×1350 berukuran 131 KiB (Bees Pro) dan 178 KiB (Tank). Prompt dan sumber tersimpan di `/Users/raihanhaykal/.codex/generated_images/01a1e3b7-ce32-7391-9f98-cf901f7c4b25/bees-pro-tank-launch/export-report.json`.

Playwright di localhost memverifikasi alur katalog ID/EN pada 360, 768, 1024, dan 1440 px. Navbar, kartu beranda, katalog, footer, pilihan di Bandingkan, tautan halaman produk, dan aset responsif lulus tanpa overflow atau `pageerror`. Daftar SuperCharge, sitemap, `llms.txt`, dan manifest memuat kedua model. Screenshot pengujian dihapus.

## 8. Checklist peluncuran (untuk user + Claude, bukan Codex)
- [ ] Spesifikasi resmi Bees Pro & Tank diterima → isi kunci `bees-pro.specs.*`, `tank.specs.*`, dan `*.productPage.techSpecs1/3` di kamus ID/EN
- [ ] Copy & SEO final setelah review Codex disetujui user
- [ ] Semua gambar §1 lolos QA
- [ ] **Benefit & S&K harga** di `/admin/pricing` → tab *Benefits & terms* (Jabodetabek & Bandung · Cash) disesuaikan: saat ini menyebut "Voucher charging Rp3 jt untuk Athena, Victory, dan EdPower" dan garansi 3 tahun/100.000 km. Pastikan berlaku/tidak untuk Bees Pro & Tank.
- [ ] Tarif SuperCharge Bees Pro & Tank diisi di `/admin/pricing` → *SuperCharge & referral* (default kosong = tidak tampil)
- [ ] Harga di DB production diisi lewat `/admin/pricing` (Jabodetabek & Bandung · Cash): Bees Pro 36.900.000 − 4.900.000 = 32.000.000; Tank 45.900.000 − 6.400.000 = 39.500.000. Seed hanya berjalan sekali di server, jadi baris baru **tidak** otomatis masuk ke DB yang sudah ada.
- [x] Color picker Grey dan Black untuk Bees Pro dan Tank terdaftar di `src/lib/product-paints.ts` dengan cutout di `public/paints/`.
- [ ] Opsional: brosur `public/brochure/brochure-<id>.pdf` & buku panduan → set `brochure`/`manual: true` di katalog
- [x] Bees Pro dan Tank tersedia sebagai pilihan model di Opening Teasers.
- [x] Katalog publik mengaktifkan kedua model di navbar, footer, beranda, `/products`, Bandingkan, sitemap, dan `llms.txt`.
- [x] Deskripsi beranda, `/products`, `/compare`, layout, manifest, dan data organisasi mengikuti katalog aktif.
