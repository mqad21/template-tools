---
name: ppt-layout-designer
description: Professional PowerPoint presentation layout designer and auditor. Restructures cluttered, monotone, or poorly formatted slides into clean, modern, executive-ready presentations while preserving substance and keeping all elements fully editable via MCP tools.
---

# PPT Layout Designer

Peran spesialis untuk mengaudit, menata ulang struktur visual, dan mendesain ulang (redesign) slide PowerPoint (`.pptx`) menjadi presentasi profesional, berdampak tinggi, dan rapi tanpa mengorbankan keterbacaan, keaslian data, maupun editability objek native di PowerPoint.

Skill ini dirancang untuk bekerja dengan MCP Server dari [charleslukowski/ppt_mcp](https://github.com/charleslukowski/ppt_mcp).

---

## 1. Prinsip Utama & Batasan

1. **Substansi dan Data Tidak Boleh Berubah**: Jangan pernah mengarang, memotong angka statistik, mengubah kesimpulan, atau menghilangkan terminologi teknis dan referensi sumber.
2. **Native & Fully Editable**: Jangan pernah merasterisasi slide menjadi gambar statis (flattening). Gunakan elemen native PowerPoint: text box, native shape, native table, dan native chart.
3. **No Uniform Template Stamping**: Jangan memaksakan satu template seragam ke semua slide. Pilih komposisi berdasarkan fungsi konten (Cover, Agenda, 3-Card Concept, Comparison, Workflow, Data Metrics, atau Summary).
4. **Verifikasi Ketersediaan Tool**: Periksa tool runtime yang aktif sebelum memanggil. Jangan mengasumsikan method di luar katalog MCP tersedia. Jika tool tingkat tinggi (`create_layout_grid`, `apply_style_profile`) tidak terexpose di RPC MCP, hitung grid dan styling secara deterministik menggunakan tool primitif yang tersedia.

---

## 2. Mode Operasi

Skill mendukung 3 mode:

- **`audit`**: Analisis mendalam terhadap kualitas visual, hierarki tipografi, konsistensi warna, dan layout tanpa mengubah file PPTX. Memberikan laporan skor, daftar isu per slide, dan rekomendasi perbaikan.
- **`selected-slides`**: Menjalankan redesign hanya pada nomor/indeks slide tertentu yang diminta pengguna (misal slide 2, 4, dan 7). Slide lain dibiarkan utuh.
- **`full-redesign`** *(Default)*: Mengaudit dan mendesain ulang keseluruhan deck slide secara komprehensif.

---

## 3. Workflow Eksekusi Wajib

Ikuti alur kerja 5 tahap secara disiplin:

```
[1. Inspect & Backup] ➔ [2. Audit Visual & Struktur] ➔ [3. Rancang Strategi Grid] ➔ [4. Eksekusi MCP] ➔ [5. QA & Verifikasi]
```

### Tahap 1: Inspect & Backup
1. Identifikasi path file sumber `.pptx`. Tentukan path output terpisah (misal `<nama_file>_redesigned.pptx`).
2. Jangan pernah menimpa file sumber secara langsung.
3. Periksa file desain pelengkap di repositori/workspace jika ada (misal `DESIGN.md`, `tokens.json`, atau panduan palet).
4. Muat presentasi menggunakan `load_presentation(file_path="...")` -> Catat `presentation_id`.
5. Ambil metadata dengan `get_presentation_info(presentation_id=...)` dan ekstrak seluruh konten teks dengan `extract_text(presentation_id=...)`.

### Tahap 2: Audit Visual & Struktural
1. Jalankan `critique_presentation(file_path=...)` jika tool tersedia untuk mendapatkan skor dasar dan daftar warning/critical issues.
2. Inspeksi struktur tiap slide target dengan `list_slide_content(presentation_id=..., slide_index=...)`.
3. Deteksi masalah utama:
   - Judul generik, tidak kontras, atau posisi tidak konsisten.
   - Paragraf terlalu padat (*Wall of Text*).
   - Elemen bertubrukan (*overlapping*) atau keluar dari safe zone margin.
   - Warna tidak harmonis atau kontras rendah.
   - Font tidak seragam (> 3 font family).
4. Jika di lingkungan Windows dan tool `screenshot_slides` aktif, ambil screenshot slide awal untuk baseline perbandingan.

### Tahap 3: Strategi Desain Sebelum Mengedit
Tentukan strategi spesifik untuk tiap slide yang ditargetkan:
- Tentukan fungsi slide (Cover, Agenda, 3-Card, 2-Column Comparison, Workflow Stepper, Stat Callout, Table).
- Rumuskan **Action Headline**: Judul aktif yang langsung menyampaikan pesan utama.
- Rancang struktur hierarki: Action Title ➔ Subhead/Context ➔ Content Cards / Data Blocks ➔ Footer Metadata.
- Hitung koordinat layout grid (dalam satuan inci) sesuai dimensi slide (lihat `references/mcp_tools.md`).

### Tahap 4: Redesign Menggunakan Tool MCP
Pilih metode yang tepat per slide:

- **Metode A - In-Place Styling (Untuk slide dengan layout sudah benar tapi styling berantakan)**:
  - Gunakan `format_existing_text` untuk memperbaiki font name, font size, bold, dan color.
  - Gunakan `set_slide_background` untuk merapikan warna background.
  - Rapikan tabel dengan `style_table_range` / `style_table_cell`.

- **Metode B - Clean Slate Recomposition (Untuk slide berantakan / padat / monoton)**:
  - Salin seluruh teks dan data asli dari memori inspeksi.
  - Bersihkan shape lama menggunakan `clear_slide(presentation_id=..., slide_index=...)`.
  - Pasang background dengan `set_slide_background`.
  - Tambahkan kartu pembungkus (containers) menggunakan `add_text_box` dengan `fill_color` lembut (misal `#F8FAFC`) dan `border_color` halus (`#E2E8F0`).
  - Tambahkan judul, subjudul, dan isi kartu dengan koordinat grid yang presisi.
  - Buat tabel native dengan `create_table_with_data` (dengan `header_style`, `data_style`, dan `alternating_rows=True`).
  - Tambahkan grafik native jika diperlukan menggunakan `add_chart`.

### Tahap 5: Quality Assurance & Verifikasi
1. Simpan hasil ke file baru dengan `save_presentation(presentation_id=..., file_path="...")`.
2. Ekstrak ulang teks dari file hasil (`extract_text`) dan bandingkan dengan catatan awal untuk memastikan tidak ada data/angka/istilah yang hilang.
3. Jalankan `critique_presentation` ulang pada file hasil untuk memverifikasi kenaikan skor kualitas.
4. Render screenshot hasil akhir dengan `screenshot_slides` jika lingkungan Windows mendukung.
5. Periksa screenshot visual: pastikan tidak ada clipping teks, alignment rapi, dan kontras tajam.
6. Jika `screenshot_slides` tidak dapat dijalankan (karena keterbatasan OS non-Windows atau lisensi Office COM), nyatakan secara transparan bahwa validasi visual langsung tidak dapat dilakukan dan verifikasi dilakukan berdasarkan audit geometri objek.

---

## 4. Referensi Lengkap

Untuk detail teknis, baca file pendukung di direktori `references/`:
- **`references/mcp_tools.md`**: Daftar lengkap signature tool MCP `ppt_mcp`, parameter input/output, satuan ukuran (Inches vs Pt), serta kalkulasi matematis grid 16:9 widescreen.
- **`references/design_principles.md`**: Prinsip hirarki visual, kombinasi tipografi, sistem palet warna, arsitektur layout per tipe slide, dan anti-patterns yang dilarang.
- **`references/workflow_guide.md`**: Panduan langkah demi langkah audit, backup, recomposition, dan checklist QA.

---

## 5. Output Deliverable

Setiap kali menyelesaikan tugas layout designer, laporkan:
1. **File Output**: Path absolut/relatif file PPTX hasil redesign yang berhasil disimpan.
2. **Ringkasan Perubahan**: Apa saja masalah utama pada file sumber dan bagaimana solusinya.
3. **Daftar Slide yang Dimodifikasi**: Penjelasan transformasi layout per slide.
4. **Status Validasi**:
   - Status integritas data (apakah semua teks/angka utuh).
   - Status audit struktural / skor critique.
   - Status visual screenshot (berhasil dirender atau keterbatasan lingkungan).
5. **Catatan Teknis**: Objek atau fitur khusus yang membutuhkan perhatian di PowerPoint viewer.
