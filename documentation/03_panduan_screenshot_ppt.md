# Panduan Pemilihan & Dokumentasi Screenshot Proses — Presentasi PPT

Dokumen ini disusun sebagai panduan bagi anggota tim yang menyusun **slide presentasi PowerPoint (PPT)** proyek animasi ***Behind the Message: Rahasia di Balik Layar Chat*** (Kelompok 9 — Mata Kuliah Komputer Grafis).

Seluruh **11 file** pilihan di folder [`Screenshot/`](../Screenshot) telah diganti namanya secara deskriptif dan diberi label prioritas agar langsung mudah dibedakan saat dibuka di *file explorer*:
* **`1_UTAMA_`** *(8 file)* — **Prioritas Utama (Wajib dimasukkan ke PPT)**. Merangkum metodologi dari awal hingga final serta membuktikan peran mahasiswa sebagai *pilot* (pengoreksi hasil & bug AI).
* **`2_OPSIONAL_`** *(3 file)* — **Cadangan Opsional**. Boleh ditambahkan jika tata letak slide masih memiliki ruang atau untuk menonjolkan kolaborasi tim via Git.

---

## Catatan Penting Kolaborasi Tim (Untuk Dijelaskan saat Presentasi)

> **Catatan Transparansi Proses:**  
> Meskipun seluruh tangkapan layar *prompting* AI di folder `Screenshot/` diambil dari **satu sesi percakapan utama pada satu perangkat laptop**, pengerjaan proyek ini **tidak dilakukan sendirian**. Sepanjang proses *brainstorming*, perumusan naskah, peninjauan desain karakter, evaluasi hasil animasi, hingga koreksi bug AI, **anggota kelompok lainnya turut memantau, berdiskusi, dan memberikan arahan secara langsung (*real-time*) melalui fitur *share screen* di Discord**.  
>
> Selain pengawasan langsung via Discord, kolaborasi tim juga terdokumentasi secara nyata pada repositori **GitHub** (misalnya *commit* penambahan musik latar BGM, 11 efek suara SFX, perubahan analogi karakter menjadi Tuan Krabs & SpongeBob, dan pembaruan aset/dokumen oleh anggota tim lainnya).

---

## 1. Label `[UTAMA]` — 8 Screenshot Prioritas untuk PPT

Kedelapan gambar ini otomatis tampil paling atas di folder [`Screenshot/`](../Screenshot):

