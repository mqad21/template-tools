# SE2026 SQL Query Cookbook & Best Practices

Kumpulan pola query SQL StarRocks untuk Sensus Ekonomi 2026 (SE2026).

---

## 1. Skema Lapangan / Mikro-Kecil (`tgr_fd68e454`)

### Pola Baku Ekstraksi per Kategori Usaha
```sql
SELECT
    ROW_NUMBER() OVER (
        ORDER BY
            sn.level_4_full_code,
            COALESCE(sn.nama_usaha_edit, sn.nama_usaha)
    ) AS no,
    sn.idsbr AS idsbr,
    CASE
        WHEN NULLIF(bta.level_1_code, '') IS NULL THEN NULL
        ELSE CONCAT('[', bta.level_1_code, '] ', bta.level_1_name)
    END AS provinsi,
    CASE
        WHEN NULLIF(bta.level_2_code, '') IS NULL THEN NULL
        ELSE CONCAT('[', bta.level_2_code, '] ', bta.level_2_name)
    END AS kabupaten,
    CASE
        WHEN NULLIF(bta.level_3_code, '') IS NULL THEN NULL
        ELSE CONCAT('[', bta.level_3_code, '] ', bta.level_3_name)
    END AS kecamatan,
    CASE
        WHEN NULLIF(bta.level_4_code, '') IS NULL THEN NULL
        ELSE CONCAT('[', bta.level_4_code, '] ', bta.level_4_name)
    END AS desa,
    CASE
        WHEN NULLIF(bta.level_5_code, '') IS NULL THEN NULL
        ELSE CONCAT('[', bta.level_5_code, '] ', bta.level_5_name)
    END AS sls,
    ur.assignment_id AS id_assignment,
    COALESCE(sn.nama_usaha_edit, sn.nama_usaha) AS nama_perusahaan,
    COALESCE(sn.nama_komersial, sn.nama_usaha) AS nama_komersial_perusahaan,
    COALESCE(
        NULLIF(sn.alamat_usaha_view, ''),
        NULLIF(sn.alamat_usaha, ''),
        NULLIF(sn.alamat_usaha_var, ''),
        NULLIF(rt.alamat_prelist, '')
    ) AS alamat,
    sn.rt AS rt,
    sn.rw AS rw,
    sn.kode_pos AS kode_pos,
    sn.email AS email,
    sn.website AS website,
    sn.kode_area AS kode_area,
    sn.no_telp AS telepon,
    sn.eks AS ekstensi,
    sn.hp AS hp,
    sn.nib AS nib,
    sn.badan_usaha_value AS badan_usaha,
    COALESCE(sn.pengusaha_var_label, sn.pengusaha) AS nama_pengusaha,
    sn.keg_utama AS kegiatan_utama,
    sn.produk AS produk_utama,
    (
        CASE
            WHEN sn.kbli_genai_value = '999999' THEN RIGHT(sn.kbli_value, 5)
            ELSE RIGHT(sn.kbli_genai_value, 5)
        END
    ) AS kode_kbli,
    COALESCE(sn.kategori, 'F') AS kategori,
    sn.jaringan_value AS jaringan_usaha,
    sn.tk_laki AS pekerja_lk,
    sn.tk_pr AS pekerja_pr,
    sn.tk_dibayar AS pekerja_dibayar,
    sn.tk_tdk_dibayar AS pekerja_tidak_dibayar,
    sn.total_tk_jk AS total_pekerja,
    sn.tahun_operasi AS tahun,
    -- Keuangan: Sebelum 2026 pakai tahunan, 2026 pakai bulanan
    CASE
        WHEN sn.tahun_operasi < 2026 THEN sn.gaji
        ELSE sn.gaji_bln
    END AS upah_dan_gaji,
    CASE
        WHEN sn.tahun_operasi < 2026 THEN sn.biaya_produksi
        ELSE sn.biaya_produksi_bln
    END AS biaya_produksi,
    CASE
        WHEN sn.tahun_operasi < 2026 THEN sn.operasional
        ELSE sn.operasional_bln
    END AS biaya_operasional,
    CASE
        WHEN sn.tahun_operasi < 2026 THEN sn.non_operasional
        ELSE sn.non_operasional_bln
    END AS biaya_non_operasional,
    CASE
        WHEN sn.tahun_operasi < 2026 THEN sn.total_pengeluaran
        ELSE sn.total_pengeluaran_bln
    END AS total_pengeluaran,
    CASE
        WHEN sn.tahun_operasi < 2026 THEN sn.nilai_pendapatan
        ELSE sn.nilai_pendapatan_bln
    END AS nilai_produksi,
    CASE
        WHEN sn.tahun_operasi < 2026 THEN sn.pendapatan_lain
        ELSE sn.pendapatan_lain_bln
    END AS pendapatan_lainnya,
    CASE
        WHEN sn.tahun_operasi < 2026 THEN sn.total_pendapatan
        ELSE sn.total_pendapatan_bln
    END AS total_pendapatan,
    CASE
        WHEN sn.tahun_operasi < 2026 THEN sn.aset_usaha_thn
        ELSE sn.aset_tanah_bln
    END AS aset_tanah,
    CASE
        WHEN sn.tahun_operasi < 2026 THEN sn.aset_lain_thn
        ELSE sn.aset_lain_bln
    END AS aset_selain_tanah,
    -- Rule Aset: Jika ada komponen 9999, total diatur sesuai kebutuhan (0 atau 9999)
    CASE
        WHEN sn.tahun_operasi < 2026 THEN CASE
            WHEN sn.total_aset_thn IN (9999, '9999') THEN 9999
            ELSE sn.total_aset_thn
        END
        WHEN sn.aset_lain_thn IN (9999, '9999') OR sn.aset_usaha_thn IN (9999, '9999') THEN 9999
        WHEN sn.aset_lain_bln IN (9999, '9999') OR sn.aset_tanah_bln IN (9999, '9999') THEN 9999
        ELSE COALESCE(
            sn.aset_lain_thn + sn.aset_usaha_thn,
            sn.aset_lain_bln + sn.aset_tanah_bln
        )
    END AS total_aset,
    CASE
        WHEN sn.tahun_operasi < 2026 THEN sn.rentang_aset_thn_value
        ELSE sn.rentang_aset_bln_value
    END AS aset_c1,
    plv.bulan_beroperasi AS bulan_beroperasi,
    ur.index1 AS index1,
    CONCAT(
        'https://fasih-sm.bps.go.id/app/assignment/fd68e454-ba45-4b85-8205-f3bf777ded24/',
        bta.assignment_id
    ) AS link
FROM
    tgr_fd68e454.USAHA_REF ur
    JOIN tgr_fd68e454.se2026_nested sn ON ur.assignment_id = sn.assignment_id
    AND ur.index1 = sn.index1
    JOIN tgr_fd68e454.root_table rt ON rt.assignment_id = ur.assignment_id
    JOIN tgr_fd68e454.base_table_assignment bta ON bta.assignment_id = ur.assignment_id
    LEFT JOIN (
        SELECT
            assignment_id,
            assignment_date_modified,
            index1,
            GROUP_CONCAT(
                CAST(pair_value AS INT)
                ORDER BY
                    pair_value ASC
            ) AS bulan_beroperasi
        FROM
            tgr_fd68e454.pair_label_value_1
        WHERE
            data_key = 'bln_operasi'
        GROUP BY
            assignment_id,
            assignment_date_modified,
            index1
    ) plv ON ur.assignment_id = plv.assignment_id
    AND bta.assignment_date_modified = plv.assignment_date_modified
    AND ur.index1 = plv.index1
WHERE
    COALESCE(ur.kode_flag_keberadaan, '1') IN ('1', '2')
    AND bta.assignment_status_alias NOT IN ('DRAFT', 'OPEN')
    AND bta.is_active = 1
    AND sn.kategori = 'F'
ORDER BY
    sn.level_4_full_code,
    COALESCE(sn.nama_usaha_edit, sn.nama_usaha);
```

