# Step 1: Naskah Final, Storyboard 137 Detik, & Daftar Aset
**Judul Proyek:** *Behind the Message: Rahasia di Balik Layar Chat*  
**Konsep Visual:** 1 Karakter Host/Pengajar + Motion Graphics (Perangkat Pengirim Tuan Krabs, Perangkat Penerima SpongeBob, Laptop Merah + Penyadap Misterius, Server)  
**Format & Resolusi:** Horizontal 16:9 (`1920 × 1080 px`, 60 fps) untuk YouTube, Presentasi Kelas, & Layar Lebar (Widescreen)  
**Total Durasi:** **2 menit 17 detik (137.00 detik / 8220 frame)** *(tersinkron dengan VO ElevenLabs v2 `voice_over_full_v2.mp3`)*

---

## 1. Aturan Tata Letak (*Safe Zone* 1920 × 1080)
* **Header / Atas (`y: 0 – 120`):** Margin atas (`0 – 50`) dikosongkan sebagai *safe margin*; area `y: 50 – 120` untuk judul scene / label konsep.
* **Area Aksi Utama (`x: 100 – 1820`, `y: 130 – 860`):** Area *widescreen* utama untuk animasi Host, HP Pengirim (kiri), Server & Laptop Merah (tengah), dan HP Penerima (kanan). *(Margin kiri-kanan `100 px` dikosongkan sebagai *safe margin* agar elemen tidak terpotong di layar/proyektor).*
* **Area Subtitle (`x: 240 – 1680`, `y: 880 – 1000`):** Area bersih di bagian bawah tengah untuk menaruh teks *subtitle* di CapCut agar tidak menutupi objek animasi.
* **Footer / Bawah (`y: 1000 – 1080`):** Kosongkan sebagai *bottom safe margin* agar tidak tertutup *progress bar* / kontrol pemutar video (YouTube/player).

---

## 2. Pembagian Tugas Anggota (Seimbang & Siap Presentasi)
* **Anggota 1 — Samuel Halasson Lumbantoruan (Story, Riset & Scene 1–2):** Finalisasi naskah & *voice-over* (`vo_scene1.mp3` – `vo_scene6.mp3`), verifikasi akurasi konsep End-to-End Encryption (E2EE), serta implementasi `Scene1Hook.tsx` & `Scene2Plaintext.tsx` di Remotion.
* **Anggota 2 — Brian Decon Christoffel Silaban (Lead Remotion Engine & Scene 3–4):** Membangun struktur komposisi & *timeline* (`Root.tsx`, `BehindTheMessage.tsx`), komponen animasi & *rigging* 2D Host (`HostCharacter.tsx`, `NetworkPath.tsx`, `PhoneMockup.tsx`, `LaptopHacker.tsx`), implementasi `Scene3Encrypt.tsx` & `Scene4Transmit.tsx`, serta render video MP4 final (`output/BehindTheMessage.mp4`).
* **Anggota 3 — Leo Sahputra Perangin-angin (Aset Visual, Caption & Scene 5–6):** Menyiapkan paket aset visual (karakter Host + 7 *sprite* wajah, 3 latar belakang `1920 × 1080`, & 18 file ikon transparan), implementasi `Scene5Decrypt.tsx` & `Scene6Outro.tsx`, serta sinkronisasi audio (VO/BGM/SFX) dan *caption* transparan 1 baris (`CleanCaptions.tsx`).

---

## 3. Naskah Voice-Over (VO) & Storyboard Per Detik (~316 Kata)

