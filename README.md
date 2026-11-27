# Behind the Message: Rahasia di Balik Layar Chat

Proyek video animasi edukasi **Grafika Komputer** yang ngebahas soal cara kerja **End-to-End Encryption (E2EE)** — kenapa chat pribadi kita bisa tetap aman dan nggak bisa diintip di tengah jalan, padahal lewat Wi-Fi publik dan server aplikasi.

* **Format Video:** Horizontal 16:9 (`1920 × 1080 px`, 60 fps) — pas buat YouTube, presentasi kelas, atau layar proyektor (*widescreen*).
* **Target Durasi:** **2 menit 45 detik (165 detik)**, dibagi jadi 6 *scene* berurutan.
* **Teknologi Rencana:** Animasi 2D di **HTML5 Canvas** (JavaScript) + *finishing* audio & *subtitle* di CapCut.

> 💡 **Catatan Penting buat Tim:**  
> Semua isi di dalam folder proyek ini — mulai dari **desain karakter Host, aset ikon, rekaman *voice-over* (VO), pembagian scene, sampai alur cerita & durasinya** — sifatnya masih **fleksibel dan belum harga mati**. Semuanya masih bisa banget diubah, ditambah, atau dirapikan ulang sesuai **keputusan bersama** kita nanti!

---

## 📁 Isi Folder Proyek Ini

Semua aset dan dokumen proyek dikumpulin di dalam folder [`behind-the-message/`](behind-the-message):

```text
grafika/
├── README.md                                  # File yang lagi kamu baca sekarang
└── behind-the-message/
    ├── documentation/                         # Dokumen naskah, storyboard, & perencanaan
    │   ├── 01_naskah_storyboard_aset.md
    │   └── Perencanaan_Proyek_Behind_the_Message_REVISI.docx
    └── assets/
        ├── audio/
        │   └── vo/                            # Rekaman Voice-Over (dari ElevenLabs)
        │       ├── voice_over_full.mp3
        │       └── vo_scene1.mp3 .. vo_scene6.mp3
        ├── characters/                        # Karakter Host (gaya flat-vector 2D)
        │   ├── host-full.png
        │   ├── host-full.svg
        │   ├── host-body.png
        │   ├── host-head.png
        │   ├── host-arm-left.png
        │   ├── host-arm-right.png
        │   └── host-rig.json
        └── icons/                             # 7 ikon properti animasi (PNG transparan)
            ├── phone-frame.png
            ├── laptop-red.png
            ├── server-rack.png
            ├── lock-closed.png
            ├── lock-open.png
            ├── key-gold.png
            └── shield-check.png
```

Penjelasan simpel tiap folder:

### 1. `behind-the-message/documentation/` (Naskah & Dokumen)
* **`01_naskah_storyboard_aset.md`** — Panduan utama produksi: berisi aturan tata letak layar `1920 × 1080` (*safe zone*), tabel *cue sheet* sinkronisasi VO detik-per-detik, naskah lengkap 6 *scene*, serta daftar aset.
* **`Perencanaan_Proyek_Behind_the_Message_REVISI.docx`** — Dokumen perencanaan versi Word buat kebutuhan laporan / pengumpulan tugas.

### 2. `behind-the-message/assets/characters/` (Karakter Si Host)
Karakter Host dibuat bergaya *flat-vector* 2D modern (bersih ala channel edukasi animasi) dengan 2 versi:
* **`host-full.png` & `host-full.svg`** — Versi karakter utuh (buat *preview*/referensi, plus file `.svg` mentahnya kalau sewaktu-waktu kita mau edit rambut, baju, atau warnanya).
* **4 File Terpisah (*Rigging* 2D)** biar badan Host bisa bergerak hidup di Canvas:
  * **`host-body.png`** — Badan berhoodie biru + celana + *sneakers* (tanpa kepala & lengan).
  * **`host-head.png`** — Kepala **polos** (tanpa mata & mulut, biar nanti mata bisa berkedip dan mulut bisa gerak ngikutin suara di kode animasi).
  * **`host-arm-left.png`** — Lengan kiri lengkap pakai *smartwatch* & telapak terbuka buat melambai ramah.
  * **`host-arm-right.png`** — Lengan kanan dengan jari telunjuk buat nunjuk ke HP / objek di layar.
* **`host-rig.json`** — File kecil berisi catatan koordinat titik sambungan (leher, bahu, posisi mata, mulut) biar pas dipasang di Canvas nggak meleset.

### 3. `behind-the-message/assets/icons/` (7 Ikon PNG Transparan)
Objek pendukung cerita yang udah siap ditempel di Canvas:
* **`phone-frame.png`** — Bingkai HP (layarnya transparan, nanti diisi teks chat animasi).
* **`laptop-red.png`** — Laptop merah si penyadap/hacker di jaringan.
* **`server-rack.png`** — Server penyedia layanan chat di tengah jalur.
* **`lock-closed.png` & `lock-open.png`** — Gembok terkunci (saat enkripsi) & gembok terbuka (saat dekripsi).
* **`key-gold.png`** — Kunci emas rahasia milik pengirim/penerima.
* **`shield-check.png`** — Perisai hijau tanda pesan aman di penutup video.

### 4. `behind-the-message/assets/audio/vo/` (Audio Voice-Over)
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
* [x] **Step 1:** Naskah, storyboard 165 detik (Horizontal 16:9), desain karakter Host + 4 bagian *rigging*, 7 ikon properti, dan 6 potongan audio VO final sudah siap di repo.
* [ ] **Step 2:** Bikin kerangka web (`index.html`), *engine* animasi HTML5 Canvas (`1920 × 1080`, 60 fps), dan implementasi `scene1` – `scene6`.
* [ ] **Step 3:** Export video dari Canvas lalu gabungin bareng VO, musik latar, SFX, dan *subtitle* di CapCut.
