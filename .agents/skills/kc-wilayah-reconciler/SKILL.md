---
name: kc-wilayah-reconciler
description: >-
  Use this skill to reconcile, repair, standardize, and validate regional codes
  (provinsi, kabupaten/kota, level_6_full_code, alamat_usaha) for Kantor Cabang (KC / Usaha Besar)
  in JSON questionnaire responses and CSV batches using BPS master wilayah (m_kec).
---

# Kantor Cabang (KC) Wilayah Reconciler Runbook

Skill ini digunakan untuk merekonsiliasi, memperbaiki, dan menstandarisasi kode wilayah administratif BPS (Provinsi, Kabupaten/Kota, Level 6 SLS, dan Alamat Usaha) pada data **Kantor Cabang (KC / Usaha Besar)**, baik dalam format **JSON** (`file_input.answer` / `answers`) maupun **CSV batch** (`kc_tahap_*.csv`).

---

## 1. Masalah Umum & Kebutuhan Rekonsiliasi

1. **Truncation / Corrupted Strings di JSON**:
   Nilai kode wilayah di kuesioner terpotong atau diawali kurung siku akibat bug slicing, misalnya `"kp_kab_value": "[127"` dan `"kp_prov_value": "[1"`.
2. **Kolom Kosong di CSV Export**:
   File CSV batch hasil export query (misal `generate-kc.sql`) sering kali memiliki nilai `alamat_usaha` kosong, `prov_l_value: "-"`, `kab_l_value: "-"`, atau `level_6_full_code: "-000000000000"`.
3. **Standarisasi Format BPS**:
   Setiap kantor cabang harus dipetakan ke kode 4 digit kabupaten/kota yang valid berdasarkan master wilayah (`m_kec_*.csv`).

---

## 2. Spesifikasi Standar Output Wilayah

### A. Target JSON (`file_input.answer` atau `answers`)
| Field | Tipe | Format / Panjang | Contoh |
| :--- | :--- | :--- | :--- |
| `kp_kab_value` | string | 4 digit kode Kab/Kota BPS | `"1275"`, `"1273"`, `"2171"`, `"3374"` |
| `kp_prov_value` | string | 2 digit kode Provinsi BPS | `"12"`, `"21"`, `"31"`, `"33"` |

### B. Target CSV (`kc_tahap_*.csv`)
| Kolom | Format / Rumus | Contoh Nilai |
| :--- | :--- | :--- |
| `prov_l_value` | 2 digit kode Provinsi BPS | `"12"`, `"33"`, `"21"` |
| `prov_l_label` | `"[<prov_code>] <NAMA_PROV>"` | `"[12] SUMATERA UTARA"`, `"[33] JAWA TENGAH"` |
| `kab_l_value` | 4 digit kode Kab/Kota BPS | `"1275"`, `"3374"`, `"2171"` |
| `kab_l_label` | `"[<2_digit_akhir_kab>] <NAMA_KAB>"` | `"[75] MEDAN"`, `"[74] SEMARANG"`, `"[71] BATAM"` |
| `level_6_full_code` | 16 digit: `kab_l_value` + `000000000000` (12 nol) | `"1275000000000000"`, `"3374000000000000"` |
| `alamat_usaha` | `"<NAMA_KAB>, <NAMA_PROV>"` | `"MEDAN, SUMATERA UTARA"`, `"SEMARANG, JAWA TENGAH"` |

---

## 3. Eksekusi Cepat via CLI Tool

Gunakan script utilitas otomatis:

```bash
# Rekonsiliasi file JSON (otomatis mencari master m_kec_*.csv terdekat)
bun run kc:reconcile --json bank_sumut.json

# Rekonsiliasi file JSON dengan output terpisah
bun run kc:reconcile --json kc-erajaya.json --output kc-erajaya-fixed.json

# Rekonsiliasi file CSV batch
bun run kc:reconcile --csv kc_tahap_4_20261010.csv

# Menggunakan file master wilayah kustom
bun run kc:reconcile --json japfa.json --master m_kec_202610101216.csv
```

---

## 4. Alur & Algoritma Pencocokan (Matching Engine)

```mermaid
flowchart TD
    A[Nama Cabang / Nama Usaha] --> B[1. Normalisasi & Bersihkan Stopwords]
    B --> C{2. Keyword Spesial Luar Wilayah / Kota Besar?}
    C -->|Ya: BATAM, MELAWAI, PEKANBARU, SEMARANG| D[Set Kode Khusus: 2171, 3171, 1471, 3374]
    C -->|Tidak| E{3. Ada Hint Prefix dari Data Asli?}
    E -->|Ada: 127, 120, 121, 122| F[Filter Kandidat Kabupaten Berdasarkan Prefix]
    E -->|Tidak Ada| G[Gunakan Seluruh Master Kabupaten]
    F --> H[4. Match Nama Kab/Kota di Master]
    G --> H
    H -->|Match| I[Ambil Kode Kab]
    H -->|Tidak Match| J[5. Match Nama Kecamatan di Master]
    J -->|Unique Match| I
    J -->|Tidak Match| K[6. Match Dictionary Alias & Ibu Kota / Landmark]
    K -->|Match| I
    K -->|Fallback| L[7. Fallback Default jika ada Prefix Jelas]
```

