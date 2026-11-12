# AGENTS.md — FASIH Questionnaire Designer & Template Tools

Panduan operasional dan referensi otomatis untuk AI Agent (Hermes, Claude Code, Codex, Antigravity) saat mengelola template kuesioner pada monorepo `template-tools`.

---

## 1. Lingkungan Kerja & Arsitektur

- **Root Workspace**: `D:\shared\template-tools` (network share: `\\100.110.78.32\shared\template-tools`)
- **Server QD (Questionnaire Designer)**: `https://fasih-survey.bps.go.id/designer/api/...` (wajib VPN BPS + token SSO)
- **Preview & Assignment**: `https://fasih-sm.bps.go.id`
- **Web Studio Lokal**: Port 5175 (`http://localhost:5175/<templateId>?view=preview`)
- **Autentikasi**: Token diambil dinamis dari `HKCU\Environment\SSO_PEGAWAI_TOKEN`. Jika token kedaluwarsa, jalankan `fasih-sso pegawai` di terminal.

---

## 2. Katalog Template Resmi

| UUID | Nama Survei | Keterangan & Berkas Acuan |
|---|---|---|
| `6397ceef-efc2-462a-9007-6998e341c308` | **SET 2027 – Gladi Bersih (UMK)** | 14 seksi, 919 komponen. Acuan di `src/kuesioner_gbset.xlsx` / `src/UC_SE2026_UMK.pdf` |
| `ca1eaacf-e770-40ea-97ed-c92f46b42af1` | **Gandrung Sewu – Pengunjung** | Multilingual (ID/EN). PDF kuesioner FINAL REV 6 & xlsx rule |
| `7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1` | **Gandrung Sewu – Usaha** | Multilingual (ID/EN) |
| `02253659-12a6-4889-b66a-ac4e9c218d4d` | **Gandrung Sewu – Rumah Tangga** | Indepth RT, `field_definitions.json`, `full_excel_rows.json` |
| `f10c5cd9-40df-4669-bf89-5d24feaabcf4` | **Gandrung Sewu – Indepth Usaha** | `kuesioner_indepth_usaha.pdf`, `metadata_dan_rule_indepth_usaha.xlsx` |

Struktur folder template:
```
templates/<templateId>/
  ├── src/              # Berkas acuan kuesioner (PDF, Excel, Docx)
  ├── template.json     # Develop file resmi komponen & seksi
  ├── validation.json   # Logika validasi / rules kuesioner
  └── backup/           # Backup otomatis sebelum setiap modifikasi/sync
```

---

## 3. Toolkit Sentral (`tools/cli.js`) — Perintah Satset

Gunakan runner CLI di root proyek untuk setiap aksi:

```bash
# 1. Cek kesehatan template lokal vs server (seksi, jumlah rincian, status koneksi)
node tools/cli.js inspect <templateId>

# 2. PULL template terbaru dari server (WAJIB SEBELUM UPDATE — otomatis backup ke backup/)
node tools/cli.js pull <templateId>

# 3. UPDATE GRANULAR 1 ATAU BEBERAPA KOMPONEN (REKOMENDASI UTAMA — sangat cepat ~1 detik)
node tools/cli.js comp <templateId> <dataKey>
node tools/cli.js comp <templateId> <dataKey1>,<dataKey2>,<dataKey3>

# 4. Format ulang label BPS (<span class="q-num">NO</span> - Label) & CSS seksi
node tools/cli.js format <templateId>

# 5. Kunci/pulihkan urutan seksi di server sesuai susunan lokal (0..N-1)
node tools/cli.js reorder <templateId>

# 6. Picu kompilasi server & unduh hasil terkompilasi ke template.json
node tools/cli.js compile <templateId>

# 7. Sinkronkan seluruh komponen, tata seksi & kompilasi dalam 1 perintah
node tools/cli.js sync <templateId>

# 8. Format + Sync + Reorder + Compile sekaligus
node tools/cli.js all <templateId>
```

---

## 4. Tujuh Aturan Wajib Form Engine (Anti-Galat & Satset)

