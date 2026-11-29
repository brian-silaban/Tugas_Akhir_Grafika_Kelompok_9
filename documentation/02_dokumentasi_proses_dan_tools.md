# Dokumentasi Proses Pembuatan & Tools — *Behind the Message*

Dokumentasi ini merangkum keseluruhan alur produksi video animasi edukasi **Grafika Komputer** berjudul ***Behind the Message: Rahasia di Balik Layar Chat***, mulai dari tahap penentuan tema dan konsep hingga render final video `MP4`.

---

## 1. Ringkasan Proyek & Hasil Akhir

| Atribut | Detail |
|---|---|
| **Judul Video** | *Behind the Message: Rahasia di Balik Layar Chat* |
| **Tema Edukasi** | Cara kerja **End-to-End Encryption (E2EE)** pada aplikasi pesan instan |
| **Format & Resolusi** | Horizontal 16:9 (`1920 × 1080 px`), `60 fps` |
| **Durasi Final** | `2 menit 56 detik` (`176.25 detik` / `10575 frame`, dibagi menjadi 6 scene + 5 transisi *fade* 15 frame) |
| **File Output Final** | `output/BehindTheMessage.mp4` (`38.4 MB`, codec `h264`) |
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
3. **Microsoft Edge Neural TTS (`edge-tts`) & ElevenLabs *(Tahap Awal)***
   - **Peran:** Generator narasi suara (*Voice-Over*) berbahasa Indonesia yang santai dan natural.
   - **Cara Penggunaan:** Pada iterasi awal dipakai ElevenLabs, lalu pada iterasi final seluruh naskah 6 scene (~318 kata) di-generate ulang memakai **Microsoft Edge Neural TTS** (`en-US-BrianMultilingualNeural`, tempo `-8%`) dengan ekstraksi timestamp per kata (`WordBoundary`) agar nada bicara santai tidak kaku dan caption cocok 100% kata per kata (`vo_scene1.mp3` s.d. `vo_scene6.mp3` + `voice_over_full.mp3`, total `169.82 detik`).
4. **AI Image Generator**
   - **Peran:** Eksplorasi referensi visual karakter.
   - **Cara Penggunaan:** Digunakan dengan *brief* ilustrasi untuk membentuk referensi visual karakter Host edukasi teknologi yang ramah sebelum dituangkan menjadi aset vektor 2D modular.

### B. Aset Visual, Audio, & Analisis Media
5. **Aset Vektor 2D & Metadata Rigging (`SVG`, `PNG`, `JSON`)**
   - **Peran:** Sumber daya grafis beresolusi tinggi dan modular agar dapat digerakkan secara terprogram.
   - **Cara Penggunaan:**
     - **Latar belakang (`1920 × 1080 px`):** `bg-cafe.png`, `bg-network.png`, dan `bg-network-danger.png`.
     - **Karakter Host (`assets/characters/`):** `host-full.svg`/`.png` sebagai referensi, dipecah menjadi 4 layer *rigging* (`host-body.png`, `host-head.png`, `host-arm-left.png`, `host-arm-right.png`), 7 *sprite* ekspresi wajah di `face/` (3 variasi mata + 4 variasi mulut), serta `host-rig.json` yang menyimpan koordinat sambungan leher, bahu, dan penempatan sprite wajah.
     - **Ikon Properti (`assets/icons/`):** 15 file PNG transparan (bingkai HP, laptop penyadap, server, gembok terbuka/tertutup, kunci emas, perisai keamanan, sinyal Wi-Fi, kapsul terenkripsi, avatar Alice/Bob, dan indikator status).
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
3. Menentukan konsep visual: 1 karakter **Host/Pengajar** bergaya *flat-vector* 2D yang memandu penonton bersama animasi *motion graphics* horizontal kiri-ke-kanan (**HP Pengirim Alice** di kiri → **Laptop Merah Penyadap** & **Server** di tengah → **HP Penerima Bob** di kanan) pada kanvas `1920 × 1080 px`, `60 fps`.

### Tahap 2 — Penulisan Naskah, Storyboard, & Aturan Tata Letak (*Safe Zone*)
1. Menyusun naskah narasi VO (~325 kata) yang membagi materi menjadi alur sebab-akibat yang jelas:
   - **Scene 1:** Hook masalah Wi-Fi kafe & *zoom-out* peta jaringan.
   - **Scene 2:** Konsep *Plaintext* & bahaya pengiriman tanpa enkripsi.
   - **Scene 3:** Proses *Enkripsi* (*text scrambling* menjadi *Ciphertext* + kunci sesi + kapsul).
   - **Scene 4:** Transmisi aman melewati *Laptop Merah* (gagal baca/error) & *Server* (hanya kurir tanpa kunci).
   - **Scene 5:** Proses *Dekripsi* di HP Bob menggunakan kunci pasangan (*reverse scrambling*).
   - **Scene 6:** Rangkuman 4 langkah utama, pesan keamanan, dan kredit tim.
