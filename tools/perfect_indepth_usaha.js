const fs = require('fs');
const path = require('path');

const dir = 'templates/f10c5cd9-40df-4669-bf89-5d24feaabcf4';
const tmplPath = path.join(dir, 'template.json');
const valPath = path.join(dir, 'validation.json');

const tmpl = JSON.parse(fs.readFileSync(tmplPath, 'utf8'));

// Bilingual helper
function bi(id, en) {
  const i = (id || '').trim();
  const e = (en || i).trim();
  return `<span data-id="${i}" data-en="${e}">${i}</span>`;
}

function qNum(no, id, en) {
  return `<span class="q-num">${no}</span> - ${bi(id, en)}`;
}

// 1. Label definitions mapped to dataKey
const labelMap = {
  // Identitas Usaha (Blok I)
  'nama_usaha': qNum('1', 'Nama Usaha', 'Business Name'),
  'nama_pemilik_usaha': qNum('2', 'Nama Pemilik/Pengelola', 'Name of Owner / Manager'),
  'nomor_kontak_usaha': qNum('3', 'No telp/whatsapp (tidak wajib terisi)', 'Phone / WhatsApp Number (optional)'),
  'menerima_manfaat': qNum('4', 'Apakah usaha ini menerima manfaat/terdampak oleh pelaksanaan Event Gandrung Sewu?', 'Does this business receive benefits / is it impacted by the Gandrung Sewu Event?'),
  'jenis_kelamin_pemilik': qNum('5', 'Jenis Kelamin Pemilik/Pengelola', 'Gender of Owner / Manager'),
  'provinsi_lokasi_usaha': qNum('6.a', 'Provinsi', 'Province'),
  'kabupaten_lokasi_usaha': qNum('6.b', 'Kabupaten/Kota', 'Regency / City'),
  'kecamatan_lokasi_usaha': qNum('6.c', 'Kecamatan', 'Sub-district'),
  'desa_kelurahan_lokasi_usaha': qNum('6.d', 'Desa/Kelurahan', 'Village / Urban Village'),
  'jenis_kegiatan_usaha': qNum('7', 'Jenis Usaha', 'Business Type'),
  'kegiatan_usaha_lainnya': qNum('7.e', 'Lainnya (sebutkan)', 'Other (specify)'),
  'kegiatan_utama_usaha': qNum('8.a', 'Kegiatan Utama (pendapatan terbesar) usaha ini? (Tuliskan selengkapnya)', 'Main business activity (generating largest revenue)? (Write in full detail)'),
  'produk_utama_usaha': qNum('8.b', 'Produk Utama yang Dijual', 'Main Products Sold'),
  'skala_kategori_usaha': qNum('9', 'Skala Usaha (berdasarkan pendapatan tahun 2025)', 'Business Scale (based on 2025 annual revenue)'),

  // Tenaga Kerja (Blok II)
  'pekerja_tetap_banyuwangi': qNum('10.a.1', 'Dari Banyuwangi', 'In Banyuwangi'),
  'pekerja_tetap_jatim': qNum('10.a.2', 'Jawa Timur (Selain Banyuwangi)', 'East Java (Outside Banyuwangi)'),
  'pekerja_tetap_luar_jatim': qNum('10.a.3', 'Di Luar Jawa Timur', 'Outside East Java'),
  'pekerja_harian_banyuwangi': qNum('10.b.1', 'Dari Banyuwangi', 'In Banyuwangi'),
  'pekerja_harian_jatim': qNum('10.b.2', 'Jawa Timur (Selain Banyuwangi)', 'East Java (Outside Banyuwangi)'),
  'pekerja_harian_luar_jatim': qNum('10.b.3', 'Di Luar Jawa Timur', 'Outside East Java'),
  'penambahan_tenaga_kerja': qNum('11', 'Apakah menambah tenaga kerja untuk memenuhi permintaan yang berkaitan dengan Event Gandrung Sewu?', 'Did you hire additional workers to meet demand related to the Gandrung Sewu Event?'),
  'jumlah_tambahan_pekerja': qNum('12', 'Berapa jumlah tambahan pekerja untuk event Gandrung Sewu? (orang)', 'How many additional workers were hired for the Gandrung Sewu Event? (people)'),
  'tambahan_pekerja_banyuwangi': qNum('13.a', 'Banyuwangi', 'Banyuwangi'),
  'tambahan_pekerja_jatim': qNum('13.b', 'Jawa Timur (Selain Banyuwangi)', 'East Java (Outside Banyuwangi)'),
  'tambahan_pekerja_luar_jatim': qNum('13.c', 'Di Luar Jawa Timur', 'Outside East Java'),
  'total_tambahan_pekerja': qNum('13.d', 'TOTAL (otomatis terisi)', 'TOTAL (auto-calculated)'),

  // Input Produksi / Pengeluaran (Blok III)
  'peningkatan_kapasitas_usaha': qNum('14.a', 'Menambah jam operasional', 'Increase operating hours'),
  'kapasitas_tambah_produksi': qNum('14.b', 'Menambah jumlah produksi', 'Increase production volume'),
  'kapasitas_tambah_stok': qNum('14.c', 'Menambah stok', 'Increase stock / inventory'),
  'kapasitas_tambah_tempat': qNum('14.d', 'Menambah tempat/lokasi produksi', 'Add / expand production location or business space'),
  'kapasitas_tambah_peralatan': qNum('14.e', 'Menambah peralatan', 'Add equipment'),
  'kapasitas_tambah_kendaraan': qNum('14.f', 'Menambah kendaraan', 'Add vehicles'),
  'kapasitas_tambah_lainnya': qNum('14.g', 'Lainnya (sebutkan)', 'Other (specify)'),

  'biaya_upah_pekerja': qNum('15.a', 'Upah/gaji', 'Wages / salaries'),
  'biaya_operasional_usaha': qNum('15.b', 'Biaya operasional (air, listrik, pulsa, internet, pemeliharaan, biaya angkutan, sewa peralatan, promosi, kebersihan, pendaftaran, dll)', 'Operating expenses (water, electricity, phone credit, internet, maintenance, transport, equipment rental, promotion, cleaning, registration, etc.)'),
  'biaya_produksi_banyuwangi': qNum('15.c.1', 'Dari Banyuwangi', 'From Banyuwangi'),
  'biaya_produksi_jatim': qNum('15.c.2', 'Jawa Timur (Selain Banyuwangi)', 'East Java (Outside Banyuwangi)'),
  'biaya_produksi_luar_jatim': qNum('15.c.3', 'Di Luar Jawa Timur', 'Outside East Java'),
  'pembelian_barang_banyuwangi': qNum('15.d.1', 'Dari Banyuwangi', 'From Banyuwangi'),
  'pembelian_barang_jatim': qNum('15.d.2', 'Jawa Timur (Selain Banyuwangi)', 'East Java (Outside Banyuwangi)'),
  'pembelian_barang_luar_jatim': qNum('15.d.3', 'Di Luar Jawa Timur', 'Outside East Java'),
  'total_pengeluaran_usaha': qNum('15.e', 'TOTAL Pengeluaran (otomatis terisi)', 'TOTAL Expenditures (auto-calculated)'),

  // Output / Pendapatan (Blok IV)
  'pendapatan_penjualan_utama': qNum('16.a', 'Nilai produksi/penjualan/pendapatan barang dan jasa', 'Production/sales/revenue value of goods and services'),
  'pendapatan_usaha_lainnya': qNum('16.b', 'Pendapatan lainnya yang dihasilkan', 'Other income generated'),
  'total_pendapatan_usaha': qNum('16.c', 'TOTAL produksi/penjualan/pendapatan (otomatis terisi)', 'TOTAL production/sales/revenue (auto-calculated)'),
  'selisih_pendapatan_pengeluaran': qNum('17', 'Selisih Pendapatan dan Pengeluaran (terisi otomatis)', 'Difference between Revenue and Expenditure (auto-calculated)'),

  // Evaluasi (Blok V)
  'kendala_keluhan': qNum('1', 'Kendala dan Keluhan Operasional', 'Operational Constraints and Complaints'),
  'efektivitas_promosi': qNum('2', 'Efektivitas Promosi bagi Usaha Luar Kawasan', 'Promotional Effectiveness for Businesses Outside Area'),
  'pemerataan_dampak': qNum('3', 'Pemerataan Dampak Ekonomi', 'Equitable Economic Impact'),
  'saran_harapan': qNum('4', 'Saran dan Harapan untuk Penyelenggara/Pemerintah', 'Suggestions and Expectations for Organizers/Government'),

  // Catatan
  'catatan_petugas_survei': bi('Catatan Petugas Survei', 'Surveyor Notes')
};

