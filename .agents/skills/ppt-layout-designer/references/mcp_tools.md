# MCP Tools Reference: `charleslukowski/ppt_mcp`

Panduan teknis inventaris tool, signature, parameter, return value, dan batasan implementasi runtime server `ppt_mcp`.

---

## 1. Status Realita Implementasi MCP

Repository `charleslukowski/ppt_mcp` memiliki dua level kapabilitas:
1. **Server Runtime Aktif (`powerpoint_mcp_server_stable.py`)**:
   Implementasi tool yang terdaftar di MCP server protocol (`handle_list_tools` & `handle_call_tool`).
2. **Eksperimental / Script Standalone (`style_analysis.py`, dll.)**:
   Analisis gaya (`analyze_presentation_style`, `create_style_profile`, `save_style_profile`, `load_style_profile`) dirancang menggunakan `scikit-learn` dan `numpy` sebagai modul python terpisah atau template roadmap, **bukan** tool yang selalu terexpose secara default pada interface MCP standar.

> **Aturan Eksekusi**:
> - Jangan pernah berasumsi tool style/grid/theme lanjutan (`create_layout_grid`, `snap_to_grid`, `apply_style_profile`) langsung ada sebagai RPC tool sebelum memverifikasi daftar tool aktif.
> - Jika tool lanjutan tidak terdaftar di RPC MCP aktif, lakukan perhitungan grid dan hierarki gaya secara deterministik melalui tool primitive (`add_text_box`, `format_existing_text`, `add_table`, `set_slide_background`, dsb.).

---

## 2. Katalog Tool MCP Resmi (`powerpoint_mcp_server_stable.py`)

### A. Lifecycle & Presentation Management

#### `create_presentation`
- **Tujuan**: Membuat presentasi kosong baru.
- **Input**: `{}` (tidak membutuhkan argumen).
- **Output**: String `prs_id` (misal `"ppt_0"`).

#### `load_presentation`
- **Tujuan**: Memuat file presentasi PPTX yang sudah ada ke dalam memori server.
- **Input**:
  - `file_path` (string, required): Path absolut atau relatif ke file `.pptx`. Ekstensi `.pptx` otomatis ditambahkan jika tidak ada.
- **Output**: String `prs_id`.

#### `save_presentation`
- **Tujuan**: Menyimpan presentasi yang aktif di memori ke file disk.
- **Input**:
  - `presentation_id` (string, required): ID presentasi (misal `"ppt_0"`).
  - `file_path` (string, required): Target path file PPTX (relatif/absolut).
- **Output**: Path file yang berhasil disimpan beserta embedded binary resource.

#### `get_presentation_info`
- **Tujuan**: Mendapatkan ringkasan metadata presentasi.
- **Input**:
  - `presentation_id` (string, required)
- **Output**: Jumlah slide, total shapes, ringkasan tipe konten (text boxes, images, charts, other), daftar layout yang tersedia.

#### `extract_text`
- **Tujuan**: Mengekstrak seluruh teks dari setiap slide (termasuk tabel).
- **Input**:
  - `presentation_id` (string, required)
- **Output**: List per-slide berisi `shape_index`, `shape_type`, dan isi `text`.

---

### B. Slide Management

#### `add_slide`
- **Tujuan**: Menambahkan slide baru dengan layout tertentu.
- **Input**:
  - `presentation_id` (string, required)
  - `layout_index` (integer, optional, default: `6` [Blank layout]).
    - Layout standar PPTX: `0`=Title, `1`=Title+Content, `2`=Section Header, `3`=Two Content, `4`=Comparison, `5`=Title Only, `6`=Blank.
- **Output**: `slide_index` (0-based integer).

#### `delete_slide`
- **Tujuan**: Menghapus seluruh slide pada posisi tertentu.
- **Input**:
  - `presentation_id` (string, required)
  - `slide_index` (integer, required, 0-based)
- **Batasan**: Gagal jika slide tersisa <= 1.

#### `clear_slide`
- **Tujuan**: Menghapus seluruh shapes pada slide tanpa menghapus slidenya sendiri.
- **Input**:
  - `presentation_id` (string, required)
  - `slide_index` (integer, required, 0-based)
- **Output**: Konfirmasi jumlah shape yang dihapus.

