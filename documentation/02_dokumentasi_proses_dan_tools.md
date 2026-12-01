# Dokumentasi Proses Pembuatan & Tools — *Behind the Message*

Dokumentasi ini merangkum keseluruhan alur produksi video animasi edukasi **Grafika Komputer** berjudul ***Behind the Message: Rahasia di Balik Layar Chat***, mulai dari tahap penentuan tema dan konsep hingga render final video `MP4`.

---

## 1. Ringkasan Proyek & Hasil Akhir

| Atribut | Detail |
|---|---|
| **Judul Video** | *Behind the Message: Rahasia di Balik Layar Chat* |
| **Tema Edukasi** | Cara kerja **End-to-End Encryption (E2EE)** pada aplikasi pesan instan |
| **Format & Resolusi** | Horizontal 16:9 (`1920 × 1080 px`), `60 fps` |
| **Durasi Final** | `2 menit 17 detik` (`137.00 detik` / `8220 frame`, dibagi menjadi 6 scene + 5 transisi *fade* 15 frame) |
| **File Output Final** | `output/BehindTheMessage.mp4` (`24.2 MB`, codec `h264`, audio `aac 48 kHz`) |
| **Tim Pembuat** | Brian Decon Christoffel Silaban • Samuel Halasson Lumbantoruan • Leo Sahputra Perangin-angin |

---

## 2. Daftar Tools, Teknologi, & AI yang Digunakan

### A. Kecerdasan Buatan (AI)
1. **Antigravity (AI Agentic Assistant)**
   - **Peran:** Asisten pengembangan *end-to-end* selama fase produksi aset hingga kode animasi.
   - **Cara Penggunaan:** Digunakan secara interaktif untuk merancang dan menyinkronkan struktur aset (`assets/` & `documentation/`), menghasilkan skrip/komponen animasi di **Remotion**, menjalankan pengecekan segmen audio dengan **GStreamer**, melakukan *linting* (`eslint` + `tsc`), merapikan *pacing* dan *caption* setelah preview visual, hingga mengeksekusi render video final `.mp4`.
2. **Claude *(Kontributor AI Tahap Awal)***
   - **Peran:** Penyempurnaan materi pra-produksi awal.
   - **Cara Penggunaan:** Membantu merevisi naskah VO serta *cue sheet* per detik, menyusun dokumentasi perencanaan awal (`README.md` & `documentation/01_naskah_storyboard_aset.md`), merancang konsep ulang karakter Host bergaya *flat-vector* beserta *rigging*, dan menyiapkan pemotongan file audio VO per scene.
3. **ElevenLabs (AI Text-to-Speech)**
   - **Peran:** Generator narasi suara (*Voice-Over*) final berbahasa Indonesia yang natural.
   - **Cara Penggunaan:** Seluruh naskah 6 scene (~316 kata) di-generate memakai **ElevenLabs** sebagai master `assets/audio/vo/voice_over_full_v2.mp3` (`126.75 detik`, `44.1 kHz`), lalu dipotong bersih per scene menjadi `vo_scene1.mp3` s.d. `vo_scene6.mp3` menggunakan `ffmpeg` pada titik jeda senyap hasil analisis GStreamer.
4. **AI Image Generator**
   - **Peran:** Eksplorasi referensi visual karakter.
   - **Cara Penggunaan:** Digunakan dengan *brief* ilustrasi untuk membentuk referensi visual karakter Host edukasi teknologi yang ramah sebelum dituangkan menjadi aset vektor 2D modular.

### B. Aset Visual, Audio, & Analisis Media
5. **Aset Vektor 2D & Metadata Rigging (`SVG`, `PNG`, `JSON`)**
   - **Peran:** Sumber daya grafis beresolusi tinggi dan modular agar dapat digerakkan secara terprogram.
   - **Cara Penggunaan:**
     - **Latar belakang (`1920 × 1080 px`):** `bg-cafe.png`, `bg-network.png`, dan `bg-network-danger.png`.
     - **Karakter Host (`assets/characters/`):** `host-full.svg`/`.png` sebagai referensi, dipecah menjadi 4 layer *rigging* (`host-body.png`, `host-head.png`, `host-arm-left.png`, `host-arm-right.png`), 7 *sprite* ekspresi wajah di `face/` (3 variasi mata + 4 variasi mulut), serta `host-rig.json` yang menyimpan koordinat sambungan leher, bahu, dan penempatan sprite wajah.
     - **Ikon Properti (`assets/icons/`):** 18 file PNG transparan (bingkai HP, laptop penyadap, server, gembok terbuka/tertutup, kunci emas, perisai keamanan, sinyal Wi-Fi, kapsul terenkripsi, avatar Tuan Krabs & SpongeBob, sosok penyadap misterius, indikator status, serta 2 cadangan avatar lama).
