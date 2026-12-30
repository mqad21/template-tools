# Kamus Metadata Sensus Ekonomi 2026 (SE2026)

Dokumen ini diekstrak dari file `metadata.xlsx` di root workspace, merangkum metadata kolom database untuk `tgr_fd68e454` (Lapangan / UMKM) dan `tcz_37526b20` (UB / Usaha Besar).

## 1. Kolom Sistem & Default (_METADATA_DEFAULT)

| Nama Kolom | Deskripsi |
|---|---|
| `schema_name` | Nama Schema |
| `assignment_date_modified` | Tanggal Assignment Terakhir Diubah |
| `assignment_id` | ID Assignment |
| `assignment_id_timestamp` | ID Assignment + Timestamp |
| `assignment_listing` | 1 = Assignment Tambahan, 0 = Assignment Prelist |
| `assignment_status_alias` | Status Assignment |
| `assignment_status_id` | ID Status Assignment |
| `index1` | ID Roster/Nested Level 1 |
| `is_active` | 1 = Aktif, 0 = Dihapus |
| `mode` | Moda Survei |
| `code_identity` | Kode Identitas |
| `source_from` | - |
| `email_cawi` | Email CAWI |
| `data1` | Data Principal Kolom 1 |
| `data2` | Data Principal Kolom 2 |
| `data3` | Data Principal Kolom 3 |
| `data4` | Data Principal Kolom 4 |
| `data5` | Data Principal Kolom 5 |
| `data6` | Data Principal Kolom 6 |
| `data7` | Data Principal Kolom 7 |
| `data8` | Data Principal Kolom 8 |
| `data9` | Data Principal Kolom 9 |
| `data10` | Data Principal Kolom 10 |
| `level_1_code` | Kode Provinsi |
| `level_1_full_code` | Kode Lengkap Provinsi |
| `level_1_name` | Provinsi |
| `level_2_code` | Kode Kabupaten/Kota |
| `level_2_full_code` | Kode Lengkap Kabupaten/Kota |
| `level_2_name` | Kabupaten/Kota |
| `level_3_code` | Kode Kecamatan |
| `level_3_full_code` | Kode Lengkap Kecamatan |
| `level_3_name` | Kecamatan |
| `level_4_code` | Kode Kelurahan/Desa |
| `level_4_full_code` | Kode Lengkap Kelurahan/Desa |
| `level_4_name` | Kelurahan/Desa |
| `level_5_code` | Kode SLS |
| `level_5_full_code` | Kode Lengkap SLS |
| `level_5_name` | SLS |
| `level_6_code` | Kode Sub-SLS |
| `level_6_full_code` | Kode Lengkap Sub-SLS |
| `level_6_name` | Sub-SLS |
| `survey_period_id` | ID Periode Survei |
| `flag_usaha` | UB/UM/UMK/Usaha Keluarga |
| `flag_keberadaan` | Kode Keberadaan Usaha |
| `flag_baru` | 1 = Baru, 0 = Prelist |
| `flag_submitted` | Pernah di-submit oleh PPL/Responden |
| `flag_approved_pml` | Pernah di-approve oleh PML |
| `email_pencacah` | Email Pencacah |
| `fullname_pencacah` | Nama Pencacah |
| `email_pengawas` | Email Pengawas |
| `fullname_pengawas` | Nama Pengawas |
| `index2` | ID Roster/Nested Level 2 |

---

## 2. Metadata Skema Lapangan (`tgr_fd68e454`)

### Tabel `tgr_fd68e454.se2026_nested`