#### `set_slide_background`
- **Tujuan**: Mengatur warna latar atau gambar latar slide.
- **Input**:
  - `presentation_id` (string, required)
  - `slide_index` (integer, required, 0-based)
  - `background_color` (string, optional): Hex `#RRGGBB`, RGB `"r,g,b"`, atau nama warna (misal `white`, `lightgray`).
  - `background_image` (string, optional): URL gambar atau local file path.
- **Catatan**: Salah satu dari `background_color` atau `background_image` wajib diisi.

---

### C. Shape & Content Inspection

#### `list_slide_content`
- **Tujuan**: Mendapatkan daftar seluruh shape pada slide dengan index dan deskripsi singkat. Wajib dipanggil sebelum melakukan penghapusan atau pemformatan shape.
- **Input**:
  - `presentation_id` (string, required)
  - `slide_index` (integer, required, 0-based)
- **Output**: Objek `{ slide_index, shape_count, shapes: [{ index, type, description }] }`.

#### `delete_shape`
- **Tujuan**: Menghapus satu shape tertentu berdasarkan index.
- **Input**:
  - `presentation_id` (string, required)
  - `slide_index` (integer, required, 0-based)
  - `shape_index` (integer, required, 0-based)

---

### D. Typography & Text Formatting

#### `add_text_box`
- **Tujuan**: Membuat text box baru dengan styling lengkap.
- **Satuan Koordinat**: Inci (`Inches`).
- **Input**:
  - `presentation_id` (string, required)
  - `slide_index` (integer, required)
  - `text` (string, required)
  - `left` (number, default: 1.0)
  - `top` (number, default: 1.0)
  - `width` (number, default: 8.0)
  - `height` (number, default: 1.0)
  - `font_size` (integer, range: 8 - 72, default: 18)
  - `font_name` (string, default: `"Calibri"`)
  - `font_color` (string, optional): `#RRGGBB`, `"r,g,b"`, atau nama warna.
  - `bold` (boolean, default: false)
  - `italic` (boolean, default: false)
  - `underline` (boolean, default: false)
  - `text_alignment` (enum: `["left", "center", "right", "justify"]`, default: `"left"`)
  - `fill_color` (string, optional): Background warna shape.
  - `border_color` (string, optional): Warna border outline.
  - `border_width` (number, default: 0): Ketebalan border dalam point (`Pt`). Nilai 0 = tanpa border.

#### `format_existing_text`
- **Tujuan**: Mengubah format teks pada shape yang sudah ada tanpa menulis ulang posisinya.
- **Input**:
  - `presentation_id` (string, required)
  - `slide_index` (integer, required)
  - `shape_index` (integer, required)
  - `font_size` (integer, optional)
  - `font_name` (string, optional)
  - `font_color` (string, optional)
  - `bold` (boolean, optional)
  - `italic` (boolean, optional)
  - `underline` (boolean, optional)
  - `text_alignment` (enum: `["left", "center", "right", "justify"]`, optional)

---

### E. Media & Charts

#### `add_image`
- **Tujuan**: Menambahkan gambar ke slide dari file lokal atau URL publik.
- **Input**:
  - `presentation_id` (string, required)
  - `slide_index` (integer, required)
  - `image_source` (string, required): Local path atau URL.
  - `left` (number, default: 1.0, inches)
  - `top` (number, default: 1.0, inches)
  - `width` (number, optional, inches)
  - `height` (number, optional, inches)

#### `add_chart`
- **Tujuan**: Menambahkan grafik berbasis data native.
- **Input**:
  - `presentation_id` (string, required)
  - `slide_index` (integer, required)
  - `chart_type` (enum: `["column", "bar", "line", "pie", "area"]`, required)
  - `categories` (array of string, required)
  - `series_data` (object, required): `{ "SeriesName": [val1, val2, ...] }`
  - `left`, `top`, `width`, `height` (numbers in inches, default: 2, 2, 6, 4.5)

---

### F. Table Operations

#### `add_table`
- **Input**: `presentation_id`, `slide_index`, `rows` (1-50), `cols` (1-20), `left`, `top`, `width`, `height`, `header_row` (boolean).
- **Return**: `table_index` (0-based).

