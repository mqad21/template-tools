---
name: fasih-designer
description: Kelola dan otomasi kuesioner template FASIH Form Engine BPS.
---

# FASIH Questionnaire Designer & Engineer Skill

Panduan operasional dan referensi otomatis untuk peran **AI Expert Questionnaire Engineer** pada sistem perancangan kuesioner (**FASIH Questionnaire Designer / Form Engine**).

---

## 1. Standar Struktur Direktori Template & Katalog Resmi

Setiap kuesioner template FASIH dikelola dalam direktori berbasis **ID Template (UUID)** di dalam folder induk `templates/`:

```
templates/
└── <templateId>/
    ├── src/                  # Berkas acuan kuesioner (PDF, XLSX/Excel, Word, spesifikasi)
    │   └── kuesioner_gbset.xlsx
    ├── template.json         # File develop resmi dari form engine FASIH
    ├── validation.json       # Berkas aturan validasi kuesioner (opsional)
    └── backup/               # Backup otomatis sebelum setiap modifikasi/sinkronisasi
```

### Katalog Template yang Sering Dikelola:
- **`6397ceef-efc2-462a-9007-6998e341c308`** : Survei Ekonomi Terintegrasi 2027 – **GLADI BERSIH (UMK)** (`src/kuesioner_gbset.xlsx`)
- **`ca1eaacf-e770-40ea-97ed-c92f46b42af1`** : Gandrung Sewu – **Survei Pengunjung** (Multilingual ID/EN, PDF FINAL REV 6)
- **`7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1`** : Gandrung Sewu – **Survei Usaha** (Multilingual ID/EN)
- **`02253659-12a6-4889-b66a-ac4e9c218d4d`** : Gandrung Sewu – **Survei Rumah Tangga** (Indepth RT, field_definitions.json)
- **`f10c5cd9-40df-4669-bf89-5d24feaabcf4`** : Gandrung Sewu – **Indepth Usaha** (kuesioner_indepth_usaha.pdf)

---

## 2. Alat Otomatis Reusable (General CLI Tools)

Semua perkakas otomatis dikelompokkan dalam direktori `tools/` dan bersifat **generik** (dapat digunakan untuk template ID apa pun tanpa hardcoding):

```bash
# 1. Inisialisasi template baru (buat folder standar & unduh template resmi dari server)
node tools/cli.js init <templateId>

# 2. Unduh develop file terbaru dari server sebelum melakukan modifikasi lokal (WAJIB SEBELUM UPDATE)
node tools/cli.js pull <templateId>

# 3. Format ulang label pertanyaan (<span class="q-num">NO</span> - LABEL) & injeksi CSS seksi
node tools/cli.js format <templateId>

# 4. Sinkronkan seluruh komponen ke server FASIH, kompilasi, & unduh hasil terkompilasi
node tools/cli.js sync <templateId>

# 5. Picu proses kompilasi di server FASIH & unduh develop file resmi
node tools/cli.js compile <templateId>

# 6. Update granular per komponen (bisa koma: k1,k2,k3) langsung save & compile instan (REKOMENDASI UTAMA SATSET)
node tools/cli.js comp <templateId> <dataKey>
node tools/cli.js comp <templateId> <dataKey1>,<dataKey2>,<dataKey3>

# 7. Tata ulang urutan seksi di server FASIH sesuai susunan lokal
node tools/cli.js reorder <templateId>

# 8. Inspeksi seksi, total komponen, status CSS, dan berkas kuesioner di src/
node tools/cli.js inspect <templateId>

# 9. Format + Sinkronisasi + Kompilasi dalam 1 perintah sekaligus
node tools/cli.js all <templateId>
```

> **Akses dari Skill / Global**:
> - Skrip di `.agents/skills/fasih-designer/scripts/cli.js` otomatis meneruskan perintah ke `tools/cli.js`.
> - Jalankan via skill runner:
>   `node .agents/skills/fasih-designer/scripts/cli.js <command> <templateId>`

---

## 3. Modul Tools & Arsitektur (`tools/`)