### Aturan Normalisasi Nama Cabang:
Hapus stopwords non-wilayah seperti:
- `BANK SUMUT`, `BANG SUMUT`, `PT BPR`, `BPR`
- `CABANG KOORDINATOR`, `CABANG SYARIAH`, `CAPEM SYARIAH`, `CABANG`, `CAPEM`, `KCP`, `KC`
- `GERAI`, `OUTLET`, `TOKO`

### Dictionary Alias & Landmark Penting:
| Kata Kunci di Nama Cabang | Ibu Kota / Kecamatan / Landmark | Kode Kab | Nama Kab/Kota |
| :--- | :--- | :--- | :--- |
| **BATAM** | Kota Batam | `2171` | KOTA BATAM (KEPULAUAN RIAU) |
| **MELAWAI** | Kebayoran Baru, Jakarta Selatan | `3171` | KOTA JAKARTA SELATAN (DKI JAKARTA) |
| **PEKANBARU** | Kota Pekanbaru | `1471` | KOTA PEKANBARU (RIAU) |
| **SEMARANG** (Cabang) | Kota Semarang | `3374` | KOTA SEMARANG (JAWA TENGAH) |
| **KISARAN** | Kota Kisaran Barat / Timur | `1208` | ASAHAN |
| **RANTAU PRAPAT** | Rantau Utara / Selatan | `1207` | LABUHANBATU |
| **KOTA PINANG** | Kotapinang | `1222` | LABUHANBATU SELATAN |
| **AEK KANOPAN** | Kualuh Hulu | `1223` | LABUHANBATU UTARA |
| **GUNUNG TUA** | Padang Bolak | `1220` | PADANG LAWAS UTARA |
| **SIBUHUAN**, **BINANGA** | Barumun / Barumun Tengah | `1221` | PADANG LAWAS |
| **CIKAMPAK**, **LANGGAPAYUNG** | Torgamba / Sungai Kanan | `1222` | LABUHANBATU SELATAN |
| **MADINA**, **SIMPANG GAMBIR** | Lingga Bayu / Panyabungan | `1202` | MANDAILING NATAL |
| **PARAPAT**, **PERDAGANGAN**, **SARIBUDOLOK** | Girsang Sipangan Bolon / Bandar | `1209` | SIMALUNGUN |
| **SIBORONG-BORONG**, **SARULLA** | Siborongborong / Pahae Jae | `1205` | TAPANULI UTARA |
| **INDRA PURA**, **KEBUN KOPI**, **PAGURAWAN** | Air Putih / Sei Suka / Medang Deras | `1219` | BATU BARA |
| **SALAK** | Ibu kota Pakpak Bharat | `1216` | PAKPAK BHARAT |
| **ONAN BARU**, **TOMOK** | Pangururan / Simanindo | `1217` | SAMOSIR |
| **PULAU TELLO** | Pulau-pulau Batu | `1214` | NIAS SELATAN |
| **SANGNAWALUH**, **DWIKORA** | Pusat Kota Pematangsiantar | `1273` | KOTA PEMATANGSIANTAR |
| **SANGKUMPAL BONANG**, **SADABUAN** | Pusat Kota Padangsidimpuan | `1277` | KOTA PADANGSIDIMPUAN |
| **LINCHUN**, **PASAR TAPIV / TAVIP** | Binjai Barat / Kota Binjai | `1276` | KOTA BINJAI |
| **SIMPANG LIMA** (Sumut) | Kota Tebing Tinggi | `1274` | KOTA TEBING TINGGI |

---

## 5. Checklist Verifikasi & Validasi Akhir

Sebelum menyerahkan file hasil:
1. **RegEx Validation**:
   - `kp_kab_value` / `kab_l_value`: harus persis 4 digit angka (`/^\d{4}$/`).
   - `kp_prov_value` / `prov_l_value`: harus persis 2 digit angka (`/^\d{2}$/`).
   - `level_6_full_code`: harus persis 16 digit angka (`/^\d{16}$/`), berakhiran 12 nol.
   - `alamat_usaha`: tidak boleh kosong (`!= ""` dan tidak mengandung `"-"`).
2. **Pencegahan Error Windows EBUSY**:
   Saat menulis file CSV/JSON berukuran besar di Windows, selalu gunakan pola write ke file sementara (`.tmp`) lalu `fs.copyFileSync` dan `fs.unlinkSync` untuk menghindari lock process.
3. **Backup Otomatis**:
   Pastikan file asli memiliki backup dengan ekstensi `.bak`.
