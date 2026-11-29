# Step 1: Naskah Final, Storyboard 165 Detik, & Daftar Aset
**Judul Proyek:** *Behind the Message: Rahasia di Balik Layar Chat*  
**Konsep Visual:** 1 Karakter Host/Pengajar + Motion Graphics (HP Pengirim, HP Penerima, Laptop Merah Penyadap, Server)  
**Format & Resolusi:** Horizontal 16:9 (`1920 × 1080 px`, 60 fps) untuk YouTube, Presentasi Kelas, & Layar Lebar (Widescreen)  
**Total Durasi:** **2 menit 23 detik (143 detik / 8580 frame)** *(dirapatkan dari estimasi storyboard awal 165 detik agar jeda antar-scene lebih mengalir)*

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
* **Anggota 3 — Leo Sahputra Perangin-angin (Aset Visual, Caption & Scene 5–6):** Menyiapkan paket aset visual (karakter Host + 7 *sprite* wajah, 3 latar belakang `1920 × 1080`, & 15 ikon transparan), implementasi `Scene5Decrypt.tsx` & `Scene6Outro.tsx`, serta sinkronisasi audio VO dan *caption* transparan 1 baris (`CleanCaptions.tsx`).

---

## 3. Naskah Voice-Over (VO) & Storyboard Per Detik (~325 Kata)

### Cue Sheet Sinkronisasi VO (Audio First — Total 165 Detik / 2 Menit 45 Detik)
| Scene | Rentang Video | Durasi Scene | Durasi VO Asli | `voStart` (CapCut/Timeline) | File Audio |
|---|---|---:|---:|---|---|
| **Scene 1** | `00:00 – 00:22` | 22 dtk | `15.88 dtk` | `00:00.8` | `assets/audio/vo/vo_scene1.mp3` |
| **Scene 2** | `00:22 – 00:48` | 26 dtk | `20.48 dtk` | `00:22.8` | `assets/audio/vo/vo_scene2.mp3` |
| **Scene 3** | `00:48 – 01:22` | 34 dtk | `28.73 dtk` | `00:49.2` | `assets/audio/vo/vo_scene3.mp3` |
| **Scene 4** | `01:22 – 01:56` | 34 dtk | `28.29 dtk` | `01:23.0` | `assets/audio/vo/vo_scene4.mp3` |
| **Scene 5** | `01:56 – 02:25` | 29 dtk | `23.95 dtk` | `01:57.0` | `assets/audio/vo/vo_scene5.mp3` |
| **Scene 6** | `02:25 – 02:45` | 20 dtk | `14.21 dtk` | `02:25.8` | `assets/audio/vo/vo_scene6.mp3` |
| **Total** | `00:00 – 02:45` | **165 dtk** | **131.55 dtk** | — | 6 file (`44.1 kHz, 128 kbps`) |

### Scene 1 — Hook & Masalah (`00:00 – 00:22` | 22 detik | VO: `15.88 dtk`)
* **Narasi VO (~41 kata):**  
  *"Setiap hari kita kirim ratusan chat pribadi lewat HP. Tapi pernah kepikiran nggak, pas kamu pencet tombol kirim di Wi-Fi kafe... sebenarnya pesanmu langsung sampai ke temanmu, atau ada yang bisa ngintip di tengah jalan? Ayo kita intip di balik layar!"*
* **Visual & Aksi:**
  * `00:00–00:07`: **Host** muncul besar di tengah layar menyapa penonton (mata berkedip, mulut bicara sederhana, tangan melambai).
  * `00:07–00:16`: Kamera *zoom-out*, Host bergeser/mengecil ke pojok kiri bawah; muncul **HP Pengirim (Alice)** di sisi kiri, **HP Penerima (Bob)** di sisi kanan, dan di tengah jalur horizontal muncul **Server** (tengah-atas) serta **Laptop Merah (Penyadap)** (tengah-bawah) dengan radar merah berkedip.
  * `00:16–00:22`: Judul *"BEHIND THE MESSAGE"* muncul membal di atas, lalu transisi ke Scene 2.
* **Grafika Komputer:** `ctx.scale` + *easing* (`easeOutBack`), garis putus-putus bergerak (`lineDashOffset`), radar *alpha fade*.