- [tools/cli.js](./tools/cli.js): Runner antarmuka CLI terpadu.
- [tools/core/api.js](./tools/core/api.js): Klien REST API FASIH, resolusi path template cerdas, manajemen autentikasi Bearer token `.env`.
- [tools/core/format_labels.js](./tools/core/format_labels.js): Engine pemformat label (`.q-num` monospace, tanda `-`, no-`<b>`) & injektor CSS seksi.
- [tools/core/sync_engine.js](./tools/core/sync_engine.js): Engine sinkronisasi dinamis per seksi, pemetaan UUID seksi dan komponen, pencegah error *"Template not exists"*, kompilasi server, dan unduhan file resmi.
- [tools/core/inspect_engine.js](./tools/core/inspect_engine.js): Pemeriksa struktur template lokal dan status seksi di server.
- [tools/archive/](./tools/archive/): Arsip skrip ad-hoc lama.

---

## 4. Standar Formatting Label & CSS Komponen

### A. Format Label Pertanyaan
- **Pertanyaan bernomor**:
  ```html
  <span class="q-num">101</span> - Provinsi
  <span class="q-num">108.a</span> - Nama usaha/perusahaan
  ```
  - **Nomor**: `<span class="q-num">`, font monospace, font-size `0.875em`, normal weight `font-weight: 400`, `opacity: 0.85`.
  - **Pemisah**: Tanda hubung ` - `.
  - **Teks Pertanyaan**: Teks biasa **tanpa tag `<b>`**.
- **Pertanyaan tanpa nomor**: Teks biasa bersih tanpa nomor dan tanpa tag `<b>`.

### B. Komponen CSS Section (InnerHtml - Tipe 3)
Setiap seksi memiliki satu komponen `InnerHtml` di posisi baris pertama (`dataKey: css_${sec.dataKey}`):
```html
<style class="q-css">
.q-num { font-family: monospace; font-size: 0.875em; font-weight: 400; opacity: 0.85; }
div:has(> style.q-css) { display: none !important; }
.q-group-divider {
  display: block; width: 100%; margin: 1.75rem 0 0.85rem 0; padding: 0.85rem 1.15rem;
  background: linear-gradient(135deg, #f0fdfa 0%, #f8fafc 100%);
  border: 1px solid #ccfbf1; border-left: 5px solid #0f766e; border-radius: 8px; box-sizing: border-box;
  box-shadow: 0 2px 4px rgba(15,118,110,0.06); position: relative;
}
.q-group-divider .q-group-title {
  display: flex; align-items: center; gap: 0.5rem; font-weight: 700; font-size: 0.95rem; color: #0f766e; letter-spacing: 0.015em;
}
.q-group-divider .q-group-title .q-num {
  background: #ccfbf1; color: #115e59; padding: 2px 6px; border-radius: 4px; font-size: 0.85em; font-weight: 600;
}
.q-group-divider .q-group-desc {
  font-size: 0.825rem; font-weight: 400; color: #475569; margin-top: 0.35rem; line-height: 1.45;
}
</style>
```

### C. Standar Label Multibahasa (ID / EN)
Bungkus teks pertanyaan/pilihan dengan tag span multibahasa standar FASIH:
```html
<span data-id="Label Bahasa Indonesia" data-en="English Label">
```
Contoh dengan nomor:
```html
<span class="q-num">101</span> - <span data-id="Provinsi" data-en="Province">
```

---

## 5. Kamus Tipe Komponen FASIH (`ComponentType`)

- **Teks & Area**: `Text`: 25, `TextArea`: 30, `Masking`: 24, `InnerHtml`: 3
- **Variabel & Kalkulasi**: `Variable`: 4 (wajib simpan `expression` dan dependensi reaktif `componentVar`)
- **Pilihan**: `Radio`: 26, `Select`: 27, `Checkbox`: 29, `MultiSelect`: 23, `SingleCheck`: 16, `Toggle`: 17
- **Angka & Finansial**: `Number`: 28, `Decimal`: 38, `Currency`: 20, `RangeSlider`: 18
- **Tanggal & Waktu**: `Date`: 11, `DateTimeLocal`: 12, `Time`: 13, `Month`: 14, `Week`: 15, `Now`: 35
- **Media & Geo**: `Photo`: 32, `Signature`: 36, `Gps`: 33, `Url`: 19, `Email`: 31
- **Tabel & Struktur**: `Nested`: 2, `NestedChild`: 5, `Section` (Blok): 1, `Group`: 10