// Hints / Descriptions
const hintMap = {
  'kendala_keluhan': bi('Selama periode Event Gandrung Sewu, apakah ada kendala, keluhan, atau dampak negatif yang mengganggu operasional bisnis Anda (misalnya: kemacetan yang menghambat distribusi bahan baku, kelangkaan barang, pemadaman listrik, atau tamu reguler yang justru membatalkan kunjungan)? Mohon ceritakan.', 'During the Gandrung Sewu Event period, were there any constraints, complaints, or negative impacts affecting your business operations? Please explain.'),
  'efektivitas_promosi': bi('Menurut Anda, apakah promosi dan rangkaian acara Event Gandrung Sewu sudah cukup berhasil menarik wisatawan untuk juga membelanjakan uangnya di tempat usaha Anda yang berada di luar lokasi utama event? Mengapa?', 'In your opinion, were the promotions and events of Gandrung Sewu successful in attracting tourists to spend at your business outside the main event location? Why?'),
  'pemerataan_dampak': bi('Apakah Anda merasa bahwa keuntungan dari event ini sudah dinikmati secara merata oleh para pengusaha di Banyuwangi, atau hanya terpusat pada kelompok tertentu saja? Mohon pendapatnya.', 'Do you feel the economic benefits of this event were distributed fairly among entrepreneurs in Banyuwangi or concentrated on certain groups? Please give your thoughts.'),
  'saran_harapan': bi('Sebagai pelaku usaha, fasilitas, kebijakan, atau dukungan seperti apa yang Anda harapkan dari Pemerintah Kabupaten Banyuwangi di event Gandrung Sewu tahun depan agar usaha Anda bisa mendapatkan dampak positif yang lebih besar?', 'As a business owner, what facilities, policies, or support do you expect from the Banyuwangi Regency Government for next year\'s event to gain greater positive impact?')
};