6. **GStreamer (`gst`)**
   - **Peran:** Pengukuran jeda dan durasi segmen bicara pada file audio VO.
   - **Cara Penggunaan:** Digunakan melalui *command line* untuk mendeteksi segmen bicara aktif (*RMS pause detection*) pada `vo_scene1.mp3` s.d. `vo_scene6.mp3`, sehingga pergantian *caption* dan *cue* animasi (seperti ketikan pesan, kunci mengorbit, penyadapan, dan dekripsi) tepat mengikuti ritme suara narator.

### C. Framework Animasi, Code Quality, & Versioning
7. **Remotion (`4.0.547`) + React `19.3.1` + TypeScript `5.9.3` (Node.js `v22`)**
   - **Peran:** *Engine* utama pembuatan animasi prosedural, sinkronisasi audio, *caption*, preview real-time, dan render video `1080p60`.
   - **Paket Remotion yang Dipakai:**
     - `remotion`: Komposisi (`Composition`, `Folder`, `Sequence`, `AbsoluteFill`, `Img`), fungsi interpolasi & *easing* (`interpolate`, `Easing`), serta `Interactive.create` untuk penyuntingan visual di Studio.
     - `@remotion/media` & `@remotion/media-utils`: Pemutaran `<Audio>` dan analisis spektrum audio secara *frame-by-frame* (`useWindowedAudioData`, `visualizeAudio`) untuk menggerakkan mulut karakter Host (*audio-reactive lip-sync*).
     - `@remotion/transitions`: Transisi antar-scene (`TransitionSeries`, `fade()`, `linearTiming`).
     - `@remotion/paths`: Animasi kurva Bézier dan jalur jaringan bergerak.
     - `@remotion/google-fonts`: Memuat tipografi `Plus Jakarta Sans` dan `JetBrains Mono` di `video/src/fonts.ts`.
     - `@remotion/captions`: Pengaturan halaman teks *subtitle* (`createTikTokStyleCaptions`) pada `CleanCaptions.tsx`.
     - **Remotion Agent Skills (`.agents/skills/` & `.claude/skills/`):** Panduan *best practice* Remotion untuk struktur *timeline*, *interactivity*, dan *captions*.
8. **ESLint (`10.15.0`) + TypeScript Compiler (`tsc`)**
   - **Peran:** Memastikan seluruh kode TSX bebas dari *error* tipe maupun aturan Remotion.
   - **Cara Penggunaan:** Dijalankan melalui `npm run lint` (`eslint src && tsc`) di direktori `video/` setiap kali selesai mengubah komponen atau scene.
9. **Git & GitHub**
   - **Peran:** Kontrol versi proyek, penyimpanan progres dari tahap pra-produksi aset hingga konfigurasi skill Remotion.

---

## 3. Tahap-Tahap Pembuatan Video Animasi (Awal hingga Final)

### Tahap 1 — Penentuan Judul, Tema Edukasi, & Konsep Visual
1. Menetapkan topik mata kuliah **Grafika Komputer** yang dekat dengan aktivitas sehari-hari penonton, yaitu keamanan chat di jaringan publik (**End-to-End Encryption / E2EE**).
2. Merumuskan judul ***Behind the Message: Rahasia di Balik Layar Chat*** agar terasa menarik namun tetap edukatif.
3. Menentukan konsep visual: 1 karakter **Host/Pengajar** bergaya *flat-vector* 2D yang memandu penonton bersama animasi *motion graphics* horizontal kiri-ke-kanan (**Perangkat Pengirim Tuan Krabs** di kiri → **Laptop Merah + Penyadap Misterius** & **Server** di tengah → **Perangkat Penerima SpongeBob** di kanan) pada kanvas `1920 × 1080 px`, `60 fps`.

