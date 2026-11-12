# Laporan Audit Struktur Kuesioner GB SET 2027: Excel Acuan vs Template JSON Server

- **Template UUID**: `6397ceef-efc2-462a-9007-6998e341c308`
- **File Acuan Excel**: `templates/6397ceef-efc2-462a-9007-6998e341c308/src/kuesioner_gbset.xlsx` (Sheet 1: `261029 GB.SET27-Gabung IRIO`)
- **Template JSON Server**: `templates/6397ceef-efc2-462a-9007-6998e341c308/template.json`
- **Total Komponen Server**: 799 komponen

---

## 1. Temuan Sistemik Kritis

1. **Enabling Expression Kosong (0 / 799)**
   - Tidak ada satu pun skip logic aktif di `template.json`.
   - Seluruh rincian khusus (Kategori F Konstruksi, G Perdagangan, I Akomodasi/Restoran, dsb.) selalu muncul untuk semua responden tanpa memandang KBLI atau jenis kuesioner.

2. **Rule Validasi Kosong (0 / 799)**
   - Tidak ada validasi konsistensi, range nilai (persentase 0-100), atau relasi penjumlahan (total).

3. **Perbedaan Tahun Referensi**
   - Instrumen Excel acuan menggunakan periode referensi **Tahun 2025** (akhir 2024 & 2025).
   - Label di `template.json` masih mencantumkan **Tahun 2026**.

4. **Struktur Blok Instrumen**
   - Excel memuat **12 Blok** (BLOK I s.d. XII).
   - JSON memuat **14 Seksi**: ada tambahan `blok_kunjungan` (seksi 0, khusus CAPI) dan `sec_ekonomi_syariah` (seksi 11, di Excel tidak ada sebagai blok mandiri, melainkan terintegrasi di blok pendapatan/keuangan).

---

## 2. Inventaris Rincian Terlewat / Hilang di Template JSON Server

| Blok | No Rincian | Deskripsi Rincian di Excel | Status di Server JSON | Dampak |
|---|---|---|---|---|
| BLOK I | `106` | Nomor Urut Sampel (update narasi) | Tertulis `Nomor Bangunan` | Label tidak sinkron dengan sampel listing |
| BLOK I | `108` | Telepon 3 komponen: Kode Wilayah, Nomor, Ekstensi | Hanya 1 komponen teks `telepon_usaha` | Tidak bisa menampung format ekstensi kantor |
| BLOK IV | `403` | Persentase pembelian bahan baku online (0-100%) | **HILANG / BELUM ADA** | Data digitalisasi pengadaan terlewat |
| BLOK IV | `405` | Dividen / laba yang dibagikan | **HILANG / BELUM ADA** | Data distribusi laba terlewat |
| BLOK IV | Penomoran Total | 401, 402, 404, 406, 407 | Nomor bergeser: 403 (non-ops), 404 (balas jasa), 405 (total beban) | Penomoran JSON melompat karena 403 & 405 hilang |
| BLOK V | 501 (Sektor Riil) | Rincian pendapatan spesifik Kat B, C, D, E, F, G, H, I, J, L, M, N, P, Q, R, S | **BELUM LENGKAP** (hanya ada Kat K Keuangan) | Responden non-keuangan tidak memiliki rincian komoditas/output |
| BLOK V | `507` | Tren perolehan laba 2025 vs sebelumnya (1. Naik, 2. Sama, 3. Turun) | **HILANG / BELUM ADA** | Evaluasi persepsi kinerja usaha hilang |
| BLOK VII | `706` | Bulan beroperasi selama tahun 2025 (1-12 bulan) | **HILANG / BELUM ADA** | Faktor pengali tahunan tidak valid |
| BLOK VII | `707 s.d. 711` | Bimbingan/pelatihan (707), Benefit (708), PKWT (709), Upah < UMP (710), Skala upah (711) | Belum lengkap di-mapping | Indikator ketenagakerjaan formal terlewat |

---

## 3. Matriks Enabling (Skip Logic) yang Wajib Dipasang