// 2. Options standardizer
const cleanOptions = {
  'jenis_kegiatan_usaha': [
    { value: '1', label: bi('Usaha makanan/minuman', 'Food & beverage business'), open: false, description: '' },
    { value: '2', label: bi('Toko souvenier/oleh-oleh', 'Souvenir / gift shop'), open: false, description: '' },
    { value: '3', label: bi('Travel', 'Travel & tour services'), open: false, description: '' },
    { value: '4', label: bi('Jasa Pendukung event (penyewaan sound system, make up, kostum, dll)', 'Event support services (sound system rental, makeup, costume, etc.)'), open: false, description: '' },
    { value: '5', label: bi('Lainnya (sebutkan)', 'Other (specify)'), open: false, description: '' }
  ],
  'skala_kategori_usaha': [
    { value: '1', label: bi('(1) Usaha Mikro (<= 2 Miliar Rupiah)', '(1) Micro enterprise (<= IDR 2 billion)'), open: false, description: '' },
    { value: '2', label: bi('(2) Usaha Kecil (> 2 s.d. 15 Miliar Rupiah)', '(2) Small enterprise (> IDR 2 billion to IDR 15 billion)'), open: false, description: '' },
    { value: '3', label: bi('(3) Usaha Menengah (> 15 s.d. 50 Miliar Rupiah)', '(3) Medium enterprise (> IDR 15 billion to IDR 50 billion)'), open: false, description: '' },
    { value: '4', label: bi('(4) Usaha Besar (> 50 Miliar Rupiah)', '(4) Large enterprise (> IDR 50 billion)'), open: false, description: '' }
  ]
};