---

## 6. Pola Roster Filtering & Cross-Row Value Resolution (`#<row.value>`)

Ketika melakukan filter baris dari tabel roster (`Nested`, tipe 2) untuk dijadikan sumber roster baru (`sourceQuestion`) di seksi lain:

1. **Struktur Data Roster**:
   - `getValue('<nestedDataKey>')` mengembalikan array of row objects: `[{ label: '...', value: '...' }]`.
   - `row.value` adalah identifier unik baris dalam roster.

2. **Akses Nilai Kolom Per Baris dari Luar Roster**:
   - Gunakan sintaks pagar (`#`):
     `getValue('<columnDataKey>#' + i)` atau `getValue('<columnDataKey>#' + row.value)`
   - Contoh: `getValue('keterlibatan_gandrung#' + i)`
   - **Metode Looping Terbaik**: Gunakan variabel count angka (misal `jumlah_art_roster`), lalu loop dari `let i = 1; i <= count; i++` dan panggil `getValue('<column>#' + i)`. Jauh lebih stabil dibanding bergantung pada lifecycle array roster.
   - Scoping:
     - **Di dalam roster (antar kolom di baris yang sama)**: Gunakan `@$ROW$` (contoh: `getValue('pekerjaan_utama@$ROW$')`).
     - **Dari luar roster (filter, variabel kalkulasi, ringkasan)**: Gunakan `#` + `i` (contoh: `getValue('keterlibatan_gandrung#' + i)`).

3. **Format Return Array Object `{ label, value }`**:
   - Komponen roster hilir (`sourceQuestion: '<filterKey>'`) membutuhkan array of objects dengan format `{ label, value }`.
   - `label`: Nama yang akan tampil pada label/header baris (ambil dari `nama_art#` + `i`).
   - `value`: Indeks string (`String(i)`) sebagai ID baris.

4. **Wajib Daftarkan Reaktivitas di `componentVar`**:
   - Variabel filter (`type: 4`) HARUS mendaftarkan:
     `componentVar: ['<countVarKey>', '<columnDataKey>', '<namaDataKey>']`
     (misal: `jumlah_art_roster,keterlibatan_gandrung,nama_art`).
   - Tanpa ini, form engine tidak akan mere-evaluasi filter ketika user mengubah pilihan radio atau mengetik nama di dalam baris roster.

5. **Standar Formatting Script/Expression**:
   - Tulis expression dalam format IIFE rapi dan ter-indentasi:
     ```javascript
     (() => {
       const count = Number(getValue('jumlah_art_roster') || 0);
       if (count < 1) return [];

       const result = [];
       for (let i = 1; i <= count; i++) {
         const raw = getValue('keterlibatan_gandrung#' + i);
         const val = Array.isArray(raw)
           ? (raw[0]?.value ?? raw[0])
           : (raw && typeof raw === 'object' ? (raw.value ?? raw.label) : raw);
         const kode = String(val ?? '').trim();

         if (kode === '1' || kode === '2') {
           const rawNama = getValue('nama_art#' + i);
           const nama = typeof rawNama === 'string' ? rawNama.trim() : '';
           result.push({
             label: nama || ('ART ' + i),
             value: String(i)
           });
         }
       }
       return result;
     })()
     ```

---

## 7. Logika Moda & Reaktivitas DAG Form Engine (`getValue('mode')` via Variable Komponen)

Ketika mengatur *enabling condition* dan *read-only condition* berdasarkan moda pendataan (CAPI vs CAWI/PAPI):

1. **Mengapa `getConfig()?.mode` Langsung di `enableCondition` Gagal Reaktif**:
   - Directed Acyclic Graph (DAG) di Fasih Form (`graphEnablingComponent`) mengekstrak dependensi reaktif hanya dari pemanggilan `getValue(...)` atau deklarasi `componentEnable`.
   - Menulis `getConfig()?.mode == 'CAPI'` secara langsung menghasilkan dependensi kosong (`dependencies: []`), sehingga engine tidak menghubungkan edge graf dan gagal memicu evaluasi ulang reaktif saat konfigurasi berganti.