### BLOK II (Karakteristik Umum Usaha)
- `aktivitas_pembangkit_listrik` (204.a): Jika kode 2 (Tidak) $\rightarrow$ disable/skip `kapasitas_listrik_terpasang` dan `nested_kapasitas_listrik`, langsung lanjut ke 205.
- `menguasai_gudang` (205.a): Jika kode 2 (Tidak) $\rightarrow$ disable/skip seluruh rincian gudang (205.b - 205.e), langsung lanjut ke BLOK III.
- `keterangan_sumber_air_lainnya` (203.f): Hanya aktif jika `sumber_air_lainnya` berkode 1 (Ya).
- `gudang_utama_lainnya` (205.c): Hanya aktif jika `jenis_gudang_utama` memilih opsi 'Lainnya'.

### BLOK III (Karakteristik Khusus Usaha)
- `301` (Kualifikasi Konstruksi): `enable: getValue('kategori_lapangan_usaha') === 'F'`
- `302` (Pelaku Usaha Perdagangan): `enable: getValue('kategori_lapangan_usaha') === 'G'`
- `303` (Armada Kurir/Ekspedisi): `enable: getValue('kategori_lapangan_usaha') === 'H' || String(getValue('kode_kbli_utama')).startsWith('53')`
- `304` (Akomodasi Hotel): `enable: String(getValue('kode_kbli_utama')).startsWith('55')`
- `305.a-b` (Restoran/Mamin): `enable: String(getValue('kode_kbli_utama')).startsWith('56')`
- `305.c` (Katering SPPG): Hanya aktif jika unit melayani program gizi tertentu (SPPG).
- `306` (Koperasi): `enable: getValue('bentuk_badan_usaha') === 'koperasi'`
- `307` (Objek Daya Tarik Wisata - ODTW): Hanya aktif untuk KBLI rekreasi/wisata; `307.b` (luas kawasan) hanya jika KBLI 68121.

### BLOK VIII (Digitalisasi)
- `802 & 803` (Koneksi & keperluan internet): Hanya aktif jika `801.e === '1'` (menggunakan internet).
- `804.b` (Persentase pembayaran digital): Hanya aktif jika `804.a === '1'` (menerima pembayaran digital).
- `810.b`: Hanya aktif jika `810.a === '1'`.
- `813.b`: Hanya aktif jika `813.a === '1'`.
- `814.b`: Hanya aktif jika `814.a === '1'`.

### BLOK IX (Inovasi & Pengembangan)
- `901.b & 901.c`: Hanya aktif jika `901.a === '1'` (ada kegiatan R&D/inovasi).
- `904.b`: Hanya aktif jika `904.a === '1'`.

### BLOK X (Ekonomi Lingkungan)
- `1001` (Biaya proteksi lingkungan per domain): Hanya ditanyakan jika `401.a.21 > 0 || 401.a.22 > 0 || 401.a.23 > 0`.
- `1002` (Pendapatan barang/jasa lingkungan): Hanya ditanyakan jika `503.b.2 > 0`.
- `1004` (Jenis limbah): Hanya jika `1003.a === '1' || 1003.b === '1'`.
- `1007.b` (Kontribusi energi terbarukan %): Hanya jika `1007.a === '1'`.
- `1008.b` (Persentase bahan laut %): Hanya jika `1008.a === '1'`.

---

## 4. Matriks Rule Validasi Wajib

1. **Range Persentase (0 s.d. 100)**:
   - `403`, `505`, `907`, `908`, `909`, `1001`, `1002`, `1007.b`, `1008.b`.
2. **Keseimbangan Penjumlahan (Total Consistency)**:
   - `total_pengeluaran_umum` = $\sum 401.a$
   - `total_pengeluaran_bahan_baku` = $\sum 402.a$
   - `total_pengeluaran_non_operasional` = $\sum 404.a$
   - `total_beban_balas_jasa_pekerja` = $\sum 406.a$
   - `total_pengeluaran_usaha` (407) = $401 + 402 + 404 + 406$.
   - `total_pendapatan_usaha` (504) = $\sum 501 + 502 + 503$.
   - `total_laba_rugi_perusahaan` (506) = $504 - 407$.
   - `neraca_keseimbangan` (601): Total Aset = Total Liabilitas + Total Ekuitas.
   - `total_pekerja` (701): Jumlah Laki-laki + Perempuan = Total Status Pekerja.