2. Mendefinisikan aturan *safe zone* layar `1920 × 1080 px` di `documentation/01_naskah_storyboard_aset.md` (header atas, area aksi utama `x: 100–1820, y: 130–860`, area *subtitle* bersih di bagian bawah, dan margin aman bawah) serta dokumentasi Word (`documentation/Perencanaan_Proyek_Behind_the_Message_REVISI.docx`).

### Tahap 3 — Produksi Audio *Voice-Over* (*Audio-First*) & Analisis Segmen Bicara
1. Menerapkan prinsip **Audio-First**: rekaman narasi dibuat terlebih dahulu menggunakan **ElevenLabs** (`voice_over_full.mp3`, total narasi `131.55 detik`), lalu dipotong menjadi 6 berkas (`vo_scene1.mp3` – `vo_scene6.mp3`).
2. Menganalisis timestamp bicara dan jeda pada keenam MP3 tersebut menggunakan **GStreamer** untuk menentukan titik masuk teks *caption* dan animasi di setiap scene.

### Tahap 4 — Pembuatan Karakter Host, Rigging 2D, & Aset Pendukung
1. Merancang karakter Host bergaya *flat-vector* 2D berhoodie biru, lalu memecahnya menjadi 4 bagian anatomis terpisah (`host-body.png`, `host-head.png`, `host-arm-left.png` dengan smartwatch, `host-arm-right.png` 5 jari simetris) beserta 7 *sprite* wajah (`eyes-open`, `eyes-blink`, `eyes-happy`, dan 4 bentuk mulut *lip-sync*).
2. Menyusun `assets/characters/host-rig.json` untuk menyimpan titik pivot sambungan tubuh dan koordinat wajah.
3. Membuat 3 latar *widescreen* (`bg-cafe.png`, `bg-network.png`, `bg-network-danger.png`) serta 15 ikon pendukung PNG transparan di `assets/icons/`, lalu menyinkronkan daftarnya ke `README.md`.

### Tahap 5 — Setup Pipeline Animasi dengan Remotion
*(Catatan: Pada perencanaan awal sempat direncanakan memakai HTML5 Canvas + CapCut secara terpisah, namun pada tahap implementasi seluruh animasi, transisi, audio, lip-sync, dan caption dibangun langsung secara terintegrasi menggunakan **Remotion** di folder `video/`).*
1. Menginstal *project* Remotion 4 (`remotion@4.0.547`, `@remotion/media`, `@remotion/media-utils`, `@remotion/transitions`, `@remotion/paths`, `@remotion/google-fonts`, `@remotion/captions`) di `video/` dan menghubungkan `video/public/assets` ke folder `assets/`.
2. Mengonfigurasi font (`Plus Jakarta Sans` & `JetBrains Mono`) di `video/src/fonts.ts`.

### Tahap 6 — Pembuatan Komponen Reusabel & Implementasi 6 Scene
1. **Komponen Reusabel (`video/src/components/`):**
   - `HostCharacter.tsx`: Merakit rigging Host dari 4 gambar bagian tubuh, menambahkan kedipan mata otomatis, animasi lambaian/gestur lengan, mode *waist-up*, serta *lip-sync* otomatis yang membaca amplitudo vokal audio VO secara *real-time*.
   - `PhoneMockup.tsx`: Menampilkan layar chat Alice/Bob dengan animasi ketik (*typewriter*), mode *plaintext*, pengacakan teks (*scrambling*), *reverse scrambling*, *ciphertext*, gembok, dan lencana centang aman.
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
   - **Revisi analogi karakter, sosok penyadap misterius, & VO santai 100% sinkron caption:** Mengganti contoh pengirim/penerima menjadi **Tuan Krabs** dan **SpongeBob** dengan isi pesan resep Krabby Patty (`"Nak, resep Krabby Patty: daging segar & saus spesial!"`), menambahkan avatar kartun flat-vector (`avatar-krabs.png`, `avatar-spongebob.png`) serta siluet **penyadap misterius** bertudung gelap (`hacker-mysterious.png`), memperbarui kalimat pembuka Scene 1 menjadi `"ratusan chat pribadi lewat HP maupun laptop."`, serta mengganti narator VO ke **Microsoft Edge Neural TTS (`en-US-BrianMultilingualNeural`, tempo `-8%`)** yang jauh lebih santai dan tidak kaku dengan sumber tunggal `(tts_phrase, display_caption)` + `WordBoundary` sehingga seluruh *caption* cocok 100% kata per kata dengan suara dan *cue* animasi.
   - **Durasi final per scene (tersinkron dengan VO santai terbaru):**
     - `Scene1Hook`: `1260` frame (`21.00s`)
     - `Scene2Plaintext`: `1680` frame (`28.00s`)
     - `Scene3Encrypt`: `2190` frame (`36.50s`)
     - `Scene4Transmit`: `2370` frame (`39.50s`)
     - `Scene5Decrypt`: `1920` frame (`32.00s`)
     - `Scene6Outro`: `1230` frame (`20.50s`)
     - Total akhir komposisi `BehindTheMessage` (dikurangi 5 transisi *fade* × 15 frame): **`10575` frame (`176.25 detik` / `2 menit 56 detik`)**.