// Mandatory updates
const mandatoryKeys = [
  'nama_usaha', 'nama_pemilik_usaha', 'menerima_manfaat', 'jenis_kelamin_pemilik',
  'provinsi_lokasi_usaha', 'kabupaten_lokasi_usaha', 'kecamatan_lokasi_usaha', 'desa_kelurahan_lokasi_usaha',
  'jenis_kegiatan_usaha', 'kegiatan_utama_usaha', 'produk_utama_usaha', 'skala_kategori_usaha',
  'pekerja_tetap_banyuwangi', 'pekerja_tetap_jatim', 'pekerja_tetap_luar_jatim',
  'pekerja_harian_banyuwangi', 'pekerja_harian_jatim', 'pekerja_harian_luar_jatim',
  'penambahan_tenaga_kerja', 'jumlah_tambahan_pekerja',
  'tambahan_pekerja_banyuwangi', 'tambahan_pekerja_jatim', 'tambahan_pekerja_luar_jatim',
  'peningkatan_kapasitas_usaha', 'kapasitas_tambah_produksi', 'kapasitas_tambah_stok',
  'kapasitas_tambah_tempat', 'kapasitas_tambah_peralatan', 'kapasitas_tambah_kendaraan',
  'biaya_upah_pekerja', 'biaya_operasional_usaha',
  'biaya_produksi_banyuwangi', 'biaya_produksi_jatim', 'biaya_produksi_luar_jatim',
  'pembelian_barang_banyuwangi', 'pembelian_barang_jatim', 'pembelian_barang_luar_jatim',
  'pendapatan_penjualan_utama', 'pendapatan_usaha_lainnya'
];

// Standard section CSS component
const SECTION_CSS = `<style class="q-css">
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
</style>`;