### Tahap 2 — Penulisan Naskah, Storyboard, & Aturan Tata Letak (*Safe Zone*)
1. Menyusun naskah narasi VO (~316 kata) yang membagi materi menjadi alur sebab-akibat yang jelas:
   - **Scene 1:** Hook masalah Wi-Fi kafe & *zoom-out* peta jaringan.
   - **Scene 2:** Konsep *Plaintext* & bahaya pengiriman resep Krabby Patty tanpa enkripsi.
   - **Scene 3:** Proses *Enkripsi* (*text scrambling* menjadi *Ciphertext* + kunci sesi + kapsul).
   - **Scene 4:** Transmisi aman melewati *Laptop Merah & Penyadap Misterius* (gagal baca/error) & *Server* (hanya kurir tanpa kunci).
   - **Scene 5:** Proses *Dekripsi* di perangkat SpongeBob menggunakan kunci pasangan (*reverse scrambling*).
   - **Scene 6:** Rangkuman 4 langkah utama, pesan keamanan, dan kredit tim.
2. Mendefinisikan aturan *safe zone* layar `1920 × 1080 px` di `documentation/01_naskah_storyboard_aset.md` (header atas, area aksi utama `x: 100–1820, y: 130–860`, area *subtitle* bersih di bagian bawah, dan margin aman bawah) serta dokumentasi Word (`documentation/Perencanaan_Proyek_Behind_the_Message_REVISI.docx`).

### Tahap 3 — Produksi Audio *Voice-Over* (*Audio-First*) & Analisis Segmen Bicara
1. Menerapkan prinsip **Audio-First**: rekaman narasi final dibuat menggunakan **ElevenLabs** (`voice_over_full_v2.mp3` / `voice_over_full.mp3`, total narasi `126.75 detik`), lalu dipotong bersih tanpa *re-encode* menjadi 6 berkas (`vo_scene1.mp3` – `vo_scene6.mp3`).
2. Menganalisis timestamp bicara dan jeda pada keenam MP3 tersebut menggunakan **GStreamer** untuk menentukan titik masuk teks *caption* dan animasi di setiap scene.

### Tahap 4 — Pembuatan Karakter Host, Rigging 2D, & Aset Pendukung
1. Merancang karakter Host bergaya *flat-vector* 2D berhoodie biru, lalu memecahnya menjadi 4 bagian anatomis terpisah (`host-body.png`, `host-head.png`, `host-arm-left.png` dengan smartwatch, `host-arm-right.png` 5 jari simetris) beserta 7 *sprite* wajah (`eyes-open`, `eyes-blink`, `eyes-happy`, dan 4 bentuk mulut *lip-sync*).
2. Menyusun `assets/characters/host-rig.json` untuk menyimpan titik pivot sambungan tubuh dan koordinat wajah.
3. Membuat 3 latar *widescreen* (`bg-cafe.png`, `bg-network.png`, `bg-network-danger.png`), 18 file ikon PNG transparan di `assets/icons/` (termasuk avatar Tuan Krabs, SpongeBob, & sosok penyadap misterius), serta BGM *ambient-tech* + 11 SFX, lalu menyinkronkan daftarnya ke `README.md`.

### Tahap 5 — Setup Pipeline Animasi dengan Remotion
*(Catatan: Pada perencanaan awal sempat direncanakan memakai HTML5 Canvas + CapCut secara terpisah, namun pada tahap implementasi seluruh animasi, transisi, audio, lip-sync, dan caption dibangun langsung secara terintegrasi menggunakan **Remotion** di folder `video/`).*
1. Menginstal *project* Remotion 4 (`remotion@4.0.547`, `@remotion/media`, `@remotion/media-utils`, `@remotion/transitions`, `@remotion/paths`, `@remotion/google-fonts`, `@remotion/captions`) di `video/` dan menghubungkan `video/public/assets` ke folder `assets/`.
2. Mengonfigurasi font (`Plus Jakarta Sans` & `JetBrains Mono`) di `video/src/fonts.ts`.

