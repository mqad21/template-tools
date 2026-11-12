# FASIH Form Engine: DOM Structure & Selector Mapping

Dokumen ini adalah referensi arsitektur DOM dan pemetaan selektor elemen untuk sistem **FASIH Form Engine / CAPI / CAWI / Web Preview**.

---

## 1. Arsitektur Layout DOM Global

Aplikasi kuesioner FASIH dirender di dalam `#root` / `#fasih-form` dengan struktur hierarki:

```html
<div id="fasih-form">
  <div class="tw:relative tw:size-full">
    <!-- Main Form Shell -->
    <div class="tw:@container/main tw:relative tw:flex tw:h-full tw:w-full tw:flex-row tw:overflow-hidden tw:bg-background">
      
      <!-- 1. Sidebar Navigasi Seksi -->
      <aside class="fasih-form-sidebar ...">
        <!-- List Seksi / Blok -->
        <div class="fasih-form-sidebar tw:mb-2 ...">
          <div><div class="tw:font-semibold tw:text-sm">BLOK I : PENGENALAN TEMPAT</div></div>
        </div>
      </aside>

      <!-- 2. Kontainer Utama Form -->
      <div class="tw:relative tw:flex tw:flex-1 tw:flex-col tw:bg-muted/50 tw:font-sans tw:text-sm">
        
        <!-- Top Bar Header: Judul Survei & Tombol Ringkasan/Submit -->
        <div class="tw:w-full tw:px-8 tw:py-2">
          <div class="tw:container ...">
            <h1>[Judul Kuesioner]</h1>
            <!-- Tombol Buka Modal Ringkasan / Submit -->
            <button class="... tw:border-primary/50 ...">
              <span>Ringkasan / Kirim</span>
            </button>
          </div>
        </div>

        <!-- Form Scroll Area: Daftar Pertanyaan dalam Seksi Aktif -->
        <div class="tw:relative tw:flex-1 tw:overflow-auto tw:@lg:py-4">
          <div class="tw:@container/form tw:container tw:z-10 tw:m-auto tw:flex tw:max-w-5xl tw:flex-col tw:space-y-4 ...">
            
            <!-- TIAP PERTANYAAN / KOMPONEN DIBUNGKUS ELEMEN DENGAN ID = dataKey -->
            <div id="<dataKey>">
              <!-- Isi input sesuai tipe komponen -->
            </div>

          </div>
          <div class="tw:h-24"></div>
        </div>

        <!-- Bottom Navigation: Prev / Next / Submit -->
        <div class="tw:@container/navigation tw:inset-x-0 tw:w-full tw:bg-background tw:px-8 tw:py-2">
          <div class="tw:container tw:mx-auto tw:flex tw:w-full tw:items-stretch tw:justify-between tw:gap-2">
            <!-- Tombol Sebelumnya -->
            <button id="fasih-form-nav-prev-button">Sebelumnya</button>
            
            <!-- Label Seksi Aktif -->
            <div id="fasih-form-nav-label">...</div>
            
            <!-- Tombol Berikutnya -->
            <button id="fasih-form-nav-next-button">Berikutnya</button>
            
            <!-- Tombol Kirim / Submit (Hanya tampil di seksi terakhir atau via modal) -->
            <button id="fasih-form-nav-submit-button">Kirim</button>
          </div>
        </div>

      </div>
    </div>
  </div>
</div>
```

---

## 2. Standar Selektor Komponen Berdasarkan ID (`#${dataKey}`)

Setiap komponen pertanyaan FASIH dibungkus oleh elemen `div` dengan atribut `id = dataKey` pertanyaan tersebut!

> **PENTING UNTUK NESTED COMPONENT (Tipe 2)**:
> Pertanyaan di dalam sub-komponen blok berulang (nested item) memiliki format dataKey:
> `#${dataKey}#${index}` (contoh: `#anggota_usaha#1`, `#r101#1`, `#r101#2`).

Berikut pemetaan selektor input dan interaksi untuk setiap tipe komponen (`ComponentType`):

### 1. Text Input (`type: 25`), Email (`type: 31`), Url (`type: 19`)
- **Selektor Wrapper**: `#${dataKey}`
- **Selektor Input**: `#${dataKey} input[type="text"]` (atau `input[type="url"]`, `input[type="email"]`)
- **Cara Pengisian**:
  - Focus dan clear input.
  - Ketikkan nilai string.
  - Jika metadata `isCapital: true`, ubah string menjadi **HURUF KAPITAL**.
  - Trigger event `input` dan `change`, lalu `blur`.

### 2. Text Area (`type: 30`)
- **Selektor Wrapper**: `#${dataKey}`
- **Selektor Input**: `#${dataKey} textarea`
- **Cara Pengisian**: Focus, clear, masukkan teks paragraf, trigger `input` / `change`, `blur`.