### Scene 2 — Plaintext & Bahaya Tanpa Enkripsi (`00:22 – 00:48` | 26 detik | VO: `20.48 dtk`)
* **Narasi VO (~45 kata):**  
  *"Semua bermula dari pesan asli yang disebut **Plaintext**—teks yang masih bisa dibaca manusia. Misalnya Alice ngetik ke Bob: 'Kode loker rahasia kita: 4829.' Nah, bayangkan kalau pesan ini dikirim polos tanpa enkripsi. Laptop penyadap di jaringan bisa langsung menyalin dan membacanya dengan mudah!"*
* **Visual & Aksi:**
  * `00:22–00:34`: **Host** tampil *waist-up* di pojok kiri bawah (di atas area subtitle), tangan kanan menunjuk ke **HP Pengirim** di sisi kiri-tengah layar. Di dalam layar HP muncul animasi ketik (*typewriter*): `"Kode loker rahasia kita: 4829."` dengan label **`PLAINTEXT`**.
  * `00:34–00:48`: Simulasi jalur polos (garis merah): pesan meluncur ke kanan melewati **Laptop Merah** di sisi kanan → layar Laptop Merah memindai dengan garis merah dan menampilkan teks `"4829"` + ikon mata terbuka (berhasil diintip).
* **Grafika Komputer:** Rigging lengan Host menunjuk (`translate` + `rotate`), *typewriter*, *squash & stretch* bubble chat, *scanning bar*.

### Scene 3 — Proses Enkripsi di Perangkat Pengirim (`00:48 – 01:22` | 34 detik | VO: `28.73 dtk`)
* **Narasi VO (~68 kata):**  
  *"Nah, biar hal kayak tadi nggak kejadian, di sinilah **End-to-End Encryption** jadi penyelamat! Sebelum pesan Alice keluar dari HP, sistem langsung menjalankan proses **Enkripsi**. Lewat pertukaran kunci, terbentuklah kunci sesi rahasia yang cuma diketahui pengirim dan penerima. Hasilnya? Teks asli tadi langsung diacak jadi **Ciphertext** — kumpulan kode aneh yang nggak bakal ada artinya buat orang lain. Pesan pun langsung dikunci rapat di dalam kapsul sebelum meluncur keluar dari HP!"*
* **Visual & Aksi:**
  * `00:48–00:58`: Layar rewind cepat kembali ke HP Pengirim. Host mengacungkan/menunjuk ikon gembok. Muncul label **`END-TO-END ENCRYPTION`**.
  * `00:58–01:10`: **Kunci Emas** berputar mengorbit layar HP Pengirim.
  * `01:10–01:22`: Teks `"Kode loker rahasia kita: 4829."` beranimasi *text scrambling* berubah menjadi ciphertext ilustrasi `"#9x!Q7@mP2$vL8*kR4"` *(beri keterangan kecil: \*ilustrasi)* lalu terbungkus kapsul dengan **Gembok Terkunci**.
* **Grafika Komputer:** Orbit trigonometri (`sin`/`cos`), rotasi kunci, *procedural text scrambling*, *particle burst*.

### Scene 4 — Transmisi Melewati Laptop Merah & Server (`01:22 – 01:56` | 34 detik | VO: `28.29 dtk`)
* **Narasi VO (~72 kata):**  
  *"Sekarang, kapsul **Ciphertext** ini meluncur lewat jaringan. Lihat deh pas melewati **Laptop Merah**! Si penyadap langsung nyoba nyegat datanya... eh, yang muncul di layarnya cuma kode acak dan peringatan error! Gagal total! Lanjut, paketnya tiba di **Server**. Terus, Server bisa baca nggak? Nggak bisa juga! Pada **End-to-End Encryption**, Server itu cuma kayak kurir yang meneruskan paket. Karena nggak punya kunci pembukanya, Server pun nggak bisa ngintip isi pesanmu."*
* **Visual & Aksi:**
  * `01:22–01:39`: Kapsul meluncur dari kiri ke kanan sepanjang jalur melengkung (dari HP Pengirim menuju area tengah). **Laptop Merah** menembakkan gelombang radar penangkap → di layar Laptop Merah cuma tampil `"#9x!Q7@mP2$vL8*kR4"` lalu laptop **bergetar (`shake`)** dan berkedip merah bertuliskan **`ERROR / UNREADABLE`**. Host di pojok kiri bawah tersenyum mengangguk.
  * `01:39–01:56`: Kapsul masuk ke **Server**. Lampu Server berkedip saat *routing* alamat tujuan, menampilkan ikon tidak punya kunci, lalu meneruskan kapsul ke HP Penerima.
* **Grafika Komputer:** Kurva Bézier, *motion trail/afterimage*, *shake animation*, *ripple effect*.