### Tahap 6 — Pembuatan Komponen Reusabel & Implementasi 6 Scene
1. **Komponen Reusabel (`video/src/components/`):**
   - `HostCharacter.tsx`: Merakit rigging Host dari 4 gambar bagian tubuh, menambahkan kedipan mata otomatis, animasi lambaian/gestur lengan, mode *waist-up*, serta *lip-sync* otomatis yang membaca amplitudo vokal audio VO secara *real-time*.
   - `PhoneMockup.tsx`: Menampilkan layar chat Tuan Krabs & SpongeBob dengan animasi ketik (*typewriter*), mode *plaintext*, pengacakan teks (*scrambling*), *reverse scrambling*, *ciphertext*, gembok, dan lencana centang aman.
   - `LaptopHacker.tsx`: Menampilkan animasi radar pemindai, status menyadap, dan efek getar (*shake*) merah `ERROR` ketika enkripsi gagal dibaca.
   - `NetworkPath.tsx` & `ConceptBadge.tsx`: Menggambar jalur kurva Bézier putus-putus, paket data bergerak (`MotionPacket`), ledakan partikel (`ParticleBurst`), dan lencana konsep di bagian atas layar.
2. **Implementasi Scene (`video/src/scenes/` & `video/src/BehindTheMessage.tsx`):**
   - Membangun `Scene1Hook.tsx` hingga `Scene6Outro.tsx` dan menggabungkannya dalam `BehindTheMessage.tsx` menggunakan `<TransitionSeries>` dengan transisi `fade()` berdurasi 15 frame antar-scene, lalu mendaftarkannya di `video/src/Root.tsx`.

### Tahap 7 — Preview di Remotion Studio, Penyempurnaan Visual/Audio, & Pengetatan Pacing
1. Menjalankan **Remotion Studio** (`npx remotion studio --no-open`) pada `http://localhost:3000` untuk meninjau hasil animasi, sinkronisasi suara, dan tata letak secara langsung.
2. **Revisi berdasarkan hasil preview & pemeriksaan frame:**
   - **Caption transparan 1 baris:** Mengganti kotak caption abu-abu lama dengan komponen `video/src/components/CleanCaptions.tsx` berlatar transparan, garis tepi gelap yang kontras, dan menyelaraskan timestamp frasa Scene 4 (*Server cuma kurir penerus paket* & *Karena nggak punya kunci pembukanya*) tepat dengan ritme VO.
   - **Penambahan BGM & 11 SFX:** Menambahkan track musik latar *ambient-tech* pelan (`assets/audio/bgm/bgm-ambient-tech.wav`, loop mulus dengan fade-in/out di `BehindTheMessage.tsx`) serta 11 efek suara UI & transisi di `assets/audio/sfx/` (ketikan keyboard, *whoosh* paket, peringatan penyadapan, *rewind*, *scrambling*, kunci segel/buka, *error buzz*, *server ping*, dan *chime* berhasil).
   - **Perbaikan visual & animasi:** Meluruskan arah serta posisi kunci emas penerima di `Scene5Decrypt.tsx` agar gerigi masuk tepat ke lubang gembok dan berputar 90° di dalam layar; menghaluskan gerakan angkat/turun tangan Host di `Scene1Hook.tsx` dan `Scene6Outro.tsx` dengan `interpolate`; memberi *soft bottom fade* pada mode *waist-up* `HostCharacter.tsx` + garis panggung halus di Scene 6; memindahkan indikator `◀◀ REWIND` Scene 3 ke kanan atas agar tidak menabrak *bubble* chat; menambahkan *squash & stretch* pada *bubble* chat, `RoutingRipple` di Server Scene 4, *fade-out* kapsul saat masuk ke perangkat penerima di akhir Scene 4, serta status awal `● Online` di Scene 1.
   - **Revisi analogi karakter, sosok penyadap misterius, & VO ElevenLabs v2 final 100% sinkron caption:** Mengganti contoh pengirim/penerima menjadi **Tuan Krabs** dan **SpongeBob** dengan isi pesan resep Krabby Patty (`"Nak, resep Krabby Patty: daging segar & saus spesial!"`), menambahkan avatar kartun flat-vector (`avatar-krabs.png`, `avatar-spongebob.png`) serta siluet **penyadap misterius** bertudung gelap (`hacker-mysterious.png`), memperbarui narasi final dari **ElevenLabs** (`voice_over_full_v2.mp3`, dipotong ke `vo_scene1.mp3`–`vo_scene6.mp3`), dan menyelaraskan ulang seluruh *caption* serta *cue* animasi/SFX berdasarkan segmen RMS GStreamer.
   - **Durasi final per scene (tersinkron dengan VO ElevenLabs v2):**
     - `Scene1Hook`: `1080` frame (`18.00s`)
     - `Scene2Plaintext`: `1305` frame (`21.75s`)
     - `Scene3Encrypt`: `1815` frame (`30.25s`)
     - `Scene4Transmit`: `1695` frame (`28.25s`)
     - `Scene5Decrypt`: `1380` frame (`23.00s`)
     - `Scene6Outro`: `1020` frame (`17.00s`)
     - Total akhir komposisi `BehindTheMessage` (dikurangi 5 transisi *fade* × 15 frame): **`8220` frame (`137.00 detik` / `2 menit 17 detik`)**.
