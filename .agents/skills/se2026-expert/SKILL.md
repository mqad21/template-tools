---
name: se2026-expert
description: >-
  Comprehensive knowledge base, metadata dictionary, and query patterns for Sensus Ekonomi 2026 (SE2026) database.
  Use when writing, refactoring, or optimizing SQL queries on StarRocks SE2026 schemas (tgr_fd68e454 for Lapangan/Mikro-Kecil and tcz_37526b20 for UB/Usaha Besar),
  mapping questionnaire fields/metadata (Blok, Rincian, DataKey) to database tables and columns, handling KC/KP matching, or preparing data exports.
---

# SE2026 Database & SQL Expert Guide

Panduan komprehensif struktur basis data, metadata kuesioner, dan standar query SQL untuk **Sensus Ekonomi 2026 (SE2026)** pada engine **StarRocks** (kompatibel MySQL).

---

## 1. Arsitektur Skema Database

Basis data SE2026 terbagi menjadi dua skema utama:

### A. Skema Lapangan / Mikro-Kecil (`tgr_fd68e454`)
Digunakan untuk pendataan lapangan (CAPI/CAWI) unit usaha mikro dan kecil (UMKM). Memiliki struktur hirarki multi-usaha per assignment:
- **`base_table_assignment` (`bta`)**: Status assignment, penanggung jawab, timestamp `assignment_date_modified`, dan hierarki wilayah administratif (`level_1` s.d. `level_5`).
- **`USAHA_REF` (`ur`)**: Tabel referensi unit usaha dalam assignment (`assignment_id`, `index1`, `assignment_date_modified`).
- **`se2026_nested` (`sn`)**: Detail lengkap data kuesioner unit usaha per `(assignment_id, index1, assignment_date_modified)`.
- **`root_table` (`rt`)**: Informasi level bangunan / keluarga / prelist.
- **`pair_label_value_0`**: Key-value pair di level assignment/root.
- **`pair_label_value_1`**: Key-value pair di level unit usaha (misalnya `data_key = 'bln_operasi'` untuk bulan beroperasi). Wajib di-join dengan `assignment_id`, `assignment_date_modified`, dan `index1`!

### B. Skema Usaha Besar / Berbadan Hukum (`tcz_37526b20`)
Digunakan untuk pendataan Usaha Besar (UB) berbadan hukum (PT, CV, Yayasan, BUMN/BUMD):
- **Struktur Flat/Root**: Semua rincian usaha berada langsung di **`root_table` (`rt`)**!
- Tidak ada `se2026_nested` dan tidak ada `pair_label_value_1`.
- Pengenal `index1` default menggunakan fallback `1 AS index1`.
- Periode pencatatan bersifat tahunan (tidak ada pertanyaan bulanan untuk `bulan_beroperasi`, `gaji_bln`, dsb).
- Relasi kantor pusat cabang menggunakan **`pusat_nested`**.

---

## 2. Aturan Baku Filter & Guard (Wajib)

1. **Guard Assignment Aktif & Final**:
   ```sql
   bta.is_active = 1
   AND bta.assignment_status_alias NOT IN ('DRAFT', 'OPEN')
   ```
2. **Guard Keberadaan Usaha**:
   - **Skema Lapangan (`tgr_fd68e454`)**:
     ```sql
     COALESCE(ur.kode_flag_keberadaan, '1') IN ('1', '2')
     ```
   - **Skema UB (`tcz_37526b20`)**:
     ```sql
     COALESCE(rt.keberadaan_value, '1') IN ('1', '3')
     ```
3. **Standar Kode KBLI (5 Digit)**:
   Gunakan fallback dari GenAI jika valid, jika bernilai `'999999'` ambil 5 digit terakhir dari master KBLI:
   ```sql
   CASE
       WHEN sn.kbli_genai_value = '999999' THEN RIGHT(sn.kbli_value, 5)
       ELSE RIGHT(sn.kbli_genai_value, 5)
   END AS kode_kbli
   ```
4. **Periode Usaha: Sebelum 2026 vs 2026 (Skema Lapangan)**:
   - Jika `tahun_operasi < 2026`: Gunakan rincian tahunan (`gaji`, `biaya_produksi`, `total_aset_thn`, dll).
   - Jika `tahun_operasi >= 2026`: Gunakan rincian bulanan (`gaji_bln`, `biaya_produksi_bln`, `aset_tanah_bln`, dll).
5. **Penanganan Angka Spesial 9999 pada Aset**:
   Jika salah satu komponen aset bernilai `9999` atau `'9999'`, sesuaikan hasil agregasi `total_aset` (biasanya `9999` atau `0` sesuai permintaan).
6. **Agregasi Bulan Beroperasi**:
   Gunakan pre-agregasi subquery pada `pair_label_value_1`:
   ```sql
   LEFT JOIN (
       SELECT
           assignment_id,
           assignment_date_modified,
           index1,
           GROUP_CONCAT(CAST(pair_value AS INT) ORDER BY pair_value ASC) AS bulan_beroperasi
       FROM tgr_fd68e454.pair_label_value_1
       WHERE data_key = 'bln_operasi'
       GROUP BY assignment_id, assignment_date_modified, index1
   ) plv ON ur.assignment_id = plv.assignment_id
       AND bta.assignment_date_modified = plv.assignment_date_modified
       AND ur.index1 = plv.index1
   ```
7. **URL Tautan Fasih**:
   - Lapangan: `CONCAT('https://fasih-sm.bps.go.id/app/assignment/fd68e454-ba45-4b85-8205-f3bf777ded24/', bta.assignment_id) AS link`
   - UB: `CONCAT('https://fasih-sm.bps.go.id/app/assignment/37526b20-81c8-42f5-a895-6190137d7394/', bta.assignment_id) AS link`

---

## 3. Definisi Tipe Kolom (Export CLI)

Saat mengekspor query SQL ke Excel menggunakan runner script CLI:

- **`--text-cols=`** (Mencegah hilangnya leading zero dan notasi ilmiah):
  ```bash
  --text-cols="idsbr,provinsi,kabupaten,kecamatan,desa,sls,id_assignment,nama_perusahaan,nama_komersial_perusahaan,alamat,rt,rw,kode_pos,email,website,kode_area,telepon,ekstensi,hp,nib,badan_usaha,nama_pengusaha,kegiatan_utama,produk_utama,kode_kbli,kategori,jaringan_usaha,tahun,aset_c1,bulan_beroperasi,index1,link"
  ```
- **`--num-col=`** (Kolom angka/rupiah murni):
  ```bash
  --num-col="no,pekerja_lk,pekerja_pr,pekerja_dibayar,pekerja_tidak_dibayar,total_pekerja,upah_dan_gaji,biaya_produksi,biaya_operasional,biaya_non_operasional,total_pengeluaran,nilai_produksi,pendapatan_lainnya,total_pendapatan,aset_tanah,aset_selain_tanah,total_aset"
  ```

---

## 4. Dokumen Referensi Terperinci

- [Kamus Metadata Lengkap (metadata_dictionary.md)](./references/metadata_dictionary.md) - Rincian kolom, datakey, blok, dan nomor pertanyaan kuesioner hasil ekstraksi `metadata.xlsx`.
- [Query Cookbook (query_cookbook.md)](./references/query_cookbook.md) - Template query SQL siap pakai untuk Lapangan, UB, dan KC-KP matching.