// Build validation rules (testFunctions)
const testFunctions = [
  // 1. nomor_kontak_usaha (R3): Warning if filled and length < 9 or > 15
  {
    dataKey: 'nomor_kontak_usaha',
    componentValidation: ['nomor_kontak_usaha'],
    validations: [
      {
        test: `(function(){ let v = getValue('nomor_kontak_usaha'); if (!v || String(v).trim() === '') return false; let s = String(v).trim().replace(/[^0-9]/g, ''); return s.length < 9 || s.length > 15; })()`,
        message: 'Periksa kembali nomor telepon/WhatsApp',
        type: 1 // Warning
      }
    ]
  },

  // 2. kegiatan_usaha_lainnya (R7_lainnya): Error if R7 != 5 but filled, or R4 == 2 but filled
  {
    dataKey: 'kegiatan_usaha_lainnya',
    componentValidation: ['kegiatan_usaha_lainnya', 'jenis_kegiatan_usaha', 'menerima_manfaat'],
    validations: [
      {
        test: `(function(){ let m = getValue('menerima_manfaat'); let isM = (Array.isArray(m) ? m[0]?.value : (m?.value || m)) == '1'; let ju = getValue('jenis_kegiatan_usaha'); let val = Array.isArray(ju) ? ju[0]?.value : (ju?.value || ju); if (!isM || String(val) !== '5') { let v = getValue('kegiatan_usaha_lainnya'); return v !== null && v !== undefined && String(v).trim().length > 0; } return false; })()`,
        message: 'R7_lainnya tidak perlu diisi (pertanyaan dilompati). Kosongkan isian',
        type: 2 // Error
      }
    ]
  },

  // 3. Tenaga Kerja Tetap (R9a): Warning if > 100
  {
    dataKey: 'pekerja_tetap_banyuwangi',
    componentValidation: ['pekerja_tetap_banyuwangi'],
    validations: [
      {
        test: `(function(){ let v = Number(getValue('pekerja_tetap_banyuwangi')) || 0; return v > 100; })()`,
        message: 'Cek kembali isian. Apakah benar jumlah tenaga kerja lebih dari 100 orang?',
        type: 1
      }
    ]
  },
  {
    dataKey: 'pekerja_tetap_jatim',
    componentValidation: ['pekerja_tetap_jatim'],
    validations: [
      {
        test: `(function(){ let v = Number(getValue('pekerja_tetap_jatim')) || 0; return v > 100; })()`,
        message: 'Cek kembali isian. Apakah benar jumlah tenaga kerja lebih dari 100 orang?',
        type: 1
      }
    ]
  },
  {
    dataKey: 'pekerja_tetap_luar_jatim',
    componentValidation: ['pekerja_tetap_luar_jatim'],
    validations: [
      {
        test: `(function(){ let v = Number(getValue('pekerja_tetap_luar_jatim')) || 0; return v > 100; })()`,
        message: 'Cek kembali isian. Apakah benar jumlah tenaga kerja lebih dari 100 orang?',
        type: 1
      }
    ]
  },

  // 4. Tenaga Kerja Harian (R9b): Warning if > 100
  {
    dataKey: 'pekerja_harian_banyuwangi',
    componentValidation: ['pekerja_harian_banyuwangi'],
    validations: [
      {
        test: `(function(){ let v = Number(getValue('pekerja_harian_banyuwangi')) || 0; return v > 100; })()`,
        message: 'Cek kembali isian. Apakah benar jumlah tenaga kerja lebih dari 100 orang?',
        type: 1
      }
    ]
  },
  {
    dataKey: 'pekerja_harian_jatim',
    componentValidation: ['pekerja_harian_jatim'],
    validations: [
      {
        test: `(function(){ let v = Number(getValue('pekerja_harian_jatim')) || 0; return v > 100; })()`,
        message: 'Cek kembali isian. Apakah benar jumlah tenaga kerja lebih dari 100 orang?',
        type: 1
      }
    ]
  },
  {
    dataKey: 'pekerja_harian_luar_jatim',
    componentValidation: ['pekerja_harian_luar_jatim'],
    validations: [
      {
        test: `(function(){ let v = Number(getValue('pekerja_harian_luar_jatim')) || 0; return v > 100; })()`,
        message: 'Cek kembali isian. Apakah benar jumlah tenaga kerja lebih dari 100 orang?',
        type: 1
      }
    ]
  },

  // 5. jumlah_tambahan_pekerja (R11): Error if < 1, Warning if > 100, Error if R10 != 1 but filled
  {
    dataKey: 'jumlah_tambahan_pekerja',
    componentValidation: ['jumlah_tambahan_pekerja', 'penambahan_tenaga_kerja'],
    validations: [
      {
        test: `(function(){ let t = getValue('penambahan_tenaga_kerja'); let isT = (Array.isArray(t) ? t[0]?.value : (t?.value || t)) == '1'; if (!isT) return false; let v = getValue('jumlah_tambahan_pekerja'); if (v === null || v === undefined || String(v).trim() === '') return false; return Number(v) < 1; })()`,
        message: 'Jumlah tambahan pekerja minimal 1 orang',
        type: 2 // Error
      },
      {
        test: `(function(){ let t = getValue('penambahan_tenaga_kerja'); let isT = (Array.isArray(t) ? t[0]?.value : (t?.value || t)) == '1'; if (!isT) return false; let v = getValue('jumlah_tambahan_pekerja'); if (v === null || v === undefined || String(v).trim() === '') return false; return Number(v) > 100; })()`,
        message: 'Cek kembali isian. Apakah benar tambahan pekerja lebih dari 100 orang?',
        type: 1 // Warning
      },
      {
        test: `(function(){ let t = getValue('penambahan_tenaga_kerja'); let isT = (Array.isArray(t) ? t[0]?.value : (t?.value || t)) == '1'; if (isT) return false; let v = getValue('jumlah_tambahan_pekerja'); return v !== null && v !== undefined && String(v).trim() !== ''; })()`,
        message: 'R11 tidak perlu diisi (pertanyaan dilompati). Kosongkan isian',
        type: 2 // Error
      }
    ]
  },

  // 6. tambahan_pekerja_banyuwangi (R12a), jatim (R12b), luar_jatim (R12c): Error if R10 != 1 but filled
  {
    dataKey: 'tambahan_pekerja_banyuwangi',
    componentValidation: ['tambahan_pekerja_banyuwangi', 'penambahan_tenaga_kerja'],
    validations: [
      {
        test: `(function(){ let t = getValue('penambahan_tenaga_kerja'); let isT = (Array.isArray(t) ? t[0]?.value : (t?.value || t)) == '1'; if (isT) return false; let v = getValue('tambahan_pekerja_banyuwangi'); return v !== null && v !== undefined && String(v).trim() !== ''; })()`,
        message: 'R12a tidak perlu diisi (pertanyaan dilompati). Kosongkan isian',
        type: 2
      }
    ]
  },
  {
    dataKey: 'tambahan_pekerja_jatim',
    componentValidation: ['tambahan_pekerja_jatim', 'penambahan_tenaga_kerja'],
    validations: [
      {
        test: `(function(){ let t = getValue('penambahan_tenaga_kerja'); let isT = (Array.isArray(t) ? t[0]?.value : (t?.value || t)) == '1'; if (isT) return false; let v = getValue('tambahan_pekerja_jatim'); return v !== null && v !== undefined && String(v).trim() !== ''; })()`,
        message: 'R12b tidak perlu diisi (pertanyaan dilompati). Kosongkan isian',
        type: 2
      }
    ]
  },
  {
    dataKey: 'tambahan_pekerja_luar_jatim',
    componentValidation: ['tambahan_pekerja_luar_jatim', 'penambahan_tenaga_kerja'],
    validations: [
      {
        test: `(function(){ let t = getValue('penambahan_tenaga_kerja'); let isT = (Array.isArray(t) ? t[0]?.value : (t?.value || t)) == '1'; if (isT) return false; let v = getValue('tambahan_pekerja_luar_jatim'); return v !== null && v !== undefined && String(v).trim() !== ''; })()`,
        message: 'R12c tidak perlu diisi (pertanyaan dilompati). Kosongkan isian',
        type: 2
      }
    ]
  },

  // 7. total_tambahan_pekerja (R12d): Error if R12d != R11
  {
    dataKey: 'total_tambahan_pekerja',
    componentValidation: ['total_tambahan_pekerja', 'jumlah_tambahan_pekerja', 'tambahan_pekerja_banyuwangi', 'tambahan_pekerja_jatim', 'tambahan_pekerja_luar_jatim', 'penambahan_tenaga_kerja'],
    validations: [
      {
        test: `(function(){ let t = getValue('penambahan_tenaga_kerja'); let isT = (Array.isArray(t) ? t[0]?.value : (t?.value || t)) == '1'; if (!isT) return false; let r11 = Number(getValue('jumlah_tambahan_pekerja')) || 0; let n1 = Number(getValue('tambahan_pekerja_banyuwangi')) || 0; let n2 = Number(getValue('tambahan_pekerja_jatim')) || 0; let n3 = Number(getValue('tambahan_pekerja_luar_jatim')) || 0; let total = n1 + n2 + n3; return total !== r11; })()`,
        message: 'Total tenaga kerja tambahan berdasarkan asal (R12d) harus sama dengan jumlah tambahan pekerja pada R11',
        type: 2 // Error
      }
    ]
  },

  // 8. total_pengeluaran_usaha (R15): Warning if R15 > R16
  {
    dataKey: 'total_pengeluaran_usaha',
    componentValidation: ['total_pengeluaran_usaha', 'total_pendapatan_usaha'],
    validations: [
      {
        test: `(function(){ let exp = Number(String(getValue('total_pengeluaran_usaha') || 0).replace(/[^0-9-]/g, '')) || 0; let rev = Number(String(getValue('total_pendapatan_usaha') || 0).replace(/[^0-9-]/g, '')) || 0; return (exp > 0 && rev > 0 && exp > rev); })()`,
        message: 'Cek kembali isian. Total pengeluaran lebih besar dari total nilai produksi/penjualan/pendapatan',
        type: 1 // Warning
      }
    ]
  },

  // 9. total_pendapatan_usaha (R16): Warning if R16 == 0
  {
    dataKey: 'total_pendapatan_usaha',
    componentValidation: ['total_pendapatan_usaha'],
    validations: [
      {
        test: `(function(){ let rev = Number(String(getValue('total_pendapatan_usaha') || 0).replace(/[^0-9-]/g, '')) || 0; return rev === 0; })()`,
        message: 'Cek kembali isian. Apakah benar total nilai produksi/penjualan/pendapatan terkait event Rp 0?',
        type: 1 // Warning
      }
    ]
  },

  // 10. selisih_pendapatan_pengeluaran (17): Warning if defisit/rugi
  {
    dataKey: 'selisih_pendapatan_pengeluaran',
    componentValidation: ['total_pendapatan_usaha', 'total_pengeluaran_usaha'],
    validations: [
      {
        test: `(function(){ let rev = Number(String(getValue('total_pendapatan_usaha') || 0).replace(/[^0-9-]/g, '')) || 0; let exp = Number(String(getValue('total_pengeluaran_usaha') || 0).replace(/[^0-9-]/g, '')) || 0; return (rev > 0 && exp > rev); })()`,
        message: 'Cek kembali isian: Total pengeluaran lebih besar daripada total pendapatan (usaha mengalami defisit/rugi)',
        type: 1 // Warning
      }
    ]
  }
];