---

## 2. Skema Usaha Besar / Berbadan Hukum (`tcz_37526b20`)

```sql
SELECT
    ROW_NUMBER() OVER (
        ORDER BY
            rt.level_4_full_code,
            rt.nama_usaha
    ) AS no,
    rt.idsbr AS idsbr,
    CASE
        WHEN NULLIF(bta.level_1_code, '') IS NULL THEN NULL
        ELSE CONCAT('[', bta.level_1_code, '] ', bta.level_1_name)
    END AS provinsi,
    CASE
        WHEN NULLIF(bta.level_2_code, '') IS NULL THEN NULL
        ELSE CONCAT('[', bta.level_2_code, '] ', bta.level_2_name)
    END AS kabupaten,
    CASE
        WHEN NULLIF(bta.level_3_code, '') IS NULL THEN NULL
        ELSE CONCAT('[', bta.level_3_code, '] ', bta.level_3_name)
    END AS kecamatan,
    CASE
        WHEN NULLIF(bta.level_4_code, '') IS NULL THEN NULL
        ELSE CONCAT('[', bta.level_4_code, '] ', bta.level_4_name)
    END AS desa,
    CASE
        WHEN NULLIF(bta.level_5_code, '') IS NULL THEN NULL
        ELSE CONCAT('[', bta.level_5_code, '] ', bta.level_5_name)
    END AS sls,
    rt.assignment_id AS id_assignment,
    rt.nama_usaha AS nama_perusahaan,
    COALESCE(rt.nama_komersial, rt.nama_usaha) AS nama_komersial_perusahaan,
    rt.alamat_usaha AS alamat,
    rt.rt AS rt,
    rt.rw AS rw,
    rt.kode_pos AS kode_pos,
    rt.email AS email,
    rt.website AS website,
    rt.kode_area AS kode_area,
    rt.no_telp AS telepon,
    rt.eks AS ekstensi,
    rt.hp AS hp,
    rt.nib AS nib,
    rt.badan_usaha_value AS badan_usaha,
    rt.nama_pj AS nama_pengusaha,
    rt.keg_utama AS kegiatan_utama,
    rt.produk AS produk_utama,
    (
        CASE
            WHEN rt.kbli_genai_value = '999999' THEN RIGHT(rt.kbli_value, 5)
            ELSE RIGHT(rt.kbli_genai_value, 5)
        END
    ) AS kode_kbli,
    COALESCE(rt.kategori, 'F') AS kategori,
    rt.jaringan_value AS jaringan_usaha,
    rt.tk_laki AS pekerja_lk,
    rt.tk_perempuan AS pekerja_pr,
    NULL AS pekerja_dibayar,
    NULL AS pekerja_tidak_dibayar,
    rt.tk_total AS total_pekerja,
    rt.tahun_operasi AS tahun,
    rt.gaji AS upah_dan_gaji,
    rt.biaya_produksi AS biaya_produksi,
    rt.operasional AS biaya_operasional,
    rt.non_operasional AS biaya_non_operasional,
    rt.total_pengeluaran AS total_pengeluaran,
    rt.nilai_pendapatan AS nilai_produksi,
    rt.pendapatan_lain AS pendapatan_lainnya,
    rt.total_pendapatan AS total_pendapatan,
    rt.aset_tanah AS aset_tanah,
    rt.aset_non_tanah AS aset_selain_tanah,
    CASE
        WHEN rt.aset_total IN (9999, '9999') THEN 9999
        WHEN rt.aset_tanah IN (9999, '9999') OR rt.aset_non_tanah IN (9999, '9999') THEN 9999
        ELSE COALESCE(rt.aset_total, rt.aset_tanah + rt.aset_non_tanah)
    END AS total_aset,
    rt.rentang_aset_value AS aset_c1,
    NULL AS bulan_beroperasi,
    1 AS index1,
    CONCAT(
        'https://fasih-sm.bps.go.id/app/assignment/37526b20-81c8-42f5-a895-6190137d7394/',
        bta.assignment_id
    ) AS link
FROM
    tcz_37526b20.root_table rt
    JOIN tcz_37526b20.base_table_assignment bta ON bta.assignment_id = rt.assignment_id
WHERE
    COALESCE(rt.keberadaan_value, '1') IN ('1', '3')
    AND bta.assignment_status_alias NOT IN ('DRAFT', 'OPEN')
    AND bta.is_active = 1
    AND rt.kategori = 'F'
ORDER BY
    rt.level_4_full_code,
    rt.nama_usaha;
```

---

## 3. Kantor Cabang (KC) vs Kantor Pusat (KP) Matching Pattern

Logika eliminasi duplikasi saat Kantor Cabang mencari Kantor Pusatnya:
1. Hubungkan berdasarkan kode referensi 8 digit (`ref_8_digit`).
2. Saring kandidat KP yang berstatus jaringan `jaringan_value = '2'` (Pusat).
3. Jika terdapat >1 kandidat KP:
   - Bandingkan kesamaan nama secara huruf besar: `UPPER(nama_usaha_pusat) = UPPER(nama_kp_kc)`. Jika hanya 1 yang cocok, buang yang lain.
   - Bandingkan kesamaan kabupaten: `kp_kab_value_kc = level_2_full_code_pusat`. Jika hanya 1 yang cocok, buang yang lain.
   - Jika tetap ambigu/tidak cocok, pertahankan keduanya untuk direview manual.
4. Agregasi hasil dengan `GROUP_CONCAT(COALESCE(col, '-') ORDER BY assignment_id_pusat SEPARATOR ' | ')`.
5. Ambil index pengenal KP dengan fallback `COALESCE(index1_pusat, 1)`.