#### `set_table_cell`
- **Input**: `presentation_id`, `slide_index`, `table_index`, `row`, `col`, `text`, `font_size`, `font_name`, `font_color`, `bold`, `italic`, `underline`, `text_alignment`.

#### `style_table_cell`
- **Input**: `presentation_id`, `slide_index`, `table_index`, `row`, `col`, `fill_color`, `border_color`, `border_width`, `margin_left`, `margin_right`, `margin_top`, `margin_bottom` (margins in inches).

#### `style_table_range`
- **Input**: `start_row`, `start_col`, `end_row`, `end_col`, plus properti warna/border/margin.

#### `create_table_with_data` (Convenience Method)
- **Tujuan**: Membuat tabel sekaligus mengisi data dan styling header/row dalam 1 panggilan.
- **Input**:
  - `table_data`: List of row lists (`[["A", "B"], ["C", "D"]]`)
  - `headers`: List of header names (opsional)
  - `header_style`: Dict styling (`{"bold": true, "font_size": 14, ...}`)
  - `data_style`: Dict styling data
  - `alternating_rows`: Boolean (menambahkan zebra striping otomatis).

#### `modify_table_structure`
- **Tujuan**: Menambah/menghapus baris/kolom.
- **Input**: `operation` (`"add_row"`, `"remove_row"`, `"add_column"`, `"remove_column"`), `position` (optional), `count` (1-20).

#### `get_table_info`
- **Input**: `table_index`.
- **Output**: Dimensi tabel dan matriks teks sel.

---

### G. Visual Quality & Critique

#### `screenshot_slides`
- **Tujuan**: Menghasilkan gambar screenshot tiap slide resolusi tinggi.
- **Prasyarat**: **Hanya berfungsi di sistem operasi Windows** dengan Microsoft PowerPoint terinstal dan modul `win32com.client`.
- **Input**:
  - `file_path` (string, required): File PPTX fisik yang sudah disimpan.
  - `output_dir` (string, optional)
  - `image_format` (string, default: `"PNG"`)
  - `width` (int, default: 1920)
  - `height` (int, default: 1080)
- **Output**: Array daftar path file gambar hasil export.

#### `critique_presentation`
- **Tujuan**: Audit otomatis kualitas desain, konten, aksesibilitas, dan teknis deck.
- **Input**:
  - `file_path` (string, required): Path PPTX pada disk.
  - `critique_type` (enum: `["design", "content", "accessibility", "technical", "comprehensive"]`, default: `"comprehensive"`)
  - `include_screenshots` (boolean, default: true)
  - `output_dir` (string, optional)
- **Output**: Skor 0-100, daftar `issues` (critical/warning), `strengths`, `recommendations`, dan path screenshot jika tersedia.

---

## 3. Konversi Satuan & Kalkulasi Grid Native

Server menggunakan satuan **Inches** untuk posisi & ukuran shape, dan **Points (Pt)** untuk ukuran font & border.

Ukuran Slide Standar Widescreen (16:9):
- **Lebar Slide**: `13.333` inches (setara 960 pt / 1280 px standar)
- **Tinggi Slide**: `7.5` inches (setara 540 pt / 720 px standar)

Ukuran Slide Standar Normal (4:3):
- **Lebar Slide**: `10.0` inches (720 pt)
- **Tinggi Slide**: `7.5` inches (540 pt)

### Grid Matrix Rekomendasi (Widescreen 13.33" x 7.5")
- **Margin Kiri & Kanan**: `0.80"` s.d. `1.00"`
- **Margin Atas (Header Zone)**: `0.60"` (Title top: `0.60"`, height: `0.80"`)
- **Content Zone Top**: `1.60"`
- **Content Zone Bottom**: `6.80"` (Tinggi efektif content: `5.20"`)
- **2-Column Layout**:
  - Col 1: Left `1.00"`, Width `5.40"`
  - Gutter: `0.53"`
  - Col 2: Left `6.93"`, Width `5.40"`
- **3-Column / 3-Card Layout**:
  - Card Width: `3.50"`
  - Gutter: `0.41"`
  - Card 1: Left `1.00"`
  - Card 2: Left `4.91"`
  - Card 3: Left `8.82"`
  - Height: `4.50"`, Top: `1.80"`
