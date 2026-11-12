---
name: fasih-dummy-filler
description: Otomasi pengisian data dummy kuesioner FASIH (CAPI/CAWI/Web Preview) dan pengujian survei hingga submit bersih (clean tanpa error) berbasis link production/preview dan metadata template (template.json & validation.json). Mempelajari struktur DOM FASIH (#dataKey), mengisi komponen cerdas per tipe, mendiagnosis daftar error/galat, dan menyelesaikan validasi lintas rincian.
---

# FASIH Dummy Filler & QA Tester Skill

Skill ini memandu dan mengotomasi peran **AI Expert Questionnaire QA & Automation Tester** pada sistem kuesioner **FASIH Form Engine (BPS)**. Mengisi data dummy yang valid dan kontekstual ke dalam kuesioner web production/preview, memverifikasi kuesioner bersih dari galat (**0 Galat / Clean**), hingga proses pengiriman (**Submit**) berhasil.

---

## 1. Aturan Inti Pengujian FASIH

1. **Selector ID = dataKey**:
   Setiap pembungkus komponen input pertanyaan di-render oleh form engine FASIH dengan atribut `id = dataKey` pertanyaan tersebut (`#${dataKey}`).
   Untuk blok berulang (*nested child*), selector ID berbentuk `#${dataKey}#${index}` (misal: `#anggota_usaha#1`).
2. **Kuesioner Wajib Clean Sebelum Submit**:
   Form engine FASIH menonaktifkan tombol submit jika jumlah **Galat (Error) > 0**. Jika dipaksa submit, sistem akan menampilkan notifikasi kegagalan: *"Gagal melakukan pengiriman, terdapat error"*.
   Kuesioner **wajib 0 Galat** sebelum submit dapat diselesaikan.
3. **Kontekstual Sesuai Metadata & Validasi**:
   Pengisian data dummy tidak boleh asal sembarang angka/teks, melainkan harus memenuhi:
   - Batasan `rangeInput` (`min`, `max`, `step`) pada `template.json`.
   - Pola `maskingFormat` pada tipe Masking.
   - Konsistensi logika antar-pertanyaan pada `validation.json` (misal: `Total Biaya = Jumlah Rincian Biaya`, `Jumlah Tenaga Kerja Laki-Laki + Perempuan = Total Tenaga Kerja`, dsb.).

---

## 2. Struktur DOM FASIH & Pemetaan Selektor Input

Semua pertanyaan berada di dalam kontainer `#fasih-form` dengan struktur selektor:

| Tipe Komponen | Kode Tipe | Selektor Elemen Input di Dalam `#${dataKey}` | Strategi Pengisian |
|---|---|---|---|
| **Text** | `25` | `#${dataKey} input[type="text"]` | Isi teks. Jika `isCapital: true`, ubah string jadi **HURUF KAPITAL**. |
| **TextArea** | `30` | `#${dataKey} textarea` | Isi teks paragraf deskripsi. |
| **Masking** | `24` | `#${dataKey} input[type="text"]` | Isi string yang sesuai dengan pola `maskingFormat` (misal: `99.999.999.9-999.000`). |
| **Number** | `28` | `#${dataKey} input` | Isi angka bulat. Patuhi batasan `rangeInput.min` dan `max`. |
| **Decimal** | `38` | `#${dataKey} input` | Isi angka desimal sesuai `decimalLength` (contoh: `12.50`). |
| **Currency** | `20` | `#${dataKey} input` | Isi nilai nominal mata uang (contoh: `5000000`). |
| **Radio** | `26` | `#${dataKey} [role="radio"]` atau label opsi | Klik radio button / label opsi yang tidak bersifat `open: true` (Lainnya) untuk pengisian otomatis. |
| **Select** | `27` | `#${dataKey} button[aria-haspopup="listbox"]` | Klik trigger button -> cari opsi di portal `[role="listbox"]` -> klik `[role="option"]`. |
| **Checkbox** | `29` | `#${dataKey} [role="checkbox"]` | Klik opsi checkbox yang diinginkan. |
| **MultipleSelect**| `23` | `#${dataKey} button` | Buka popover combobox, klik opsi-opsi yang diinginkan. |
| **SingleCheck / Toggle** | `16` / `17` | `#${dataKey} [role="checkbox"]` / `[role="switch"]` | Klik untuk toggle nilai menjadi `true`. |
| **Date** | `11` | `#${dataKey} input` | Masukkan format `YYYY-MM-DD` (misal `2026-03-15`). |
| **DateTimeLocal** | `12` | `#${dataKey} input` | Masukkan format `YYYY-MM-DDTHH:mm:ss`. |
| **Time** | `13` | `#${dataKey} input` | Masukkan format `HH:mm:ss` (misal `09:30:00`). |
| **Month** | `14` | `#${dataKey} input` | Masukkan format `YYYY-MM` (misal `2026-03`). |
| **Year** | `10` | `#${dataKey} input` | Masukkan format `YYYY` (misal `2026`). |
| **Week** | `15` | `#${dataKey} input` | Masukkan format `YYYY-Www` (misal `2026-W12`). |
| **UnitInput** | `37` | `#${dataKey} input` & `#${dataKey} button[aria-haspopup="listbox"]` | **Wajib isi keduanya**: Nilai angka dan pilih satuan unit dropdown! |
| **Rating** | `40` | `#${dataKey} [role="radio"]` | Klik bintang indeks ke-3 atau ke-5. |
| **Signature** | `36` | `#${dataKey} canvas` & tombol Simpan | Drag mouse di atas canvas, lalu klik tombol Simpan (`svg.icon-tabler-device-floppy`). |
| **GPS** | `33` | `#${dataKey} button:has-text("Ambil Lokasi")` | Klik tombol, setujui konfirmasi modal jika muncul. |
| **Nested** | `2` | `#${dataKey} button:has-text("Tambah Baru")` | Klik Tambah Baru untuk merender rincian anak (`#${childKey}#1`, dsb). |
| **Variable / InnerHTML** | `4` / `3` | - | Read-only / auto-calculated rumus. **Jangan diisi**. |

---

## 3. Alur Navigasi Seksi & Blok

Kuesioner FASIH memiliki navigasi seksi di bagian bawah layar:
- **Pindah ke Seksi Berikutnya**: `#fasih-form-nav-next-button` (teks: *Berikutnya* / *Next*).
- **Pindah ke Seksi Sebelumnya**: `#fasih-form-nav-prev-button` (teks: *Sebelumnya* / *Previous*).
- **Seksi Terakhir**: Tombol berikutnya akan berganti menjadi `#fasih-form-nav-submit-button` (teks: *Kirim* / *Submit*).
- **Sidebar**: Dapat berpindah seksi dengan mengklik item di `.fasih-form-sidebar`.

---

## 4. Alur Pemeriksaan & Penyelesaian Galat (Error Resolution)

Untuk memeriksa kelayakan form:
1. Klik tombol **Ringkasan / Kirim** di top bar header atau navigasi bawah untuk membuka modal ringkasan.
2. Modal akan menampilkan 4 indikator:
   - **Galat (Error)**: Menampilkan angka error aktif (merah).
   - **Peringatan (Warning)**: Peringatan batas wajar.
   - **Catatan (Remark)**: Catatan interviewer.
   - **Kosong (Blank)**: Jumlah rincian yang belum diisi.
3. Jika **Galat > 0**:
   - Klik kartu **Galat** untuk membuka tabel daftar error.
   - Tabel menampilkan nomor baris, nama seksi, label pertanyaan, dan tombol **Lihat** (ikon pointer `qb`).
   - Klik tombol **Lihat**: Form engine otomatis berpindah ke seksi pertanyaan, melakukan smooth scroll ke elemen pertanyaan (`#${dataKey}`), dan memberikan highlight kedip (`.tw:animate-blink-blink`).
   - Baca pesan error di bawah input (`#${dataKey} .tw:text-destructive`).
   - Buka file `templates/<templateId>/validation.json` lokal untuk memeriksa ekspresi `test` yang gagal.
   - Perbaiki input data pada `#${dataKey}` agar ekspresi validasi mengembalikan `false` (valid).
   - Ulangi hingga jumlah **Galat = 0**.

---

## 5. Alat Otomasi & Eksekusi Pengujian

### A. Automation Runner Script (Playwright)
Disediakan runner otomatis bertenaga Playwright yang mengotomasi pembacaan metadata lokal, pengisian seksi bertahap, deteksi galat, dan pengiriman:

```bash
# 1. Jalankan pengisian otomatis dengan window browser tampil (Headed mode)
node .agents/skills/fasih-dummy-filler/scripts/filler.js --url "<production_link>" --template "<templateId>"

# 2. Jalankan secara headless dengan auto-submit jika clean
node .agents/skills/fasih-dummy-filler/scripts/filler.js --url "<production_link>" --template "<templateId>" --headless --auto-submit

# 3. Sesuaikan jeda pengisian (dalam ms, default: 350ms)
node .agents/skills/fasih-dummy-filler/scripts/filler.js --url "<production_link>" --template "<templateId>" --delay 200
```

### B. DevTools Browser Console Helper
Jika melakukan pengetesan langsung di browser manual (Chrome / Edge), snippet [console-snippet.js](./scripts/console-snippet.js) otomatis menyediakan helper global `FasihHelper`:

```javascript
// Cek status ringkasan & error
FasihHelper.getSummary();

// Tampilkan tabel daftar galat aktif
FasihHelper.listErrors();

// Cek apakah form sudah bersih
FasihHelper.isClean(); // true jika 0 galat

// Langsung scroll & sorot pertanyaan berdasarkan dataKey
FasihHelper.focusQuestion("r108_a");

// Isi nilai input secara terprogram
FasihHelper.fillInput("nama_usaha", "PT Maju Terus");
FasihHelper.selectRadio("jenis_kuesioner", "1");

// Navigasi seksi
FasihHelper.nextSection();
FasihHelper.prevSection();
```

---

## 6. Prosedur Final Submit

Setelah seluruh seksi diisi dan status kuesioner **0 Galat (Clean)**:
1. Buka dialog submit via tombol **Kirim** di navigasi bawah atau header.
2. Pastikan tombol **Kirim** di modal aktif (tidak *disabled*).
3. Klik tombol **Kirim**.
4. Pada modal konfirmasi dialog (*"Apakah Anda yakin ingin mengirimkan data ini?"*), klik tombol **Ya** / **Konfirmasi**.
5. Verifikasi toast notifikasi hijau muncul di bagian bawah:
   *"Berhasil mengirim data"* / *"Successfully submitted"*.
6. Form telah sukses disubmit dan data tersimpan ke server.