3. Memverifikasi kode dengan `npm run lint` (`exit code 0`) serta meninjau langsung seluruh hasil MP4 dari `00:00` hingga `02:56`.

### Tahap 8: Render Video MP4 Final & Verifikasi Output
1. Memastikan Remotion Studio serta seluruh scene siap, lalu menjalankan render penuh dari direktori `video/`:
   ```bash
   npx remotion render BehindTheMessage ../output/BehindTheMessage.mp4
   ```
2. Proses render selesai dengan seluruh `10575/10575` frame ter-encode ke codec `h264`, menghasilkan video final di **`output/BehindTheMessage.mp4`** berukuran **`38.4 MB`** (`1920 × 1080`, `60 fps`, `2 menit 56 detik`).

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

## 5. Bahan & Struktur Presentasi PPT (6 Slide Wajib)

Bagian ini merangkum konten siap pakai untuk **6 slide presentasi PowerPoint (PPT)** sesuai ketentuan tugas.

### Slide 1 — Slide Pembuka
* **Judul Animasi:** *Behind the Message: Rahasia di Balik Layar Chat*
* **Subjudul:** Video Animasi Edukasi Grafika Komputer — Cara Kerja *End-to-End Encryption (E2EE)*
* **Identitas Kelompok:** **Kelompok 9**
  1. Brian Decon Christoffel Silaban
  2. Samuel Halasson Lumbantoruan
  3. Leo Sahputra Perangin-angin
* **Catatan Tata Letak Visual:** Pasang **logo instansi** (seperti logo **PMAT** / universitas / program studi) di pojok kanan/kiri atas slide agar terlihat formal, rapi, dan proporsional.

---

### Slide 2 — Uraian Pembagian Tugas

| Anggota | Peran Utama | Rincian Kontribusi |
|---|---|---|
| **Samuel Halasson Lumbantoruan** | Story, Riset, & Scene 1–2 | • Merumuskan alur cerita serta memverifikasi akurasi konsep & istilah *End-to-End Encryption (E2EE)*.<br>• Finalisasi naskah dan pengawasan rekaman *voice-over* (`vo_scene1.mp3` – `vo_scene6.mp3`).<br>• Mengimplementasikan `Scene1Hook.tsx` (kafe & *zoom-out* peta jaringan) dan `Scene2Plaintext.tsx` (simulasi *Plaintext* disadap). |
| **Brian Decon Christoffel Silaban** | Lead Remotion Engine & Scene 3–4 | • Membangun struktur komposisi & *timeline* Remotion (`Root.tsx`, `BehindTheMessage.tsx`).<br>• Merancang komponen animasi & *rigging* 2D Host (`HostCharacter.tsx`, `NetworkPath.tsx`, `PhoneMockup.tsx`, `LaptopHacker.tsx`).<br>• Mengimplementasikan `Scene3Encrypt.tsx` (orbit kunci & *text scrambling*) dan `Scene4Transmit.tsx` (transmisi aman melewati penyadap & server), serta mengeksekusi render MP4 final (`output/BehindTheMessage.mp4`). |
| **Leo Sahputra Perangin-angin** | Aset Visual, Caption, & Scene 5–6 | • Menyiapkan paket aset visual: karakter Host + 7 *sprite* ekspresi wajah, 3 latar belakang `1920 × 1080`, dan 15 ikon PNG transparan.<br>• Mengimplementasikan `Scene5Decrypt.tsx` (*reverse scrambling* & buka gembok) dan `Scene6Outro.tsx` (rangkuman 4 langkah, perisai, & kredit tim).<br>• Menyelaraskan audio VO serta *caption* transparan 1 baris (`CleanCaptions.tsx`). |