3. Memverifikasi kode dengan `npm run lint` (`exit code 0`) serta memeriksa 4 frame sampel sebelum render penuh dari `00:00` hingga `02:17`.

### Tahap 8: Render Video MP4 Final & Verifikasi Output
1. Memastikan Remotion Studio serta seluruh scene siap, lalu menjalankan render penuh dari direktori `video/`:
   ```bash
   npx remotion render BehindTheMessage ../output/BehindTheMessage.mp4
   ```
2. Proses render selesai dengan seluruh `8220/8220` frame ter-encode ke codec `h264`, menghasilkan video final di **`output/BehindTheMessage.mp4`** berukuran **`24.2 MB`** (`1920 × 1080`, `60 fps`, `2 menit 17 detik`).

---

## 4. Panduan Singkat Menjalankan atau Mengedit Ulang Proyek

Jika suatu saat perlu membuka preview atau merender ulang dari direktori `video/`, pastikan Node.js `v22` aktif di `PATH`:

```bash
export PATH="$HOME/.nvm/versions/node/v22.23.5/bin:$PATH"
cd ~/Path/grafika/video

# 1. Cek error TypeScript & ESLint
npm run lint

# 2. Jalankan Remotion Studio untuk preview interaktif
npx remotion studio --no-open

# 3. Render ulang video MP4 penuh
npx remotion render BehindTheMessage ../output/BehindTheMessage.mp4
```

---

## 5. Bahan & Struktur Presentasi PPT (9–10 Slide Sesuai Ketentuan Dosen)

Bagian ini merangkum struktur siap pakai untuk **10 slide presentasi PowerPoint (PPT)** sesuai ketentuan mata kuliah Komputer Grafis (Bu Miftah): desain rapi, bahasa Indonesia baku buatan sendiri (bukan *copy-paste* mentahan AI), transparansi *prompting* & koreksi hasil AI, logo **Polmed & PMAT**, bukti unggahan YouTube/TikTok, dan pemutaran singkat animasi di akhir.

> **Panduan Screenshot Siap Pakai:** Daftar lengkap 27 tangkapan layar yang sudah diberi label prioritas (`1_UTAMA_`, `2_OPSIONAL_`, `3_ARSIP_`) serta catatan kolaborasi *share screen* Discord tersedia di [`03_panduan_screenshot_ppt.md`](03_panduan_screenshot_ppt.md) dan folder [`../Screenshot/`](../Screenshot).

### Slide 1 — Slide Pembuka
* **Judul Animasi:** *Behind the Message: Rahasia di Balik Layar Chat*
* **Subjudul:** Video Animasi Edukasi Komputer Grafis — Cara Kerja *End-to-End Encryption (E2EE)*
* **Identitas Kelompok:** **Kelompok 9**
  1. Brian Decon Christoffel Silaban
  2. Samuel Halasson Lumbantoruan
  3. Leo Sahputra Perangin-angin
* **Catatan Tata Letak Visual:** Pasang **Logo Polmed** dan **Logo PMAT** (PNG transparan) secara proporsional di bagian atas slide agar terlihat rapi dan resmi.

---

### Slide 2 — Latar Belakang
1. **Kebiasaan Berkomunikasi di Jaringan Publik:** Hampir setiap hari masyarakat mengirim pesan pribadi lewat aplikasi chat saat terhubung ke Wi-Fi publik (misalnya di kafe), namun jarang menyadari risiko penyadapan di tengah jaringan.
2. **Kurangnya Pemahaman Cara Kerja E2EE:** Banyak pengguna melihat label *End-to-End Encryption*, tetapi belum memahami perbedaan **Plaintext** dan **Ciphertext**, bagaimana pertukaran kunci bekerja, serta alasan **Server** aplikasi sekalipun tidak dapat membaca isi pesan.
3. **Visualisasi 2D sebagai Media Edukasi Efektif:** Konsep abstrak jaringan dan kriptografi jauh lebih mudah dipahami ketika divisualisasikan melalui karakter Host yang ramah, analogi akrab **Tuan Krabs → SpongeBob (Resep Krabby Patty)**, dan *motion graphics* alur kiri-ke-kanan (*Pengirim → Penyadap Misterius & Server → Penerima*) berdurasi ringkas (`2 menit 17 detik`).

