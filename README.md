# Behind the Message: Rahasia di Balik Layar Chat

Proyek video animasi edukasi **Grafika Komputer** yang ngebahas soal cara kerja **End-to-End Encryption (E2EE)** — kenapa chat pribadi kita bisa tetap aman dan nggak bisa diintip di tengah jalan, padahal lewat Wi-Fi publik dan server aplikasi.

* **Format Video:** Horizontal 16:9 (`1920 × 1080 px`, 60 fps) — pas buat YouTube, presentasi kelas, atau layar proyektor (*widescreen*).
* **Target Durasi:** **2 menit 45 detik (165 detik)**, dibagi jadi 6 *scene* berurutan.
* **Teknologi Rencana:** Animasi 2D di **HTML5 Canvas** (JavaScript) + *finishing* audio & *subtitle* di CapCut.

> 💡 **Catatan Penting buat Tim:**  
> Semua isi di dalam folder proyek ini — mulai dari **desain karakter Host, aset ikon, rekaman *voice-over* (VO), pembagian scene, sampai alur cerita & durasinya** — sifatnya masih **fleksibel dan belum harga mati**. Semuanya masih bisa banget diubah, ditambah, atau dirapikan ulang sesuai **keputusan bersama** kita nanti!

---

## 📁 Isi Folder Proyek Ini

Semua aset dan dokumen proyek disusun langsung di dalam folder [`assets/`](assets) dan [`documentation/`](documentation):

```text
grafika/
├── README.md                                  # File yang lagi kamu baca sekarang
├── documentation/                             # Dokumen naskah, storyboard, & perencanaan
│   ├── 01_naskah_storyboard_aset.md
│   └── Perencanaan_Proyek_Behind_the_Message_REVISI.docx
└── assets/
    ├── audio/
    │   └── vo/                                # Rekaman Voice-Over (dari ElevenLabs)
    │       ├── voice_over_full.mp3
    │       └── vo_scene1.mp3 .. vo_scene6.mp3
    ├── backgrounds/                           # 3 latar widescreen (1920 × 1080 px)
    │   ├── bg-cafe.png
    │   ├── bg-network.png
    │   └── bg-network-danger.png
    ├── characters/                            # Karakter Host (gaya flat-vector 2D)
    │   ├── face/                              # 7 sprite ekspresi wajah (3 mata + 4 mulut)
    │   │   ├── eyes-open.png
    │   │   ├── eyes-blink.png
    │   │   ├── eyes-happy.png
    │   │   ├── mouth-idle.png
    │   │   ├── mouth-talk-small.png
    │   │   ├── mouth-talk-open.png
    │   │   └── mouth-talk-o.png
    │   ├── host-full.png
    │   ├── host-full.svg
    │   ├── host-body.png
    │   ├── host-head.png
    │   ├── host-arm-left.png
    │   ├── host-arm-right.png
    │   └── host-rig.json
    └── icons/                                 # 15 ikon properti animasi (PNG transparan)
        ├── phone-frame.png
        ├── laptop-red.png
        ├── server-rack.png
        ├── lock-closed.png
        ├── lock-open.png
        ├── key-gold.png
        ├── shield-check.png
        ├── wifi-signal.png
        ├── eye-open.png
        ├── capsule-encrypted.png
        ├── warning-error.png
        ├── no-key.png
        ├── check-badge.png
        ├── avatar-alice.png
        └── avatar-bob.png
```

Penjelasan simpel tiap folder:

### 1. `documentation/` (Naskah & Dokumen)
* **`01_naskah_storyboard_aset.md`** — Panduan utama produksi: berisi aturan tata letak layar `1920 × 1080` (*safe zone*), tabel *cue sheet* sinkronisasi VO detik-per-detik, naskah lengkap 6 *scene*, serta daftar aset terbaru.
* **`Perencanaan_Proyek_Behind_the_Message_REVISI.docx`** — Dokumen perencanaan versi Word buat kebutuhan laporan / pengumpulan tugas.

### 2. `assets/backgrounds/` (3 Latar Belakang *Widescreen* `1920 × 1080`)
Kombinasi suasana kafe terang di awal lalu masuk ke dunia jaringan indigo modern:
* **`bg-cafe.png`** — Kafe hangat bernuansa krem cerah (Scene 1 awal saat bahas Wi-Fi kafe).
* **`bg-network.png`** — Latar *"di balik layar"* indigo gelap modern lengkap dengan *dot-grid*, jalur sirkuit tipis, pendaran cahaya di area Host, dan zona bawah bersih untuk *subtitle* (Scene 1 *zoom-out*, Scene 3, 5, 6).
* **`bg-network-danger.png`** — Variasi dengan pendaran merah lembut & radar samar di tengah layar saat penyadapan berlangsung (Scene 2 & Scene 4).