// Map validations by dataKey for quick embedding into template.json
const valRuleMap = {};
testFunctions.forEach(tf => {
  valRuleMap[tf.dataKey] = tf.validations.map(v => ({
    expression: v.test,
    test: v.test,
    message: v.message,
    errorMessage: v.message,
    type: v.type,
    componentValidation: tf.componentValidation.join(',')
  }));
});

// Process template sections and components
const sections = tmpl.components[0];

sections.forEach(sec => {
  const sKey = sec.dataKey;
  let comps = (sec.components && sec.components[0]) || [];

  // EnableCondition for whole sections when screening question R4 = 1
  if (['tenaga_kerja', 'input_output', 'evaluasi_seksi'].includes(sKey)) {
    sec.enableCondition = `let m = getValue('menerima_manfaat'); (Array.isArray(m) ? m[0]?.value : (m?.value || m)) == '1'`;
    sec.componentEnable = ['menerima_manfaat'];
  }

  // Remove dummy unused components
  comps = comps.filter(c => !['bentuk_peningkatan_kapasitas', 'bentuk_kapasitas_lainnya', 'keterangan_evaluasi2'].includes(c.dataKey));

  // Ensure CSS component exists at index 0 or ensure clean placement
  let cssComp = comps.find(c => c.dataKey === `css_${sKey}`);
  if (!cssComp) {
    cssComp = {
      label: SECTION_CSS,
      dataKey: `css_${sKey}`,
      type: 3,
      required: false,
      position: 0
    };
    comps.unshift(cssComp);
  } else {
    cssComp.label = SECTION_CSS;
  }

  // Iterate over each component
  comps.forEach((c, idx) => {
    const dKey = c.dataKey;

    // Apply label
    if (labelMap[dKey]) {
      c.label = labelMap[dKey];
    }

    // Apply hint
    if (hintMap[dKey]) {
      c.hint = hintMap[dKey];
    }

    // Apply clean options
    if (cleanOptions[dKey]) {
      c.options = cleanOptions[dKey];
      c.typeOption = 1;
    }

    // Apply required
    if (mandatoryKeys.includes(dKey)) {
      c.required = true;
    }

    // Apply validation rules
    if (valRuleMap[dKey]) {
      c.validations = valRuleMap[dKey];
      c.validation = valRuleMap[dKey];
    }

    // Specific fixes per component
    if (dKey === 'total_tambahan_pekerja') {
      c.expression = `(Number(getValue('tambahan_pekerja_banyuwangi')) || 0) + (Number(getValue('tambahan_pekerja_jatim')) || 0) + (Number(getValue('tambahan_pekerja_luar_jatim')) || 0)`;
      c.componentVar = ['tambahan_pekerja_banyuwangi', 'tambahan_pekerja_jatim', 'tambahan_pekerja_luar_jatim'];
      c.render = true;
      c.renderType = 1;
    }

    if (dKey === 'total_pengeluaran_usaha') {
      c.componentVar = ['biaya_upah_pekerja', 'biaya_operasional_usaha', 'biaya_produksi_banyuwangi', 'biaya_produksi_jatim', 'biaya_produksi_luar_jatim', 'pembelian_barang_banyuwangi', 'pembelian_barang_jatim', 'pembelian_barang_luar_jatim'];
      c.render = true;
      c.renderType = 1;
    }

    if (dKey === 'total_pendapatan_usaha') {
      c.componentVar = ['pendapatan_penjualan_utama', 'pendapatan_usaha_lainnya'];
      c.render = true;
      c.renderType = 1;
    }

    if (dKey === 'selisih_pendapatan_pengeluaran') {
      c.componentVar = ['total_pendapatan_usaha', 'total_pengeluaran_usaha'];
      c.render = true;
      c.renderType = 1;
    }

    // EnableConditions (skip logic)
    if (sKey === 'identitas_usaha') {
      // Questions 5 to 9 are dependent on menerima_manfaat == '1'
      const r4Deps = ['jenis_kelamin_pemilik', 'header_lokasi_usaha', 'provinsi_lokasi_usaha', 'kabupaten_lokasi_usaha', 'kecamatan_lokasi_usaha', 'desa_kelurahan_lokasi_usaha', 'jenis_kegiatan_usaha', 'header_kegiatan_produk', 'kegiatan_utama_usaha', 'produk_utama_usaha', 'skala_kategori_usaha'];
      if (r4Deps.includes(dKey)) {
        c.enableCondition = `let m = getValue('menerima_manfaat'); (Array.isArray(m) ? m[0]?.value : (m?.value || m)) == '1'`;
        c.componentEnable = ['menerima_manfaat'];
      }
      if (dKey === 'kegiatan_usaha_lainnya') {
        c.enableCondition = `let m = getValue('menerima_manfaat'); let isM = (Array.isArray(m) ? m[0]?.value : (m?.value || m)) == '1'; let tb = getValue('jenis_kegiatan_usaha'); let is5 = (Array.isArray(tb) ? tb[0]?.value : (tb?.value || tb)) == '5'; isM && is5`;
        c.componentEnable = ['menerima_manfaat', 'jenis_kegiatan_usaha'];
      }
    }

    if (sKey === 'tenaga_kerja') {
      const addDeps = ['jumlah_tambahan_pekerja', 'header_tambahan_pekerja', 'tambahan_pekerja_banyuwangi', 'tambahan_pekerja_jatim', 'tambahan_pekerja_luar_jatim', 'total_tambahan_pekerja'];
      if (addDeps.includes(dKey)) {
        c.enableCondition = `let m = getValue('menerima_manfaat'); let isM = (Array.isArray(m) ? m[0]?.value : (m?.value || m)) == '1'; let tb = getValue('penambahan_tenaga_kerja'); let is1 = (Array.isArray(tb) ? tb[0]?.value : (tb?.value || tb)) == '1'; isM && is1`;
        c.componentEnable = ['menerima_manfaat', 'penambahan_tenaga_kerja'];
      } else if (c.type !== 3) {
        c.enableCondition = `let m = getValue('menerima_manfaat'); (Array.isArray(m) ? m[0]?.value : (m?.value || m)) == '1'`;
        c.componentEnable = ['menerima_manfaat'];
      }
    }

    if (sKey === 'input_output' && c.type !== 3) {
      c.enableCondition = `let m = getValue('menerima_manfaat'); (Array.isArray(m) ? m[0]?.value : (m?.value || m)) == '1'`;
      c.componentEnable = ['menerima_manfaat'];
    }

    if (sKey === 'evaluasi_seksi' && c.type !== 3) {
      c.enableCondition = `let m = getValue('menerima_manfaat'); (Array.isArray(m) ? m[0]?.value : (m?.value || m)) == '1'`;
      c.componentEnable = ['menerima_manfaat'];
    }
  });

  sec.components[0] = comps;
});

// Write updated template.json
fs.writeFileSync(tmplPath, JSON.stringify(tmpl, null, 2));
console.log('Saved updated template.json successfully!');

// Build and write validation.json
const valJson = {
  description: "Gandrung Sewu - Indepth Usaha Validation",
  templateId: "f10c5cd9-40df-4669-bf89-5d24feaabcf4",
  dataKey: "gandrung_sewu_indepth_usaha_2026",
  version: tmpl.version || "0.0.5",
  summary: {
    totalRules: testFunctions.reduce((acc, tf) => acc + tf.validations.length, 0),
    totalComponents: testFunctions.length
  },
  testFunctions: testFunctions
};

fs.writeFileSync(valPath, JSON.stringify(valJson, null, 2));
console.log('Saved validation.json successfully with', valJson.summary.totalRules, 'rules across', valJson.summary.totalComponents, 'components!');
