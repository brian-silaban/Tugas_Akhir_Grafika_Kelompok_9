# Behind the Message: Rahasia di Balik Layar Chat

Proyek video animasi edukasi **Grafika Komputer** yang membahas cara kerja **End-to-End Encryption (E2EE)** — bagaimana chat pribadi tetap aman dan tidak bisa diintip di tengah jalan, meskipun melewati Wi-Fi publik dan server aplikasi.

* **Format Video:** Horizontal 16:9 (`1920 × 1080 px`, `60 fps`), siap untuk YouTube, presentasi kelas, dan layar *widescreen*.
* **Durasi Final:** **2 menit 17 detik (`137.00 detik` / `8220 frame`)**, terdiri atas 6 *scene* berurutan dengan transisi *fade* 15 frame antar-scene.
* **Teknologi Produksi:** **Remotion 4 (`4.0.547`)** berbasis React + TypeScript (animasi prosedural, *audio-reactive lip-sync*, transisi `@remotion/transitions`, VO ElevenLabs v2, BGM ambient + 11 SFX, serta *caption* transparan 1 baris `CleanCaptions` yang 100% cocok kata per kata).
* **Output Final:** [`output/BehindTheMessage.mp4`](output/BehindTheMessage.mp4) (`24.2 MB`, codec `h264`, `1920 × 1080`, `60 fps`).

---

## 📁 Struktur Folder Proyek

```text
grafika/
├── README.md                                        # Dokumentasi utama proyek
├── assets/                                          # Aset visual, karakter, ikon, & audio (VO, BGM, SFX)
│   ├── audio/
│   │   ├── bgm/                                     # Musik latar ambient-tech (loop mulus 38.4 dtk)
│   │   │   └── bgm-ambient-tech.wav
│   │   ├── sfx/                                     # 11 efek suara UI & animasi (44.1 kHz WAV)
│   │   │   └── sfx-*.wav
│   │   └── vo/                                      # Rekaman Voice-Over (ElevenLabs v2)
│   │       ├── voice_over_full_v2.mp3
│   │       ├── voice_over_full.mp3
│   │       └── vo_scene1.mp3 .. vo_scene6.mp3
│   ├── backgrounds/                                 # 3 latar widescreen (1920 × 1080 px)
│   │   ├── bg-cafe.png
│   │   ├── bg-network.png
│   │   └── bg-network-danger.png
│   ├── characters/                                  # Karakter Host (flat-vector 2D + rigging)
│   │   ├── face/                                    # 7 sprite ekspresi wajah (3 mata + 4 mulut)
│   │   │   ├── eyes-open.png
│   │   │   ├── eyes-blink.png
│   │   │   ├── eyes-happy.png
│   │   │   ├── mouth-idle.png
│   │   │   ├── mouth-talk-small.png
│   │   │   ├── mouth-talk-open.png
│   │   │   └── mouth-talk-o.png
│   │   ├── host-full.png
│   │   ├── host-full.svg
│   │   ├── host-body.png
│   │   ├── host-head.png
│   │   ├── host-arm-left.png
│   │   ├── host-arm-right.png
│   │   └── host-rig.json
│   └── icons/                                       # 18 ikon properti animasi (PNG transparan)
│       ├── phone-frame.png
│       ├── laptop-red.png
│       ├── server-rack.png
│       ├── lock-closed.png
│       ├── lock-open.png
│       ├── key-gold.png
│       ├── shield-check.png
│       ├── wifi-signal.png
│       ├── eye-open.png
│       ├── capsule-encrypted.png
│       ├── warning-error.png
│       ├── no-key.png
│       ├── check-badge.png
│       ├── avatar-krabs.png
│       ├── avatar-spongebob.png
│       ├── hacker-mysterious.png
│       ├── avatar-alice.png
│       └── avatar-bob.png
├── documentation/                                   # Dokumen naskah, perencanaan, proses, & panduan PPT
│   ├── 01_naskah_storyboard_aset.md
│   ├── 02_dokumentasi_proses_dan_tools.md
│   ├── 03_panduan_screenshot_ppt.md
│   └── Perencanaan_Proyek_Behind_the_Message_REVISI.docx
├── output/                                          # Hasil render video final
│   └── BehindTheMessage.mp4
├── Screenshot/                                      # 27 screenshot proses berlabel (1_UTAMA_, 2_OPSIONAL_, 3_ARSIP_)
│   ├── 1_UTAMA_01..08_*.png                         # 8 screenshot prioritas utama untuk PPT
│   ├── 2_OPSIONAL_01..03_*.png                      # 3 screenshot cadangan opsional
│   └── 3_ARSIP_01..16_*.png                         # 16 screenshot arsip riwayat lengkap
└── video/                                           # Project Remotion (animasi, audio, & caption)
    ├── package.json
    ├── remotion.config.ts
    ├── public/assets -> ../../assets
    └── src/
        ├── index.ts
        ├── Root.tsx                                 # Registrasi komposisi utama & per-scene
        ├── BehindTheMessage.tsx                     # Timeline 6 scene + transisi fade (8220 frame)
        ├── fonts.ts                                 # Plus Jakarta Sans & JetBrains Mono
        ├── components/                              # Komponen animasi reusabel
        │   ├── CleanCaptions.tsx
        │   ├── ConceptBadge.tsx
        │   ├── HostCharacter.tsx
        │   ├── LaptopHacker.tsx
        │   ├── NetworkPath.tsx
        │   └── PhoneMockup.tsx
        └── scenes/                                  # 6 scene utama animasi
            ├── Scene1Hook.tsx
            ├── Scene2Plaintext.tsx
            ├── Scene3Encrypt.tsx
            ├── Scene4Transmit.tsx
            ├── Scene5Decrypt.tsx
            └── Scene6Outro.tsx
```