---

### Slide 3 — Uraian Pembagian Tugas

| Anggota | Peran Utama | Rincian Kontribusi |
|---|---|---|
| **Samuel Halasson Lumbantoruan** | Story, Riset, & Scene 1–2 | • Merumuskan alur cerita serta memverifikasi akurasi konsep & istilah *End-to-End Encryption (E2EE)*.<br>• Finalisasi naskah dan pengawasan rekaman *voice-over* (`vo_scene1.mp3` – `vo_scene6.mp3`).<br>• Mengimplementasikan `Scene1Hook.tsx` (kafe & *zoom-out* peta jaringan) dan `Scene2Plaintext.tsx` (simulasi *Plaintext* disadap). |
| **Brian Decon Christoffel Silaban** | Lead Remotion Engine & Scene 3–4 | • Membangun struktur komposisi & *timeline* Remotion (`Root.tsx`, `BehindTheMessage.tsx`).<br>• Merancang komponen animasi & *rigging* 2D Host (`HostCharacter.tsx`, `NetworkPath.tsx`, `PhoneMockup.tsx`, `LaptopHacker.tsx`).<br>• Mengimplementasikan `Scene3Encrypt.tsx` (orbit kunci & *text scrambling*) dan `Scene4Transmit.tsx` (transmisi aman melewati penyadap & server), serta mengeksekusi render MP4 final (`output/BehindTheMessage.mp4`). |
| **Leo Sahputra Perangin-angin** | Aset Visual, Caption, & Scene 5–6 | • Menyiapkan paket aset visual: karakter Host + 7 *sprite* ekspresi wajah, 3 latar belakang `1920 × 1080`, dan 18 file ikon PNG transparan.<br>• Mengimplementasikan `Scene5Decrypt.tsx` (*reverse scrambling* & buka gembok) dan `Scene6Outro.tsx` (rangkuman 4 langkah, perisai, & kredit tim).<br>• Menyelaraskan audio (VO/BGM/SFX) serta *caption* transparan 1 baris (`CleanCaptions.tsx`). |

---

### Slide 4 — Konsep Karakter, Aset 2D, & Alur 6 Scene
* **Karakter Host (*Rigging* 2D):** 4 layer tubuh terpisah (`host-body`, `host-head`, `host-arm-left`, `host-arm-right`) + `host-rig.json` + 7 *sprite* wajah untuk kedipan mata dan *lip-sync* otomatis.
* **Properti & Analogi:** Perangkat **Tuan Krabs** (pengirim), **Laptop Merah & Penyadap Misterius**, **Server**, dan perangkat **SpongeBob** (penerima) dengan pesan rahasia resep Krabby Patty.
* **Alur Ringkas 6 Scene (`2 menit 17 detik` / `8220 frame` @ `60 fps`):** `1. Hook Kafe & Jaringan` → `2. Plaintext Disadap` → `3. Enkripsi & Kapsul` → `4. Transmisi Aman & Server Tanpa Kunci` → `5. Dekripsi di Penerima` → `6. Rangkuman & Pesan Keamanan`.

---

### Slide 5 — Metodologi (Flowchart / Diagram Alir)

```mermaid
flowchart TD
    A["1. Perumusan Konsep & Tema E2EE"] --> B["2. Penulisan Naskah, Storyboard, & Safe Zone 16:9"]
    B --> C["3. Produksi Audio VO (ElevenLabs) & Cek Segmen (GStreamer)"]
    C --> D["4. Pembangunan Karakter Host, Rigging 2D, 18 Ikon, & 3 Latar"]
    D --> E["5. Implementasi 6 Scene, BGM/SFX, Lip-Sync, & CleanCaptions di Remotion"]
    E --> F["6. Preview Remotion Studio, Koreksi Bug/Pacing, & npm run lint"]
    F --> G["7. Render Final MP4 1080p60 (output/BehindTheMessage.mp4)"]
```

---