| Kolom | DataKey | Blok | No. Rincian | Label | Tipe |
|---|---|---|---|---|---|
| `pilih_umkm_sls_label` | `pilih_umkm_sls` | SE2026 - L BLOK II | - | Pilih UMKM dalam satu SLS yang sama | Select |
| `pilih_umkm_sls_value` | `pilih_umkm_sls` | SE2026 - L BLOK II | - | Pilih UMKM dalam satu SLS yang sama | Select |
| `prov_l` | `prov_l` | SE2026 - L BLOK II | 1 | Provinsi | Variable |
| `kab_l` | `kab_l` | SE2026 - L BLOK II | 2 | Kabupaten/Kota | Variable |
| `kec_l` | `kec_l` | SE2026 - L BLOK II | 3 | Kecamatan | Variable |
| `desa_l` | `desa_l` | SE2026 - L BLOK II | 4 | Kelurahan/Desa/Nagari | Variable |
| `kodesls_l` | `kodesls_l` | SE2026 - L BLOK II | - | Kode SLS/Sub-SLS | Variable |
| `sls_l` | `sls_l` | SE2026 - L BLOK II | - | Nama SLS/Sub-SLS | Variable |
| `no_bang_l` | `no_bang_l` | SE2026 - L BLOK II | 6 | Nomor Bangunan | Variable |
| `no_usaha` | `no_usaha` | SE2026 - L BLOK II | 7 | Nomor Urut Usaha/Perusahaan | Variable |
| `nama_usaha` | `nama_usaha` | SE2026 - L BLOK II | 8 | a. Nama usaha/perusahaan | Variable |
| `keberadaan_usaha_label` | `keberadaan_usaha` | SE2026 - L BLOK II | - | Keberadaan Usaha | Radio Group |
| `keberadaan_usaha_value` | `keberadaan_usaha` | SE2026 - L BLOK II | - | Keberadaan Usaha | Radio Group |
| `nama_usaha_edit` | `nama_usaha_edit` | SE2026 - L BLOK II | - | $label_edit $hint_edit | Text Input |
| `nama_komersial` | `nama_komersial` | SE2026 - L BLOK II | 8 | b. Nama komersial usaha/perusahaan Jika tidak memiliki nama  | Text Input |
| `alamat_usaha_view` | `alamat_usaha_view` | SE2026 - L BLOK II | 8c | Alamat usaha/perusahaan | Text Area |
| `rt` | `rt` | SE2026 - L BLOK II | - | • RT | Text Input |
| `rw` | `rw` | SE2026 - L BLOK II | - | • RW | Text Input |
| `kode_pos` | `kode_pos` | SE2026 - L BLOK II | - | • Kode Pos | Variable |
| `kode_area` | `kode_area` | SE2026 - L BLOK II | - | - Kode Area | Text Input |
| `no_telp` | `no_telp` | SE2026 - L BLOK II | - | - Nomor Telepon | Text Input |
| `eks` | `eks` | SE2026 - L BLOK II | - | - Ekstensi | Text Input |
| `email` | `email` | SE2026 - L BLOK II | - | • Email | Text Input |
| `hp` | `hp` | SE2026 - L BLOK II | - | • Nomor HP/whatsapp: | Text Input |
| `website` | `website` | SE2026 - L BLOK II | - | • Homepage/website Alamat website diawali dengan www. Contoh | Text Input |
| `jenis_kawasan_label` | `jenis_kawasan` | SE2026 - L BLOK II | 8 | d. Jenis kawasan beroperasi | Radio Group |
| `jenis_kawasan_value` | `jenis_kawasan` | SE2026 - L BLOK II | 8 | d. Jenis kawasan beroperasi | Radio Group |
| `nama_kek_ki_label` | `nama_kek_ki` | SE2026 - L BLOK II | 8 | e. Nama KEK/KI | Select |
| `nama_kek_ki_value` | `nama_kek_ki` | SE2026 - L BLOK II | 8 | e. Nama KEK/KI | Select |
| `nama_kawasan` | `nama_kawasan` | SE2026 - L BLOK II | 8 | e. Nama kawasan Contoh: KEK Mandalika, Kawasan Industri Jaba | Text Input |
| `jenis_usaha_label` | `jenis_usaha` | SE2026 - L BLOK II | 9 | a. Apa jenis usaha/perusahaan ini? | Radio Group |
| `jenis_usaha_value` | `jenis_usaha` | SE2026 - L BLOK II | 9 | a. Apa jenis usaha/perusahaan ini? | Radio Group |
| `alamat_usaha_utama` | `alamat_usaha_utama` | SE2026 - L BLOK II | 9 | b1. Alamat/lokasi usaha utama | Text Area |
| `prov_usaha_utama_label` | `prov_usaha_utama` | SE2026 - L BLOK II | 9 | b2. Provinsi | Select |
| `prov_usaha_utama_value` | `prov_usaha_utama` | SE2026 - L BLOK II | 9 | b2. Provinsi | Select |
| `kab_usaha_utama_label` | `kab_usaha_utama` | SE2026 - L BLOK II | 9 | b3. Kabupaten/Kota | Select |
| `kab_usaha_utama_value` | `kab_usaha_utama` | SE2026 - L BLOK II | 9 | b3. Kabupaten/Kota | Select |
| `punya_nib_label` | `punya_nib` | SE2026 - L BLOK II | 10 | a. Apakah memiliki Nomor Induk Berusaha (NIB)? | Radio Group |
| `punya_nib_value` | `punya_nib` | SE2026 - L BLOK II | 10 | a. Apakah memiliki Nomor Induk Berusaha (NIB)? | Radio Group |
| `nib` | `nib` | SE2026 - L BLOK II | 10 | b. Tuliskan NIB: | Text Input |
| `tidak_nib_label` | `tidak_nib` | SE2026 - L BLOK II | 10 | c. Apa alasan utama tidak memiliki NIB? | Radio Group |
| `tidak_nib_value` | `tidak_nib` | SE2026 - L BLOK II | 10 | c. Apa alasan utama tidak memiliki NIB? | Radio Group |
| `nib_lainnya` | `nib_lainnya` | SE2026 - L BLOK II | 10 | c. Lainnya, tuliskan.... | Text Input |
| `badan_usaha_label` | `badan_usaha` | SE2026 - L BLOK II | 11 | a. Apa status badan usaha dari usaha/perusahaan ini? | Radio Group |
| `badan_usaha_value` | `badan_usaha` | SE2026 - L BLOK II | 11 | a. Apa status badan usaha dari usaha/perusahaan ini? | Radio Group |
| `koperasi_kdkmp_label` | `koperasi_kdkmp` | SE2026 - L BLOK II | 11 | b. Apakah koperasi ini merupakan Koperasi Desa/Kelurahan Mer | Radio Group |
| `koperasi_kdkmp_value` | `koperasi_kdkmp` | SE2026 - L BLOK II | 11 | b. Apakah koperasi ini merupakan Koperasi Desa/Kelurahan Mer | Radio Group |
| `jenis_koperasi_label` | `jenis_koperasi` | SE2026 - L BLOK II | 11 | c. Apa jenis koperasi ini berdasarkan layanannya? | Radio Group |
| `jenis_koperasi_value` | `jenis_koperasi` | SE2026 - L BLOK II | 11 | c. Apa jenis koperasi ini berdasarkan layanannya? | Radio Group |
| `lap_keuangan_label` | `lap_keuangan` | SE2026 - L BLOK II | 11 | d. Apakah mempunyai laporan/catatan keuangan? | Radio Group |
| `lap_keuangan_value` | `lap_keuangan` | SE2026 - L BLOK II | 11 | d. Apakah mempunyai laporan/catatan keuangan? | Radio Group |
| `pengusaha_var_label` | `pengusaha_var` | SE2026 - L BLOK II | 12 | a. Nama Pengusaha / Penanggung Jawab | Select |
| `pengusaha_var_value` | `pengusaha_var` | SE2026 - L BLOK II | 12 | a. Nama Pengusaha / Penanggung Jawab | Select |
| `pengusaha` | `pengusaha` | SE2026 - L BLOK II | 12 | a. Nama Pengusaha / Penanggung Jawab | Text Input |
| `jk_var` | `jk_var` | SE2026 - L BLOK II | 12 | b. Jenis Kelamin | Variable |
| `jk_label` | `jk` | SE2026 - L BLOK II | 12 | b. Jenis Kelamin | Radio Group |
| `jk_value` | `jk` | SE2026 - L BLOK II | 12 | b. Jenis Kelamin | Radio Group |
| `umur_pj_var` | `umur_pj_var` | SE2026 - L BLOK II | 12 | c. Umur | Variable |
| `umur` | `umur` | SE2026 - L BLOK II | 12 | c. Umur | Number |
| `nik_pengusaha_var` | `nik_pengusaha_var` | SE2026 - L BLOK II | 12 | d. Nomor Induk Kependudukan (NIK ) | Variable |
| `nik_pengusaha` | `nik_pengusaha` | SE2026 - L BLOK II | 12 | d. Nomor Induk Kependudukan (NIK) | Text Input |
| `keg_utama` | `keg_utama` | SE2026 - L BLOK II | 13 | a. Apa kegiatan utama usaha/perusahaan ini? Tuliskan selengk | Text Input |
| `produk_sendiri_label` | `produk_sendiri` | SE2026 - L BLOK II | 13 | b1. Apakah memproduksi barang di lokasi ini? | Radio Group |
| `produk_sendiri_value` | `produk_sendiri` | SE2026 - L BLOK II | 13 | b1. Apakah memproduksi barang di lokasi ini? | Radio Group |
| `layanan_mamin_label` | `layanan_mamin` | SE2026 - L BLOK II | 13 | b2. Apakah menyediakan layanan makan minum? Ciri: terdapat k | Radio Group |
| `layanan_mamin_value` | `layanan_mamin` | SE2026 - L BLOK II | 13 | b2. Apakah menyediakan layanan makan minum? Ciri: terdapat k | Radio Group |
| `keg_penjualan_label` | `keg_penjualan` | SE2026 - L BLOK II | 13 | b3. Apakah melakukan penjualan barang? | Radio Group |
| `keg_penjualan_value` | `keg_penjualan` | SE2026 - L BLOK II | 13 | b3. Apakah melakukan penjualan barang? | Radio Group |
| `keg_jasa_label` | `keg_jasa` | SE2026 - L BLOK II | 13 | b4. Pilih salah satu aktivitas yang dilakukan: | Radio Group |
| `keg_jasa_value` | `keg_jasa` | SE2026 - L BLOK II | 13 | b4. Pilih salah satu aktivitas yang dilakukan: | Radio Group |
| `lokasi_usaha_label` | `lokasi_usaha` | SE2026 - L BLOK II | 13 | c. Di mana usaha tersebut biasa dilakukan? | Radio Group |
| `lokasi_usaha_value` | `lokasi_usaha` | SE2026 - L BLOK II | 13 | c. Di mana usaha tersebut biasa dilakukan? | Radio Group |
| `input` | `input` | SE2026 - L BLOK II | 13 | d. Apa input yang digunakan? Contoh: daging ikan, tepung; da | Text Area |
| `proses` | `proses` | SE2026 - L BLOK II | 13 | e. Bagaimana proses mengubah input tersebut menjadi produk o | Text Area |
| `produk` | `produk` | SE2026 - L BLOK II | 13 | f. Apa produk utama yang dihasilkan? | Text Input |
| `kbli_genai_label` | `kbli_genai` | SE2026 - L BLOK II | 13 | g. Kode KBLI | Radio Group |
| `kbli_genai_value` | `kbli_genai` | SE2026 - L BLOK II | 13 | g. Kode KBLI | Radio Group |
| `kbli_label` | `kbli` | SE2026 - L BLOK II | - | Pilih dari Master KBLI | Select |
| `kbli_value` | `kbli` | SE2026 - L BLOK II | - | Pilih dari Master KBLI | Select |
| `kategori` | `kategori` | SE2026 - L BLOK II | 13 | h. Kategori Lapangan Usaha: | Variable |
| `cek_kbli_pml_label` | `cek_kbli_pml` | SE2026 - L BLOK II | - | Cek Kategori & KBLI (Diisi oleh PML) | Radio Group |
| `cek_kbli_pml_value` | `cek_kbli_pml` | SE2026 - L BLOK II | - | Cek Kategori & KBLI (Diisi oleh PML) | Radio Group |
| `klasifikasi_label` | `klasifikasi` | SE2026 - L BLOK II | 13 | i. Jika usaha/perusahaan merupakan akomodasi jangka pendek,  | Radio Group |
| `klasifikasi_value` | `klasifikasi` | SE2026 - L BLOK II | 13 | i. Jika usaha/perusahaan merupakan akomodasi jangka pendek,  | Radio Group |
| `jaringan_label` | `jaringan` | SE2026 - L BLOK II | 14 | a. Apa jaringan usaha dari usaha/perusahaan ini? | Radio Group |
| `jaringan_value` | `jaringan` | SE2026 - L BLOK II | 14 | a. Apa jaringan usaha dari usaha/perusahaan ini? | Radio Group |
| `jumlah_kc` | `jumlah_kc` | SE2026 - L BLOK II | 14 | b. Berapa jumlah seluruh kantor cabang dan unit usaha yang b | Number |
| `nama_kp` | `nama_kp` | SE2026 - L BLOK II | 15 | a. Nama Kantor Pusat | Text Input |
| `alamat_kp` | `alamat_kp` | SE2026 - L BLOK II | 15 | b. Alamat Kantor Pusat | Text Area |
| `email_kp` | `email_kp` | SE2026 - L BLOK II | 15 | c. Email | Text Input |
| `negara_kp_label` | `negara_kp` | SE2026 - L BLOK II | 15 | d. Negara | Select |
| `negara_kp_value` | `negara_kp` | SE2026 - L BLOK II | 15 | d. Negara | Select |
| `prov_kp_label` | `prov_kp` | SE2026 - L BLOK II | 15 | e. Provinsi | Select |
| `prov_kp_value` | `prov_kp` | SE2026 - L BLOK II | 15 | e. Provinsi | Select |
| `kab_kp_label` | `kab_kp` | SE2026 - L BLOK II | 15 | f. Kabupaten/Kota | Select |
| `kab_kp_value` | `kab_kp` | SE2026 - L BLOK II | 15 | f. Kabupaten/Kota | Select |
| `internet_label` | `internet` | SE2026 - L BLOK II | 16 | a. Apakah usaha/perusahaan ini menggunakan internet dalam me | Radio Group |
| `internet_value` | `internet` | SE2026 - L BLOK II | 16 | a. Apakah usaha/perusahaan ini menggunakan internet dalam me | Radio Group |
| `internet_produksi_label` | `internet_produksi` | SE2026 - L BLOK II | 16 | b2. Produksi barang/jasa | Radio Group |
| `internet_produksi_value` | `internet_produksi` | SE2026 - L BLOK II | 16 | b2. Produksi barang/jasa | Radio Group |
| `internet_pesanan_label` | `internet_pesanan` | SE2026 - L BLOK II | 16 | b1. Menerima pesanan barang/jasa | Radio Group |
| `internet_pesanan_value` | `internet_pesanan` | SE2026 - L BLOK II | 16 | b1. Menerima pesanan barang/jasa | Radio Group |
| `internet_distribusi_label` | `internet_distribusi` | SE2026 - L BLOK II | 16 | b3. Distribusi barang/jasa | Radio Group |
| `internet_distribusi_value` | `internet_distribusi` | SE2026 - L BLOK II | 16 | b3. Distribusi barang/jasa | Radio Group |
| `internet_beli_label` | `internet_beli` | SE2026 - L BLOK II | 16 | b4. Membeli bahan baku online | Radio Group |
| `internet_beli_value` | `internet_beli` | SE2026 - L BLOK II | 16 | b4. Membeli bahan baku online | Radio Group |
| `internet_promosi_label` | `internet_promosi` | SE2026 - L BLOK II | 16 | b5. Promosi | Radio Group |
| `internet_promosi_value` | `internet_promosi` | SE2026 - L BLOK II | 16 | b5. Promosi | Radio Group |
| `internet_lainnya_label` | `internet_lainnya` | SE2026 - L BLOK II | 16 | b6. Lainnya | Radio Group |
| `internet_lainnya_value` | `internet_lainnya` | SE2026 - L BLOK II | 16 | b6. Lainnya | Radio Group |
| `digital_label` | `digital` | SE2026 - L BLOK II | 16 | c. Apakah usaha/perusahaan ini memanfaatkan teknologi digita | Radio Group |
| `digital_value` | `digital` | SE2026 - L BLOK II | 16 | c. Apakah usaha/perusahaan ini memanfaatkan teknologi digita | Radio Group |
| `produksi_lingkungan_label` | `produksi_lingkungan` | SE2026 - L BLOK II | 17 | a. Apakah usaha/perusahaan ini memproduksi barang/jasa yang  | Radio Group |
| `produksi_lingkungan_value` | `produksi_lingkungan` | SE2026 - L BLOK II | 17 | a. Apakah usaha/perusahaan ini memproduksi barang/jasa yang  | Radio Group |
| `perlindungan_lingkungan_label` | `perlindungan_lingkungan` | SE2026 - L BLOK II | 17 | b. Apakah usaha/perusahaan ini menggunakan input untuk tujua | Radio Group |
| `perlindungan_lingkungan_value` | `perlindungan_lingkungan` | SE2026 - L BLOK II | 17 | b. Apakah usaha/perusahaan ini menggunakan input untuk tujua | Radio Group |
| `produk_seni_label` | `produk_seni` | SE2026 - L BLOK II | 18 | Apakah usaha/perusahaan ini menggunakan produk karya seni, s | Radio Group |
| `produk_seni_value` | `produk_seni` | SE2026 - L BLOK II | 18 | Apakah usaha/perusahaan ini menggunakan produk karya seni, s | Radio Group |
| `halal_label` | `halal` | SE2026 - L BLOK II | 19 | a. Apakah usaha/perusahaan ini menghasilkan produk bersertif | Radio Group |
| `halal_value` | `halal` | SE2026 - L BLOK II | 19 | a. Apakah usaha/perusahaan ini menghasilkan produk bersertif | Radio Group |
| `sudah_halal` | `sudah_halal` | SE2026 - L BLOK II | 19 | b. Berapa jumlah varian produk yang sudah bersertifikat hala | Number |
| `belum_halal` | `belum_halal` | SE2026 - L BLOK II | 19 | c. Berapa jumlah varian produk yang belum bersertifikat hala | Number |
| `izin_edar_label` | `izin_edar` | SE2026 - L BLOK II | 20 | a. Apakah usaha/perusahaan ini memiliki izin edar? Rincian 2 | Radio Group |
| `izin_edar_value` | `izin_edar` | SE2026 - L BLOK II | 20 | a. Apakah usaha/perusahaan ini memiliki izin edar? Rincian 2 | Radio Group |
| `sudah_bpom` | `sudah_bpom` | SE2026 - L BLOK II | 20 | b. Berapa jumlah varian produk yang sudah memiliki izin edar | Number |
| `belum_bpom` | `belum_bpom` | SE2026 - L BLOK II | 20 | c. Berapa jumlah varian produk yang belum memiliki izin edar | Number |
| `mitra_kdkmp_label` | `mitra_kdkmp` | SE2026 - L BLOK II | 21 | Apakah usaha/perusahaan ini bermitra dengan Koperasi Desa/Ke | Radio Group |
| `mitra_kdkmp_value` | `mitra_kdkmp` | SE2026 - L BLOK II | 21 | Apakah usaha/perusahaan ini bermitra dengan Koperasi Desa/Ke | Radio Group |
| `peran_mbg_label` | `peran_mbg` | SE2026 - L BLOK II | 22 | Apakah usaha/perusahaan ini terlibat dalam program Makan Ber | Radio Group |
| `peran_mbg_value` | `peran_mbg` | SE2026 - L BLOK II | 22 | Apakah usaha/perusahaan ini terlibat dalam program Makan Ber | Radio Group |
| `barang_non_pddk_label` | `barang_non_pddk` | SE2026 - L BLOK II | 23 | a. Penjualan dan/atau pembelian barang | Radio Group |
| `barang_non_pddk_value` | `barang_non_pddk` | SE2026 - L BLOK II | 23 | a. Penjualan dan/atau pembelian barang | Radio Group |
| `jasa_non_pddk_label` | `jasa_non_pddk` | SE2026 - L BLOK II | 23 | b. Penjualan jasa | Radio Group |
| `jasa_non_pddk_value` | `jasa_non_pddk` | SE2026 - L BLOK II | 23 | b. Penjualan jasa | Radio Group |
| `beli_jasa_non_pddk_label` | `beli_jasa_non_pddk` | SE2026 - L BLOK II | 23 | c. Pembelian jasa | Radio Group |
| `beli_jasa_non_pddk_value` | `beli_jasa_non_pddk` | SE2026 - L BLOK II | 23 | c. Pembelian jasa | Radio Group |
| `tk_laki` | `tk_laki` | SE2026 - L BLOK II | 24 | a1. Pekerja laki-laki | Number |
| `tk_pr` | `tk_pr` | SE2026 - L BLOK II | 24 | b1. Pekerja perempuan | Number |
| `total_tk_jk` | `total_tk_jk` | SE2026 - L BLOK II | 24 | c1. Total pekerja (a1+b1) | Number |
| `cek_tk_jk_pml_label` | `cek_tk_jk_pml` | SE2026 - L BLOK II | - | Cek Pekerja (c1) (Diisi oleh PML) | Radio Group |
| `cek_tk_jk_pml_value` | `cek_tk_jk_pml` | SE2026 - L BLOK II | - | Cek Pekerja (c1) (Diisi oleh PML) | Radio Group |
| `tk_dibayar` | `tk_dibayar` | SE2026 - L BLOK II | 24 | a2. Pekerja dibayar | Number |
| `tk_tdk_dibayar` | `tk_tdk_dibayar` | SE2026 - L BLOK II | 24 | b2. Pekerja tidak dibayar | Number |
| `total_tk_bayar` | `total_tk_bayar` | SE2026 - L BLOK II | 24 | c2. Total pekerja (a2+b2) | Number |
| `cek_tk_bayar_pml_label` | `cek_tk_bayar_pml` | SE2026 - L BLOK II | - | Cek Pekerja (24. c2) (Diisi oleh PML) | Radio Group |
| `cek_tk_bayar_pml_value` | `cek_tk_bayar_pml` | SE2026 - L BLOK II | - | Cek Pekerja (24. c2) (Diisi oleh PML) | Radio Group |
| `tahun_operasi` | `tahun_operasi` | SE2026 - L BLOK II | 25 | Tahun berapa usaha/perusahaan ini mulai beroperasi secara ko | Masking |
| `gaji` | `gaji` | SE2026 - L BLOK II | 26 | a. Total upah dan gaji, serta jaminan sosial pegawai | Currency |
| `biaya_produksi` | `biaya_produksi` | SE2026 - L BLOK II | 26 | b. Biaya produksi | Currency |
| `biaya_pembelian` | `biaya_pembelian` | SE2026 - L BLOK II | 26 | c. Biaya pembelian barang yang terjual | Currency |
| `operasional` | `operasional` | SE2026 - L BLOK II | 26 | d. Biaya operasional (air, listrik, gas, internet, pulsa, pe | Currency |
| `non_operasional` | `non_operasional` | SE2026 - L BLOK II | 26 | e. Biaya non-operasional | Currency |
| `total_pengeluaran` | `total_pengeluaran` | SE2026 - L BLOK II | 26 | f. Total pengeluaran (a+b+c+d+e) | Currency |
| `cek_output26f_pml_label` | `cek_output26f_pml` | SE2026 - L BLOK II | - | Cek Rincian Pengeluaran 2025 (Diisi oleh PML) | Radio Group |
| `cek_output26f_pml_value` | `cek_output26f_pml` | SE2026 - L BLOK II | - | Cek Rincian Pengeluaran 2025 (Diisi oleh PML) | Radio Group |
| `nilai_pendapatan` | `nilai_pendapatan` | SE2026 - L BLOK II | 27 | a. Nilai $narasi barang dan jasa | Currency |
| `pendapatan_lain` | `pendapatan_lain` | SE2026 - L BLOK II | 27 | b. Pendapatan lainnya yang dihasilkan perusahaan | Currency |
| `total_pendapatan` | `total_pendapatan` | SE2026 - L BLOK II | 27 | c. Total nilai $narasi (a+b) | Currency |
| `cek_input27c_pml_label` | `cek_input27c_pml` | SE2026 - L BLOK II | - | Cek Rincian Pendapatan 2025 (Diisi oleh PML) | Radio Group |
| `cek_input27c_pml_value` | `cek_input27c_pml` | SE2026 - L BLOK II | - | Cek Rincian Pendapatan 2025 (Diisi oleh PML) | Radio Group |
| `pendapatan_online` | `pendapatan_online` | SE2026 - L BLOK II | 27 | d. Berapa persentase pendapatan yang dilakukan secara online | Number |
| `aset_usaha_thn` | `aset_usaha_thn` | SE2026 - L BLOK II | 28 | a. Nilai aset tanah dan bangunan pada 31 Desember 2025 | Currency |
| `aset_lain_thn` | `aset_lain_thn` | SE2026 - L BLOK II | 28 | b. Nilai aset selain tanah dan bangunan pada 31 Desember 202 | Currency |
| `total_aset_thn` | `total_aset_thn` | SE2026 - L BLOK II | 28 | c. Nilai total aset pada 31 Desember 2025 | Currency |
| `rentang_aset_thn_label` | `rentang_aset_thn` | SE2026 - L BLOK II | 28 | c1. Jika tidak dapat mengisikan nilai nominal, pilih nilai t | Radio Group |
| `rentang_aset_thn_value` | `rentang_aset_thn` | SE2026 - L BLOK II | 28 | c1. Jika tidak dapat mengisikan nilai nominal, pilih nilai t | Radio Group |
| `luas_tanah_thn` | `luas_tanah_thn` | SE2026 - L BLOK II | 28 | d. Berapa luas tanah yang dikuasai dan digunakan untuk kegia | Number |
| `cek_asetThn_pml_label` | `cek_asetThn_pml` | SE2026 - L BLOK II | - | Cek Rincian Aset 31 Des 2025 (Diisi oleh PML) | Radio Group |
| `cek_asetThn_pml_value` | `cek_asetThn_pml` | SE2026 - L BLOK II | - | Cek Rincian Aset 31 Des 2025 (Diisi oleh PML) | Radio Group |
| `pribadi` | `pribadi` | SE2026 - L BLOK II | 29 | a. Pribadi/Perorangan | DecimalInput |
| `non_profit` | `non_profit` | SE2026 - L BLOK II | 29 | b. Lembaga Nonprofit yang Melayani Rumah Tangga | DecimalInput |
| `publik` | `publik` | SE2026 - L BLOK II | 29 | c. Korporasi Publik | DecimalInput |
| `non_publik` | `non_publik` | SE2026 - L BLOK II | 29 | d. Korporasi Non Publik | DecimalInput |
| `pemerintah` | `pemerintah` | SE2026 - L BLOK II | 29 | e. Pemerintah | DecimalInput |
| `asing` | `asing` | SE2026 - L BLOK II | 29 | f. Asing | DecimalInput |
| `info_total` | `info_total` | SE2026 - L BLOK II | 29 | g. Total (a+b+c+d+e+f) = 100 % | Number |
| `gaji_bln` | `gaji_bln` | SE2026 - L BLOK II | 30 | a. Total upah dan gaji, serta jaminan sosial pegawai | Currency |
| `biaya_produksi_bln` | `biaya_produksi_bln` | SE2026 - L BLOK II | 30 | b. Biaya produksi | Currency |
| `biaya_pembelian_bln` | `biaya_pembelian_bln` | SE2026 - L BLOK II | 30 | c. Biaya pembelian barang yang terjual | Currency |
| `operasional_bln` | `operasional_bln` | SE2026 - L BLOK II | 30 | d. Biaya operasional (air, listrik, gas, internet, pulsa, pe | Currency |
| `non_operasional_bln` | `non_operasional_bln` | SE2026 - L BLOK II | 30 | e. Biaya non-operasional | Currency |
| `cek_output30f_pml_label` | `cek_output30f_pml` | SE2026 - L BLOK II | - | Cek Rincian Pengeluaran di satu bulan terakhir (Diisi oleh P | Radio Group |
| `cek_output30f_pml_value` | `cek_output30f_pml` | SE2026 - L BLOK II | - | Cek Rincian Pengeluaran di satu bulan terakhir (Diisi oleh P | Radio Group |
| `total_pengeluaran_bln` | `total_pengeluaran_bln` | SE2026 - L BLOK II | 30 | f. Total pengeluaran (a+b+c+d+e) | Currency |
| `nilai_pendapatan_bln` | `nilai_pendapatan_bln` | SE2026 - L BLOK II | 31 | a. Nilai $narasi barang dan jasa | Currency |
| `pendapatan_lain_bln` | `pendapatan_lain_bln` | SE2026 - L BLOK II | 31 | b. Pendapatan lainnya yang dihasilkan | Currency |
| `total_pendapatan_bln` | `total_pendapatan_bln` | SE2026 - L BLOK II | 31 | c. Total nilai $narasi (a+b) | Currency |
| `cek_input31c_pml_label` | `cek_input31c_pml` | SE2026 - L BLOK II | - | Cek Rincian Pendapatan di satu bulan terakhir (Diisi oleh PM | Radio Group |
| `cek_input31c_pml_value` | `cek_input31c_pml` | SE2026 - L BLOK II | - | Cek Rincian Pendapatan di satu bulan terakhir (Diisi oleh PM | Radio Group |
| `pendapatan_online_bln` | `pendapatan_online_bln` | SE2026 - L BLOK II | 31 | d. Berapa persentase pendapatan yang dilakukan secara online | Number |
| `aset_tanah_bln` | `aset_tanah_bln` | SE2026 - L BLOK II | 32 | a. Nilai aset tanah dan bangunan pada akhir bulan yang lalu | Currency |
| `aset_lain_bln` | `aset_lain_bln` | SE2026 - L BLOK II | 32 | b. Nilai aset selain tanah dan bangunan pada akhir bulan yan | Currency |
| `total_aset_bln` | `total_aset_bln` | SE2026 - L BLOK II | 32 | c. Nilai total aset pada akhir bulan yang lalu* | Variable |
| `rentang_aset_bln_label` | `rentang_aset_bln` | SE2026 - L BLOK II | 32 | c1. Jika tidak dapat mengisikan nilai nominal, pilih nilai t | Radio Group |
| `rentang_aset_bln_value` | `rentang_aset_bln` | SE2026 - L BLOK II | 32 | c1. Jika tidak dapat mengisikan nilai nominal, pilih nilai t | Radio Group |
| `luas_tanah_bln` | `luas_tanah_bln` | SE2026 - L BLOK II | 32 | d. Berapa luas tanah yang dikuasai dan digunakan untuk kegia | Number |
| `cek_asetBln_pml_label` | `cek_asetBln_pml` | SE2026 - L BLOK II | - | Cek Rincian aset pada akhir bulan yang lalu (Diisi oleh PML) | Radio Group |
| `cek_asetBln_pml_value` | `cek_asetBln_pml` | SE2026 - L BLOK II | - | Cek Rincian aset pada akhir bulan yang lalu (Diisi oleh PML) | Radio Group |
| `pribadi_didirikan` | `pribadi_didirikan` | SE2026 - L BLOK II | 33 | a. Pribadi/Perorangan | DecimalInput |
| `nonprofit_didirikan` | `nonprofit_didirikan` | SE2026 - L BLOK II | 33 | b. Lembaga Nonprofit yang Melayani Rumah Tangga | DecimalInput |
| `publik_didirikan` | `publik_didirikan` | SE2026 - L BLOK II | 33 | c. Korporasi publik (%) | DecimalInput |
| `nonpublik_didirikan` | `nonpublik_didirikan` | SE2026 - L BLOK II | 33 | d. Korporasi Non Publik | DecimalInput |
| `pemerintah_didirikan` | `pemerintah_didirikan` | SE2026 - L BLOK II | 33 | e. Pemerintah | DecimalInput |
| `asing_didirikan` | `asing_didirikan` | SE2026 - L BLOK II | 33 | f. Asing | DecimalInput |
| `info_total_didirikan` | `info_total_didirikan` | SE2026 - L BLOK II | 33 | g. Total (a+b+c+d+e+f) = 100 % | Number |
| `pilih_umkm_options` | `pilih_umkm_options` | - | - | Opsi Pilih UMKM dalam satu SLS yang sama | Variable |
| `kode_keberadaan_usaha` | `kode_keberadaan_usaha` | - | - | Pilihan untuk keberadaan Usaha | Variable |
| `skala_usaha` | `skala_usaha` | - | - | skala_usaha | Variable |
| `is_prelist2` | `is_prelist2` | - | - | Is_Prelist2 | Variable |
| `id_pmss` | `id_pmss` | - | - | id_pmss | Variable |
| `idsbr` | `idsbr` | - | - | ID SBR | Variable |
| `alamat_usaha_var` | `alamat_usaha_var` | - | 8 | c. Alamat usaha/perusahaan | Variable |
| `alamat_usaha` | `alamat_usaha` | - | - | alamat_usaha | Variable |
| `hasilCekNIB` | `hasilCekNIB` | - | - | ​ | Variable |
| `pengusaha_var_prelist` | `pengusaha_var_prelist` | - | - | pengusaha_var_prelist | Variable |
| `hasilPemadananNIK_l` | `hasilPemadananNIK_l` | - | - | Hasil Pengecekkan NIK | Variable |
| `jenis_kegiatan` | `jenis_kegiatan` | - | - | jenis_kegiatan | Variable |
| `kbli_prelist` | `kbli_prelist` | - | - | kbli_prelist | Variable |
| `kbli_genai_cawi` | `kbli_genai_cawi` | - | - | kbli_genai_cawi | Variable |
| `kbli_cawi` | `kbli_cawi` | - | - | kbli_cawi | Variable |
| `kbli_akhir` | `kbli_akhir` | - | - | KBLI Akhir | Variable |
| `kategori_2025` | `kategori_2025` | - | - | kategori_2025 | Variable |
| `msg_error_kategori` | `msg_error_kategori` | - | - |  | Variable |
| `total_tk_jk_var` | `total_tk_jk_var` | - | - | total_tk_jk_var | Variable |
| `total_tk_bayar_var` | `total_tk_bayar_var` | - | - | total_tk_bayar_var | Variable |
| `total_pengeluaran_var` | `total_pengeluaran_var` | - | - | total_pengeluaran_var | Variable |
| `total_pendapatan_var` | `total_pendapatan_var` | - | - | total_pendapatan_var | Variable |
| `total_aset_thn_var` | `total_aset_thn_var` | - | - | total_aset_thn_var | Variable |
| `info_total_var` | `info_total_var` | - | - | info_total_var | Variable |
| `total_pengeluaran_bln_var` | `total_pengeluaran_bln_var` | - | - | total_pengeluaran_bln | Variable |
| `total_pendapatan_bln_var` | `total_pendapatan_bln_var` | - | - | total_pendapatan_bln_var | Variable |
| `cek5` | `cek5` | - | - | New Question | Variable |
| `info_total_didirikan_var` | `info_total_didirikan_var` | - | - | info_total_didirikan_var | Variable |
| `assignment_id` | `assignment_id` | - | - |  | - |
| `index1` | `index1` | - | - |  | - |
| `level_1_full_code` | `level_1_full_code` | - | - |  | - |
| `level_2_full_code` | `level_2_full_code` | - | - |  | - |
| `art_pengusaha_filter` | `art_pengusaha_filter` | - | - |  | - |
| `assignment_date_modified` | `assignment_date_modified` | - | - |  | - |
| `assignment_id_timestamp` | `assignment_id_timestamp` | - | - |  | - |
| `assignment_listing` | `assignment_listing` | - | - |  | - |
| `assignment_status_alias` | `assignment_status_alias` | - | - |  | - |
| `assignment_status_id` | `assignment_status_id` | - | - |  | - |
| `cek_nib` | `cek_nib` | - | - |  | - |
| `is_active` | `is_active` | - | - |  | - |
| `level_1_code` | `level_1_code` | - | - |  | - |
| `level_1_name` | `level_1_name` | - | - |  | - |
| `level_10_code` | `level_10_code` | - | - |  | - |
| `level_10_full_code` | `level_10_full_code` | - | - |  | - |
| `level_10_name` | `level_10_name` | - | - |  | - |
| `level_2_code` | `level_2_code` | - | - |  | - |
| `level_2_name` | `level_2_name` | - | - |  | - |
| `level_3_code` | `level_3_code` | - | - |  | - |
| `level_3_full_code` | `level_3_full_code` | - | - |  | - |
| `level_3_name` | `level_3_name` | - | - |  | - |
| `level_4_code` | `level_4_code` | - | - |  | - |
| `level_4_full_code` | `level_4_full_code` | - | - |  | - |
| `level_4_name` | `level_4_name` | - | - |  | - |
| `level_5_code` | `level_5_code` | - | - |  | - |
| `level_5_full_code` | `level_5_full_code` | - | - |  | - |
| `level_5_name` | `level_5_name` | - | - |  | - |
| `level_6_code` | `level_6_code` | - | - |  | - |
| `level_6_full_code` | `level_6_full_code` | - | - |  | - |
| `level_6_name` | `level_6_name` | - | - |  | - |
| `level_7_code` | `level_7_code` | - | - |  | - |
| `level_7_full_code` | `level_7_full_code` | - | - |  | - |
| `level_7_name` | `level_7_name` | - | - |  | - |
| `level_8_code` | `level_8_code` | - | - |  | - |
| `level_8_full_code` | `level_8_full_code` | - | - |  | - |
| `level_8_name` | `level_8_name` | - | - |  | - |
| `level_9_code` | `level_9_code` | - | - |  | - |
| `level_9_full_code` | `level_9_full_code` | - | - |  | - |
| `level_9_name` | `level_9_name` | - | - |  | - |
| `survey_period_id` | `survey_period_id` | - | - |  | - |
| `survey_period_name` | `survey_period_name` | - | - |  | - |

### Tabel `tgr_fd68e454.root_table`

| Kolom | DataKey | Blok | No. Rincian | Label | Tipe |
|---|---|---|---|---|---|
| `mulai` | `mulai` | PENGANTAR | - | Waktu Mulai | NowInput |
| `kunjungan_1` | `kunjungan_1` | PENGANTAR | - | Waktu Kunjungan I | NowInput |
| `catatan_1` | `catatan_1` | PENGANTAR | - | Catatan Kunjungan I | Text Area |
| `kunjungan_2` | `kunjungan_2` | PENGANTAR | - | Waktu Kunjungan II Waktu Kunjungan II Hanya Dapat Diisi Empa | NowInput |
| `catatan_2` | `catatan_2` | PENGANTAR | - | Catatan Kunjungan II | Text Area |
| `kunjungan_3` | `kunjungan_3` | PENGANTAR | - | Waktu Kunjungan III Waktu Kunjungan III Hanya Dapat Diisi Em | NowInput |
| `alasan_nr_label` | `alasan_nr` | PENGANTAR | - | Alasan Nonrespon | Radio Group |
| `alasan_nr_value` | `alasan_nr` | PENGANTAR | - | Alasan Nonrespon | Radio Group |
| `catatan_3` | `catatan_3` | PENGANTAR | - | Catatan Kunjungan III | Text Area |
| `kunjungan_pml` | `kunjungan_pml` | PENGANTAR | - | Waktu Kunjungan PML | NowInput |
| `geotag_pml_accuracy` | `geotag_pml` | PENGANTAR | - | Geotaging oleh PML | GpsInput |
| `geotag_pml_latitude` | `geotag_pml` | PENGANTAR | - | Geotaging oleh PML | GpsInput |
| `geotag_pml_longitude` | `geotag_pml` | PENGANTAR | - | Geotaging oleh PML | GpsInput |
| `catatan_pml` | `catatan_pml` | PENGANTAR | - | Catatan Kunjungan PML | Text Area |
| `prov` | `prov` | IDENTITAS WILAYAH | 1 | Provinsi | Text Input |
| `kab` | `kab` | IDENTITAS WILAYAH | 2 | Kabupaten/Kota | Text Input |
| `kec` | `kec` | IDENTITAS WILAYAH | 3 | Kecamatan | Text Input |
| `desa` | `desa` | IDENTITAS WILAYAH | 4 | Desa/Kelurahan | Text Input |
| `ubah_wilayah_label` | `ubah_wilayah` | IDENTITAS WILAYAH | - | Apakah Terdapat Perubahan Wilayah? | Radio Group |
| `ubah_wilayah_value` | `ubah_wilayah` | IDENTITAS WILAYAH | - | Apakah Terdapat Perubahan Wilayah? | Radio Group |
| `kab_baru_label` | `kab_baru` | IDENTITAS WILAYAH | 2 | Kabupaten/Kota | Select |
| `kab_baru_value` | `kab_baru` | IDENTITAS WILAYAH | 2 | Kabupaten/Kota | Select |
| `kec_baru_label` | `kec_baru` | IDENTITAS WILAYAH | 3 | Kecamatan | Select |
| `kec_baru_value` | `kec_baru` | IDENTITAS WILAYAH | 3 | Kecamatan | Select |
| `desa_baru_label` | `desa_baru` | IDENTITAS WILAYAH | 4 | Desa/Kelurahan | Select |
| `desa_baru_value` | `desa_baru` | IDENTITAS WILAYAH | 4 | Desa/Kelurahan | Select |
| `klas_desa` | `klas_desa` | IDENTITAS WILAYAH | 5 | Klasifikasi Desa/Kelurahan | Text Input |
| `kode_sls` | `kode_sls` | IDENTITAS WILAYAH | 6 | Kode SLS/Non-SLS/Sub-SLS | Text Input |
| `nama_sls` | `nama_sls` | IDENTITAS WILAYAH | 7 | Nama SLS/Non-SLS | Text Input |
| `ubah_sls_label` | `ubah_sls` | IDENTITAS WILAYAH | 8 | Apakah mengalami perubahan SLS (pemekaran/penggabungan/perub | Radio Group |
| `ubah_sls_value` | `ubah_sls` | IDENTITAS WILAYAH | 8 | Apakah mengalami perubahan SLS (pemekaran/penggabungan/perub | Radio Group |
| `nama_sls_lap` | `nama_sls_lap` | IDENTITAS WILAYAH | 9 | Nama SLS/Non-SLS Lapangan | Text Input |
| `kodepos` | `kodepos` | IDENTITAS WILAYAH | 10 | Kodepos | Text Input |
| `jalan_domisili_cawi` | `jalan_domisili_cawi` | IDENTITAS WILAYAH | - | Nama Jalan/Gang/Komplek/Gedung/dll (Tuliskan dengan rinci) | Text Area |
| `nomor_domisili_cawi` | `nomor_domisili_cawi` | IDENTITAS WILAYAH | - | Blok/Nomor Rumah (Jika tidak ada nomor rumah, tulis strip (- | Text Input |
| `domisili_cawi_label` | `domisili_cawi` | IDENTITAS WILAYAH | - | Apakah alamat di atas sesuai dengan alamat pada Kartu Keluar | Radio Group |
| `domisili_cawi_value` | `domisili_cawi` | IDENTITAS WILAYAH | - | Apakah alamat di atas sesuai dengan alamat pada Kartu Keluar | Radio Group |
| `jenis_prelist` | `jenis_prelist` | SE2026 - P | - | Jenis Prelist | Variable |
| `is_new_label` | `is_new` | SE2026 - P | - | Tambah : Pilih jenis assignment yang akan ditambahkan | Radio Group |
| `is_new_value` | `is_new` | SE2026 - P | - | Tambah : Pilih jenis assignment yang akan ditambahkan | Radio Group |
| `pilih_umkm_label` | `pilih_umkm` | SE2026 - P | - | Daftar Usaha Non Prelist Pilih "Tidak Ditemukan" jika nama u | Select |
| `pilih_umkm_value` | `pilih_umkm` | SE2026 - P | - | Daftar Usaha Non Prelist Pilih "Tidak Ditemukan" jika nama u | Select |
| `nama_lookup_umkm` | `nama_lookup_umkm` | SE2026 - P | - | Nama dari Lookup | Variable |
| `nama_usaha_bang` | `nama_usaha_bang` | SE2026 - P | - | Nama Bangunan/ Usaha/ Perusahaan $ket | Text Input |
| `no_kk` | `no_kk` | SE2026 - P | - | Nomor KK $ket | Text Input |
| `nik` | `nik` | SE2026 - P | - | NIK $ket | Text Input |
| `nama_kk` | `nama_kk` | SE2026 - P | - | Nama Kepala Keluarga (KK) $ket | Text Input |
| `htmlHasilPemadananNIK_p` | `htmlHasilPemadananNIK_p` | SE2026 - P | - | ‎ Hasil Pengecekan NIK | Variable |
| `nama_ak_lain` | `nama_ak_lain` | SE2026 - P | - | Nama Anggota Keluarga Lainnya $ket | Text Input |
| `alamat_lookup_umkm` | `alamat_lookup_umkm` | SE2026 - P | - | Alamat dari lookup | Variable |
| `jumlah_usaha_prelist` | `jumlah_usaha_prelist` | SE2026 - P | - | Jumlah Usaha yang Dimiliki Seluruh Anggota Keluarga (Sumber: | Text Input |
| `ada_keluarga_label` | `ada_keluarga` | SE2026 - P | - | Keberadaan Keluarga | Radio Group |
| `ada_keluarga_value` | `ada_keluarga` | SE2026 - P | - | Keberadaan Keluarga | Radio Group |
| `ada_bang_usaha_label` | `ada_bang_usaha` | SE2026 - P | - | Keberadaan Bangunan Lainnya/ Usaha | Radio Group |
| `ada_bang_usaha_value` | `ada_bang_usaha` | SE2026 - P | - | Keberadaan Bangunan Lainnya/ Usaha | Radio Group |
| `alamat_prelist` | `alamat_prelist` | SE2026 - P | - | Alamat (Prelist) | Text Area |
| `jalan_domisili` | `jalan_domisili` | SE2026 - P | - | Nama Jalan/Gang/Komplek/Gedung/dll (Tuliskan dengan rinci) | Text Area |
| `nomor_domisili` | `nomor_domisili` | SE2026 - P | - | Blok/Nomor Rumah (Jika tidak ada nomor rumah, tulis strip (- | Text Input |
| `domisili_label` | `domisili` | SE2026 - P | - | Apakah alamat tersebut sesuai dengan alamat pada Kartu Kelua | Radio Group |
| `domisili_value` | `domisili` | SE2026 - P | - | Apakah alamat tersebut sesuai dengan alamat pada Kartu Kelua | Radio Group |
| `no_bangunan_terbesar` | `no_bangunan_terbesar` | SE2026 - P | - | NOMOR URUT BANGUNAN TERBESAR: | Variable |
| `no_bang` | `no_bang` | SE2026 - P | - | Nomor Urut Bangunan | Number |
| `kode_bang_label` | `kode_bang` | SE2026 - P | - | Kode Penggunaan Bangunan | Radio Group |
| `kode_bang_value` | `kode_bang` | SE2026 - P | - | Kode Penggunaan Bangunan | Radio Group |
| `geotag_accuracy` | `geotag` | SE2026 - P | - | Geotagging | GpsInput |
| `geotag_latitude` | `geotag` | SE2026 - P | - | Geotagging | GpsInput |
| `geotag_longitude` | `geotag` | SE2026 - P | - | Geotagging | GpsInput |
| `foto_depan_p_filename` | `foto_depan_p` | SE2026 - P | - | Foto tampak depan (harus mencakup atap dan dinding) | PhotoInput |
| `foto_depan_p_uri` | `foto_depan_p` | SE2026 - P | - | Foto tampak depan (harus mencakup atap dan dinding) | PhotoInput |
| `foto_depan_p_url` | `foto_depan_p` | SE2026 - P | - | Foto tampak depan (harus mencakup atap dan dinding) | PhotoInput |
| `jumlah_ak_kk` | `jumlah_ak_kk` | SE2026 - P | - | Jumlah Anggota Keluarga Berdasarkan Kartu Keluarga | Number |
| `jumlah_ak` | `jumlah_ak` | SE2026 - P | - | Jumlah Anggota Keluarga Yang menetap di dalam bangunan tempa | Text Input |
| `usaha_kos_label` | `usaha_kos` | SE2026 - P | - | Apakah $namaKK atau anggota keluarga dari $namaKK memiliki u | Radio Group |
| `usaha_kos_value` | `usaha_kos` | SE2026 - P | - | Apakah $namaKK atau anggota keluarga dari $namaKK memiliki u | Radio Group |
| `usaha_keliling_label` | `usaha_keliling` | SE2026 - P | - | Apakah $namaKK atau anggota keluarga dari $namaKK memiliki u | Radio Group |
| `usaha_keliling_value` | `usaha_keliling` | SE2026 - P | - | Apakah $namaKK atau anggota keluarga dari $namaKK memiliki u | Radio Group |
| `usaha_online_label` | `usaha_online` | SE2026 - P | - | Apakah $namaKK atau anggota keluarga dari $namaKK memiliki u | Radio Group |
| `usaha_online_value` | `usaha_online` | SE2026 - P | - | Apakah $namaKK atau anggota keluarga dari $namaKK memiliki u | Radio Group |
| `usaha_bongkar_label` | `usaha_bongkar` | SE2026 - P | - | Apakah $namaKK atau anggota keluarga dari $namaKK memiliki u | Radio Group |
| `usaha_bongkar_value` | `usaha_bongkar` | SE2026 - P | - | Apakah $namaKK atau anggota keluarga dari $namaKK memiliki u | Radio Group |
| `usaha_konstruksi_label` | `usaha_konstruksi` | SE2026 - P | - | Apakah $namaKK atau anggota keluarga dari $namaKK memiliki u | Radio Group |
| `usaha_konstruksi_value` | `usaha_konstruksi` | SE2026 - P | - | Apakah $namaKK atau anggota keluarga dari $namaKK memiliki u | Radio Group |
| `usaha_lain_label` | `usaha_lain` | SE2026 - P | - | Apakah $namaKK atau anggota keluarga dari $namaKK memiliki u | Radio Group |
| `usaha_lain_value` | `usaha_lain` | SE2026 - P | - | Apakah $namaKK atau anggota keluarga dari $namaKK memiliki u | Radio Group |
| `tanaman_pangan_label` | `tanaman_pangan` | SE2026 - P | - | Apakah $namaKK atau anggota keluarga dari $namaKK selama set | Radio Group |
| `tanaman_pangan_value` | `tanaman_pangan` | SE2026 - P | - | Apakah $namaKK atau anggota keluarga dari $namaKK selama set | Radio Group |
| `hortikultura_label` | `hortikultura` | SE2026 - P | - | Apakah $namaKK atau anggota keluarga dari $namaKK selama set | Radio Group |
| `hortikultura_value` | `hortikultura` | SE2026 - P | - | Apakah $namaKK atau anggota keluarga dari $namaKK selama set | Radio Group |
| `perkebunan_label` | `perkebunan` | SE2026 - P | - | Apakah $namaKK atau anggota keluarga dari $namaKK selama set | Radio Group |
| `perkebunan_value` | `perkebunan` | SE2026 - P | - | Apakah $namaKK atau anggota keluarga dari $namaKK selama set | Radio Group |
| `peternakan_label` | `peternakan` | SE2026 - P | - | Apakah $namaKK atau anggota keluarga dari $namaKK selama set | Radio Group |
| `peternakan_value` | `peternakan` | SE2026 - P | - | Apakah $namaKK atau anggota keluarga dari $namaKK selama set | Radio Group |
| `kehutanan_label` | `kehutanan` | SE2026 - P | - | Apakah $namaKK atau anggota keluarga dari $namaKK selama set | Radio Group |
| `kehutanan_value` | `kehutanan` | SE2026 - P | - | Apakah $namaKK atau anggota keluarga dari $namaKK selama set | Radio Group |
| `perikanan_label` | `perikanan` | SE2026 - P | - | Apakah $namaKK atau anggota keluarga dari $namaKK selama set | Radio Group |
| `perikanan_value` | `perikanan` | SE2026 - P | - | Apakah $namaKK atau anggota keluarga dari $namaKK selama set | Radio Group |
| `jasa_pertanian_label` | `jasa_pertanian` | SE2026 - P | - | Apakah $namaKK atau anggota keluarga dari $namaKK selama set | Radio Group |
| `jasa_pertanian_value` | `jasa_pertanian` | SE2026 - P | - | Apakah $namaKK atau anggota keluarga dari $namaKK selama set | Radio Group |
| `jumlah_usaha_ditemukan` | `jumlah_usaha_ditemukan` | SE2026 - P | - | Jumlah usaha yang ditemukan Jumlah usaha akan terisi dengan  | Variable |
| `dtsen_nama_kk` | `dtsen_nama_kk` | SE2026 - L BLOK III | 1 | a. Nama Kepala Keluarga | Variable |
| `dtsen_no_kk` | `dtsen_no_kk` | SE2026 - L BLOK III | 1 | c. Nomor kartu keluarga | Variable |
| `jml_kk` | `jml_kk` | SE2026 - L BLOK III | 2 | a. Jumlah anggota keluarga sesuai KK | Variable |
| `jml_kk_update` | `jml_kk_update` | SE2026 - L BLOK III | 2 | b. Jumlah anggota keluarga sesuai hasil pendataan Jumlah ang | Variable |
| `jns_bangunan_label` | `jns_bangunan` | SE2026 - L BLOK IV | 1 | a. Apa jenis bangunan tempat tinggal yang ditempati? | Radio Group |
| `jns_bangunan_value` | `jns_bangunan` | SE2026 - L BLOK IV | 1 | a. Apa jenis bangunan tempat tinggal yang ditempati? | Radio Group |
| `jns_bangunan_lain` | `jns_bangunan_lain` | SE2026 - L BLOK IV | 1 | a. Jenis bangunan tempat tinggal kode 5.Lainnya: ........... | Text Input |
| `nm_apt` | `nm_apt` | SE2026 - L BLOK IV | 1 | b. Jika apartemen/rumah susun , sebutkan Nama/Nomor Lantai:  | Text Input |
| `jml_ak_tinggal` | `jml_ak_tinggal` | SE2026 - L BLOK IV | 2 | a. Berapa jumlah keluarga yang tinggal dalam 1 rumah/tempat  | Number |
| `status_kepemilikan_label` | `status_kepemilikan` | SE2026 - L BLOK IV | 3 | a. Apa status kepemilikan bangunan tempat tinggal yang ditem | Radio Group |
| `status_kepemilikan_value` | `status_kepemilikan` | SE2026 - L BLOK IV | 3 | a. Apa status kepemilikan bangunan tempat tinggal yang ditem | Radio Group |
| `status_kepemilikan_lain` | `status_kepemilikan_lain` | SE2026 - L BLOK IV | 3 | a. Deskripsi status kepemilikan bangunan tempat tinggal yang | Text Input |
| `bukti_kepemilikan_label` | `bukti_kepemilikan` | SE2026 - L BLOK IV | 3 | b. Jika tempat tinggal milik sendiri , apa jenis bukti kepem | Radio Group |
| `bukti_kepemilikan_value` | `bukti_kepemilikan` | SE2026 - L BLOK IV | 3 | b. Jika tempat tinggal milik sendiri , apa jenis bukti kepem | Radio Group |
| `sewa_sendiri` | `sewa_sendiri` | SE2026 - L BLOK IV | a | Jika milik sendiri/bebas sewa , perkiraan harga sewa sebulan | Currency |
| `sewa_kontrak` | `sewa_kontrak` | SE2026 - L BLOK IV | b | Jika kontrak/sewa , nilai kontrak sebulan: | Currency |
| `sewa_dinas` | `sewa_dinas` | SE2026 - L BLOK IV | c | Jika dinas atau lainnya , perkiraan nilai sewa sebulan: | Currency |
| `luas_lantai` | `luas_lantai` | SE2026 - L BLOK IV | 5 | Berapa luas lantai bangunan tempat tinggal? (m²) | Number |
| `jns_lantai_label` | `jns_lantai` | SE2026 - L BLOK IV | 6 | a. Apakah bahan bangunan utama lantai rumah terluas? | Radio Group |
| `jns_lantai_value` | `jns_lantai` | SE2026 - L BLOK IV | 6 | a. Apakah bahan bangunan utama lantai rumah terluas? | Radio Group |
| `kondisi_lantai_label` | `kondisi_lantai` | SE2026 - L BLOK IV | 6 | b. Kondisi Lantai | Radio Group |
| `kondisi_lantai_value` | `kondisi_lantai` | SE2026 - L BLOK IV | 6 | b. Kondisi Lantai | Radio Group |
| `jns_dinding_label` | `jns_dinding` | SE2026 - L BLOK IV | 7 | a. Apakah bahan bangunan utama dinding rumah terluas? | Radio Group |
| `jns_dinding_value` | `jns_dinding` | SE2026 - L BLOK IV | 7 | a. Apakah bahan bangunan utama dinding rumah terluas? | Radio Group |
| `kondisi_dinding_label` | `kondisi_dinding` | SE2026 - L BLOK IV | 7 | b. Kondisi Dinding | Radio Group |
| `kondisi_dinding_value` | `kondisi_dinding` | SE2026 - L BLOK IV | 7 | b. Kondisi Dinding | Radio Group |
| `jns_atap_label` | `jns_atap` | SE2026 - L BLOK IV | 8 | a. Apakah bahan bangunan utama atap rumah terluas? | Radio Group |
| `jns_atap_value` | `jns_atap` | SE2026 - L BLOK IV | 8 | a. Apakah bahan bangunan utama atap rumah terluas? | Radio Group |
| `kondisi_atap_label` | `kondisi_atap` | SE2026 - L BLOK IV | 8 | b. Kondisi Atap | Radio Group |
| `kondisi_atap_value` | `kondisi_atap` | SE2026 - L BLOK IV | 8 | b. Kondisi Atap | Radio Group |
| `tempat_bab_label` | `tempat_bab` | SE2026 - L BLOK IV | 9 | Apakah memiliki fasilitas tempat buang air besar dan siapa s | Radio Group |
| `tempat_bab_value` | `tempat_bab` | SE2026 - L BLOK IV | 9 | Apakah memiliki fasilitas tempat buang air besar dan siapa s | Radio Group |
| `jns_closet_label` | `jns_closet` | SE2026 - L BLOK IV | 10 | Apakah jenis kloset yang digunakan? | Radio Group |
| `jns_closet_value` | `jns_closet` | SE2026 - L BLOK IV | 10 | Apakah jenis kloset yang digunakan? | Radio Group |
| `buang_tinja_label` | `buang_tinja` | SE2026 - L BLOK IV | 11 | Di manakah tempat pembuangan akhir tinja? | Radio Group |
| `buang_tinja_value` | `buang_tinja` | SE2026 - L BLOK IV | 11 | Di manakah tempat pembuangan akhir tinja? | Radio Group |
| `air_minum_label` | `air_minum` | SE2026 - L BLOK IV | 12 | Apakah sumber air utama yang digunakan keluarga untuk minum? | Radio Group |
| `air_minum_value` | `air_minum` | SE2026 - L BLOK IV | 12 | Apakah sumber air utama yang digunakan keluarga untuk minum? | Radio Group |
| `sumber_penerangan_label` | `sumber_penerangan` | SE2026 - L BLOK IV | 13 | Apakah sumber utama penerangan rumah tangga ini? | Radio Group |
| `sumber_penerangan_value` | `sumber_penerangan` | SE2026 - L BLOK IV | 13 | Apakah sumber utama penerangan rumah tangga ini? | Radio Group |
| `jml_meteran` | `jml_meteran` | SE2026 - L BLOK IV | 14 | a. Jika listrik PLN dengan meteran , berapa banyak unit mete | Number |
| `listrik_sebulan` | `listrik_sebulan` | SE2026 - L BLOK IV | 15 | a. Berapa nilai pengeluaran listrik sebulan? (Dapat mengguna | Currency |
| `pulsa_sebulan` | `pulsa_sebulan` | SE2026 - L BLOK IV | 15 | b. Berapa pengeluaran pulsa dan internet seluruh anggota kel | Currency |
| `pengeluaran_makanan_mingguan` | `pengeluaran_makanan_mingguan` | SE2026 - L BLOK IV | 16 | a. Berapa rata-rata pengeluaran makanan keluarga seminggu? | Currency |
| `pengeluaran_non_makan_bulanan` | `pengeluaran_non_makan_bulanan` | SE2026 - L BLOK IV | 16 | b. Berapa rata-rata pengeluaran bukan makanan rutin keluarga | Currency |
| `pengeluaran_non_makan_tahunan` | `pengeluaran_non_makan_tahunan` | SE2026 - L BLOK IV | 16 | c. Berapa rata-rata pengeluaran bukan makanan rutin keluarga | Currency |
| `jumlah_tabung3kg_new` | `jumlah_tabung3kg_new` | SE2026 - L BLOK IV | a | Tabung gas 3 kg (unit) | Number |
| `jumlah_tabung5kg_new` | `jumlah_tabung5kg_new` | SE2026 - L BLOK IV | b | Tabung gas 5,5 kg atau lebih (unit) | Number |
| `jumlah_kulkas_new` | `jumlah_kulkas_new` | SE2026 - L BLOK IV | c | Lemari es/kulkas (unit) | Number |
| `jumlah_ac_new` | `jumlah_ac_new` | SE2026 - L BLOK IV | d | Air Conditioner (AC) (unit) | Number |
| `jumlah_emas_new` | `jumlah_emas_new` | SE2026 - L BLOK IV | e | Emas/perhiasan (gram) | Number |
| `jumlah_laptop_new` | `jumlah_laptop_new` | SE2026 - L BLOK IV | f | Komputer/laptop/tablet: (unit) | Number |
| `jumlah_motor_new` | `jumlah_motor_new` | SE2026 - L BLOK IV | g | i. Sepeda motor (termasuk sepeda motor listrik): | Number |
| `nilai_motor` | `nilai_motor` | SE2026 - L BLOK IV | g | ii. Total nilai aset sepeda motor (rupiah) | Currency |
| `jumlah_mobil_new` | `jumlah_mobil_new` | SE2026 - L BLOK IV | h | i. Mobil (termasuk mobil listrik): | Number |
| `nilai_mobil` | `nilai_mobil` | SE2026 - L BLOK IV | h | ii. Total nilai aset mobil (rupiah) | Currency |
| `jumlah_lahan_new` | `jumlah_lahan_new` | SE2026 - L BLOK IV | a | i. Jumlah tanah/lahan di tempat lain (selain yang ditempati) | Number |
| `nilai_lahan` | `nilai_lahan` | SE2026 - L BLOK IV | a | ii. Total nilai harga jual tanah/lahan di tempat lain (selai | Currency |
| `jumlah_rumah_new` | `jumlah_rumah_new` | SE2026 - L BLOK IV | b | i. Jumlah rumah/bangunan di tempat lain (selain yang ditempa | Number |
| `nilai_rumah` | `nilai_rumah` | SE2026 - L BLOK IV | b | ii. Total nilai harga jual rumah/bangunan di tempat lain (se | Currency |
| `foto_depan_filename` | `foto_depan` | SE2026 - L BLOK IV | - | Foto tampak depan (harus mencakup atap dan dinding) | PhotoInput |
| `foto_depan_uri` | `foto_depan` | SE2026 - L BLOK IV | - | Foto tampak depan (harus mencakup atap dan dinding) | PhotoInput |
| `foto_depan_url` | `foto_depan` | SE2026 - L BLOK IV | - | Foto tampak depan (harus mencakup atap dan dinding) | PhotoInput |
| `foto_ruang_tamu_filename` | `foto_ruang_tamu` | SE2026 - L BLOK IV | - | Foto ruang tamu (harus mencakup dinding dan lantai) | PhotoInput |
| `foto_ruang_tamu_uri` | `foto_ruang_tamu` | SE2026 - L BLOK IV | - | Foto ruang tamu (harus mencakup dinding dan lantai) | PhotoInput |
| `foto_ruang_tamu_url` | `foto_ruang_tamu` | SE2026 - L BLOK IV | - | Foto ruang tamu (harus mencakup dinding dan lantai) | PhotoInput |
| `nama_info_list_value` | `nama_info_list` | KETERANGAN PEMBERI JAWABAN | - | Nama Pemberi Informasi | Select |
| `nama_lain` | `nama_lain` | KETERANGAN PEMBERI JAWABAN | - | Nama Lain | Text Input |
| `telp_info` | `telp_info` | KETERANGAN PEMBERI JAWABAN | - | Nomor HP/Telepon | Text Input |
| `email_info` | `email_info` | KETERANGAN PEMBERI JAWABAN | - | E-mail | Text Input |
| `catatan` | `catatan` | CATATAN | - | Catatan | Text Area |
| `waktu_selesai` | `waktu_selesai` | CATATAN | - | Waktu Selesai | NowInput |
| `cek_anomali_button` | `cek_anomali_button` | CATATAN | - | Tampilkan Anomali Usaha dan Keluarga | Toggle |
| `anomali_admin` | `anomali_admin` | CATATAN | - | Anomali diselesaikan oleh admin | Toggle |
| `catatan_anomali_admin` | `catatan_anomali_admin` | CATATAN | - | Penjelasan Penyelesaian Anomali oleh Admin | Text Area |
| `anomali_1_penjelasan` | `anomali_1_penjelasan` | ANOMALI USAHA | - | Penjelasan Anomali 1 | Text Area |
| `anomali_2_penjelasan` | `anomali_2_penjelasan` | ANOMALI USAHA | - | Penjelasan Anomali 2 | Text Area |
| `anomali_3_penjelasan` | `anomali_3_penjelasan` | ANOMALI USAHA | - | Penjelasan Anomali 3 | Text Area |
| `anomali_4_penjelasan` | `anomali_4_penjelasan` | ANOMALI USAHA | - | Penjelasan Anomali 4 | Text Area |
| `anomali_5_penjelasan` | `anomali_5_penjelasan` | ANOMALI USAHA | - | Penjelasan Anomali 5 | Text Area |
| `anomali_6_penjelasan` | `anomali_6_penjelasan` | ANOMALI USAHA | - | Penjelasan Anomali 6 | Text Area |
| `anomali_7_penjelasan` | `anomali_7_penjelasan` | ANOMALI USAHA | - | Penjelasan Anomali 7 | Text Area |
| `anomali_8_penjelasan` | `anomali_8_penjelasan` | ANOMALI USAHA | - | Penjelasan Anomali 8 | Text Area |
| `anomali_1_dtsen_penjelasan` | `anomali_1_dtsen_penjelasan` | ANOMALI KELUARGA | - | Penjelasan Anomali 1 | Text Area |
| `anomali_2_dtsen_penjelasan` | `anomali_2_dtsen_penjelasan` | ANOMALI KELUARGA | - | Penjelasan Anomali 2 | Text Area |
| `anomali_3_dtsen_penjelasan` | `anomali_3_dtsen_penjelasan` | ANOMALI KELUARGA | - | Penjelasan Anomali 3 | Text Area |
| `anomali_4_dtsen_penjelasan` | `anomali_4_dtsen_penjelasan` | ANOMALI KELUARGA | - | Penjelasan Anomali 4 | Text Area |
| `anomali_5_dtsen_penjelasan` | `anomali_5_dtsen_penjelasan` | ANOMALI KELUARGA | - | Penjelasan Anomali 5 | Text Area |
| `anomali_6_dtsen_penjelasan` | `anomali_6_dtsen_penjelasan` | ANOMALI KELUARGA | - | Penjelasan Anomali 6 | Text Area |
| `anomali_7_dtsen_penjelasan` | `anomali_7_dtsen_penjelasan` | ANOMALI KELUARGA | - | Penjelasan Anomali 7 | Text Area |
| `tanggal_mulai_anomali` | `tanggal_mulai_anomali` | - | - | tanggal_mulai_anomali | Variable |
| `nama_info` | `nama_info` | - | - | nama_info_cawi | Variable |
| `nik_kk` | `nik_kk` | - | 1 | b. NIK Kepala Keluarga | Variable |
| `label_usaha` | `label_usaha` | - | - | Label Usaha | Variable |
| `cek_anomali` | `cek_anomali` | - | - | CEK ANOMALI | Variable |
| `prelist_dtsen` | `prelist_dtsen` | - | - | Nama anggota keluarga | Variable |
| `idsbr_keluarga` | `idsbr_keluarga` | - | - | ID SBR keluarga | Variable |
| `idsbr_match` | `idsbr_match` | - | - | ID SBR Match | Variable |
| `cawi_identifier` | `cawi_identifier` | - | - | cawi_identifier | Variable |
| `is_cawi` | `is_cawi` | - | - | is_cawi | Variable |
| `tanggal_anomali` | `tanggal_anomali` | - | - | tanggal_anomali | Variable |
| `is_from_cawi` | `is_from_cawi` | - | - | is_from_cawi | Variable |
| `anomali_8_resolved_at` | `anomali_8_resolved_at` | - | - | anomali_8_resolved_at | Variable |
| `is_cawi_keluarga` | `is_cawi_keluarga` | - | - | is_cawi_keluarga | Variable |
| `tanda_info` | `tanda_info` | - | - | Tanda Tangan | Variable |
| `anomali_7_resolved_at` | `anomali_7_resolved_at` | - | - | anomali_7_resolved_at | Variable |
| `ket_editable` | `ket_editable` | - | - | Keterangan/Catatan Kaki untuk predefined editable | Variable |
| `anomali_6_resolved_at` | `anomali_6_resolved_at` | - | - | anomali_6_resolved_at | Variable |
| `ub_prelist` | `ub_prelist` | - | - | Status UB Prelist | Variable |
| `kode_prov` | `kode_prov` | - | - | kode_prov | Variable |
| `prelist_dtsen_var` | `prelist_dtsen_var` | - | - | Nama anggota keluarga prelist | Variable |
| `anomali_5_resolved_at` | `anomali_5_resolved_at` | - | - | anomali_5_resolved_at | Variable |
| `prov_kab` | `prov_kab` | - | - | prov_kab | Variable |
| `anomali_4_resolved_at` | `anomali_4_resolved_at` | - | - | anomali_4_resolved_at | Variable |
| `jk_krt` | `jk_krt` | - | - | jk_krt | Variable |
| `ub` | `ub` | - | - | Status UB umkm | Variable |
| `anomali_3_resolved_at` | `anomali_3_resolved_at` | - | - | anomali_3_resolved_at | Variable |
| `umur_krt` | `umur_krt` | - | - | umur krt | Variable |
| `flag_pbi` | `flag_pbi` | - | - | PBI | Variable |
| `anomali_2_resolved_at` | `anomali_2_resolved_at` | - | - | anomali_2_resolved_at | Variable |
| `anomali_1_resolved_at` | `anomali_1_resolved_at` | - | - | anomali_1_resolved_at | Variable |
| `no_kk_prelist` | `no_kk_prelist` | - | - | Nomor KK prelist untuk pembanding | Variable |
| `nik_prelist` | `nik_prelist` | - | - | NIK prelist untuk pembanding | Variable |
| `mode` | `mode` | - | - | Mode | Variable |
| `nama_principal` | `nama_principal` | - | - | Nama Keluarga/Bangunan/Usaha untuk principal | Variable |
| `var_desa` | `var_desa` | - | - | New Question | Variable |
| `anomali_1_dtsen_resolved_at` | `anomali_1_dtsen_resolved_at` | - | - | anomali_1_dtsen_resolved_at | Variable |
| `has_kodepos` | `has_kodepos` | - | - | has_kodepos | Variable |
| `anomali_2_dtsen_resolved_at` | `anomali_2_dtsen_resolved_at` | - | - | anomali_2_dtsen_resolved_at | Variable |
| `hasilPemadananNIK_p` | `hasilPemadananNIK_p` | - | - | Hasil Pengecekkan NIK | Variable |
| `htmlHasilPemadananNIK2_p` | `htmlHasilPemadananNIK2_p` | - | - | Hasil Pengecekan NIK | Variable |
| `anomali_3_dtsen_resolved_at` | `anomali_3_dtsen_resolved_at` | - | - | anomali_3_dtsen_resolved_at | Variable |
| `anomali_4_dtsen_resolved_at` | `anomali_4_dtsen_resolved_at` | - | - | anomali_4_dtsen_resolved_at | Variable |
| `anomali_5_dtsen_resolved_at` | `anomali_5_dtsen_resolved_at` | - | - | anomali_5_dtsen_resolved_at | Variable |
| `anomali_6_dtsen_resolved_at` | `anomali_6_dtsen_resolved_at` | - | - | anomali_6_dtsen_resolved_at | Variable |
| `jml_meteran_var` | `jml_meteran_var` | - | - | jml_meteran_var | Variable |
| `anomali_7_dtsen_resolved_at` | `anomali_7_dtsen_resolved_at` | - | - | anomali_7_dtsen_resolved_at | Variable |
| `alamat_klrg` | `alamat_klrg` | - | - | Alamat $ket | Variable |
| `total_pendapatan_keluarga_sebulan` | `total_pendapatan_keluarga_sebulan` | - | - | Total Pendapatan Keluarga Sebulan | Variable |
| `kode_keberedaan_keluarga` | `kode_keberedaan_keluarga` | - | - | Pilihan kode keberadaan keluarga | Variable |
| `total_pengeluaran_keluarga_sebulan` | `total_pengeluaran_keluarga_sebulan` | - | - | Total Pengeluaran Keluarga Sebulan | Variable |
| `kode_keluarga_new` | `kode_keluarga_new` | - | - | Pilihan Keberadaan Keluarga (new) | Variable |
| `kode_bangunan_new` | `kode_bangunan_new` | - | - | Pilihan Keberadaan Bangunan (new) | Variable |
| `jumlah_tabung3kg` | `jumlah_tabung3kg` | - | - | jumlah_tabung3kg_prelist | Variable |
| `jumlah_tabung5kg` | `jumlah_tabung5kg` | - | - | jumlah_tabung5kg_prelist | Variable |
| `no_keluarga_terbesar` | `no_keluarga_terbesar` | - | - | NOMOR URUT KELUARGA TERBESAR: | Variable |
| `no_keluarga` | `no_keluarga` | - | - | Nomor Urut Keluarga | Variable |
| `jumlah_kulkas` | `jumlah_kulkas` | - | - | jumlah_kulkas_prelist | Variable |
| `jumlah_ac` | `jumlah_ac` | - | - | jumlah_ac_prelist | Variable |
| `jumlah_emas` | `jumlah_emas` | - | - | jumlah_emas_prelist | Variable |
| `pilihan_kode_bang` | `pilihan_kode_bang` | - | - | Options untuk kode_bang disesuaikan | Variable |
| `jumlah_laptop` | `jumlah_laptop` | - | - | jumlah_laptop_prelist | Variable |
| `jumlah_motor` | `jumlah_motor` | - | - | jumlah_motor_prelist | Variable |
| `jumlah_mobil` | `jumlah_mobil` | - | - | jumlah_mobil_prelist | Variable |
| `jumlah_lahan` | `jumlah_lahan` | - | - | jumlah_lahan_prelist | Variable |
| `jumlah_rumah` | `jumlah_rumah` | - | - | jumlah_rumah_prelist | Variable |
| `usaha_gabung` | `usaha_gabung` | - | - | List yang ditampilkan di se2026_nested | Variable |
| `nama_usaha_prelist` | `nama_usaha_prelist` | - | - | Nama Usaha Prelist | Variable |
| `idsbr_all` | `idsbr_all` | - | - | idsbr_all | Variable |
| `email_all` | `email_all` | - | - | email_all | Variable |
| `skala_usaha_all` | `skala_usaha_all` | - | - | skala_usaha_all | Variable |
| `idunik_MSSD` | `idunik_MSSD` | - | - | idunik_MSSD | Variable |
| `jumlah_usaha` | `jumlah_usaha` | - | - | jumlah_usaha | Variable |
| `ya_pertanian` | `ya_pertanian` | - | - | Jumlah Usaha Pertanian | Variable |
| `ya_nonpertanian` | `ya_nonpertanian` | - | - | Jumlah Usaha Non-Pertanian | Variable |
| `ya_gabung` | `ya_gabung` | - | - | jum usaha gabung | Variable |
| `skala_usaha_prelist` | `skala_usaha_prelist` | - | - | skala_usaha_prelist | Variable |
| `assignment_id` | `assignment_id` | - | - |  | - |
| `level_1_full_code` | `level_1_full_code` | - | - |  | - |
| `level_2_full_code` | `level_2_full_code` | - | - |  | - |
| `assignment_date_modified` | `assignment_date_modified` | - | - |  | - |
| `assignment_id_timestamp` | `assignment_id_timestamp` | - | - |  | - |
| `assignment_listing` | `assignment_listing` | - | - |  | - |
| `assignment_status_alias` | `assignment_status_alias` | - | - |  | - |
| `assignment_status_id` | `assignment_status_id` | - | - |  | - |
| `desa_prelist` | `desa_prelist` | - | - |  | - |
| `desa_prelist_loaded` | `desa_prelist_loaded` | - | - |  | - |
| `is_active` | `is_active` | - | - |  | - |
| `kec_prelist` | `kec_prelist` | - | - |  | - |
| `kec_prelist_loaded` | `kec_prelist_loaded` | - | - |  | - |
| `level_1_code` | `level_1_code` | - | - |  | - |
| `level_1_name` | `level_1_name` | - | - |  | - |
| `level_10_code` | `level_10_code` | - | - |  | - |
| `level_10_full_code` | `level_10_full_code` | - | - |  | - |
| `level_10_name` | `level_10_name` | - | - |  | - |
| `level_2_code` | `level_2_code` | - | - |  | - |
| `level_2_name` | `level_2_name` | - | - |  | - |
| `level_3_code` | `level_3_code` | - | - |  | - |
| `level_3_full_code` | `level_3_full_code` | - | - |  | - |
| `level_3_name` | `level_3_name` | - | - |  | - |
| `level_4_code` | `level_4_code` | - | - |  | - |
| `level_4_full_code` | `level_4_full_code` | - | - |  | - |
| `level_4_name` | `level_4_name` | - | - |  | - |
| `level_5_code` | `level_5_code` | - | - |  | - |
| `level_5_full_code` | `level_5_full_code` | - | - |  | - |
| `level_5_name` | `level_5_name` | - | - |  | - |
| `level_6_code` | `level_6_code` | - | - |  | - |
| `level_6_full_code` | `level_6_full_code` | - | - |  | - |
| `level_6_name` | `level_6_name` | - | - |  | - |
| `level_7_code` | `level_7_code` | - | - |  | - |
| `level_7_full_code` | `level_7_full_code` | - | - |  | - |
| `level_7_name` | `level_7_name` | - | - |  | - |
| `level_8_code` | `level_8_code` | - | - |  | - |
| `level_8_full_code` | `level_8_full_code` | - | - |  | - |
| `level_8_name` | `level_8_name` | - | - |  | - |
| `level_9_code` | `level_9_code` | - | - |  | - |
| `level_9_full_code` | `level_9_full_code` | - | - |  | - |
| `level_9_name` | `level_9_name` | - | - |  | - |
| `survey_period_id` | `survey_period_id` | - | - |  | - |
| `survey_period_name` | `survey_period_name` | - | - |  | - |
| `grup_daftar_anomali` | `grup_daftar_anomali` | - | - |  | - |
| `tanggal_selesai_anomali` | `tanggal_selesai_anomali` | - | - |  | - |

### Tabel `tgr_fd68e454.kp_nested`

| Kolom | DataKey | Blok | No. Rincian | Label | Tipe |
|---|---|---|---|---|---|
| `kp_unit` | `kp_unit` | SE2026 - L BLOK II | - | Nama Kantor/ Unit | Text Input |
| `kp_jenis_label` | `kp_jenis` | SE2026 - L BLOK II | - | Jenis Unit | Radio Group |
| `kp_jenis_value` | `kp_jenis` | SE2026 - L BLOK II | - | Jenis Unit | Radio Group |
| `kp_prov_label` | `kp_prov` | SE2026 - L BLOK II | - | Provinsi | Select |
| `kp_prov_value` | `kp_prov` | SE2026 - L BLOK II | - | Provinsi | Select |
| `kp_kab_label` | `kp_kab` | SE2026 - L BLOK II | - | Kabupaten | Select |
| `kp_kab_value` | `kp_kab` | SE2026 - L BLOK II | - | Kabupaten | Select |
| `kp_produksi_lingkungan_label` | `kp_produksi_lingkungan` | SE2026 - L BLOK II | - | Apakah perusahaan ini memproduksi barang/jasa yang ramah lin | Radio Group |
| `kp_produksi_lingkungan_value` | `kp_produksi_lingkungan` | SE2026 - L BLOK II | - | Apakah perusahaan ini memproduksi barang/jasa yang ramah lin | Radio Group |
| `kp_perlindungan_lingkungan_label` | `kp_perlindungan_lingkungan` | SE2026 - L BLOK II | - | Apakah perusahaan ini mengeluarkan biaya perlindungan lingku | Radio Group |
| `kp_perlindungan_lingkungan_value` | `kp_perlindungan_lingkungan` | SE2026 - L BLOK II | - | Apakah perusahaan ini mengeluarkan biaya perlindungan lingku | Radio Group |
| `kp_tk` | `kp_tk` | SE2026 - L BLOK II | - | Jumlah Pekerja (per 31 Desember 2025) (orang) | Number |
| `kp_total_pengeluaran` | `kp_total_pengeluaran` | SE2026 - L BLOK II | - | Pengeluaran Tahun 2025 (Rupiah) | Currency |
| `kp_total_pendapatan` | `kp_total_pendapatan` | SE2026 - L BLOK II | - | Pendapatan Tahun 2025 (Rupiah) | Currency |
| `kp_total_aset` | `kp_total_aset` | BLOK I | - | Nilai Aset Tahun 2025 | Currency |
| `assignment_id` | `assignment_id` | - | - |  | - |
| `index1` | `index1` | - | - |  | - |
| `index2` | `index2` | - | - |  | - |
| `level_1_full_code` | `level_1_full_code` | - | - |  | - |
| `level_2_full_code` | `level_2_full_code` | - | - |  | - |
| `assignment_date_modified` | `assignment_date_modified` | - | - |  | - |
| `assignment_id_timestamp` | `assignment_id_timestamp` | - | - |  | - |
| `assignment_listing` | `assignment_listing` | - | - |  | - |
| `assignment_status_alias` | `assignment_status_alias` | - | - |  | - |
| `assignment_status_id` | `assignment_status_id` | - | - |  | - |
| `is_active` | `is_active` | - | - |  | - |
| `level_1_code` | `level_1_code` | - | - |  | - |
| `level_1_name` | `level_1_name` | - | - |  | - |
| `level_10_code` | `level_10_code` | - | - |  | - |
| `level_10_full_code` | `level_10_full_code` | - | - |  | - |
| `level_10_name` | `level_10_name` | - | - |  | - |
| `level_2_code` | `level_2_code` | - | - |  | - |
| `level_2_name` | `level_2_name` | - | - |  | - |
| `level_3_code` | `level_3_code` | - | - |  | - |
| `level_3_full_code` | `level_3_full_code` | - | - |  | - |
| `level_3_name` | `level_3_name` | - | - |  | - |
| `level_4_code` | `level_4_code` | - | - |  | - |
| `level_4_full_code` | `level_4_full_code` | - | - |  | - |
| `level_4_name` | `level_4_name` | - | - |  | - |
| `level_5_code` | `level_5_code` | - | - |  | - |
| `level_5_full_code` | `level_5_full_code` | - | - |  | - |
| `level_5_name` | `level_5_name` | - | - |  | - |
| `level_6_code` | `level_6_code` | - | - |  | - |
| `level_6_full_code` | `level_6_full_code` | - | - |  | - |
| `level_6_name` | `level_6_name` | - | - |  | - |
| `level_7_code` | `level_7_code` | - | - |  | - |
| `level_7_full_code` | `level_7_full_code` | - | - |  | - |
| `level_7_name` | `level_7_name` | - | - |  | - |
| `level_8_code` | `level_8_code` | - | - |  | - |
| `level_8_full_code` | `level_8_full_code` | - | - |  | - |
| `level_8_name` | `level_8_name` | - | - |  | - |
| `level_9_code` | `level_9_code` | - | - |  | - |
| `level_9_full_code` | `level_9_full_code` | - | - |  | - |
| `level_9_name` | `level_9_name` | - | - |  | - |
| `survey_period_id` | `survey_period_id` | - | - |  | - |
| `survey_period_name` | `survey_period_name` | - | - |  | - |

### Tabel `tgr_fd68e454.pair_label_value_1`

| Kolom | DataKey | Blok | No. Rincian | Label | Tipe |
|---|---|---|---|---|---|
| `assignment_id` | `assignment_id` | - | - |  | - |
| `index1` | `index1` | - | - |  | - |
| `level_1_full_code` | `level_1_full_code` | - | - |  | - |
| `level_2_full_code` | `level_2_full_code` | - | - |  | - |
| `assignment_date_modified` | `assignment_date_modified` | - | - |  | - |
| `assignment_id_timestamp` | `assignment_id_timestamp` | - | - |  | - |
| `assignment_listing` | `assignment_listing` | - | - |  | - |
| `assignment_status_alias` | `assignment_status_alias` | - | - |  | - |
| `assignment_status_id` | `assignment_status_id` | - | - |  | - |
| `data_key` | `data_key` | - | - |  | - |
| `is_active` | `is_active` | - | - |  | - |
| `level_1_code` | `level_1_code` | - | - |  | - |
| `level_1_name` | `level_1_name` | - | - |  | - |
| `level_10_code` | `level_10_code` | - | - |  | - |
| `level_10_full_code` | `level_10_full_code` | - | - |  | - |
| `level_10_name` | `level_10_name` | - | - |  | - |
| `level_2_code` | `level_2_code` | - | - |  | - |
| `level_2_name` | `level_2_name` | - | - |  | - |
| `level_3_code` | `level_3_code` | - | - |  | - |
| `level_3_full_code` | `level_3_full_code` | - | - |  | - |
| `level_3_name` | `level_3_name` | - | - |  | - |
| `level_4_code` | `level_4_code` | - | - |  | - |
| `level_4_full_code` | `level_4_full_code` | - | - |  | - |
| `level_4_name` | `level_4_name` | - | - |  | - |
| `level_5_code` | `level_5_code` | - | - |  | - |
| `level_5_full_code` | `level_5_full_code` | - | - |  | - |
| `level_5_name` | `level_5_name` | - | - |  | - |
| `level_6_code` | `level_6_code` | - | - |  | - |
| `level_6_full_code` | `level_6_full_code` | - | - |  | - |
| `level_6_name` | `level_6_name` | - | - |  | - |
| `level_7_code` | `level_7_code` | - | - |  | - |
| `level_7_full_code` | `level_7_full_code` | - | - |  | - |
| `level_7_name` | `level_7_name` | - | - |  | - |
| `level_8_code` | `level_8_code` | - | - |  | - |
| `level_8_full_code` | `level_8_full_code` | - | - |  | - |
| `level_8_name` | `level_8_name` | - | - |  | - |
| `level_9_code` | `level_9_code` | - | - |  | - |
| `level_9_full_code` | `level_9_full_code` | - | - |  | - |
| `level_9_name` | `level_9_name` | - | - |  | - |
| `pair_label` | `pair` | - | - |  | - |
| `pair_value` | `pair` | - | - |  | - |
| `survey_period_id` | `survey_period_id` | - | - |  | - |
| `survey_period_name` | `survey_period_name` | - | - |  | - |


---

## 3. Metadata Skema Usaha Besar / Berbadan Hukum (`tcz_37526b20`)

### Tabel `tcz_37526b20.root_table`

| Kolom | DataKey | Blok | No. Rincian | Label | Tipe |
|---|---|---|---|---|---|
| `kunjungan_1` | `kunjungan_1` | PENGANTAR | - | Waktu Kunjungan I | NowInput |
| `catatan_1` | `catatan_1` | PENGANTAR | - | Catatan Kunjungan I | Text Area |
| `kunjungan_2` | `kunjungan_2` | PENGANTAR | - | Waktu Kunjungan II Waktu Kunjungan II Hanya Dapat Diisi Empa | NowInput |
| `catatan_2` | `catatan_2` | PENGANTAR | - | Catatan Kunjungan II | Text Area |
| `kunjungan_3` | `kunjungan_3` | PENGANTAR | - | Waktu Kunjungan III Waktu Kunjungan III Hanya Dapat Diisi Em | NowInput |
| `alasan_nr_label` | `alasan_nr` | PENGANTAR | - | Alasan Nonrespon | Radio Group |
| `alasan_nr_value` | `alasan_nr` | PENGANTAR | - | Alasan Nonrespon | Radio Group |
| `catatan_3` | `catatan_3` | PENGANTAR | - | Catatan Kunjungan III | Text Area |
| `keberadaan_label` | `keberadaan` | BLOK I | - | Keadaan perusahaan saat dikunjungi: | Radio Group |
| `keberadaan_value` | `keberadaan` | BLOK I | - | Keadaan perusahaan saat dikunjungi: | Radio Group |
| `kunjungan_pml` | `kunjungan_pml` | PENGANTAR | - | Waktu Kunjungan PML | NowInput |
| `geotag_pml_accuracy` | `geotag_pml` | PENGANTAR | - | Geotaging oleh PML | GpsInput |
| `geotag_pml_latitude` | `geotag_pml` | PENGANTAR | - | Geotaging oleh PML | GpsInput |
| `geotag_pml_longitude` | `geotag_pml` | PENGANTAR | - | Geotaging oleh PML | GpsInput |
| `catatan_pml` | `catatan_pml` | PENGANTAR | - | Catatan Kunjungan PML | Text Area |
| `prov` | `prov` | IDENTITAS WILAYAH | 1 | Provinsi | Text Input |
| `kab` | `kab` | IDENTITAS WILAYAH | 2 | Kabupaten/Kota | Text Input |
| `kec` | `kec` | IDENTITAS WILAYAH | 3 | Kecamatan | Text Input |
| `desa_baru` | `desa_baru` | IDENTITAS WILAYAH | 4 | Desa/Kelurahan | Select |
| `alasan_nib_label` | `alasan_nib` | BLOK I | 6 | c. Apa alasan utama tidak memiliki NIB? | Radio Group |
| `alasan_nib_value` | `alasan_nib` | BLOK I | 6 | c. Apa alasan utama tidak memiliki NIB? | Radio Group |
| `tulis_alasan_nib` | `tulis_alasan_nib` | BLOK I | - | Tuliskan alasan | Text Input |
| `jenis_prelist` | `jenis_prelist` | SE2026 - P | - | Jenis Prelist | Variable |
| `nama_pj` | `nama_pj` | BLOK I | 8 | a. Nama Pengusaha/Penanggung Jawab | Text Input |
| `jk_pj_label` | `jk_pj` | BLOK I | 8 | b. Jenis Kelamin | Radio Group |
| `jk_pj_value` | `jk_pj` | BLOK I | 8 | b. Jenis Kelamin | Radio Group |
| `umur_pj` | `umur_pj` | BLOK I | 8 | c. Umur | Number |
| `nik_pj` | `nik_pj` | BLOK I | 8 | d. Nomor Induk Kependudukan (NIK) | Text Input |
| `jml_kc` | `jml_kc` | BLOK I | 10 | b. Berapa jumlah seluruh kantor cabang dan unit usaha yang b | Number |
| `sertifikat_halal_label` | `sertifikat_halal` | BLOK I | 15a | Apakah perusahaan ini menghasilkan produk bersertifikat hala | Radio Group |
| `sertifikat_halal_value` | `sertifikat_halal` | BLOK I | 15a | Apakah perusahaan ini menghasilkan produk bersertifikat hala | Radio Group |
| `non_pddk_barang_label` | `non_pddk_barang` | BLOK I | a | Penjualan dan/atau pembelian barang | Radio Group |
| `non_pddk_barang_value` | `non_pddk_barang` | BLOK I | a | Penjualan dan/atau pembelian barang | Radio Group |
| `non_pddk_jasa_label` | `non_pddk_jasa` | BLOK I | b | Penjualan jasa | Radio Group |
| `non_pddk_jasa_value` | `non_pddk_jasa` | BLOK I | b | Penjualan jasa | Radio Group |
| `tk_perempuan` | `tk_perempuan` | BLOK I | b | Jumlah pekerja perempuan | Number |
| `tk_total` | `tk_total` | BLOK I | c | Total pekerja (a+b) | Variable |
| `cek_tk_pml` | `cek_tk_pml` | BLOK I | - | Cek Rincian Pekerja (Diisi oleh PML) | Checkbox |
| `cek_output_pml` | `cek_output_pml` | BLOK I | - | Cek Rincian Pengeluaran 2025 (Diisi oleh PML) | Checkbox |
| `persen_online` | `persen_online` | BLOK I | d | Berapa persentase pendapatan yang diperoleh dari usaha onlin | DecimalInput |
| `cek_input_pml` | `cek_input_pml` | BLOK I | - | Cek Rincian Pendapatan di satu bulan terakhir (Diisi oleh PM | Checkbox |
| `aset_tanah` | `aset_tanah` | BLOK I | a | Nilai aset tanah dan bangunan pada 31 Desember 2025 | Currency |
| `aset_non_tanah` | `aset_non_tanah` | BLOK I | b | Nilai aset selain tanah dan bangunan pada 31 Desember 2025 | Currency |
| `aset_total` | `aset_total` | BLOK I | c | Nilai total aset pada 31 Desember 2025 | Currency |
| `rentang_aset_label` | `rentang_aset` | BLOK I | c1 | Jika tidak dapat mengisikan nilai nominal, pilih nilai total | Radio Group |
| `rentang_aset_value` | `rentang_aset` | BLOK I | c1 | Jika tidak dapat mengisikan nilai nominal, pilih nilai total | Radio Group |
| `luas_tanah` | `luas_tanah` | BLOK I | d | Berapa luas tanah yang dikuasai dan digunakan untuk kegiatan | Number |
| `cek_aset_pml` | `cek_aset_pml` | BLOK I | - | Cek Rincian aset pada akhir bulan yang lalu (Diisi oleh PML) | Checkbox |
| `milik_sendiri` | `milik_sendiri` | BLOK I | a | Pribadi/Perorangan (%) | DecimalInput |
| `prov_l_label` | `prov_l` | SE2026 - L BLOK II | 1 | Provinsi | Variable |
| `prov_l_value` | `prov_l` | SE2026 - L BLOK II | 1 | Provinsi | Variable |
| `kab_l_label` | `kab_l` | SE2026 - L BLOK II | 2 | Kabupaten/Kota | Variable |
| `kab_l_value` | `kab_l` | SE2026 - L BLOK II | 2 | Kabupaten/Kota | Variable |
| `total_modal` | `total_modal` | BLOK I | g | Total (a+b+c+d+e+f) | DecimalInput |
| `kec_l_label` | `kec_l` | SE2026 - L BLOK II | 3 | Kecamatan | Variable |
| `kec_l_value` | `kec_l` | SE2026 - L BLOK II | 3 | Kecamatan | Variable |
| `desa_l_label` | `desa_l` | SE2026 - L BLOK II | 4 | Kelurahan/Desa/Nagari | Variable |
| `desa_l_value` | `desa_l` | SE2026 - L BLOK II | 4 | Kelurahan/Desa/Nagari | Variable |
| `nama_usaha` | `nama_usaha` | SE2026 - L BLOK II | 8 | a. Nama usaha/perusahaan | Variable |
| `nama_komersial` | `nama_komersial` | SE2026 - L BLOK II | 8 | b. Nama komersial usaha/perusahaan Jika tidak memiliki nama  | Text Input |
| `nama_res` | `nama_res` | BLOK III | - | Nama | Text Input |
| `hp_res` | `hp_res` | BLOK III | - | Nomor HP/Telepon | Text Input |
| `rt` | `rt` | SE2026 - L BLOK II | - | • RT | Text Input |
| `email_res` | `email_res` | BLOK III | - | Email | Text Input |
| `rw` | `rw` | SE2026 - L BLOK II | - | • RW | Text Input |
| `kode_pos` | `kode_pos` | SE2026 - L BLOK II | - | • Kode Pos | Variable |
| `tgl_res` | `tgl_res` | BLOK III | - | Tanggal Pelaksanaan | Date |
| `kode_area` | `kode_area` | SE2026 - L BLOK II | - | - Kode Area | Text Input |
| `ttd_res` | `ttd_res` | BLOK III | - | Tanda Tangan | SignatureInput |
| `no_telp` | `no_telp` | SE2026 - L BLOK II | - | - Nomor Telepon | Text Input |
| `eks` | `eks` | SE2026 - L BLOK II | - | - Ekstensi | Text Input |
| `email` | `email` | SE2026 - L BLOK II | - | • Email | Text Input |
| `hp` | `hp` | SE2026 - L BLOK II | - | • Nomor HP/whatsapp: | Text Input |
| `website` | `website` | SE2026 - L BLOK II | - | • Homepage/website Alamat website diawali dengan www. Contoh | Text Input |
| `jenis_kawasan_label` | `jenis_kawasan` | SE2026 - L BLOK II | 8 | d. Jenis kawasan beroperasi | Radio Group |
| `jenis_kawasan_value` | `jenis_kawasan` | SE2026 - L BLOK II | 8 | d. Jenis kawasan beroperasi | Radio Group |
| `nama_kek_ki_label` | `nama_kek_ki` | SE2026 - L BLOK II | 8 | e. Nama KEK/KI | Select |
| `nama_kek_ki_value` | `nama_kek_ki` | SE2026 - L BLOK II | 8 | e. Nama KEK/KI | Select |
| `nama_kawasan` | `nama_kawasan` | SE2026 - L BLOK II | 8 | e. Nama kawasan Contoh: KEK Mandalika, Kawasan Industri Jaba | Text Input |
| `punya_nib_label` | `punya_nib` | SE2026 - L BLOK II | 10 | a. Apakah memiliki Nomor Induk Berusaha (NIB)? | Radio Group |
| `punya_nib_value` | `punya_nib` | SE2026 - L BLOK II | 10 | a. Apakah memiliki Nomor Induk Berusaha (NIB)? | Radio Group |
| `nib` | `nib` | SE2026 - L BLOK II | 10 | b. Tuliskan NIB: | Text Input |
| `badan_usaha_label` | `badan_usaha` | SE2026 - L BLOK II | 11 | a. Apa status badan usaha dari usaha/perusahaan ini? | Radio Group |
| `badan_usaha_value` | `badan_usaha` | SE2026 - L BLOK II | 11 | a. Apa status badan usaha dari usaha/perusahaan ini? | Radio Group |
| `koperasi_kdkmp_label` | `koperasi_kdkmp` | SE2026 - L BLOK II | 11 | b. Apakah koperasi ini merupakan Koperasi Desa/Kelurahan Mer | Radio Group |
| `koperasi_kdkmp_value` | `koperasi_kdkmp` | SE2026 - L BLOK II | 11 | b. Apakah koperasi ini merupakan Koperasi Desa/Kelurahan Mer | Radio Group |
| `jenis_koperasi_label` | `jenis_koperasi` | SE2026 - L BLOK II | 11 | c. Apa jenis koperasi ini berdasarkan layanannya? | Radio Group |
| `jenis_koperasi_value` | `jenis_koperasi` | SE2026 - L BLOK II | 11 | c. Apa jenis koperasi ini berdasarkan layanannya? | Radio Group |
| `lap_keuangan_label` | `lap_keuangan` | SE2026 - L BLOK II | 11 | d. Apakah mempunyai laporan/catatan keuangan? | Radio Group |
| `lap_keuangan_value` | `lap_keuangan` | SE2026 - L BLOK II | 11 | d. Apakah mempunyai laporan/catatan keuangan? | Radio Group |
| `keg_utama` | `keg_utama` | SE2026 - L BLOK II | 13 | a. Apa kegiatan utama usaha/perusahaan ini? Tuliskan selengk | Text Input |
| `produk_sendiri_label` | `produk_sendiri` | SE2026 - L BLOK II | 13 | b1. Apakah memproduksi barang di lokasi ini? | Radio Group |
| `produk_sendiri_value` | `produk_sendiri` | SE2026 - L BLOK II | 13 | b1. Apakah memproduksi barang di lokasi ini? | Radio Group |
| `layanan_mamin_label` | `layanan_mamin` | SE2026 - L BLOK II | 13 | b2. Apakah menyediakan layanan makan minum? Ciri: terdapat k | Radio Group |
| `layanan_mamin_value` | `layanan_mamin` | SE2026 - L BLOK II | 13 | b2. Apakah menyediakan layanan makan minum? Ciri: terdapat k | Radio Group |
| `keg_penjualan_label` | `keg_penjualan` | SE2026 - L BLOK II | 13 | b3. Apakah melakukan penjualan barang? | Radio Group |
| `keg_penjualan_value` | `keg_penjualan` | SE2026 - L BLOK II | 13 | b3. Apakah melakukan penjualan barang? | Radio Group |
| `keg_jasa_label` | `keg_jasa` | SE2026 - L BLOK II | 13 | b4. Pilih salah satu aktivitas yang dilakukan: | Radio Group |
| `keg_jasa_value` | `keg_jasa` | SE2026 - L BLOK II | 13 | b4. Pilih salah satu aktivitas yang dilakukan: | Radio Group |
| `kab_prelist` | `kab_prelist` | - | - | kab_prelist | Variable |
| `lokasi_usaha_label` | `lokasi_usaha` | SE2026 - L BLOK II | 13 | c. Di mana usaha tersebut biasa dilakukan? | Radio Group |
| `lokasi_usaha_value` | `lokasi_usaha` | SE2026 - L BLOK II | 13 | c. Di mana usaha tersebut biasa dilakukan? | Radio Group |
| `kab_l_loaded` | `kab_l_loaded` | - | - | kab_l_loaded | Variable |
| `input` | `input` | SE2026 - L BLOK II | 13 | d. Apa input yang digunakan? Contoh: daging ikan, tepung; da | Text Area |
| `proses` | `proses` | SE2026 - L BLOK II | 13 | e. Bagaimana proses mengubah input tersebut menjadi produk o | Text Area |
| `produk` | `produk` | SE2026 - L BLOK II | 13 | f. Apa produk utama yang dihasilkan? | Text Input |
| `set_kab_l` | `set_kab_l` | - | - | set_kab_l | Variable |
| `kbli_genai_label` | `kbli_genai` | SE2026 - L BLOK II | 13 | g. Kode KBLI | Radio Group |
| `kbli_genai_value` | `kbli_genai` | SE2026 - L BLOK II | 13 | g. Kode KBLI | Radio Group |
| `kbli_label` | `kbli` | SE2026 - L BLOK II | - | Pilih dari Master KBLI | Select |
| `kbli_value` | `kbli` | SE2026 - L BLOK II | - | Pilih dari Master KBLI | Select |
| `kode_kab` | `kode_kab` | - | - | kode_kab | Variable |
| `kategori` | `kategori` | SE2026 - L BLOK II | 13 | h. Kategori Lapangan Usaha: | Variable |
| `kode_kab_full` | `kode_kab_full` | - | - | kode_kab_full | Variable |
| `cek_kbli_pml` | `cek_kbli_pml` | SE2026 - L BLOK II | - | Cek Kategori & KBLI (Diisi oleh PML) | Radio Group |
| `klasifikasi_label` | `klasifikasi` | SE2026 - L BLOK II | 13 | i. Jika usaha/perusahaan merupakan akomodasi jangka pendek,  | Radio Group |
| `klasifikasi_value` | `klasifikasi` | SE2026 - L BLOK II | 13 | i. Jika usaha/perusahaan merupakan akomodasi jangka pendek,  | Radio Group |
| `kec_l_loaded` | `kec_l_loaded` | - | - | kec_l_loaded | Variable |
| `jaringan_label` | `jaringan` | SE2026 - L BLOK II | 14 | a. Apa jaringan usaha dari usaha/perusahaan ini? | Radio Group |
| `jaringan_value` | `jaringan` | SE2026 - L BLOK II | 14 | a. Apa jaringan usaha dari usaha/perusahaan ini? | Radio Group |
| `set_kec_l` | `set_kec_l` | - | - | set_kec_l | Variable |
| `kode_kec_full` | `kode_kec_full` | - | - | kode_kec_full | Variable |
| `desakel` | `desakel` | - | - | Kelurahan/Desa/Nagari | Variable |
| `nama_kp` | `nama_kp` | SE2026 - L BLOK II | 15 | a. Nama Kantor Pusat | Text Input |
| `alamat_kp` | `alamat_kp` | SE2026 - L BLOK II | 15 | b. Alamat Kantor Pusat | Text Area |
| `desa_l_loaded` | `desa_l_loaded` | - | - | desa_l_loaded | Variable |
| `email_kp` | `email_kp` | SE2026 - L BLOK II | 15 | c. Email | Text Input |
| `negara_kp_label` | `negara_kp` | SE2026 - L BLOK II | 15 | d. Negara | Select |
| `negara_kp_value` | `negara_kp` | SE2026 - L BLOK II | 15 | d. Negara | Select |
| `set_desa_l` | `set_desa_l` | - | - | set_desa_l | Variable |
| `prov_kp_label` | `prov_kp` | SE2026 - L BLOK II | 15 | e. Provinsi | Select |
| `prov_kp_value` | `prov_kp` | SE2026 - L BLOK II | 15 | e. Provinsi | Select |
| `kode_desa_full` | `kode_desa_full` | - | - | kode_desa_full | Variable |
| `idsls` | `idsls` | - | - | ID SLS | Variable |
| `kab_kp_label` | `kab_kp` | SE2026 - L BLOK II | 15 | f. Kabupaten/Kota | Select |
| `kab_kp_value` | `kab_kp` | SE2026 - L BLOK II | 15 | f. Kabupaten/Kota | Select |
| `internet_label` | `internet` | SE2026 - L BLOK II | 16 | a. Apakah usaha/perusahaan ini menggunakan internet dalam me | Radio Group |
| `internet_value` | `internet` | SE2026 - L BLOK II | 16 | a. Apakah usaha/perusahaan ini menggunakan internet dalam me | Radio Group |
| `idunik_PMSS` | `idunik_PMSS` | - | - | ID PMSS | Variable |
| `internet_produksi_label` | `internet_produksi` | SE2026 - L BLOK II | 16 | b2. Produksi barang/jasa | Radio Group |
| `internet_produksi_value` | `internet_produksi` | SE2026 - L BLOK II | 16 | b2. Produksi barang/jasa | Radio Group |
| `internet_pesanan_label` | `internet_pesanan` | SE2026 - L BLOK II | 16 | b1. Menerima pesanan barang/jasa | Radio Group |
| `internet_pesanan_value` | `internet_pesanan` | SE2026 - L BLOK II | 16 | b1. Menerima pesanan barang/jasa | Radio Group |
| `wilayah_ngibar` | `wilayah_ngibar` | - | - | Wilayah Ngibar | Variable |
| `internet_distribusi_label` | `internet_distribusi` | SE2026 - L BLOK II | 16 | b3. Distribusi barang/jasa | Radio Group |
| `internet_distribusi_value` | `internet_distribusi` | SE2026 - L BLOK II | 16 | b3. Distribusi barang/jasa | Radio Group |
| `tgl_ngibar` | `tgl_ngibar` | - | - | Tanggal Ngibar | Variable |
| `email_prelist` | `email_prelist` | - | - | Email Prelist | Variable |
| `internet_beli_label` | `internet_beli` | SE2026 - L BLOK II | 16 | b4. Membeli bahan baku online | Radio Group |
| `internet_beli_value` | `internet_beli` | SE2026 - L BLOK II | 16 | b4. Membeli bahan baku online | Radio Group |
| `internet_promosi_label` | `internet_promosi` | SE2026 - L BLOK II | 16 | b5. Promosi | Radio Group |
| `internet_promosi_value` | `internet_promosi` | SE2026 - L BLOK II | 16 | b5. Promosi | Radio Group |
| `internet_lainnya_label` | `internet_lainnya` | SE2026 - L BLOK II | 16 | b6. Lainnya | Radio Group |
| `internet_lainnya_value` | `internet_lainnya` | SE2026 - L BLOK II | 16 | b6. Lainnya | Radio Group |
| `digital_label` | `digital` | SE2026 - L BLOK II | 16 | c. Apakah usaha/perusahaan ini memanfaatkan teknologi digita | Radio Group |
| `digital_value` | `digital` | SE2026 - L BLOK II | 16 | c. Apakah usaha/perusahaan ini memanfaatkan teknologi digita | Radio Group |
| `produksi_lingkungan_label` | `produksi_lingkungan` | SE2026 - L BLOK II | 17 | a. Apakah usaha/perusahaan ini memproduksi barang/jasa yang  | Radio Group |
| `produksi_lingkungan_value` | `produksi_lingkungan` | SE2026 - L BLOK II | 17 | a. Apakah usaha/perusahaan ini memproduksi barang/jasa yang  | Radio Group |
| `perlindungan_lingkungan_label` | `perlindungan_lingkungan` | SE2026 - L BLOK II | 17 | b. Apakah usaha/perusahaan ini menggunakan input untuk tujua | Radio Group |
| `perlindungan_lingkungan_value` | `perlindungan_lingkungan` | SE2026 - L BLOK II | 17 | b. Apakah usaha/perusahaan ini menggunakan input untuk tujua | Radio Group |
| `kbli_2025` | `kbli_2025` | - | - | kbli_2025 | Variable |
| `produk_seni_label` | `produk_seni` | SE2026 - L BLOK II | 18 | Apakah usaha/perusahaan ini menggunakan produk karya seni, s | Radio Group |
| `produk_seni_value` | `produk_seni` | SE2026 - L BLOK II | 18 | Apakah usaha/perusahaan ini menggunakan produk karya seni, s | Radio Group |
| `sudah_halal` | `sudah_halal` | SE2026 - L BLOK II | 19 | b. Berapa jumlah varian produk yang sudah bersertifikat hala | Number |
| `belum_halal` | `belum_halal` | SE2026 - L BLOK II | 19 | c. Berapa jumlah varian produk yang belum bersertifikat hala | Number |
| `izin_edar_label` | `izin_edar` | SE2026 - L BLOK II | 20 | a. Apakah usaha/perusahaan ini memiliki izin edar? Rincian 2 | Radio Group |
| `izin_edar_value` | `izin_edar` | SE2026 - L BLOK II | 20 | a. Apakah usaha/perusahaan ini memiliki izin edar? Rincian 2 | Radio Group |
| `list_kbli_mbg` | `list_kbli_mbg` | - | - | list_kbli_mbg | Variable |
| `sudah_bpom` | `sudah_bpom` | SE2026 - L BLOK II | 20 | b. Berapa jumlah varian produk yang sudah memiliki izin edar | Number |
| `belum_bpom` | `belum_bpom` | SE2026 - L BLOK II | 20 | c. Berapa jumlah varian produk yang belum memiliki izin edar | Number |
| `list_kbli_sekolah` | `list_kbli_sekolah` | - | - | list_kbli_sekolah | Variable |
| `mitra_kdkmp_label` | `mitra_kdkmp` | SE2026 - L BLOK II | 21 | Apakah usaha/perusahaan ini bermitra dengan Koperasi Desa/Ke | Radio Group |
| `mitra_kdkmp_value` | `mitra_kdkmp` | SE2026 - L BLOK II | 21 | Apakah usaha/perusahaan ini bermitra dengan Koperasi Desa/Ke | Radio Group |
| `peran_mbg_label` | `peran_mbg` | SE2026 - L BLOK II | 22 | Apakah usaha/perusahaan ini terlibat dalam program Makan Ber | Radio Group |
| `peran_mbg_value` | `peran_mbg` | SE2026 - L BLOK II | 22 | Apakah usaha/perusahaan ini terlibat dalam program Makan Ber | Radio Group |
| `var_b1r9b` | `var_b1r9b` | - | - |  | - |
| `beli_jasa_non_pddk_label` | `beli_jasa_non_pddk` | SE2026 - L BLOK II | 23 | c. Pembelian jasa | Radio Group |
| `beli_jasa_non_pddk_value` | `beli_jasa_non_pddk` | SE2026 - L BLOK II | 23 | c. Pembelian jasa | Radio Group |
| `narasi` | `narasi` | - | - |  | - |
| `tk_laki` | `tk_laki` | SE2026 - L BLOK II | 24 | a1. Pekerja laki-laki | Number |
| `aset_total_var` | `aset_total_var` | - | - |  | - |
| `total_modal_var` | `total_modal_var` | - | - |  | - |
| `b1r9b_ket` | `b1r9b_ket` | - | - |  | - |
| `tahun_operasi` | `tahun_operasi` | SE2026 - L BLOK II | 25 | Tahun berapa usaha/perusahaan ini mulai beroperasi secara ko | Masking |
| `gaji` | `gaji` | SE2026 - L BLOK II | 26 | a. Total upah dan gaji, serta jaminan sosial pegawai | Currency |
| `biaya_produksi` | `biaya_produksi` | SE2026 - L BLOK II | 26 | b. Biaya produksi | Currency |
| `biaya_pembelian` | `biaya_pembelian` | SE2026 - L BLOK II | 26 | c. Biaya pembelian barang yang terjual | Currency |
| `operasional` | `operasional` | SE2026 - L BLOK II | 26 | d. Biaya operasional (air, listrik, gas, internet, pulsa, pe | Currency |
| `non_operasional` | `non_operasional` | SE2026 - L BLOK II | 26 | e. Biaya non-operasional | Currency |
| `total_pengeluaran` | `total_pengeluaran` | SE2026 - L BLOK II | 26 | f. Total pengeluaran (a+b+c+d+e) | Currency |
| `nilai_pendapatan` | `nilai_pendapatan` | SE2026 - L BLOK II | 27 | a. Nilai $narasi barang dan jasa | Currency |
| `pendapatan_lain` | `pendapatan_lain` | SE2026 - L BLOK II | 27 | b. Pendapatan lainnya yang dihasilkan perusahaan | Currency |
| `total_pendapatan` | `total_pendapatan` | SE2026 - L BLOK II | 27 | c. Total nilai $narasi (a+b) | Currency |
| `non_profit` | `non_profit` | SE2026 - L BLOK II | 29 | b. Lembaga Nonprofit yang Melayani Rumah Tangga | DecimalInput |
| `publik` | `publik` | SE2026 - L BLOK II | 29 | c. Korporasi Publik | DecimalInput |
| `non_publik` | `non_publik` | SE2026 - L BLOK II | 29 | d. Korporasi Non Publik | DecimalInput |
| `pemerintah` | `pemerintah` | SE2026 - L BLOK II | 29 | e. Pemerintah | DecimalInput |
| `asing` | `asing` | SE2026 - L BLOK II | 29 | f. Asing | DecimalInput |
| `metod_isi_label` | `metod_isi` | SE2026 - L BLOK II | - | Metode pengisian kantor cabang | Radio Group |
| `metod_isi_value` | `metod_isi` | SE2026 - L BLOK II | - | Metode pengisian kantor cabang | Radio Group |
| `file_input` | `file_input` | SE2026 - L BLOK II | - | Import CSV Daftar Kantor Cabang | CsvInput |
| `catatan` | `catatan` | CATATAN | - | Catatan | Text Area |
| `kode_prov` | `kode_prov` | - | - | kode_prov | Variable |
| `tahun_survei` | `tahun_survei` | - | - | Tahun Survei | Variable |
| `mode` | `mode` | - | - | Mode | Variable |
| `skala_usaha` | `skala_usaha` | - | - | skala_usaha | Variable |
| `idsbr` | `idsbr` | - | - | ID SBR | Variable |
| `alamat_usaha` | `alamat_usaha` | - | - | alamat_usaha | Variable |
| `var_kbli` | `var_kbli` | - | - | Pilihan untuk KBLI | Variable |
| `result_gen_ai` | `result_gen_ai` | - | - | Result Gen AI | Variable |
| `kbli_prelist` | `kbli_prelist` | - | - | kbli_prelist | Variable |
| `kbli_akhir` | `kbli_akhir` | - | - | KBLI Akhir | Variable |
| `kategori_2025` | `kategori_2025` | - | - | kategori_2025 | Variable |
| `msg_error_kategori` | `msg_error_kategori` | - | - |  | Variable |
| `ec_halal` | `ec_halal` | - | - | ec_halal | Variable |
| `ec_bpom` | `ec_bpom` | - | - | ec_bpom | Variable |
| `total_pengeluaran_var` | `total_pengeluaran_var` | - | - | total_pengeluaran_var | Variable |
| `total_pendapatan_var` | `total_pendapatan_var` | - | - | total_pendapatan_var | Variable |
| `list_kc` | `list_kc` | - | - | List KC | Variable |
| `list_error_csv_html` | `list_error_csv_html` | - | - | List Error Kantor Cabang | Variable |
| `list_error_csv` | `list_error_csv` | - | - | List Error CSV | Variable |
| `assignment_id` | `assignment_id` | - | - |  | - |
| `level_1_full_code` | `level_1_full_code` | - | - |  | - |
| `level_2_full_code` | `level_2_full_code` | - | - |  | - |
| `assignment_date_modified` | `assignment_date_modified` | - | - |  | - |
| `assignment_id_timestamp` | `assignment_id_timestamp` | - | - |  | - |
| `assignment_listing` | `assignment_listing` | - | - |  | - |
| `assignment_status_alias` | `assignment_status_alias` | - | - |  | - |
| `assignment_status_id` | `assignment_status_id` | - | - |  | - |
| `genai_button` | `genai_button` | - | - |  | - |
| `is_active` | `is_active` | - | - |  | - |
| `level_1_code` | `level_1_code` | - | - |  | - |
| `level_1_name` | `level_1_name` | - | - |  | - |
| `level_10_code` | `level_10_code` | - | - |  | - |
| `level_10_full_code` | `level_10_full_code` | - | - |  | - |
| `level_10_name` | `level_10_name` | - | - |  | - |
| `level_2_code` | `level_2_code` | - | - |  | - |
| `level_2_name` | `level_2_name` | - | - |  | - |
| `level_3_code` | `level_3_code` | - | - |  | - |
| `level_3_full_code` | `level_3_full_code` | - | - |  | - |
| `level_3_name` | `level_3_name` | - | - |  | - |
| `level_4_code` | `level_4_code` | - | - |  | - |
| `level_4_full_code` | `level_4_full_code` | - | - |  | - |
| `level_4_name` | `level_4_name` | - | - |  | - |
| `level_5_code` | `level_5_code` | - | - |  | - |
| `level_5_full_code` | `level_5_full_code` | - | - |  | - |
| `level_5_name` | `level_5_name` | - | - |  | - |
| `level_6_code` | `level_6_code` | - | - |  | - |
| `level_6_full_code` | `level_6_full_code` | - | - |  | - |
| `level_6_name` | `level_6_name` | - | - |  | - |
| `level_7_code` | `level_7_code` | - | - |  | - |
| `level_7_full_code` | `level_7_full_code` | - | - |  | - |
| `level_7_name` | `level_7_name` | - | - |  | - |
| `level_8_code` | `level_8_code` | - | - |  | - |
| `level_8_full_code` | `level_8_full_code` | - | - |  | - |
| `level_8_name` | `level_8_name` | - | - |  | - |
| `level_9_code` | `level_9_code` | - | - |  | - |
| `level_9_full_code` | `level_9_full_code` | - | - |  | - |
| `level_9_name` | `level_9_name` | - | - |  | - |
| `pusat_nested` | `pusat_nested` | - | - |  | - |
| `survey_period_id` | `survey_period_id` | - | - |  | - |
| `survey_period_name` | `survey_period_name` | - | - |  | - |
| `list_kbli_halal` | `list_kbli_halal` | - | - |  | - |
| `panduan_genai` | `panduan_genai` | - | - |  | - |
| `list_kbli_bpom` | `list_kbli_bpom` | - | - |  | - |
| `total_pendapatan_float` | `total_pendapatan_float` | - | - |  | - |
| `aset_total_float` | `aset_total_float` | - | - |  | - |
| `total_pengeluaran_float` | `total_pengeluaran_float` | - | - |  | - |
| `total_modal_int` | `total_modal_int` | - | - |  | - |
| `aset_total_nvarchar512` | `aset_total_nvarchar512` | - | - |  | - |
| `total_modal_nvarchar512` | `total_modal_nvarchar512` | - | - |  | - |
| `total_pendapatan_nvarchar512` | `total_pendapatan_nvarchar512` | - | - |  | - |
| `total_pengeluaran_nvarchar512` | `total_pengeluaran_nvarchar512` | - | - |  | - |

### Tabel `tcz_37526b20.pusat_nested`

| Kolom | DataKey | Blok | No. Rincian | Label | Tipe |
|---|---|---|---|---|---|
| `kp_jenis_label` | `kp_jenis` | SE2026 - L BLOK II | - | Jenis Unit | Radio Group |
| `kp_jenis_value` | `kp_jenis` | SE2026 - L BLOK II | - | Jenis Unit | Radio Group |
| `kp_prov_label` | `kp_prov` | SE2026 - L BLOK II | - | Provinsi | Select |
| `kp_prov_value` | `kp_prov` | SE2026 - L BLOK II | - | Provinsi | Select |
| `kp_kab_label` | `kp_kab` | SE2026 - L BLOK II | - | Kabupaten | Select |
| `kp_kab_value` | `kp_kab` | SE2026 - L BLOK II | - | Kabupaten | Select |
| `kp_tk` | `kp_tk` | SE2026 - L BLOK II | - | Jumlah Pekerja (per 31 Desember 2025) (orang) | Number |
| `kp_kbli_label` | `kp_kbli` | SE2026 - L BLOK II | - | KBLI | Select |
| `kp_kbli_value` | `kp_kbli` | SE2026 - L BLOK II | - | KBLI | Select |
| `kp_cabang` | `kp_cabang` | BLOK I | - | Nama Kantor/ Unit | Text Input |
| `kp_cat` | `kp_cat` | SE2026 - L BLOK II | - | CATATAN | Text Input |
| `kp_pengeluaran` | `kp_pengeluaran` | BLOK I | - | Nilai Pengeluaran Tahun 2025 | Currency |
| `kp_pendapatan` | `kp_pendapatan` | BLOK I | - | Nilai produksi/penjualan/pendapatan Tahun 2025 | Currency |
| `kp_total_aset` | `kp_total_aset` | BLOK I | - | Nilai Aset Tahun 2025 | Currency |
| `kp_var` | `kp_var` | - | - |  | - |
| `kode_jenis` | `kode_jenis` | - | - |  | - |
| `assignment_id` | `assignment_id` | - | - |  | - |
| `index1` | `index1` | - | - |  | - |
| `level_1_full_code` | `level_1_full_code` | - | - |  | - |
| `level_2_full_code` | `level_2_full_code` | - | - |  | - |
| `assignment_id_timestamp` | `assignment_id_timestamp` | - | - |  | - |
| `assignment_listing` | `assignment_listing` | - | - |  | - |
| `assignment_status_alias` | `assignment_status_alias` | - | - |  | - |
| `assignment_status_id` | `assignment_status_id` | - | - |  | - |
| `is_active` | `is_active` | - | - |  | - |
| `level_1_code` | `level_1_code` | - | - |  | - |
| `level_1_name` | `level_1_name` | - | - |  | - |
| `level_10_code` | `level_10_code` | - | - |  | - |
| `level_10_full_code` | `level_10_full_code` | - | - |  | - |
| `level_10_name` | `level_10_name` | - | - |  | - |
| `level_2_code` | `level_2_code` | - | - |  | - |
| `level_2_name` | `level_2_name` | - | - |  | - |
| `level_3_code` | `level_3_code` | - | - |  | - |
| `level_3_full_code` | `level_3_full_code` | - | - |  | - |
| `level_3_name` | `level_3_name` | - | - |  | - |
| `level_4_code` | `level_4_code` | - | - |  | - |
| `level_4_full_code` | `level_4_full_code` | - | - |  | - |
| `level_4_name` | `level_4_name` | - | - |  | - |
| `level_5_code` | `level_5_code` | - | - |  | - |
| `level_5_full_code` | `level_5_full_code` | - | - |  | - |
| `level_5_name` | `level_5_name` | - | - |  | - |
| `level_6_code` | `level_6_code` | - | - |  | - |
| `level_6_full_code` | `level_6_full_code` | - | - |  | - |
| `level_6_name` | `level_6_name` | - | - |  | - |
| `level_7_code` | `level_7_code` | - | - |  | - |
| `level_7_full_code` | `level_7_full_code` | - | - |  | - |
| `level_7_name` | `level_7_name` | - | - |  | - |
| `level_8_code` | `level_8_code` | - | - |  | - |
| `level_8_full_code` | `level_8_full_code` | - | - |  | - |
| `level_8_name` | `level_8_name` | - | - |  | - |
| `level_9_code` | `level_9_code` | - | - |  | - |
| `level_9_full_code` | `level_9_full_code` | - | - |  | - |
| `level_9_name` | `level_9_name` | - | - |  | - |
| `survey_period_id` | `survey_period_id` | - | - |  | - |
| `survey_period_name` | `survey_period_name` | - | - |  | - |
| `assignment_date_modified` | `assignment_date_modified` | - | - |  | - |

### Tabel `tcz_37526b20.pair_label_value_0`

| Kolom | DataKey | Blok | No. Rincian | Label | Tipe |
|---|---|---|---|---|---|
| `assignment_id` | `assignment_id` | - | - |  | - |
| `level_1_full_code` | `level_1_full_code` | - | - |  | - |
| `level_2_full_code` | `level_2_full_code` | - | - |  | - |
| `assignment_date_modified` | `assignment_date_modified` | - | - |  | - |
| `assignment_id_timestamp` | `assignment_id_timestamp` | - | - |  | - |
| `assignment_listing` | `assignment_listing` | - | - |  | - |
| `assignment_status_alias` | `assignment_status_alias` | - | - |  | - |
| `assignment_status_id` | `assignment_status_id` | - | - |  | - |
| `data_key` | `data_key` | - | - |  | - |
| `is_active` | `is_active` | - | - |  | - |
| `level_1_code` | `level_1_code` | - | - |  | - |
| `level_1_name` | `level_1_name` | - | - |  | - |
| `level_10_code` | `level_10_code` | - | - |  | - |
| `level_10_full_code` | `level_10_full_code` | - | - |  | - |
| `level_10_name` | `level_10_name` | - | - |  | - |
| `level_2_code` | `level_2_code` | - | - |  | - |
| `level_2_name` | `level_2_name` | - | - |  | - |
| `level_3_code` | `level_3_code` | - | - |  | - |
| `level_3_full_code` | `level_3_full_code` | - | - |  | - |
| `level_3_name` | `level_3_name` | - | - |  | - |
| `level_4_code` | `level_4_code` | - | - |  | - |
| `level_4_full_code` | `level_4_full_code` | - | - |  | - |
| `level_4_name` | `level_4_name` | - | - |  | - |
| `level_5_code` | `level_5_code` | - | - |  | - |
| `level_5_full_code` | `level_5_full_code` | - | - |  | - |
| `level_5_name` | `level_5_name` | - | - |  | - |
| `level_6_code` | `level_6_code` | - | - |  | - |
| `level_6_full_code` | `level_6_full_code` | - | - |  | - |
| `level_6_name` | `level_6_name` | - | - |  | - |
| `level_7_code` | `level_7_code` | - | - |  | - |
| `level_7_full_code` | `level_7_full_code` | - | - |  | - |
| `level_7_name` | `level_7_name` | - | - |  | - |
| `level_8_code` | `level_8_code` | - | - |  | - |
| `level_8_full_code` | `level_8_full_code` | - | - |  | - |
| `level_8_name` | `level_8_name` | - | - |  | - |
| `level_9_code` | `level_9_code` | - | - |  | - |
| `level_9_full_code` | `level_9_full_code` | - | - |  | - |
| `level_9_name` | `level_9_name` | - | - |  | - |
| `pair_label` | `pair` | - | - |  | - |
| `pair_value` | `pair` | - | - |  | - |
| `survey_period_id` | `survey_period_id` | - | - |  | - |
| `survey_period_name` | `survey_period_name` | - | - |  | - |