Penjelasan ringkas tiap folder:

### 1. `documentation/` & `Screenshot/` (Naskah, Proses, Panduan PPT, & Laporan)
* **[`01_naskah_storyboard_aset.md`](documentation/01_naskah_storyboard_aset.md)** — Panduan pra-produksi: aturan tata letak layar `1920 × 1080` (*safe zone*), tabel *cue sheet* VO, naskah lengkap 6 *scene*, serta daftar aset.
* **[`02_dokumentasi_proses_dan_tools.md`](documentation/02_dokumentasi_proses_dan_tools.md)** — Dokumentasi menyeluruh tahap-tahap pembuatan video dari penentuan tema hingga render final, seluruh *tools*/AI yang dipakai, serta rancangan 10 slide PPT (termasuk logo **Polmed & PMAT**).
* **[`03_panduan_screenshot_ppt.md`](documentation/03_panduan_screenshot_ppt.md)** — Panduan pemilihan 27 screenshot di folder [`Screenshot/`](Screenshot) (berlabel `1_UTAMA_`, `2_OPSIONAL_`, `3_ARSIP_`) serta catatan transparansi kolaborasi tim via *share screen* Discord & GitHub.
* **`Perencanaan_Proyek_Behind_the_Message_REVISI.docx`** — Dokumen perencanaan versi Word untuk kebutuhan laporan/pengumpulan tugas.