2. **Solusi Standar: Komponen Variable Jembatan (`mode`)**:
   - Buat satu komponen **Variable (Tipe 4)** bernama `mode`:
     ```json
     {
       "label": "Mode",
       "type": 4,
       "dataKey": "mode",
       "required": false,
       "expression": "(() => {\n  return (typeof getConfig === 'function' ? getConfig()?.mode : null) || 'CAPI';\n})()",
       "render": false,
       "renderType": 1
     }
     ```
   - Letakkan di seksi awal (misal `blok_kunjungan`). Pada startup, engine otomatis mengeksekusi `runVariable('mode')` dan menyimpan nilainya ke store jawaban.

3. **Enabling Condition Seksi via `getValue('mode')`**:
   - Hubungkan seksi menggunakan `getValue('mode')` dan cantumkan `componentEnable: ["mode"]`:
     - **Khusus Moda Non-CAPI (Blok I s.d. XII Substantif Sembunyi di CAPI)**:
       `enableCondition: "getValue('mode') != 'CAPI'"`
       `componentEnable: ["mode"]`
     - **Semua Moda (Blok Kunjungan & Blok XIII Keterangan Responden)**:
       Tanpa `enableCondition` pada level seksi (selalu aktif dan tampil di navigasi semua moda).
   - Saat nilai mode berubah di konfigurasi engine preview, DAG otomatis mengevaluasi ulang `runEnabling` untuk seluruh seksi yang terhubung ke `mode`.

4. **Aturan `readOnlyCondition`: Terapkan di Komponen Input, Bukan di Seksi**:
   - **Pitfall**: Menerapkan `readOnlyCondition` pada seksi (`type: 1`) tidak mematikan input komponen di dalamnya secara andal.
   - **Solusi**: Biarkan seksi tetap normal (tanpa `readOnlyCondition`), lalu sematkan `readOnlyCondition: "getValue('mode') != 'CAPI'"` dan `componentReadOnly: ["mode"]` langsung pada setiap **komponen input** (`type: 25, 26, 30, 33, 35`, dll.) di dalam seksi tersebut.
   - Hasil: Pada moda selain CAPI (misal CAWI/PAPI), seksi tetap tampil utuh namun seluruh kotak isian/input otomatis terkunci (*disabled/read-only*).

5. **Pola Alur Kunjungan Bertahap (Sequential Visit Lifecycle)**:
   - **Kunci Otomatis Waktu Mulai (Once Clicked, Becomes Read-Only)**:
     Untuk mencegah manipulasi waktu pencacahan setelah tombol waktu mulai ditekan:
     `readOnlyCondition: "getValue('mode') != 'CAPI' || !!getValue('kunjungan1_mulai')"`
     `componentReadOnly: ["mode", "kunjungan1_mulai"]`
   - **Unlocking Pertanyaan Berdasarkan Waktu Mulai**:
     Waktu Selesai dan Catatan Kunjungan 1 hanya muncul setelah Waktu Mulai 1 terisi:
     `enableCondition: "!!getValue('kunjungan1_mulai')"`
     `componentEnable: ["kunjungan1_mulai"]`
     Pertanyaan lanjutan (geotagging, keberadaan usaha, rincian responden Blok XIII) di CAPI hanya bisa diisi setelah wawancara dimulai:
     `enableCondition: "getValue('mode') != 'CAPI' || !!getValue('kunjungan1_mulai')"`
     `componentEnable: ["mode", "kunjungan1_mulai"]`
   - **Rangkaian Kunjungan Berikutnya (Kunjungan 2 dan 3)**:
     - Kunjungan 2 hanya terbuka jika Kunjungan 1 sudah selesai:
       `enableCondition: "!!getValue('kunjungan1_selesai')"` (`componentEnable: ["kunjungan1_selesai"]`).
     - Waktu selesai kunjungan 2 hanya terbuka jika waktu mulai 2 terisi:
       `enableCondition: "!!getValue('kunjungan2_mulai')"` (`componentEnable: ["kunjungan2_mulai"]`).
     - Kunjungan 3 hanya terbuka jika Kunjungan 2 sudah selesai:
       `enableCondition: "!!getValue('kunjungan2_selesai')"` (`componentEnable: ["kunjungan2_selesai"]`).