### 3. Number (`type: 28`), Decimal (`type: 38`), Currency (`type: 20`)
- **Selektor Wrapper**: `#${dataKey}`
- **Selektor Input**: `#${dataKey} input` (Kobalte NumberField input di dalam spinbutton)
- **Aturan Nilai**:
  - `Number`: Angka bulat (`integer`).
  - `Decimal`: Desimal sesuai `decimalLength` (default 2, contoh `12.50`).
  - `Currency`: Nilai nominal finansial (contoh `5000000`).
  - Perhatikan batasan `rangeInput`: `min <= nilai <= max` dan kelipatan `step`.
- **Cara Pengisian**:
  - Focus input, select all (`Control+A`), ketikkan nilai angka.
  - Trigger event `input`, `change`, dan `blur`.

### 4. Masking (`type: 24`)
- **Selektor Wrapper**: `#${dataKey}`
- **Selektor Input**: `#${dataKey} input[type="text"]`
- **Aturan Nilai**: Mengikuti pola `maskingFormat` (misal `99.999.999.9-999.000` untuk NPWP atau `9999` untuk tahun).
- **Cara Pengisian**: Ketikkan karakter sesuai placeholder pola masking.

### 5. Radio (`type: 26`)
- **Selektor Wrapper**: `#${dataKey}`
- **Struktur DOM**: Berisi elemen radio grup Kobalte.
- **Selektor Opsi**:
  - Berdasarkan nilai opsi: `#${dataKey} [role="radio"][value="${optionValue}"]` atau `#${dataKey} input[type="radio"][value="${optionValue}"]`
  - Klik label opsi: `#${dataKey} label:has-text("${optionLabel}")` atau `#${dataKey} div:has-text("${optionLabel}")`
- **Cara Pemilihan**: Klik pada radio button / label opsi yang sesuai dengan skenario testing.

### 6. Select (`type: 27`)
- **Selektor Wrapper**: `#${dataKey}`
- **Struktur DOM**: Menggunakan Kobalte Select / Combobox portal.
- **Cara Pemilihan**:
  1. Klik tombol trigger: `#${dataKey} button[aria-haspopup="listbox"]` (atau button di dalam wrapper).
  2. Dialog listbox akan muncul di portal DOM (biasanya di bawah `#fasih-form`).
  3. Jika terdapat kotak pencarian, ketikkan label opsi pada `input[placeholder*="search"]` atau `input[placeholder*="Cari"]`.
  4. Klik item opsi pada `[role="listbox"] [role="option"][data-key="${optionValue}"]` atau `[role="option"]:has-text("${optionLabel}")`.

### 7. Checkbox (`type: 29`)
- **Selektor Wrapper**: `#${dataKey}`
- **Selektor Opsi**:
  - `#${dataKey} [role="checkbox"]`
  - Klik opsi berdasarkan label: `#${dataKey} label:has-text("${optionLabel}")`
- **Cara Pemilihan**: Klik checkbox untuk memilih satu atau beberapa opsi.

### 8. Multiple Select (`type: 23`)
- **Selektor Wrapper**: `#${dataKey}`
- **Cara Pemilihan**: Klik trigger button, cari opsi, klik opsi dalam dropdown portal (bisa memilih lebih dari satu).

### 9. Single Check (`type: 16`), Toggle (`type: 17`)
- **Selektor Wrapper**: `#${dataKey}`
- **Selektor Input**: `#${dataKey} [role="checkbox"]` atau `#${dataKey} [role="switch"]`
- **Cara Pemilihan**: Klik elemen untuk toggle status true/false.

### 10. Date (`type: 11`), Month (`type: 14`), Year (`type: 10`), Week (`type: 15`), Time (`type: 13`), DateTimeLocal (`type: 12`)
- **Selektor Wrapper**: `#${dataKey}`
- **Selektor Input**: `#${dataKey} input`
- **Format Nilai**:
  - Date (11): `YYYY-MM-DD` (contoh: `2026-03-15`)
  - Month (14): `YYYY-MM` (contoh: `2026-03`)
  - Year (10): `YYYY` (contoh: `2026`)
  - Week (15): `YYYY-Www` (contoh: `2026-W12`)
  - Time (13): `HH:mm:ss` (contoh: `09:30:00`)
  - DateTimeLocal (12): `YYYY-MM-DDTHH:mm:ss` (contoh: `2026-03-15T09:30:00`)
- **Cara Pengisian**: Bisa langsung mengisi nilai ke input dengan format yang tepat atau mengklik tombol cepat ("Hari ini" / "Sekarang").

### 11. Unit Input (`type: 37`)
- **Selektor Wrapper**: `#${dataKey}`
- **Komponen Kembar**:
  1. Input nilai angka: `#${dataKey} input[type="text"]`
  2. Dropdown satuan unit: `#${dataKey} button[aria-haspopup="listbox"]`
- **Cara Pengisian**: **WAJIB mengisi kedua bagian** (nilai angka dan satuan unit) agar validasi clean.

### 12. Rating Input (`type: 40`)
- **Selektor Wrapper**: `#${dataKey}`
- **Selektor Bintang**: `#${dataKey} [role="radio"]` (indeks 1 s.d. 5).