### 2. `assets/` (Latar, Karakter, Ikon, & Audio VO)
* **`backgrounds/`:** `bg-cafe.png` (suasana kafe hangat), `bg-network.png` (jaringan indigo modern), dan `bg-network-danger.png` (variasi pendaran merah saat simulasi penyadapan).
* **`characters/`:** Karakter Host *flat-vector* 2D (`host-full.svg`/`.png`) yang dipecah menjadi 4 layer *rigging* (`host-body.png`, `host-head.png`, `host-arm-left.png` dengan *smartwatch*, `host-arm-right.png` 5 jari simetris), koordinat titik sambungan di `host-rig.json`, serta 7 *sprite* wajah di `face/` (`eyes-open`, `eyes-blink`, `eyes-happy`, dan 4 bentuk mulut *lip-sync*).
* **`icons/`:** 18 ikon PNG transparan (bingkai HP, laptop merah penyadap, server, gembok terbuka/tertutup, kunci emas, perisai keamanan, sinyal Wi-Fi, mata terbuka, kapsul terenkripsi, peringatan `ERROR`, ikon tanpa kunci, centang hijau, avatar Tuan Krabs & SpongeBob, sosok penyadap misterius, serta cadangan avatar Alice & Bob).
* **`audio/`:**
  * `vo/`: `voice_over_full_v2.mp3`, `voice_over_full.mp3`, dan potongan per scene `vo_scene1.mp3` - `vo_scene6.mp3` (ElevenLabs, total `126.75 detik`).
  * `bgm/`: `bgm-ambient-tech.wav` (musik latar pelan *ambient-tech* 38.4 detik yang berulang mulus di belakang VO).
  * `sfx/`: 11 file WAV efek suara UI dan transisi (`sfx-pop`, `sfx-whoosh`, `sfx-typing`, `sfx-alert-intercept`, `sfx-rewind`, `sfx-scramble`, `sfx-lock-seal`, `sfx-error-buzz`, `sfx-server-ping`, `sfx-lock-unlock`, `sfx-success-chime`).

### 3. `video/` & `output/` (Kode Remotion & Hasil MP4 Final)
* **`video/`:** Implementasi penuh berbasis Remotion `4.0.547` (React + TypeScript) lengkap dengan *audio-reactive lip-sync* di `HostCharacter.tsx`, simulasi *typewriter/scrambling/reverse-scrambling* di `PhoneMockup.tsx`, radar & *shake error* di `LaptopHacker.tsx`, kurva Bézier di `NetworkPath.tsx`, dan *caption* transparan 1 baris di `CleanCaptions.tsx`.
* **`output/BehindTheMessage.mp4`:** Video final berdurasi `2 menit 17 detik` (`8220` frame, `1920 × 1080`, `60 fps`, `24.2 MB`).

---

## 🎬 Alur Video Animasi Final (6 Scene: `8220 Frame` / `2:17`)

Pacing video disinkronkan persis dengan segmen bicara VO ElevenLabs v2 dan lima transisi `fade` berdurasi 15 frame (`0.25 detik`) di `BehindTheMessage.tsx`:

1. **Scene 1: Hook & Masalah ([`Scene1Hook.tsx`](video/src/scenes/Scene1Hook.tsx) | `1080 frame` / `18.00 dtk`)**  
   Host menyapa di kafe Wi-Fi (`bg-cafe.png`), lalu kamera *zoom-out* masuk ke dunia jaringan (`bg-network.png`) menampilkan perangkat Tuan Krabs (kiri), Server & Laptop Merah + sosok penyadap misterius beradar (tengah), perangkat SpongeBob (kanan), dan judul *"BEHIND THE MESSAGE"*.
2. **Scene 2: Plaintext & Bahaya Tanpa Enkripsi ([`Scene2Plaintext.tsx`](video/src/scenes/Scene2Plaintext.tsx) | `1305 frame` / `21.75 dtk`)**  
   Host menunjuk perangkat Tuan Krabs yang mengetik `"Nak, resep Krabby Patty: daging segar & saus spesial!"` (**PLAINTEXT**). Saat dikirim polos melewati jaringan, penyadap misterius memindai paket dan langsung mencuri resep Krabby Patty.
3. **Scene 3: Proses Enkripsi di Perangkat Pengirim ([`Scene3Encrypt.tsx`](video/src/scenes/Scene3Encrypt.tsx) | `1815 frame` / `30.25 dtk`)**  
   *Rewind* singkat ke perangkat Tuan Krabs, kunci emas mengorbit layar (*pertukaran kunci*), lalu teks diacak (*text scrambling*) menjadi **Ciphertext** dan disegel gembok dengan ledakan partikel ke dalam kapsul terenkripsi.
4. **Scene 4: Transmisi Melewati Penyadap Misterius & Server ([`Scene4Transmit.tsx`](video/src/scenes/Scene4Transmit.tsx) | `1695 frame` / `28.25 dtk`)**  
   Kapsul terenkripsi meluncur di jalur Bézier. Sosok penyadap misterius mencoba menyadap namun gagal (`ERROR` & bergetar). Paket diteruskan lewat Server dengan efek *routing ripple* tanpa kunci (**TANPA KUNCI**).