---

## 8. Protokol Sinkronisasi Server FASIH & Aturan Wajib Kompilasi

> **ATURAN WAJIB 1 (MANDATORY COMPILE BEFORE PULL & MANDATORY PULL BEFORE EDIT)**:  
> **1. Tarik Data Terbaru Sebelum Modifikasi**: Sebelum melakukan update atau modifikasi pada template lokal, WAJIB menarik data terbaru dari server terlebih dahulu (`node tools/cli.js pull <templateId>`) agar tidak menimpa perubahan tim lain.  
> **2. Compile First jika Develop File Return 500**: `GET /designer/api/template/develop/file/${templateId}` akan mengembalikan **HTTP 500 (Internal Server Error)** jika status kompilasi server template belum siap/stale. Panggil `GET /designer/api/template/compile-template/${templateId}` terlebih dahulu sebelum mengunduh `develop/file`.

> **PENGINGAT KONEKSI VPN BPS & TOKEN REFRESH (`fasih-sso pegawai`)**:  
> - Jika request API FASIH dialihkan (302 Redirect) ke `https://fasih.bps.go.id/` atau gagal resolusi DNS, periksa koneksi VPN BPS terlebih dahulu.
> - **Alur Refresh Token**: Jalankan perintah `fasih-sso pegawai` di terminal. Perintah ini membuka browser untuk login Keycloak SSO pegawai BPS dan menyimpan token ke User Environment Variable `SSO_PEGAWAI_TOKEN`.
> - **Pitfall Prioritas Token `.env`**: Skrip `tools/core/api.js` membaca file `.env` sebelum user environment variable Windows. Jika `.env` masih menyimpan token lama/kedaluwarsa, token tersebut akan menimpa token baru. Selalu sinkronkan nilai `BEARER_TOKEN` / `SSO_PEGAWAI_TOKEN` di `.env` lokal setelah menjalankan `fasih-sso pegawai`.
> - **DNS Intranet BPS**: Domain `sso.bps.go.id` pada jaringan VPN internal BPS di-resolve oleh DNS `10.10.11.11` / `10.10.11.12` ke IP internal `10.0.11.120`. Jika me-resolve via DNS publik, request akan diarahkan ke Cloudflare / Perimeter WAF (`104.18.29.24`) yang dapat menolak request CLI non-browser.

> **ATURAN WAJIB 2 (MANDATORY COMPILE AFTER UPDATE - GRANULAR PREFERRED & QUESTIONTYPEID REQUIREMENT)**:  
> **1. Granular Update**: Gunakan alur per-komponen saat memperbaiki rincian (`node tools/cli.js comp <templateId> <dataKey>`). Setiap perbaikan 1 atau beberapa rincian langsung disimpan ke server dan dipicu kompilasi server seketika. Alur ini jauh lebih cepat, stabil, tidak membebani transaksi server dengan ratusan pertanyaan sekaligus, dan langsung memperbarui develop file lokal.  
> **2. Wajib Sertakan `questionTypeId` pada Payload `save-question`**: Backend FASIH (`POST /designer/api/component/save-question`) mewajibkan properti `questionTypeId: comp.type` di samping `type: comp.type`. Jika `questionTypeId` kosong/null, server compile akan gagal dengan galat: `"Terdapat komponen dengan QuestionTypeId kosong."`.  
> **3. Targeted Sync untuk Template Besar**: Untuk template besar (>500 pertanyaan), hindari full sync seluruh komponen jika hanya mengubah metadata seksi atau beberapa rincian (akan terkena timeout transaksi). Eksekusi targeted sync: perbarui metadata seksi via `saveSection`, simpan komponen target, lakukan penataan urutan seksi via `moveSectionPosition`, lalu picu `compileTemplate`.