### Cue Sheet Sinkronisasi VO (Audio First, Total 137.00 Detik / 2 Menit 17 Detik)
| Scene | Rentang Video (Global) | Durasi Scene | Durasi Audio VO | `voStart` Global | File Audio |
|---|---|---:|---:|---|---|
| **Scene 1** | `00:00.00 - 00:18.00` | `18.00 dtk` (`1080 f`) | `16.25 dtk` | `00:00.30` | `assets/audio/vo/vo_scene1.mp3` |
| **Scene 2** | `00:17.75 - 00:39.50` | `21.75 dtk` (`1305 f`) | `20.04 dtk` | `00:18.05` | `assets/audio/vo/vo_scene2.mp3` |
| **Scene 3** | `00:39.25 - 01:09.50` | `30.25 dtk` (`1815 f`) | `28.26 dtk` | `00:39.75` | `assets/audio/vo/vo_scene3.mp3` |
| **Scene 4** | `01:09.25 - 01:37.50` | `28.25 dtk` (`1695 f`) | `26.62 dtk` | `01:09.55` | `assets/audio/vo/vo_scene4.mp3` |
| **Scene 5** | `01:37.25 - 02:00.25` | `23.00 dtk` (`1380 f`) | `21.32 dtk` | `01:37.55` | `assets/audio/vo/vo_scene5.mp3` |
| **Scene 6** | `02:00.00 - 02:17.00` | `17.00 dtk` (`1020 f`) | `14.24 dtk` | `02:00.30` | `assets/audio/vo/vo_scene6.mp3` |
| **Total** | `00:00.00 - 02:17.00` | **137.00 dtk (`8220 f`)** *(5 transisi fade 15 f)* | **126.75 dtk** | - | 6 potongan + master (`voice_over_full_v2.mp3`, ElevenLabs) |

### Scene 1: Hook & Masalah (`00:00 - 00:18` | 18.00 detik / 1080 frame)
* **Narasi VO (42 kata, cocok 100% dengan caption):**  
  *"Setiap hari kita kirim ratusan chat pribadi lewat HP maupun laptop. Tapi pernah kepikiran nggak, pas kamu pencet tombol kirim di Wi-Fi kafe, sebenarnya pesanmu langsung sampai ke temanmu, atau ada yang bisa ngintip di tengah jalan? Ayo kita intip di balik layar!"*
* **Visual & Aksi:**
  * `00:00 - 00:08.4`: **Host** muncul besar di tengah layar menyapa penonton (mata berkedip, mulut bicara, tangan melambai halus).
  * `00:08.4 - 00:14.4`: Kamera *zoom-out*, Host bergeser ke pojok kiri bawah; muncul **Perangkat Pengirim (Tuan Krabs)** di sisi kiri, **Perangkat Penerima (SpongeBob)** di sisi kanan, dan di tengah jalur horizontal muncul **Server** (tengah-atas) serta **Laptop Merah + Sosok Penyadap Misterius** (tengah-bawah) dengan radar merah berkedip.
  * `00:14.4 - 00:18`: Judul *"BEHIND THE MESSAGE"* muncul membal di atas, lalu transisi ke Scene 2.
* **Grafika Komputer:** `scale` + *easing* (`easeOutBack`), garis putus-putus bergerak (`strokeDashoffset`), radar *alpha fade*.

### Scene 2: Plaintext & Bahaya Tanpa Enkripsi (`00:17.75 - 00:39.50` | 21.75 detik / 1305 frame)
* **Narasi VO (48 kata, cocok 100% dengan caption):**  
  *"Semua bermula dari pesan asli yang disebut **Plaintext**, teks yang masih bisa dibaca manusia. Misalnya, Tuan Krabs ngetik ke SpongeBob: 'Nak, resep Krabby Patty: daging segar & saus spesial!' Nah, bayangkan kalau pesan ini dikirim polos tanpa enkripsi. Laptop penyadap di jaringan bisa langsung menyalin dan membacanya dengan mudah!"*
* **Visual & Aksi:**
  * `00:00 - 00:13.9` (relatif Scene 2): **Host** tampil *waist-up* di pojok kiri bawah, tangan kanan menunjuk ke **Perangkat Tuan Krabs**. Muncul animasi ketik (*typewriter*): `"Nak, resep Krabby Patty: daging segar & saus spesial!"` dengan label **`PLAINTEXT`**.
  * `00:13.9 - 00:21.75`: Simulasi jalur polos (garis merah): paket bertuliskan `"RESEP"` meluncur melewati **Laptop Merah & Sosok Penyadap Misterius** di kanan -> layar memindai dan menampilkan teks `"Resep Krabby Patty"` + ikon mata terbuka (berhasil diintip).