### Slide 6 — Implementasi Tools & Transparansi Prompting AI
* **Tools Utama:** **Remotion 4** (React + TypeScript), **ElevenLabs** (VO), **GStreamer** (deteksi jeda audio), **ESLint/tsc**, **Git/GitHub**, serta **AI Assistant** (Antigravity & Claude) sebagai pendamping teknis.
* **Lampiran Screenshot Utama (lihat [`03_panduan_screenshot_ppt.md`](03_panduan_screenshot_ppt.md)):**
  * `1_UTAMA_01` (Penetapan format 16:9 & *Safe Zone*), `1_UTAMA_04` (Pemecahan *rigging* 2D + `host-rig.json`), `1_UTAMA_06` (Perencanaan *pipeline* Remotion), dan **`1_UTAMA_08`** (Tampilan penuh *timeline* Remotion Studio `02:17.00`).
* **Catatan Kolaborasi Tim:** Meskipun tangkapan layar *prompting* berasal dari satu sesi percakapan pada satu laptop, seluruh anggota tim ikut mengawasi, berdiskusi, dan mengarahkan keputusan secara langsung melalui ***share screen* di Discord** serta berkolaborasi lewat *commit* **GitHub** (opsional: `2_OPSIONAL_02`).

---

### Slide 7 — Evaluasi & Koreksi Hasil AI (*Mahasiswa sebagai Pilot*)
Menunjukkan bahwa tim tidak menelan mentah hasil AI, melainkan aktif mengkaji ulang dan memperbaiki bug/kekurangan:
1. **Revisi Bahasa VO Kaku (`1_UTAMA_02`):** Mengubah draf kalimat Scene 3–5 yang terlalu kaku seperti buku teks menjadi narasi edukasi yang natural.
2. **Menolak Gaya "Terlalu AI" (`1_UTAMA_03`):** Mengganti gambar hasil generator yang terlalu *glossy* menjadi karakter *flat-vector* 2D editorial (`host-full.svg`).
3. **Koreksi Bug Anatomi Tangan (`1_UTAMA_05`):** Memperbaiki lengan kanan karakter dari 4 jari menjadi 5 jari anatomis yang simetris.
4. **Koreksi Caption & Pacing (`1_UTAMA_07`):** Mengganti *caption* kotak abu-abu 3 baris yang menabrak layar HP menjadi *caption* transparan 1 baris (`CleanCaptions.tsx`) dan memadatkan durasi dari `2:45` menjadi `2:17`.

---

### Slide 8 — Bukti Publikasi (YouTube & TikTok)

| Platform | Tautan Video *(Diisi Setelah Upload)* | Bukti Screenshot *(Tempel di PPT)* |
|---|---|---|
| **YouTube** | `[Masukkan link YouTube video di sini]` | `[Tempel screenshot halaman video YouTube]` |
| **TikTok** | `[Masukkan link TikTok video di sini]` | `[Tempel screenshot halaman video TikTok]` |

* **Sumber Video Unggahan:** `output/BehindTheMessage.mp4` (`1920 × 1080 px`, `60 fps`, durasi `2 menit 17 detik`, `24.2 MB`, codec `h264`, audio `aac 48 kHz`).

---

### Slide 9 — Manfaat & Kesimpulan
* **Tujuan & Manfaat Edukasi:**
  1. Meningkatkan literasi keamanan digital agar penonton memahami pentingnya enkripsi saat mengirim informasi sensitif melalui internet maupun Wi-Fi publik.
  2. Menghilangkan kesalahpahaman bahwa server aplikasi chat dapat seenaknya membaca isi pesan pengguna jika E2EE aktif.
  3. Mendorong kebiasaan baik: memastikan fitur enkripsi pada aplikasi aktif dan selalu menjaga keamanan perangkat pribadi (*end device*), sekaligus melatih pembuatan konten animasi pembelajaran bernilai edukasi tinggi.
* **Ringkasan Alur Pembelajaran (*Key Takeaway*):**  
  **`Plaintext` (pesan asli) → `Enkripsi` (diacak dengan kunci sesi menjadi `Ciphertext`) → `Transmisi Aman` (penyadap gagal membaca & server hanya meneruskan tanpa kunci) → `Dekripsi` (dibuka kunci penerima kembali menjadi `Plaintext`).**

---

### Slide 10 — Pemutaran Singkat Animasi & Penutup
* Menayangkan cuplikan / video utuh [`output/BehindTheMessage.mp4`](../output/BehindTheMessage.mp4) secara *offline* (disiapkan langsung di laptop presentasi) dan menutup presentasi dengan sesi tanya jawab.
