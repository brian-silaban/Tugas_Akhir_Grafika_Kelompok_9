# Step 1: Naskah Final, Storyboard 165 Detik, & Daftar Aset
**Judul Proyek:** *Behind the Message: Rahasia di Balik Layar Chat*  
**Konsep Visual:** 1 Karakter Host/Pengajar + Motion Graphics (HP Pengirim, HP Penerima, Laptop Merah Penyadap, Server)  
**Format & Resolusi:** Horizontal 16:9 (`1920 × 1080 px`, 60 fps) — untuk YouTube, Presentasi Kelas, & Layar Lebar (Widescreen)  
**Total Durasi:** **2 menit 45 detik (165 detik)**

---

## 1. Aturan Tata Letak (*Safe Zone* 1920 × 1080)
* **Header / Atas (`y: 0 – 120`):** Margin atas (`0 – 50`) dikosongkan sebagai *safe margin*; area `y: 50 – 120` untuk judul scene / label konsep.
* **Area Aksi Utama (`x: 100 – 1820`, `y: 130 – 860`):** Area *widescreen* utama untuk animasi Host, HP Pengirim (kiri), Server & Laptop Merah (tengah), dan HP Penerima (kanan). *(Margin kiri-kanan `100 px` dikosongkan sebagai *safe margin* agar elemen tidak terpotong di layar/proyektor).*
* **Area Subtitle (`x: 240 – 1680`, `y: 880 – 1000`):** Area bersih di bagian bawah tengah untuk menaruh teks *subtitle* di CapCut agar tidak menutupi objek animasi.
* **Footer / Bawah (`y: 1000 – 1080`):** Kosongkan sebagai *bottom safe margin* agar tidak tertutup *progress bar* / kontrol pemutar video (YouTube/player).

---

## 2. Pembagian Tugas Anggota (Seimbang & Siap Presentasi)
* **Anggota 1 — Brian Decon Christoffel Silaban (Story, Riset & Scene 1–2):** Finalisasi naskah/VO, akurasi istilah E2EE, implementasi `scene1.js` & `scene2.js`.
* **Anggota 2 — Samuel Halasson Lumbantoruan (Lead Engine & Scene 3–4):** Bangun engine `timeline.js`, helper `animation.js`, rigging 2D Host, export video Canvas, implementasi `scene3.js` & `scene4.js`.
* **Anggota 3 — Leo Sahputra Perangin-angin (Visual Asset, Editing & Scene 5–6):** Buat 11 aset PNG transparan, implementasi `scene5.js` & `scene6.js`, siapkan VO, SFX, BGM, dan subtitle di CapCut.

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

## 4. Daftar Aset PNG Transparan (11 File)

Simpan di folder `behind-the-message/assets/`:

### `assets/characters/` (1 Karakter Host — Rigging 2D)
1. `host-body.png` — Badan + kaki (tanpa kepala & kedua lengan).
2. `host-head.png` — Kepala + rambut POLOS (tanpa mata, alis, mulut).
3. `host-arm-left.png` — Lengan kiri lurus ke bawah, pangkal bahu membulat.
4. `host-arm-right.png` — Lengan kanan lurus ke bawah, pangkal bahu membulat.

### `assets/icons/` (Objek & Ikon)
5. `phone-frame.png` — Bingkai HP (bagian layar transparan).
6. `laptop-red.png` — Laptop Merah Penyadap (bagian layar gelap/transparan).
7. `server-rack.png` — Ikon Server.
8. `lock-closed.png` — Gembok terkunci.
9. `lock-open.png` — Gembok terbuka.
10. `key-gold.png` — Kunci enkripsi.
11. `shield-check.png` — Perisai keamanan.

### `assets/audio/vo/` (Voice-Over Final — 6 File MP3 + 1 Master)
Disimpan sebagai audio terpisah per scene (`44.1 kHz, 128 kbps`, total `131.55 dtk`), dipecah *lossless* dari master `voice_over.mp3`:
1. `vo_scene1.mp3` — Scene 1 (`15.88 dtk`)
2. `vo_scene2.mp3` — Scene 2 (`20.48 dtk`)
3. `vo_scene3.mp3` — Scene 3 (`28.73 dtk`)
4. `vo_scene4.mp3` — Scene 4 (`28.29 dtk`)
5. `vo_scene5.mp3` — Scene 5 (`23.95 dtk`)
6. `vo_scene6.mp3` — Scene 6 (`14.21 dtk`)
7. `voice_over_full.mp3` — Master VO utuh (`131.55 dtk`)