* **Grafika Komputer:** Rigging lengan Host menunjuk (`translate` + `rotate`), *typewriter*, *squash & stretch* bubble chat, *scanning bar*.

### Scene 3: Proses Enkripsi di Perangkat Pengirim (`00:39.25 - 01:09.50` | 30.25 detik / 1815 frame)
* **Narasi VO (69 kata, cocok 100% dengan caption):**  
  *"Nah, biar hal kayak tadi nggak kejadian, di sinilah **End-to-End Encryption** jadi penyelamat! Sebelum pesan Tuan Krabs keluar dari HP, sistem langsung menjalankan proses **Enkripsi**. Lewat pertukaran kunci, terbentuklah kunci sesi rahasia yang cuma diketahui pengirim dan penerima. Hasilnya? Teks asli tadi langsung diacak jadi **Ciphertext**, kumpulan kode aneh yang nggak bakal ada artinya buat orang lain. Pesan pun langsung dikunci rapat di dalam kapsul sebelum meluncur keluar dari jaringan HP!"*
* **Visual & Aksi:**
  * `00:00 - 00:11` (relatif Scene 3): Badge `◀◀ REWIND` muncul singkat di kanan atas. Muncul label **`END-TO-END ENCRYPTION: PROSES ENKRIPSI`**.
  * `00:11 - 00:23.2`: **Kunci Emas** berputar mengorbit perangkat Tuan Krabs.
  * `00:18.4 - 00:30.25`: Teks `"Nak, resep Krabby Patty: daging segar & saus spesial!"` beranimasi *text scrambling* menjadi ciphertext ilustrasi `"#9x!Q7@mP2$vL8*kR4"` *(beri keterangan kecil: \*ilustrasi ciphertext)* lalu disegel **Gembok Terkunci** dan meluncur ke kapsul.
* **Grafika Komputer:** Orbit trigonometri (`sin`/`cos` + depth z-order), rotasi kunci, *procedural text scrambling*, *particle burst*.

### Scene 4: Transmisi Melewati Penyadap Misterius & Server (`01:09.25 - 01:37.50` | 28.25 detik / 1695 frame)
* **Narasi VO (68 kata, cocok 100% dengan caption):**  
  *"Sekarang, kapsul **Ciphertext** ini meluncur lewat jaringan. Lihat deh pas melewati **Laptop Merah**! Si penyadap langsung nyoba nyegat datanya. Eh, yang muncul di layarnya cuma kode acak dan peringatan error! Gagal total! Lanjut, paketnya tiba di **Server**. Terus, Server bisa baca nggak? Nggak bisa juga! Pada **End-to-End Encryption**, Server itu cuma kayak kurir yang meneruskan paket. Karena nggak punya kunci pembukanya, Server pun nggak bisa ngintip isi pesanmu."*
* **Visual & Aksi:**
  * `00:00.8 - 00:14.1` (relatif Scene 4): Kapsul meluncur dari kiri ke kanan sepanjang jalur melengkung. **Laptop Merah + Sosok Penyadap Misterius** mencoba menyadap -> layar hanya menampilkan `"#9x!Q7@mP2$vL8*kR4"` lalu laptop **bergetar (`shake`)** dengan **`ERROR / UNREADABLE`**. Host tersenyum puas.
  * `00:14.1 - 00:27.5`: Kapsul masuk ke **Server** dengan efek *routing ripple*, muncul lencana **`TANPA KUNCI`**, lalu kapsul diteruskan ke perangkat SpongeBob.
* **Grafika Komputer:** Kurva Bézier 2 segmen, *motion trail/afterimage*, *shake animation*, *routing ripple effect*.

### Scene 5: Proses Dekripsi di Perangkat Penerima (`01:37.25 - 02:00.25` | 23.00 detik / 1380 frame)
* **Narasi VO (56 kata, cocok 100% dengan caption):**  
  *"Akhirnya, kapsul pesan ini sampai dengan selamat di HP SpongeBob yang punya kunci pasangan buat membuka segelnya. Begitu kuncinya masuk dan diputar, sistem langsung menjalankan proses **Dekripsi**, kebalikan dari enkripsi tadi. Dalam sekejap, kode acak **Ciphertext** langsung kebuka dan balik lagi jadi **Plaintext**! Pesan dari Tuan Krabs pun bisa dibaca SpongeBob dengan aman."*