> **ATURAN WAJIB 3 (SECTION ORDERING IMMUTABILITY & AUTO-REPAIR)**:  
> **Urutan seksi adalah kanonikal dan TIDAK BOLEH BERUBAH saat simpan komponen, perbaikan label, maupun edit metadata seksi.**  
> - Backend FASIH (`POST /designer/api/section/save-section`) selalu memindahkan seksi yang disentuh ke posisi paling akhir (`position = N`).
> - **Setiap modifikasi apa pun yang menyentuh seksi WAJIB mempertahankan urutan asli.**
> - Skrip sinkronisasi atau runner CLI harus selalu mengeksekusi loop penataan urutan seksi (`POST /designer/api/section/move-section-position`) dari `0` s.d. `N-1` dengan delay minimal 150ms per panggilan agar commit transaksi database server konsisten.
> - Jika urutan seksi di server bergeser dari urutan instrumen lokal, eksekusi pemulihan instan:  
>   `node tools/cli.js reorder <templateId>` lalu `node tools/cli.js compile <templateId>`.

Alur otomatis yang dijalankan oleh `node tools/cli.js sync <templateId>`:
1. Baca `BEARER_TOKEN` dari `.env`.
2. Resolusi metadata seksi resmi via `GET /designer/api/section/list-section-by-template/${templateId}`.
3. Ambil daftar komponen tiap seksi via `GET /designer/api/component/list-component-by-section/${secId}` untuk memetakan `id` komponen lama.
4. Kirim payload komponen via `POST /designer/api/component/save-question`.
5. Sinkronkan urutan seksi di server via `POST /designer/api/section/move-section-position` dari posisi 0 s.d. N-1.
6. Picu server compile via `GET /designer/api/template/compile-template/${templateId}`.
7. Unduh develop file resmi via `GET /designer/api/template/develop/file/${templateId}` dan simpan ke `<templateId>/template.json`.

---

## 9. Template Tools Studio (`apps/web` di Port 5175) & Alur Kerja Local-First

Template Tools web studio di port 5175 mengimplementasikan alur *local-first*:
1. **Prioritas File Disk Workspace (`/api/local-template/:id`)**:
   - `useStore.ts` selalu memuat file template lokal dari `templates/<id>/template.json` via endpoint `/api/local-template/:id` mendahului cache `localStorage`.
   - Mengedit file `template.json` atau `validation.json` langsung di VS Code / CLI akan segera tercermin saat tombol Reload di preview diklik (`useStore.getState().loadCurrentTemplate()`).
2. **Two-Way Local Disk Sync via Vite Plugin (`vite.config.ts`)**:
   - Endpoint `POST /api/local-template/:id` di `localTemplatesPlugin()` menerima payload dari web builder dan menyimpannya langsung ke file `templates/<id>/template.json` di disk.
3. **Penyelarasan Switcher & Preview URL**:
   - Akses instan kuesioner lokal via deep link: `http://localhost:5175/<templateId>?view=preview`.
   - Beralih moda pengisian (CAPI vs CAWI) dilakukan lewat dialog konfigurasi mesin form engine di preview tanpa perlu hardcode di JSON.

---

## 10. Injeksi Variabel Penugasan / Predata (`type: 4`)

1. **Prinsip & Penempatan**:
   - Rincian penugasan/predata dari uploader (misal `file_sumber`, `no`, `potensi_arus`, dsb.) yang tidak diinput manual oleh petugas wajib ditampung dalam komponen **`type: 4` (Variable)**.
   - Posisi kanonikal: Selalu letakkan di baris paling bawah dari seksi pertama (`blok_kunjungan`).
2. **Format Objek Variabel Predata**:
   ```json
   {
     "label": "<dataKey>",
     "type": 4,
     "questionTypeId": 4,
     "dataKey": "<dataKey>",
     "required": false,
     "disablePaste": false,
     "tabular": false,
     "encrypted": false,
     "enableRemark": false,
     "presetMaster": false,
     "disableInput": false,
     "disableInitial": false,
     "isCapital": false,
     "isEditable": false,
     "isEditableList": true
   }
   ```
3. **Simpan Langsung via REST API**:
   - Kirim `POST /designer/api/component/save-question` dengan payload di atas ditambah `sectionId`, `templateId`, dan `position: lastPos + 1`.
   - Verifikasi urutan seksi via `list-section-by-template` tetap kanonikal (0..N-1), picu `compile-template`, lalu unduh develop file terbaru.
4. **ACC Gate**:
   - **MUTLAK**: Selalu konfirmasikan draf penambahan variabel ke Qadri dan tunggu sinyal ACC eksplisit sebelum mengirimkan perubahan ke server FASIH.
