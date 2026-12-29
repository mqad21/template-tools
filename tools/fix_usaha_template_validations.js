const fs = require('fs');

const path = 'templates/7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1/template.json';
const t = JSON.parse(fs.readFileSync(path, 'utf8'));

// Pemetaan variabel lama ke dataKey resmi komponen
const replacements = [
  { from: /getValue\(['"]nama_pemilik['"]\)/g, to: "getValue('nama_pemilik_usaha')" },
  { from: /getValue\(['"]jk_pemilik['"]\)/g, to: "getValue('jenis_kelamin_pemilik')" },
  { from: /getValue\(['"]no_telp['"]\)/g, to: "getValue('nomor_kontak_usaha')" },
  { from: /getValue\(['"]lokasi_provinsi['"]\)/g, to: "getValue('provinsi_lokasi_usaha')" },
  { from: /getValue\(['"]lokasi_kabupaten['"]\)/g, to: "getValue('kabupaten_lokasi_usaha')" },
  { from: /getValue\(['"]jenis_usaha['"]\)/g, to: "getValue('jenis_kegiatan_usaha')" },
  { from: /getValue\(['"]kegiatan_utama['"]\)/g, to: "getValue('kegiatan_utama_usaha')" },
  { from: /getValue\(['"]produk_utama['"]\)/g, to: "getValue('produk_utama_usaha')" },
  { from: /getValue\(['"]skala_usaha['"]\)/g, to: "getValue('skala_kategori_usaha')" },
  { from: /getValue\(['"]tk_tetap_banyuwangi['"]\)/g, to: "getValue('pekerja_tetap_banyuwangi')" },
  { from: /getValue\(['"]tk_tetap_jatim['"]\)/g, to: "getValue('pekerja_tetap_jatim')" },
  { from: /getValue\(['"]tk_tetap_luar_jatim['"]\)/g, to: "getValue('pekerja_tetap_luar_jatim')" },
  { from: /getValue\(['"]tk_tidaktetap_banyuwangi['"]\)/g, to: "getValue('pekerja_harian_banyuwangi')" },
  { from: /getValue\(['"]tk_tidaktetap_jatim['"]\)/g, to: "getValue('pekerja_harian_jatim')" },
  { from: /getValue\(['"]tk_tidaktetap_luar_jatim['"]\)/g, to: "getValue('pekerja_harian_luar_jatim')" },
  { from: /getValue\(['"]tambah_tk['"]\)/g, to: "getValue('penambahan_tenaga_kerja')" },
  { from: /getValue\(['"]jml_tambah_tk['"]\)/g, to: "getValue('jumlah_tambahan_pekerja')" },
  { from: /getValue\(['"]tk_tambah_banyuwangi['"]\)/g, to: "getValue('tambahan_pekerja_banyuwangi')" },
  { from: /getValue\(['"]tk_tambah_jatim['"]\)/g, to: "getValue('tambahan_pekerja_jatim')" },
  { from: /getValue\(['"]tk_tambah_luar_jatim['"]\)/g, to: "getValue('tambahan_pekerja_luar_jatim')" },
  { from: /getValue\(['"]tingkat_kapasitas['"]\)/g, to: "getValue('peningkatan_kapasitas_usaha')" },
  { from: /getValue\(['"]kapasitas_lainnya['"]\)/g, to: "getValue('bentuk_kapasitas_lainnya')" },
  { from: /getValue\(['"]biaya_upah['"]\)/g, to: "getValue('biaya_upah_pekerja')" },
  { from: /getValue\(['"]biaya_operasional['"]\)/g, to: "getValue('biaya_operasional_usaha')" },
  { from: /getValue\(['"]biaya_beli_banyuwangi['"]\)/g, to: "getValue('pembelian_barang_banyuwangi')" },
  { from: /getValue\(['"]biaya_beli_jatim['"]\)/g, to: "getValue('pembelian_barang_jatim')" },
  { from: /getValue\(['"]biaya_beli_luar_jatim['"]\)/g, to: "getValue('pembelian_barang_luar_jatim')" },
  { from: /getValue\(['"]nilai_output_utama['"]\)/g, to: "getValue('pendapatan_penjualan_utama')" },
  { from: /getValue\(['"]nilai_output_lainnya['"]\)/g, to: "getValue('pendapatan_usaha_lainnya')" }
];

function fixString(s) {
  if (typeof s !== 'string') return s;
  let res = s;
  for (const r of replacements) {
    res = res.replace(r.from, r.to);
  }
  return res;
}

let modifiedCount = 0;
function walk(c) {
  if (!c) return;
  if (Array.isArray(c)) return c.forEach(walk);

  if (c.validation) {
    c.validation.forEach(v => {
      if (v.test) {
        const oldTest = v.test;
        v.test = fixString(v.test);
        if (v.test !== oldTest) modifiedCount++;
      }
    });
  }
  if (c.validations) {
    c.validations.forEach(v => {
      if (v.test) {
        const oldTest = v.test;
        v.test = fixString(v.test);
        if (v.test !== oldTest) modifiedCount++;
      }
    });
  }

  if (c.components) walk(c.components);
}

walk(t.components);
fs.writeFileSync(path, JSON.stringify(t, null, 2), 'utf8');
console.log(`✅ Berhasil memperbarui ${modifiedCount} fungsi validasi di template.json usaha!`);