* **Visual & Aksi:**
  * `00:00.2 - 00:08.9` (relatif Scene 5): Fokus ke **Perangkat Penerima (SpongeBob)**. Kapsul terkunci masuk ke layar; **Kunci Emas** perangkat SpongeBob muncul dari kanan.
  * `00:06.9 - 00:10.0`: Gerigi kunci masuk tepat ke lubang gembok, berputar 90° searah jarum jam, gembok terbuka (`lock-open.png`) dengan kilau partikel.
  * `00:13.5 - 00:23.0`: Teks acak terurai balik (*reverse scrambling*) menjadi `"Nak, resep Krabby Patty: daging segar & saus spesial!"` disertai tanda centang hijau **`Pesan Aman!`**.
* **Grafika Komputer:** Transformasi gabungan (translasi + rotasi pivot + flip), *particle burst*, *reverse text scrambling*, *squash & stretch*.

### Scene 6: Penutup & Pesan Edukasi (`02:00.00 - 02:17.00` | 17.00 detik / 1020 frame)
* **Narasi VO (33 kata, cocok 100% dengan caption):**  
  *"Jadi, **End-to-End Encryption** memastikan cuma pengirim dan penerima aja yang bisa membaca pesan, bukan penyadap, bukan pula server. Pastikan fitur enkripsi di aplikasimu aktif, dan jaga selalu keamanan perangkatmu! Terima kasih sudah menonton."*
* **Visual & Aksi:**
  * `00:00.5 - 00:08.3` (relatif Scene 6): **Host** di panggung atas; di bawahnya muncul 4 kartu ringkas berjajar horizontal secara berurutan: `1. Plaintext` -> `2. Enkripsi` -> `3. Aman di Jalur` -> `4. Dekripsi`.
  * `00:08.1 - 00:17.0`: Ikon **Perisai (`shield-check.png`)** membesar di tengah, kredit anggota kelompok & judul **"Behind the Message"**, Host melambai halus, lalu *fade-out*.
* **Grafika Komputer:** *Staggered card animation*, *soft waist fade*, *smooth wave rigging*, *alpha fade-out*.

---

## 4. Daftar Aset Proyek (`assets/`)

Seluruh aset disimpan langsung di dalam folder `assets/`:

### `assets/backgrounds/` (3 Latar Belakang *Widescreen* — `1920 × 1080 px`)
1. `bg-cafe.png` — Kafe hangat bernuansa krem terang + router Wi-Fi (Scene 1 awal).
2. `bg-network.png` — Latar jaringan indigo modern *"di balik layar"* dengan area bawah bersih untuk *subtitle* (Scene 1 *zoom-out*, Scene 3, 5, 6).
3. `bg-network-danger.png` — Variasi latar jaringan dengan aksen merah lembut & radar samar di zona penyadap (Scene 2 & Scene 4).

### `assets/characters/` (1 Karakter Host *Flat-Vector* — Rigging 2D & Referensi)
1. `host-body.png` — Badan hoodie biru + leher + celana + *sneakers* (`320 × 700 px`).
2. `host-head.png` — Kepala + rambut + telinga POLOS tanpa mata/mulut (`260 × 280 px`).
3. `host-arm-left.png` — Lengan kiri lurus ke bawah, 5 jari anatomis + *smartwatch* (`140 × 320 px`).
4. `host-arm-right.png` — Lengan kanan lurus ke bawah, 5 jari anatomis simetris (`140 × 320 px`).
5. `host-full.png` & `host-full.svg` — Referensi karakter utuh PNG transparan (`560 × 960 px`) + sumber vektor SVG editable.
6. `host-rig.json` — Metadata koordinat *pivot*, *anchor* bahu/leher, palet, dan posisi *faceSprites*.