---

### Slide 3 — Latar Belakang
1. **Kebiasaan Berkomunikasi di Jaringan Publik:** Hampir setiap hari masyarakat mengirim pesan pribadi lewat aplikasi chat saat terhubung ke Wi-Fi publik (misalnya di kafe), namun jarang menyadari risiko penyadapan di tengah jaringan.
2. **Kurangnya Pemahaman Cara Kerja E2EE:** Banyak pengguna melihat label *End-to-End Encryption*, tetapi belum memahami perbedaan **Plaintext** dan **Ciphertext**, bagaimana pertukaran kunci bekerja, serta alasan **Server** aplikasi sekalipun tidak dapat membaca isi pesan.
3. **Visualisasi 2D sebagai Media Edukasi Efektif:** Konsep abstrak jaringan dan kriptografi jauh lebih mudah dipahami ketika divisualisasikan melalui karakter Host yang ramah, analogi akrab **Tuan Krabs -> SpongeBob**, dan *motion graphics* alur kiri-ke-kanan (*Pengirim -> Penyadap Misterius & Server -> Penerima*) berdurasi ringkas (`2 menit 56 detik`).

---

### Slide 4 — Metodologi (Flowchart / Diagram Alir)

```mermaid
flowchart TD
    A["1. Perumusan Konsep & Tema E2EE"] --> B["2. Penulisan Naskah, Storyboard, & Safe Zone"]
    B --> C["3. Produksi Audio VO (ElevenLabs) & Cek Segmen (GStreamer)"]
    C --> D["4. Pembangunan Karakter Host, Rigging 2D, & 15 Ikon + 3 Latar"]
    D --> E["5. Implementasi 6 Scene, Lip-Sync, & CleanCaptions di Remotion"]
    E --> F["6. Preview Remotion Studio, Pengetatan Pacing, & npm run lint"]
    F --> G["7. Render Final MP4 1080p60 (output/BehindTheMessage.mp4)"]
```

**Checklist Lampiran Screenshot saat Menyusun Slide 4 di PPT:**
* [ ] *Screenshot* sesi *prompting* AI (**Antigravity** / **Claude**) saat merancang naskah, *rigging*, dan kode scene.
* [ ] *Screenshot* proses pembuatan audio narasi VO di **ElevenLabs**.
* [ ] *Screenshot* struktur aset karakter modular (`host-rig.json`, 4 layer tubuh, & 7 *sprite* wajah) serta 15 ikon di folder `assets/`.
* [ ] *Screenshot* tampilan *preview timeline* di **Remotion Studio** (`http://localhost:3000`).

---

### Slide 5 — Bukti Publikasi (YouTube & TikTok)

| Platform | Tautan Video *(Diisi Setelah Upload)* | Bukti Screenshot *(Tempel di PPT)* |
|---|---|---|
| **YouTube** | `[Masukkan link YouTube video di sini]` | `[Tempel screenshot halaman video YouTube]` |
| **TikTok** | `[Masukkan link TikTok video di sini]` | `[Tempel screenshot halaman video TikTok]` |

* **Sumber Video Unggahan:** `output/BehindTheMessage.mp4` (`1920 × 1080 px`, `60 fps`, durasi `2 menit 56 detik`, `38.4 MB`, codec `h264`).

---

### Slide 6 — Manfaat & Kesimpulan
* **Tujuan & Manfaat Edukasi:**
  1. Meningkatkan literasi keamanan digital agar penonton memahami pentingnya enkripsi saat mengirim informasi sensitif melalui internet maupun Wi-Fi publik.
  2. Menghilangkan kesalahpahaman bahwa server aplikasi chat dapat seenaknya membaca isi pesan pengguna jika E2EE aktif.
  3. Mendorong kebiasaan baik: memastikan fitur enkripsi pada aplikasi aktif dan selalu menjaga keamanan perangkat pribadi (*end device*).
* **Ringkasan Alur Pembelajaran (*Key Takeaway*):**  
  **`Plaintext` (pesan asli) → `Enkripsi` (diacak dengan kunci sesi menjadi `Ciphertext`) → `Transmisi Aman` (penyadap gagal membaca & server hanya meneruskan tanpa kunci) → `Dekripsi` (dibuka kunci penerima kembali menjadi `Plaintext`).**