### 3. `assets/characters/` (Karakter Host & Ekspresi Wajah)
Karakter Host dibuat bergaya *flat-vector* 2D modern (bersih ala channel edukasi animasi):
* **`host-full.png` & `host-full.svg`** — Versi karakter utuh (buat *preview*/referensi, plus file `.svg` mentahnya kalau sewaktu-waktu kita mau edit rambut, baju, atau warnanya).
* **4 File Terpisah (*Rigging* 2D)** biar badan Host bisa bergerak hidup di Canvas:
  * **`host-body.png`** — Badan berhoodie biru + celana + *sneakers* (tanpa kepala & lengan).
  * **`host-head.png`** — Kepala **polos** (tanpa mata & mulut, tinggal ditempel *sprite* ekspresi wajah di Canvas).
  * **`host-arm-left.png`** — Lengan kiri dengan telapak terbuka 5 jari anatomis + *smartwatch* (untuk melambai ramah).
  * **`host-arm-right.png`** — Lengan kanan simetris dengan telapak 5 jari yang selaras.
* **`host-rig.json`** — File metadata berisi koordinat titik sambungan (leher, bahu) dan koordinat pemasangan *sprite* mata & mulut (`faceSprites`).
* **`face/` (7 *Sprite* Ekspresi Wajah):**
  * **Mata + Alis + Hidung:** `eyes-open.png` (normal), `eyes-blink.png` (berkedip), `eyes-happy.png` (mata senyum ceria `^ ^`).
  * **Mulut (*Lip-Sync*):** `mouth-idle.png` (senyum diam), `mouth-talk-small.png` (terbuka tipis), `mouth-talk-open.png` (terbuka lebar), `mouth-talk-o.png` (membulat *"o/u"*).

### 4. `assets/icons/` (15 Ikon PNG Transparan)
* **7 Ikon Utama:**
  * **`phone-frame.png`** — Bingkai HP (layarnya transparan, nanti diisi teks chat animasi).
  * **`laptop-red.png`** — Laptop merah si penyadap/hacker di jaringan.
  * **`server-rack.png`** — Server penyedia layanan chat di tengah jalur.
  * **`lock-closed.png` & `lock-open.png`** — Gembok terkunci (enkripsi) & terbuka (dekripsi).
  * **`key-gold.png`** — Kunci emas rahasia milik pengirim/penerima.
  * **`shield-check.png`** — Perisai hijau tanda pesan aman di penutup video.
* **8 Ikon Pendukung Cerita:**
  * **`wifi-signal.png`** — Ikon sinyal Wi-Fi kafe (Scene 1).
  * **`eye-open.png`** — Ikon mata terbuka saat pesan polos berhasil diintip (Scene 2).
  * **`capsule-encrypted.png`** — Kapsul pesan terenkripsi bersegel gembok emas (Scene 3–5).
  * **`warning-error.png`** — Ikon peringatan `ERROR` untuk layar Laptop Merah (Scene 4).
  * **`no-key.png`** — Ikon tidak punya kunci di atas Server (Scene 4).
  * **`check-badge.png`** — Lencana centang hijau aman saat dekripsi selesai (Scene 5).
  * **`avatar-alice.png` & `avatar-bob.png`** — Avatar profil Alice & Bob senada dengan gaya karakter Host untuk header layar HP.

### 5. `assets/audio/vo/` (Audio Voice-Over)
* **`voice_over_full.mp3`** — Rekaman VO utuh dari awal sampai akhir (`2 menit 11 detik`, *44.1 kHz, 128 kbps*).
* **`vo_scene1.mp3` s.d. `vo_scene6.mp3`** — File yang sama tapi udah dipotong bersih per *scene* (tanpa nurunin kualitas audio), biar gampang banget disinkronin sama animasi per *scene* dan tinggal geser-geser pas *editing* di CapCut.

---

## 🎬 Alur Video Animasi yang Diharapkan

Karena formatnya **Horizontal 16:9**, alur ceritanya dibikin mengalir enak dari **kiri ke kanan**:
* **Kiri:** HP Pengirim (**Alice**)
* **Tengah:** **Laptop Merah** (si penyadap) & **Server**
* **Kanan:** HP Penerima (**Bob**)
* **Area Bawah Layar:** Sengaja disisakan bersih khusus buat teks *subtitle* di CapCut, dan si **Host** bakal nongol memandu di tengah atau pojok kiri bawah.

Berikut gambaran jalan ceritanya dari detik `00:00` sampai `02:45`:

1. **Scene 1 — Hook & Masalah (`00:00 – 00:22` | 22 dtk | VO `15.88 dtk`)**  
   Host muncul menyapa penonton dengan santai, lalu kamera *zoom-out* nunjukin HP Alice di kiri, HP Bob di kanan, dan Server + Laptop Merah penyadap dengan radar berkedip di tengah. Di akhir scene muncul judul *"BEHIND THE MESSAGE"* sebagai pembuka.
2. **Scene 2 — Plaintext & Bahaya Tanpa Enkripsi (`00:22 – 00:48` | 26 dtk | VO `20.48 dtk`)**  
   Host nunjuk HP Alice yang lagi ngetik pesan rahasia: *"Kode loker rahasia kita: 4829"* (berlabel **PLAINTEXT**). Saat pesan dikirim polos tanpa pengaman ke kanan, Laptop Merah langsung memindai dan gampang banget nyuri kodenya!
3. **Scene 3 — Proses Enkripsi di HP Pengirim (`00:48 – 01:22` | 34 dtk | VO `28.73 dtk`)**  
   Layar *rewind* balik ke HP Alice. Muncul label **END-TO-END ENCRYPTION** dan kunci emas berputar mengorbit HP. Teks asli tadi diacak (*text scrambling*) jadi kode aneh **Ciphertext** (`#9x!Q7@mP2$vL8*kR4`), lalu langsung dikunci rapat pakai gembok sebelum keluar dari HP.
4. **Scene 4 — Melewati Laptop Merah & Server (`01:22 – 01:56` | 34 dtk | VO `28.29 dtk`)**  
   Kapsul pesan terkunci meluncur lewat jalur melengkung dari kiri ke kanan. Pas melewati Laptop Merah, si penyadap coba nyegat lagi — tapi layarnya cuma nampilin kode acak terus laptopnya bergetar error (`ERROR / UNREADABLE`). Paket lanjut ke Server: lampu Server berkedip buat ngarahin paket ke tujuan, tapi Server juga nggak punya kuncinya jadi nggak bisa ngintip isinya.
5. **Scene 5 — Proses Dekripsi di HP Penerima (`01:56 – 02:25` | 29 dtk | VO `23.95 dtk`)**  
   Paket akhirnya nyampe di HP Bob! Kunci emas milik Bob masuk ke gembok, muter 90°, gembok pun kebuka dengan efek kilau partikel. Kode acak tadi langsung kebongkar balik (*reverse scrambling*) jadi pesan *"Kode loker rahasia kita: 4829"* lagi, lengkap dengan tanda centang hijau aman.
6. **Scene 6 — Penutup & Pesan Edukasi (`02:25 – 02:45` | 20 dtk | VO `14.21 dtk`)**  
   Host balik lagi di tengah atas sambil ngerangkum 4 poin penting lewat 4 kartu yang muncul berjajar horizontal (`Plaintext` → `Enkripsi` → `Aman di Jalur` → `Dekripsi`). Ditutup dengan ikon perisai keamanan yang membesar, kredit nama tim, lalu *fade-out*.

---

## 👥 Pembagian Tim & Status Pengerjaan

| Anggota | Fokus Awal |
|---|---|
| **Brian Decon Christoffel Silaban** | Story, riset istilah E2EE, naskah/VO, & rencana coding `scene1.js` – `scene2.js` |
| **Samuel Halasson Lumbantoruan** | Lead engine (`timeline.js`, `animation.js`, rigging Host, export video) & rencana coding `scene3.js` – `scene4.js` |
| **Leo Sahputra Perangin-angin** | Aset visual, rencana coding `scene5.js` – `scene6.js`, & *finishing* di CapCut (VO, SFX, BGM, *subtitle*) |
| **Claude** *(AI Contributor)* | Bantu revisi naskah/cue sheet, *redesign* karakter Host *flat-vector* & *rigging*, pemotongan audio VO, dan dokumentasi |

*(Pembagian di atas masih bisa disesuaikan lagi bareng-bareng kalau diperlukan.)*

### Progres Sejauh Ini
* [x] **Step 1:** Naskah, storyboard 165 detik (Horizontal 16:9), 3 latar belakang, karakter Host *flat-vector* (+ 4 bagian *rigging* 5 jari & 7 *sprite* ekspresi wajah), 15 ikon properti, dan 6 potongan audio VO final sudah siap di repo.
* [ ] **Step 2:** Bikin kerangka web (`index.html`), *engine* animasi HTML5 Canvas (`1920 × 1080`, 60 fps), dan implementasi `scene1` – `scene6`.
* [ ] **Step 3:** Export video dari Canvas lalu gabungin bareng VO, musik latar, SFX, dan *subtitle* di CapCut.