### 13. Nested Block (`type: 2`)
- **Selektor Wrapper**: `#${dataKey}`
- **Tombol Tambah Rincian**: `#${dataKey} button:has-text("Tambah Baru")` atau `#${dataKey} button:has(svg.icon-tabler-plus)`.
- **Hasil**: Menghasilkan baris komponen anak dengan format `#${childDataKey}#1`, `#${childDataKey}#2`, dst.

### 14. Repeatable Lists (`type: 21` / `type: 22`)
- **Selektor Wrapper**: `#${dataKey}`
- **Isi baris**: Mengisi input per baris dan klik tombol "Tambah Baru" jika perlu menambah baris rincian.

### 15. Signature (`type: 36`)
- **Selektor Canvas**: `#${dataKey} canvas`
- **Tombol Simpan**: `#${dataKey} button:has(svg.icon-tabler-device-floppy)` atau button dengan teks "Simpan".
- **Cara Pengisian**: Simulasikan drag mouse (mousedown -> mousemove -> mouseup) di atas canvas, lalu klik tombol Simpan.

### 16. GPS Location (`type: 33`)
- **Selektor Wrapper**: `#${dataKey}`
- **Tombol**: `#${dataKey} button:has-text("Ambil Lokasi")`.
- **Cara Pengisian**: Browser harus mengizinkan geolocation (mock coordinates).

### 17. InnerHTML (`type: 3`) & VariableInput (`type: 4`)
- **Karakteristik**: Read-only / banner info / rumus kalkulasi otomatis (`expression`).
- **Aksi**: Jangan diisi secara manual, nilainya dihitung otomatis oleh engine dari pertanyaan lain.

---

## 3. Protokol Navigasi Antar Seksi / Blok

Kuesioner FASIH dibagi ke dalam beberapa seksi (Blok I, Blok II, dst.):
1. Untuk berpindah ke seksi berikutnya, klik tombol navigasi bawah:
   `#fasih-form-nav-next-button`
2. Untuk kembali ke seksi sebelumnya:
   `#fasih-form-nav-prev-button`
3. Atau klik langsung item seksi pada sidebar:
   `.fasih-form-sidebar:has-text("${namaSeksi}")`
4. Di seksi terakhir, tombol Berikutnya akan berganti menjadi tombol Kirim:
   `#fasih-form-nav-submit-button`

---

## 4. Siklus Pemeriksaan Daftar Galat / Error ("Kuesioner Harus Clean")

Sistem FASIH menolak submit jika ada kesalahan validasi (`validationState === 2` / Invalid).

### Cara Membuka Modal Ringkasan & Daftar Galat:
1. Klik tombol di header atas:
   `button:has-text("Ringkasan")` atau `button:has-text("Kirim")` atau `button:has(svg.icon-tabler-send)` / `button:has(svg.icon-tabler-notebook)`.
2. Modal ringkasan terbuka menampilkan 4 kotak ringkasan:
   - **Galat (Error)**: Teks merah, menampilkan jumlah error aktif. **WAJIB 0 SEBELUM SUBMIT!**
   - **Peringatan (Warning)**: Peringatan logis yang masih bisa ditolerir jika ada remark.
   - **Catatan (Remark)**: Jumlah rincian yang diberi catatan.
   - **Kosong (Blank)**: Jumlah rincian yang belum terisi.

### Cara Memeriksa & Memperbaiki Error Satu per Satu:
1. Jika kotak **Galat** > 0, klik kotak/tombol tersebut untuk membuka tabel daftar galat.
2. Tabel akan menampilkan kolom:
   - `No.`
   - `Pertanyaan`: Bagian seksi dan label pertanyaan.
   - `Lihat`: Tombol aksi (ikon pointer `qb`).
3. Klik tombol **Lihat** pada baris galat tersebut. Form engine FASIH otomatis:
   - Menutup modal ringkasan.
   - Berpindah ke seksi pertanyaan yang bersangkutan.
   - Melakukan smooth scroll ke elemen pertanyaan (`#${dataKey}`).
   - Menyorot elemen dengan animasi kedip (`.tw:animate-blink-blink`).
4. Periksa pesan error yang muncul tepat di bawah input:
   Elemen pesan error: `#${dataKey} .tw:text-destructive`
5. Cocokkan pesan error dengan aturan di `validation.json` template lokal.
6. Perbaiki nilai input `#${dataKey}` hingga pesan error hilang.

---

## 5. Alur Submit Final

Setelah seluruh seksi diisi dan status kuesioner **CLEAN (0 Galat)**:
1. Klik tombol **Kirim** di navigasi bawah (`#fasih-form-nav-submit-button`) atau tombol Submit di header / modal.
2. Modal **Konfirmasi Kirim** akan muncul:
   *"Apakah Anda yakin ingin mengirimkan data ini?"*
3. Klik tombol **Ya** / **Konfirmasi**:
   `button:has-text("Ya")` atau `button:has-text("Konfirmasi")`
4. Form engine akan memicu event submit dan menampilkan toast notifikasi hijau:
   `Berhasil mengirim data` / `Successfully submitted`.
5. Verifikasi bahwa tidak ada dialog error atau penolakan pengiriman.