### Scene 5 — Proses Dekripsi di Perangkat Penerima (`01:56 – 02:25` | 29 detik | VO: `23.95 dtk`)
* **Narasi VO (~64 kata):**  
  *"Akhirnya, kapsul pesan ini sampai dengan selamat di HP Bob! Nah, cuma perangkat Bob yang punya kunci rahasia pasangan yang cocok buat ngebuka segelnya. Begitu kuncinya masuk dan diputar, sistem langsung menjalankan proses **Dekripsi** — kebalikan dari enkripsi tadi. Dalam sekejap, kode acak **Ciphertext** langsung kebuka dan balik lagi jadi **Plaintext**! Pesan rahasia Alice pun bisa dibaca Bob dengan aman."*
* **Visual & Aksi:**
  * `01:56–02:05`: Fokus ke **HP Penerima (Bob)**. Kapsul terkunci masuk ke layar HP; **Kunci Emas** milik perangkat Bob muncul.
  * `02:05–02:15`: Kunci masuk ke gembok, berputar 90°, gembok berubah terbuka (`lock-open.png`) dengan kilau partikel.
  * `02:15–02:25`: Teks acak terurai balik (*reverse scrambling*) menjadi `"Kode loker rahasia kita: 4829."` dan HP Penerima membal halus dengan tanda centang hijau.
* **Grafika Komputer:** Interpolasi `easeOutElastic` / `easeOutBack`, transformasi gabungan (translasi + rotasi + skala), *reverse text scrambling*.

### Scene 6 — Penutup & Pesan Edukasi (`02:25 – 02:45` | 20 detik | VO: `14.21 dtk`)
* **Narasi VO (~33 kata):**  
  *"Jadi, **End-to-End Encryption** memastikan hanya pengirim dan penerima yang bisa membaca pesan—bukan penyadap, bukan pula server. Pastikan fitur enkripsi di aplikasimu aktif, dan jaga selalu keamanan perangkatmu! Terima kasih sudah menonton."*
* **Visual & Aksi:**
  * `02:25–02:36`: **Host** kembali ke tengah atas; di bawahnya muncul 4 kartu ringkas berjajar horizontal secara berurutan: `1. Plaintext` → `2. Enkripsi` → `3. Aman di Jalur` → `4. Dekripsi`.
  * `02:36–02:45`: Ikon **Perisai (`shield-check.png`)** membesar di tengah, kredit anggota kelompok & judul **"Behind the Message"**, lalu *fade-out*.
* **Grafika Komputer:** *Camera zoom-out*, *staggered card animation*, *alpha fade-out*.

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

### `assets/icons/` (15 Objek & Ikon PNG Transparan)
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
14. `avatar-alice.png` — Avatar profil Alice untuk header layar HP pengirim.
15. `avatar-bob.png` — Avatar profil Bob untuk header layar HP penerima.

### `assets/audio/vo/` (Voice-Over Final — 6 File MP3 + 1 Master)
Disimpan sebagai audio terpisah per scene (`44.1 kHz, 128 kbps`, total `131.55 dtk`), dipecah *lossless* dari master `voice_over_full.mp3`:
1. `vo_scene1.mp3` — Scene 1 (`15.88 dtk`)
2. `vo_scene2.mp3` — Scene 2 (`20.48 dtk`)
3. `vo_scene3.mp3` — Scene 3 (`28.73 dtk`)
4. `vo_scene4.mp3` — Scene 4 (`28.29 dtk`)
5. `vo_scene5.mp3` — Scene 5 (`23.95 dtk`)
6. `vo_scene6.mp3` — Scene 6 (`14.21 dtk`)
7. `voice_over_full.mp3` — Master VO utuh (`131.55 dtk`)

### `assets/audio/bgm/` & `assets/audio/sfx/` (Musik Latar & Efek Suara)
1. `assets/audio/bgm/bgm-ambient-tech.wav`: Musik latar *ambient-tech* 38.4 detik (44.1 kHz stereo, loop mulus, volume pelan di belakang VO).
2. `assets/audio/sfx/` (11 file WAV): `sfx-pop.wav`, `sfx-whoosh.wav`, `sfx-typing.wav`, `sfx-alert-intercept.wav`, `sfx-rewind.wav`, `sfx-scramble.wav`, `sfx-lock-seal.wav`, `sfx-error-buzz.wav`, `sfx-server-ping.wav`, `sfx-lock-unlock.wav`, dan `sfx-success-chime.wav`.
