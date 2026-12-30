# Workflow Guide: Step-by-Step PPT Layout Redesign

Panduan langkah kerja operasional untuk menjalankan audit, perancangan ulang (redesign), dan validasi deck PowerPoint menggunakan tool MCP.

---

## Tahap 1: Inspeksi, Konteks & Backup

1. **Amankan File Asli**:
   - Jangan menimpa file target.
   - Buat path salinan kerja, misal `<nama_file>_redesigned.pptx`.
2. **Cek Konteks Proyek**:
   - Periksa apakah ada file panduan gaya lokal (misal `DESIGN.md`, `tokens.json`, atau brand guidelines).
   - Catat palet warna brand, nama font resmi, dan logo yang harus dipertahankan.
3. **Muat Presentasi ke MCP**:
   - Panggil `load_presentation(file_path="...")` -> Simpan `prs_id`.
   - Panggil `get_presentation_info(presentation_id=prs_id)` untuk mengetahui jumlah slide, dimensi, dan layout master.
   - Panggil `extract_text(presentation_id=prs_id)` untuk mencatat seluruh substansi teks mentah asli.

---

## Tahap 2: Audit Visual & Struktural

1. **Jalankan Audit Otomatis (Jika File Fisik Ada)**:
   - Panggil `critique_presentation(file_path="...", critique_type="comprehensive", include_screenshots=True)`.
   - Perhatikan skor overall, critical issues (shape hijau penutup, kontras rendah, font terlalu kecil), dan recommendations.
2. **Inspeksi Manual Tiap Slide**:
   - Panggil `list_slide_content(presentation_id=prs_id, slide_index=i)`.
   - Identifikasi tipe konten: judul, paragraf isi, tabel, gambar, chart, atau shape dekoratif usang.
   - Deteksi masalah desain:
     - Teks padat bertumpuk.
     - Posisi shape saling bertubrukan atau terpotong tepi layar.
     - Kontras warna teks terhadap latar tidak terbaca.
     - Tata letak monoton atau tidak mencerminkan tipe informasi.
3. **Ambil Screenshot Awal (Jika Didukung)**:
   - Panggil `screenshot_slides(file_path="...", output_dir="screenshots_baseline")` untuk referensi visual perbandingan sebelum diedit.

---

## Tahap 3: Perumusan Strategi Redesign

Sebelum mengeksekusi tool modifikasi, tentukan rencana per slide:
- **Tipe Slide**: Cover, Agenda, 3-Card Concept, Comparison, Timeline, Data/Metric, Table, atau Summary.
- **Pesan Inti (Core Takeaway)**: Apa 1 hal yang harus dipahami audiens dalam 3 detik?
- **Restrukturisasi Teks**: Memformat kalimat panjang menjadi *Action Headline* + poin terstruktur tanpa membuang angka, kutipan, atau istilah teknis penting.
- **Grid Layout**: Menentukan koordinat `(left, top, width, height)` dalam satuan inci untuk tiap elemen.

---

## Tahap 4: Eksekusi Redesign via MCP

Pilih pendekatan eksekusi yang paling aman untuk integritas konten:

### Pola A: In-Place Reformatting (Paling Aman untuk Slide Sederhana)
Jika struktur shape sudah cukup baik namun tampilan berantakan:
1. Panggil `format_existing_text` untuk menstandarkan font family, ukuran font sesuai hierarki, warna teks, dan alignment.
2. Atur warna latar slide yang seragam dengan `set_slide_background`.
3. Rapikan tabel menggunakan `style_table_range` atau `style_table_cell`.

### Pola B: Clean Slate Recomposition (Untuk Slide Sangat Berantakan)
Jika slide asli berupa "wall of text" atau shape bertumpuk tak beraturan:
1. Catat seluruh teks asli dari `extract_text`.
2. Kosongkan elemen slide dengan `clear_slide(presentation_id=prs_id, slide_index=i)` (slide tetap ada, shapes dibersihkan).
3. Buat ulang komposisi baru menggunakan grid presisi:
   - Header: `add_text_box(prs_id, slide_index=i, text="Category / Kicker", left=1.0, top=0.6, width=11.3, height=0.3, font_size=12, bold=True, font_color="#0284C7")`
   - Title: `add_text_box(prs_id, slide_index=i, text="Action Title", left=1.0, top=0.9, width=11.3, height=0.6, font_size=24, bold=True, font_color="#0F172A")`
   - Content Cards: Tambahkan kotak kartu berlatar lembut (`fill_color="#F8FAFC"`, `border_color="#E2E8F0"`, `border_width=1`) dengan posisi kolom yang dihitung presisi.
   - Text dalam kartu: Tambahkan teks judul kartu dan bullet points dengan font size terbaca (13–15pt).
4. Gambar / Chart asli: Tambahkan kembali dengan koordinat yang rapi (`add_image` atau `add_chart`).
5. Tabel: Buat ulang menggunakan `create_table_with_data` dengan header styling dan alternating rows.

---

## Tahap 5: Quality Assurance & Verifikasi Visual

1. **Simpan File Hasil**:
   - Panggil `save_presentation(presentation_id=prs_id, file_path="<nama_file>_redesigned.pptx")`.
2. **Cek Integritas Teks**:
   - Panggil `extract_text(presentation_id=prs_id)` pada file hasil.
   - Bandingkan dengan teks asli: pastikan tidak ada data, angka, indikator teknis, atau poin esensial yang hilang atau terdistorsi.
3. **Validasi Visual (Screenshot & Critique)**:
   - Panggil `screenshot_slides(file_path="<path_hasil>")` (pada Windows dengan COM).
   - Jalankan `critique_presentation` untuk memastikan skor meningkat dan tidak ada isu kritis baru.
   - Periksa gambar slide hasil secara visual terhadap:
     - Text clipping / overlapping.
     - Margin tepi slide (apakah ada teks yang keluar batas).
     - Keterbacaan kontras.
4. **Catatan Lingkungan Non-Windows**:
   - Jika fungsi `screenshot_slides` tidak dapat berjalan karena batasan OS / ketiadaan PowerPoint COM, laporkan dengan jujur bahwa validasi visual langsung tidak dapat dilakukan dan verifikasi dilakukan berdasarkan audit struktural data geometri shape.