### `assets/characters/face/` (7 *Sprite* Ekspresi Wajah Host)
1. `eyes-open.png` — Mata terbuka normal + alis + bayangan hidung (`140 × 100 px`).
2. `eyes-blink.png` — Mata berkedip tertutup (`140 × 100 px`).
3. `eyes-happy.png` — Mata tersenyum ceria `^ ^` (`140 × 100 px`).
4. `mouth-idle.png` — Senyum ramah tertutup saat diam (`80 × 60 px`).
5. `mouth-talk-small.png` — Mulut terbuka tipis untuk suara ringan (`80 × 60 px`).
6. `mouth-talk-open.png` — Mulut terbuka lebar dengan gigi & lidah (`80 × 60 px`).
7. `mouth-talk-o.png` — Mulut membulat untuk vokal *"o/u"* (`80 × 60 px`).

### `assets/icons/` (18 File PNG Transparan — 16 Ikon Aktif + 2 Cadangan Avatar)
**Ikon Utama (7 File):**
1. `phone-frame.png` — Bingkai HP (bagian layar transparan).
2. `laptop-red.png` — Laptop Merah Penyadap (bagian layar gelap/transparan).
3. `server-rack.png` — Ikon Server.
4. `lock-closed.png` — Gembok terkunci.
5. `lock-open.png` — Gembok terbuka.
6. `key-gold.png` — Kunci enkripsi.
7. `shield-check.png` — Perisai keamanan.

**Ikon Pendukung Cerita (8 File):**
8. `wifi-signal.png` — Sinyal Wi-Fi kafe (Scene 1).
9. `eye-open.png` — Ikon mata terbuka saat pesan polos diintip (Scene 2).
10. `capsule-encrypted.png` — Kapsul pesan terenkripsi bersegel gembok emas (Scene 3–5).
11. `warning-error.png` — Ikon peringatan `ERROR` untuk Laptop Merah (Scene 4).
12. `no-key.png` — Ikon tidak punya kunci di atas Server (Scene 4).
13. `check-badge.png` — Lencana centang hijau aman saat dekripsi selesai (Scene 5).
14. `avatar-krabs.png` (dan cadangan lama `avatar-alice.png`): Avatar profil kartun Tuan Krabs untuk header layar perangkat pengirim.
15. `avatar-spongebob.png` (dan cadangan lama `avatar-bob.png`): Avatar profil kartun SpongeBob untuk header layar perangkat penerima.
16. `hacker-mysterious.png`: Sosok penyadap misterius bertudung gelap beraksen merah di belakang Laptop Merah.

### `assets/audio/vo/` (Voice-Over Final: 6 File MP3 + Master)
Disimpan sebagai audio terpisah per scene hasil pemotongan dari `voice_over_full_v2.mp3` (ElevenLabs, total `126.75 dtk`), beserta salinan master `voice_over_full.mp3`:
1. `vo_scene1.mp3`: Scene 1 (`16.25 dtk`, 42 kata)
2. `vo_scene2.mp3`: Scene 2 (`20.04 dtk`, 48 kata)
3. `vo_scene3.mp3`: Scene 3 (`28.26 dtk`, 69 kata)
4. `vo_scene4.mp3`: Scene 4 (`26.62 dtk`, 68 kata)
5. `vo_scene5.mp3`: Scene 5 (`21.32 dtk`, 56 kata)
6. `vo_scene6.mp3`: Scene 6 (`14.24 dtk`, 33 kata)
7. `voice_over_full_v2.mp3` / `voice_over_full.mp3`: Master VO utuh (`126.75 dtk`, 316 kata)

### `assets/audio/bgm/` & `assets/audio/sfx/` (Musik Latar & Efek Suara)
1. `assets/audio/bgm/bgm-ambient-tech.wav`: Musik latar *ambient-tech* 38.4 detik (44.1 kHz stereo, loop mulus, volume pelan di belakang VO).
2. `assets/audio/sfx/` (11 file WAV): `sfx-pop.wav`, `sfx-whoosh.wav`, `sfx-typing.wav`, `sfx-alert-intercept.wav`, `sfx-rewind.wav`, `sfx-scramble.wav`, `sfx-lock-seal.wav`, `sfx-error-buzz.wav`, `sfx-server-ping.wav`, `sfx-lock-unlock.wav`, dan `sfx-success-chime.wav`.