| No | Nama File | Isi Screenshot | Fungsi & Saran Label di Slide PPT |
|---|---|---|---|
| 1 | [`1_UTAMA_01_ubah_rasio_vertikal_ke_horizontal_16x9.png`](../Screenshot/1_UTAMA_01_ubah_rasio_vertikal_ke_horizontal_16x9.png) | Arahan mengubah format video dari vertikal (9:16) menjadi horizontal 16:9 (`1920 × 1080`, `60 fps`) beserta aturan *Safe Zone*. | **Slide Metodologi:** *"Penetapan Format 16:9 & Safe Zone"* |
| 2 | [`1_UTAMA_02_koreksi_bahasa_vo_terlalu_kaku.png`](../Screenshot/1_UTAMA_02_koreksi_bahasa_vo_terlalu_kaku.png) | Mahasiswa mengkritisi bahasa VO Scene 3–5 hasil draf AI yang terlalu kaku seperti buku kuliah lalu meminta perbaikan agar santai & komunikatif. | **Slide Koreksi AI (Pilot #1):** *"Revisi Gaya Bahasa VO yang Terlalu Kaku"* |
| 3 | [`1_UTAMA_03_tolak_desain_terlalu_ai_ke_flat_vector.png`](../Screenshot/1_UTAMA_03_tolak_desain_terlalu_ai_ke_flat_vector.png) | Mahasiswa menolak hasil desain gambar AI yang terlalu *glossy*/terlihat buatan AI dan mengarahkannya ulang menjadi gaya *flat-vector* 2D (`host-full.svg`). | **Slide Koreksi AI (Pilot #2):** *"Menolak Gaya Generik AI → Flat-Vector 2D"* |
| 4 | [`1_UTAMA_04_pecah_rigging_2d_host_dan_host_rig_json.png`](../Screenshot/1_UTAMA_04_pecah_rigging_2d_host_dan_host_rig_json.png) | Pemisahan karakter Host menjadi 4 layer tubuh transparan + metadata koordinat `pivot` & `anchor` di `host-rig.json`. | **Slide Metodologi / Grafika:** *"Pemecahan Rigging 2D & Titik Pivot"* |
| 5 | [`1_UTAMA_05_koreksi_bug_4_jari_menjadi_5_jari_anatomis.png`](../Screenshot/1_UTAMA_05_koreksi_bug_4_jari_menjadi_5_jari_anatomis.png) | Koreksi bug anatomi klasik AI pada lengan kanan karakter yang sebelumnya hanya memiliki 4 jari menjadi 5 jari simetris. | **Slide Koreksi AI (Pilot #3):** *"Perbaikan Bug Anatomi 4 → 5 Jari"* |
| 6 | [`1_UTAMA_06_perencanaan_animasi_berbasis_kode_remotion.png`](../Screenshot/1_UTAMA_06_perencanaan_animasi_berbasis_kode_remotion.png) | Perencanaan 5 fase implementasi animasi prosedural berbasis kode menggunakan **Remotion** (`60 fps`, *lip-sync* otomatis, render 1080p). | **Slide Metodologi / Tools:** *"Perencanaan Pipeline Animasi Remotion"* |
| 7 | [`1_UTAMA_07_koreksi_caption_transparan_1_baris_dan_pacing.png`](../Screenshot/1_UTAMA_07_koreksi_caption_transparan_1_baris_dan_pacing.png) | Tangkapan layar perbaikan *caption* kotak abu-abu 3 baris (terlihat thumbnail error di sudut atas) menjadi *caption* transparan 1 baris (`CleanCaptions.tsx`) + pengetatan jeda antar-scene. | **Slide Koreksi AI (Pilot #4):** *"Revisi Caption Transparan & Pacing"* |
| 8 | [`1_UTAMA_08_tampilan_final_remotion_studio_timeline_02_17.png`](../Screenshot/1_UTAMA_08_tampilan_final_remotion_studio_timeline_02_17.png) | Tampilan penuh **Remotion Studio** final (`1920 × 1080`, `60 fps`, `02:17.00`), memperlihatkan *timeline* 6 scene, track `BGM Ambient Tech`, perangkat Tuan Krabs, Penyadap Misterius, dan *caption* 1 baris final. | **Slide Implementasi (Taruh Besar!):** *"Tampilan Final Timeline Remotion Studio (02:17)"* |

---

## 2. Label `[OPSIONAL]` — 3 Screenshot Cadangan (Jika Ruang Slide Cukup)

| No | Nama File | Isi Screenshot | Kapan Sebaiknya Dipakai |
|---|---|---|---|
| 1 | [`2_OPSIONAL_01_inisiatif_4_sprite_mulut_lip_sync.png`](../Screenshot/2_OPSIONAL_01_inisiatif_4_sprite_mulut_lip_sync.png) | Inisiatif tim menambahkan 4 *sprite* mulut (`idle`, `small`, `open`, `o`) agar animasi *lip-sync* terlihat natural. | Jika ingin menambah detail teknis animasi wajah karakter Host. |
| 2 | [`2_OPSIONAL_02_kolaborasi_git_commit_bgm_sfx_samuel.png`](../Screenshot/2_OPSIONAL_02_kolaborasi_git_commit_bgm_sfx_samuel.png) | Bukti kolaborasi nyata antar-anggota melalui *commit* GitHub oleh Samuel (penambahan BGM, 11 SFX, dan perbaikan visual). | Sangat direkomendasikan bila ingin menonjolkan bukti kerja tim bersama di GitHub selain *share screen* Discord. |
| 3 | [`2_OPSIONAL_03_integrasi_vo_v2_lint_dan_render_final_2_17.png`](../Screenshot/2_OPSIONAL_03_integrasi_vo_v2_lint_dan_render_final_2_17.png) | Tahap akhir integrasi `voice_over_full_v2.mp3`, verifikasi `npm run lint`, inspeksi 4 frame sampel, dan proses render final `8220` frame (`2:17`). | Jika ingin menampilkan bukti tahap *quality check* & render akhir. |

---

## 3. Saran Penempatan Cepat untuk Pembuat PPT

Agar presentasi **9–10 slide** terlihat rapi, profesional, dan memenuhi ketentuan dosen (**Logo Polmed & Logo PMAT**, bahasa baku buatan sendiri, transparansi *prompting* & koreksi AI):

1. **Slide Implementasi & Transparansi Prompting AI (Slide 6):**
   - Pasang `1_UTAMA_01`, `1_UTAMA_04`, dan `1_UTAMA_06` dalam 1 baris atau *grid* rapi, ditambah **`1_UTAMA_08`** (*Remotion Studio*) dalam ukuran besar agar *timeline* & visual `02:17` terbaca jelas di layar proyektor.
   - Sisipkan 1 kotak catatan singkat: *"Seluruh sesi prompting diawasi & didiskusikan bersama secara langsung melalui share screen Discord serta kolaborasi commit GitHub."*
2. **Slide Evaluasi & Koreksi Hasil AI / *Human-in-the-Loop* (Slide 7):**
   - Pasang kolase 4 gambar (`2 × 2`): `1_UTAMA_02` (revisi bahasa VO kaku), `1_UTAMA_03` (tolak gaya generik AI), `1_UTAMA_05` (perbaikan bug 4→5 jari), dan `1_UTAMA_07` (revisi *caption* transparan 1 baris & *pacing*).
   - Tambahkan label keterangan singkat 1 baris di bawah tiap gambar dengan bahasa Indonesia baku.
3. **Jika ingin menambah 1 poin bukti kerja tim:**
   - Tambahkan `2_OPSIONAL_02` (bukti *commit* GitHub Samuel) pada slide Pembagian Tugas atau Implementasi.