1. **PULL Dulu Sebelum Mengubah**:
   Sebelum menyentuh `template.json`, selalu jalankan `node tools/cli.js pull <templateId>`. Ini menjamin template sinkron dengan tim dan backup otomatis tercipta di `backup/`.
2. **Prioritaskan Granular `comp`**:
   Hindari men-sync ratusan komponen sekaligus jika hanya mengubah beberapa rincian. Gunakan `node tools/cli.js comp <templateId> <dataKey>` atau daftar berkoma `<key1>,<key2>`.
3. **Wajib Sertakan `questionTypeId`**:
   Saat menyimpan komponen via API, properti `questionTypeId: comp.type` wajib disertakan bersama `type: comp.type`. Jika kosong, server compile akan menolak.
4. **Urutan Seksi Bersifat Kanonikal (Immutability)**:
   Backend FASIH (`save-section`) selalu melempar seksi yang disentuh ke urutan paling akhir. Selalu jalankan `node tools/cli.js reorder <templateId>` setelah operasi seksi agar urutan kembali ke 0..N-1 dengan delay minimal 150ms.
5. **Variabel (Tipe 4) Wajib Punya `componentVar`**:
   Komponen `Variable` (`type: 4`) wajib mendeklarasikan array dependensi reaktif `componentVar: ['key1', 'key2']`. Tanpa ini, form engine SolidJS/DAG tidak akan memicu kalkulasi ulang saat input berubah.
6. **Sintaks Roster (Nested, Tipe 2)**:
   - **Di dalam roster (antar-kolom baris sama)**: Gunakan `@$ROW$` (contoh: `getValue('pekerjaan_utama@$ROW$')`).
   - **Dari luar roster**: Gunakan `#` + `index` (contoh: `getValue('nama_art#' + i)`).
   - **Filter roster hilir**: Fungsi filter wajib mengembalikan array of object `[{ label: 'Nama', value: '1' }]`.
   - **Looping**: Gunakan variabel hitungan (misal `let i = 1; i <= count; i++`), jangan bergantung pada array lifecycle.
7. **Standar Multibahasa**:
   Bungkus teks label dengan tag span multibahasa:
   `<span data-id="Bahasa Indonesia" data-en="English Version">`

---

## 5. Kamus Tipe Komponen (`ComponentType`)

| Tipe | Kode | Deskripsi & Selektor DOM |
|---|---|---|
| **Text** | `25` | `#${dataKey} input[type="text"]` (perhatikan `isCapital: true`) |
| **TextArea** | `30` | `#${dataKey} textarea` |
| **Masking** | `24` | `#${dataKey} input[type="text"]` (ikuti `maskingFormat`) |
| **InnerHtml** | `3` | Komponen styling/header seksi (`dataKey: css_<sectionKey>`) |
| **Variable** | `4` | Rumus kalkulasi / IIFE script (`expression` + `componentVar`) |
| **Radio** | `26` | `#${dataKey} [role="radio"]` |
| **Select** | `27` | Trigger `#${dataKey} button` -> portal `[role="listbox"]` -> `[role="option"]` |
| **Checkbox** | `29` | `#${dataKey} [role="checkbox"]` |
| **MultiSelect** | `23` | `#${dataKey} button` popover combobox |
| **SingleCheck / Toggle** | `16` / `17` | Checkbox tunggal atau switch |
| **Number** | `28` | Input angka bulat (ikuti `rangeInput.min/max`) |
| **Decimal** | `38` | Input desimal (ikuti `decimalLength`) |
| **Currency** | `20` | Input mata uang nominal |
| **Date** | `11` | Format `YYYY-MM-DD` |
| **DateTimeLocal** | `12` | Format `YYYY-MM-DDTHH:mm:ss` |
| **Time** | `13` | Format `HH:mm:ss` |
| **GPS** | `33` | `#${dataKey} button:has-text("Ambil Lokasi")` |
| **Signature** | `36` | Canvas tanda tangan |
| **Nested (Roster)** | `2` | Tabel berulang, tombol tambah `#${dataKey} button:has-text("Tambah Baru")` |
| **NestedChild** | `5` | Komponen di dalam baris roster |
| **Section (Blok)** | `1` | Kontainer seksi kuesioner |