5. **Scene 5: Proses Dekripsi di Perangkat Penerima ([`Scene5Decrypt.tsx`](video/src/scenes/Scene5Decrypt.tsx) | `1380 frame` / `23.00 dtk`)**  
   Kapsul tiba di perangkat SpongeBob. Kunci emas SpongeBob masuk tepat ke lubang gembok dan berputar 90°, lalu *ciphertext* terurai balik (*reverse scrambling*) menjadi pesan asli disertai lencana centang hijau.
6. **Scene 6: Penutup & Pesan Edukasi ([`Scene6Outro.tsx`](video/src/scenes/Scene6Outro.tsx) | `1020 frame` / `17.00 dtk`)**  
   Host merangkum 4 langkah (`Plaintext` -> `Enkripsi` -> `Aman di Jalur` -> `Dekripsi`), dilanjutkan perisai keamanan, kredit nama tim, dan *fade-out*.

---

## 🛠️ Cara Menjalankan Preview atau Render Ulang

Pastikan **Node.js `v20.19+` / `v22` / `v24`** aktif, lalu jalankan perintah berikut:

```bash
# Khusus Windows (jika video/public/assets terbaca sebagai file teks symlink Linux):
# Hapus file stub video\public\assets lalu buat directory junction ke folder assets:
cmd /c "del /f video\public\assets & mklink /J video\public\assets assets"

cd video

# Instal dependensi (jika belum ada node_modules)
npm install

# Cek lint & TypeScript
npm run lint

# Jalankan Remotion Studio (preview interaktif di browser)
npx remotion studio --no-open

# Render video MP4 final
npx remotion render BehindTheMessage ../output/BehindTheMessage.mp4
```

---

## 👥 Pembagian Tim & Status Pengerjaan

| Anggota | Kontribusi |
|---|---|
| **Samuel Halasson Lumbantoruan** | Story, riset istilah E2EE, naskah/VO, & Scene 1-2 (`Scene1Hook.tsx`, `Scene2Plaintext.tsx`) |
| **Brian Decon Christoffel Silaban** | Lead Remotion Engine, struktur *timeline*, komponen animasi & rigging Host, render MP4 final, & Scene 3-4 (`Scene3Encrypt.tsx`, `Scene4Transmit.tsx`) |
| **Leo Sahputra Perangin-angin** | Aset visual, pendukung audio (VO/BGM/SFX) & caption (`CleanCaptions.tsx`), & Scene 5-6 (`Scene5Decrypt.tsx`, `Scene6Outro.tsx`) |
| **Antigravity & Claude** *(AI Contributors)* | Revisi naskah/cue sheet, rigging & aset pendukung, implementasi Remotion, penyempurnaan *caption*/pacing/visual, sintesis BGM & SFX, render MP4, & dokumentasi |

### Status Proyek
* [x] **Tahap 1:** Naskah, storyboard, *cue sheet* VO, 3 latar `1920 × 1080`, karakter Host *flat-vector* (+ *rigging* & 7 *sprite* wajah), 18 ikon properti, BGM + 11 SFX, dan 6 potongan VO final (`voice_over_full_v2.mp3`).
* [x] **Tahap 2:** Implementasi penuh animasi 6 *scene*, *lip-sync* otomatis, transisi, dan *caption* transparan 1 baris di **Remotion** (`video/`).
* [x] **Tahap 3:** Render final MP4 ([`output/BehindTheMessage.mp4`](output/BehindTheMessage.mp4), `2:17`, `24.2 MB`) & dokumentasi proses ([`02_dokumentasi_proses_dan_tools.md`](documentation/02_dokumentasi_proses_dan_tools.md)).
* [x] **Tahap 4:** Kurasi & pelabelan 27 screenshot proses ([`Screenshot/`](Screenshot)) serta panduan bahan PPT ([`03_panduan_screenshot_ppt.md`](documentation/03_panduan_screenshot_ppt.md)).
