const fs = require('fs');
const path = require('path');

const templateId = '7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1';
const targetDir = path.resolve(__dirname, `../templates/${templateId}`);
const targetJson = path.join(targetDir, 'template.json');

const cssInnerHtml = (secKey) => ({
  label: '<style class="q-css">.q-num{font-family:monospace;font-size:0.875em;font-weight:400;opacity:0.85;}div:has(> style.q-css){display:none!important;}.q-group-divider{display:block;width:100%;margin:1.75rem 0 0.85rem 0;padding:0.85rem 1.15rem;background:linear-gradient(135deg,#f0fdfa 0%,#f8fafc 100%);border:1px solid #ccfbf1;border-left:5px solid #0f766e;border-radius:8px;box-sizing:border-box;box-shadow:0 2px 4px rgba(15,118,110,0.06);position:relative;}.q-group-divider::after{content:"";position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,#0f766e 0%,rgba(15,118,110,0) 80%);opacity:0.25;}.q-group-divider .q-group-title{display:flex;align-items:center;gap:0.5rem;font-weight:700;font-size:0.95rem;color:#0f766e;letter-spacing:0.015em;}.q-group-divider .q-group-title .q-num{background:#ccfbf1;color:#115e59;padding:2px 6px;border-radius:4px;font-size:0.85em;font-weight:600;}.q-group-divider .q-group-desc{font-size:0.825rem;font-weight:400;color:#475569;margin-top:0.35rem;line-height:1.45;}</style>',
  type: 3,
  dataKey: `css_${secKey}`,
  required: false,
  disablePaste: false,
  tabular: false,
  encrypted: false,
  enableRemark: false,
  presetMaster: false,
  disableInput: false,
  disableInitial: false,
  isCapital: false,
  isEditable: false,
  isEditableList: true
});

const sectionHeaderHtml = (title, dataKey) => ({
  label: `<style>\n.blok-header { font-size: 14px; font-weight: 600; color: #ac1500; background: #ffa300; padding: 10px 16px; border-left: 10px solid #d95301; border-radius: 4px; line-height: 1.3; text-align: center; }\nhtml.dark .blok-header { background: #231F20; color: #4CC1C3; border-left-color: #b43e31; }\n</style>\n<div class="blok-header"><strong>${title}</strong></div>`,
  type: 3,
  dataKey: dataKey,
  required: false,
  disablePaste: false,
  tabular: false,
  encrypted: false,
  enableRemark: false,
  presetMaster: false,
  disableInput: false,
  disableInitial: false,
  isCapital: false,
  isEditable: false,
  isEditableList: true
});

const dividerHtml = (num, title, desc, dataKey) => ({
  label: `<div class="q-group-divider"><div class="q-group-title">${num ? `<span class="q-num">${num}</span>` : ''}<span>${title}</span></div>${desc ? `<div class="q-group-desc">${desc}</div>` : ''}</div>`,
  type: 3,
  dataKey: dataKey,
  required: false,
  disablePaste: false,
  tabular: false,
  encrypted: false,
  enableRemark: false,
  presetMaster: false,
  disableInput: false,
  disableInitial: false,
  isCapital: false,
  isEditable: false,
  isEditableList: true
});

// 1. PENGANTAR
const secPengantarComponents = [
  {
    label: `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        body { margin: 0; padding: 0; font-family: Arial, sans-serif; }
        .wrapper { margin: 0 auto; }
        .header-container { display: flex; justify-content: space-between; align-items: center; gap: 15px; }
        .col-left, .col-right { padding: 0 18px; display: flex; flex-direction: column; align-items: center; justify-content: center; }
        .col-center { flex: 1.5; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
        .img-side { height: 52px; width: auto; display: block; margin-bottom: 14px; }
        .img-center { width: 88px; height: auto; display: block; margin-bottom: 12px; }
        .badge-rahasia { display: inline-block; background: #000000; color: #ffffff; padding: 8px 16px; border-radius: 6px; font-size: 14px; line-height: 1; font-weight: 700; white-space: nowrap; }
        .title-text { font-size: 14px; font-weight: 700; line-height: 1.45; color: #000000; }
        @media (max-width: 600px) {
            .wrapper { padding: 16px 0 0 0; }
            .header-container { gap: 8px; }
            .img-side { height: 20px; margin-bottom: 4px; }
            .img-center { width: 50px; margin-bottom: 8px; }
            .title-text { font-size: 13px; line-height: 1.3; }
            .badge-rahasia { font-size: 10px; padding: 6px 10px; border-radius: 4px; }
        }
    </style>
</head>
<body>
    <div class="wrapper">
        <div class="header-container">
            <div class="col-left">
                <img src="https://upload.wikimedia.org/wikipedia/commons/2/28/Lambang_Badan_Pusat_Statistik_%28BPS%29_Indonesia.svg" alt="Logo BPS" decoding="async" class="img-side" style="width: 75px;margin-bottom: 0px" />
                <div class="badge-rahasia">RAHASIA</div>
            </div>
            <div class="col-center">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/National_emblem_of_Indonesia_Garuda_Pancasila.svg/500px-National_emblem_of_Indonesia_Garuda_Pancasila.svg.png" alt="Garuda Indonesia" decoding="async" class="img-center" />
                <div class="title-text">REPUBLIK INDONESIA<br />KUESIONER USAHA/TENANT EVENT GANDRUNG SEWU</div>
            </div>
            <div class="col-right">
                <img src="https://fasih.bps.go.id/assets/itdc/itdc-color.png" alt="Logo SPKRT" decoding="async" class="img-side" />
            </div>
        </div>
    </div>
</body>
</html>`,
    type: 3,
    dataKey: 'judul_head',
    required: false
  },
  {
    label: `<style>
:root { --se-primary: #F97316; --se-primary-soft: #FFF7ED; --se-success: #22C55E; --se-bg: #FFFFFF; --se-border: #FF991C; --se-text: #374151; --se-muted: #6B7280; }
html.dark { --se-bg: #1F2937; --se-border: #FF991C; --se-text: #F3F4F6; --se-muted: #D1D5DB; --se-primary-soft: #35271E; }
.se-card { max-width: 820px; margin: 8px auto 8px; background: var(--se-bg); border: 2px solid var(--se-border); border-radius: 12px; box-shadow: none; overflow: hidden; font-family: system-ui, -apple-system, sans-serif; }
.se-content { padding: 20px; }
.se-intro-text p { margin: 0; color: var(--se-text); line-height: 1.6; font-size: 13px; }
@media(max-width: 768px) { .se-content { padding: 13px; } }
</style>
<div class="se-card">
    <div class="se-content">
        <div class="se-intro-text">
            <p style="text-align: justify;">
                Selamat pagi/siang/sore/malam, Bapak/Ibu. Kami sedang melaksanakan Survei Usaha/Tenant Gandrung Sewu, hasil kolaborasi Badan Pusat Statistik (BPS), InJourney, dan Pemerintah Kabupaten Banyuwangi. Survei ini bertujuan untuk memperoleh data statistik guna menghitung dampak ekonomi penyelenggaraan event Gandrung Sewu pada sektor usaha/tenant.
            </p>
            <br>
            <p style="text-align: justify;">
                Informasi yang Bapak/Ibu berikan akan dijaga kerahasiaannya dan digunakan untuk kepentingan statistik. Hasil survei akan disajikan secara agregat.
            </p>
            <br>
            <p style="text-align: justify;">
                Kami mohon kesediaan Bapak/Ibu untuk menjawab pertanyaan sesuai kondisi yang sebenarnya. Terima kasih atas waktu dan partisipasi Bapak/Ibu.
            </p>
        </div>
    </div>
</div>`,
    type: 3,
    dataKey: 'pengantar_text',
    required: false
  },
  cssInnerHtml('pengantar')
];

// 2. IDENTITAS & KARAKTERISTIK USAHA
const secIdentitasComponents = [
  cssInnerHtml('identitas_usaha'),
  sectionHeaderHtml('IDENTITAS & KARAKTERISTIK USAHA', 'identitas_head'),
  {
    label: '<span class="q-num">1</span> - Nama Usaha',
    dataKey: 'nama_usaha',
    type: 25,
    required: true
  },
  {
    label: '<span class="q-num">2</span> - Nama Pemilik/Pengelola',
    dataKey: 'nama_pemilik',
    type: 25,
    required: true
  },
  {
    label: '<span class="q-num">3</span> - No telp/whatsapp',
    dataKey: 'no_telp',
    type: 25,
    description: '(tidak wajib terisi)',
    hint: '08xxxxxxxxxx',
    required: false
  },
  {
    label: '<span class="q-num">4</span> - Jenis Kelamin Pemilik/Pengelola',
    dataKey: 'jk_pemilik',
    type: 26,
    required: true,
    options: [
      { label: 'Laki-Laki', value: '1' },
      { label: 'Perempuan', value: '2' }
    ]
  },
  dividerHtml('5', 'Lokasi Usaha Selain di Kawasan Event Gandrung Sewu', '', 'lokasi_usaha_divider'),
  {
    label: '<span class="q-num">5.a</span> - Provinsi',
    dataKey: 'lokasi_provinsi',
    type: 27,
    required: false,
    sourceSelect: [
      {
        id: 'c7d3f0ff-203f-414b-a552-6351eee75777',
        version: '1',
        tableName: 'master_wilayah_provinsi',
        value: 'kdprov',
        desc: 'namaprov',
        fullDesc: '',
        parentCondition: []
      }
    ],
    typeOption: 2
  },
  {
    label: '<span class="q-num">5.b</span> - Kab/Kota',
    dataKey: 'lokasi_kabupaten',
    type: 27,
    required: false,
    sourceSelect: [
      {
        id: '12444916-9261-406e-bbed-17538af454cc',
        version: '1',
        tableName: 'master_wilayah_kab_kota',
        value: 'kdprovkab',
        desc: 'namakab',
        fullDesc: '',
        parentCondition: [
          {
            key: 'kdprov',
            value: 'lokasi_provinsi'
          }
        ]
      }
    ],
    typeOption: 2
  },
  {
    label: '<span class="q-num">6</span> - Jenis Usaha',
    dataKey: 'jenis_usaha',
    type: 26,
    required: true,
    options: [
      { label: 'Usaha makanan/minuman', value: '1' },
      { label: 'Usaha Non Makanan/minuman', value: '2' },
      { label: 'Lainnya....... (sebutkan)', value: '3' }
    ]
  },
  {
    label: '<span class="q-num">6.c</span> - Sebutkan Jenis Usaha Lainnya',
    dataKey: 'jenis_usaha_lainnya',
    type: 25,
    required: false,
    enableCondition: "getValue('jenis_usaha')?.[0]?.value == '3'",
    componentEnable: ['jenis_usaha']
  },
  {
    label: '<span class="q-num">7.a</span> - Kegiatan Utama (pendapatan terbesar) usaha ini?',
    dataKey: 'kegiatan_utama',
    type: 30,
    hint: 'Tuliskan selengkapnya kegiatan utama usaha',
    required: true
  },
  {
    label: '<span class="q-num">7.b</span> - Produk Utama yang Dijual',
    dataKey: 'produk_utama',
    type: 25,
    required: true
  },
  {
    label: '<span class="q-num">8</span> - Skala Usaha (berdasarkan pendapatan tahun 2025)',
    dataKey: 'skala_usaha',
    type: 26,
    required: true,
    options: [
      { label: 'Usaha Mikro (<= 2 Miliar)', value: '1' },
      { label: 'Usaha Kecil (>2 s.d. 15 Miliar)', value: '2' },
      { label: 'Usaha Menengah (>15 s.d. 50 Miliar)', value: '3' },
      { label: 'Usaha Besar (>50 Miliar)', value: '4' }
    ]
  }
];

// 3. TENAGA KERJA
const secTenagaKerjaComponents = [
  cssInnerHtml('tenaga_kerja'),
  sectionHeaderHtml('TENAGA KERJA', 'tenaga_kerja_head'),
  dividerHtml('9', 'Jumlah tenaga kerja pada saat event Gandrung Sewu:', '', 'r9_divider'),
  dividerHtml('9.a', 'Tenaga kerja tetap (termasuk pemilik yang terlibat aktif mengelola usaha)', '', 'r9a_divider'),
  {
    label: '<span class="q-num">9.a.1</span> - Dari Banyuwangi',
    dataKey: 'tk_tetap_banyuwangi',
    type: 28,
    required: false,
    suffix: 'orang'
  },
  {
    label: '<span class="q-num">9.a.2</span> - Di Luar Banyuwangi (Di Jawa Timur)',
    dataKey: 'tk_tetap_jatim',
    type: 28,
    required: false,
    suffix: 'orang'
  },
  {
    label: '<span class="q-num">9.a.3</span> - Di Luar Jawa Timur',
    dataKey: 'tk_tetap_luar_jatim',
    type: 28,
    required: false,
    suffix: 'orang'
  },
  dividerHtml('9.b', 'Tenaga kerja tidak tetap/harian', '', 'r9b_divider'),
  {
    label: '<span class="q-num">9.b.1</span> - Dari Banyuwangi',
    dataKey: 'tk_tidaktetap_banyuwangi',
    type: 28,
    required: false,
    suffix: 'orang'
  },
  {
    label: '<span class="q-num">9.b.2</span> - Di Luar Banyuwangi (Di Jawa Timur)',
    dataKey: 'tk_tidaktetap_jatim',
    type: 28,
    required: false,
    suffix: 'orang'
  },
  {
    label: '<span class="q-num">9.b.3</span> - Di Luar Jawa Timur',
    dataKey: 'tk_tidaktetap_luar_jatim',
    type: 28,
    required: false,
    suffix: 'orang'
  },
  {
    label: '<span class="q-num">10</span> - Apakah menambah tenaga kerja untuk memenuhi permintaan yang berkaitan dengan Event Gandrung Sewu?',
    dataKey: 'tambah_tk',
    type: 26,
    required: true,
    options: [
      { label: 'Ya', value: '1' },
      { label: 'Tidak', value: '2' }
    ]
  },
  {
    label: '<span class="q-num">11</span> - Berapa jumlah tambahan pekerja untuk event Gandrung Sewu?',
    dataKey: 'jml_tambah_tk',
    type: 28,
    required: false,
    suffix: 'orang',
    enableCondition: "getValue('tambah_tk')?.[0]?.value == '1'",
    componentEnable: ['tambah_tk']
  },
  dividerHtml('12', 'Jumlah tenaga kerja tambahan berdasarkan asal tempat tinggal', 'Catatan: R.12d harus sama dengan R.11', 'r12_divider'),
  {
    label: '<span class="q-num">12.a</span> - Banyuwangi',
    dataKey: 'tk_tambah_banyuwangi',
    type: 28,
    required: false,
    suffix: 'orang',
    enableCondition: "getValue('tambah_tk')?.[0]?.value == '1'",
    componentEnable: ['tambah_tk']
  },
  {
    label: '<span class="q-num">12.b</span> - Jawa Timur (Selain Banyuwangi)',
    dataKey: 'tk_tambah_jatim',
    type: 28,
    required: false,
    suffix: 'orang',
    enableCondition: "getValue('tambah_tk')?.[0]?.value == '1'",
    componentEnable: ['tambah_tk']
  },
  {
    label: '<span class="q-num">12.c</span> - Di Luar Jawa Timur',
    dataKey: 'tk_tambah_luar_jatim',
    type: 28,
    required: false,
    suffix: 'orang',
    enableCondition: "getValue('tambah_tk')?.[0]?.value == '1'",
    componentEnable: ['tambah_tk']
  },
  {
    label: '<span class="q-num">12.d</span> - TOTAL',
    dataKey: 'tk_tambah_total',
    type: 28,
    required: false,
    suffix: 'orang',
    disableInput: true,
    enableCondition: "getValue('tambah_tk')?.[0]?.value == '1'",
    componentEnable: ['tambah_tk', 'tk_tambah_banyuwangi', 'tk_tambah_jatim', 'tk_tambah_luar_jatim'],
    expression: "(Number(getValue('tk_tambah_banyuwangi') || 0) + Number(getValue('tk_tambah_jatim') || 0) + Number(getValue('tk_tambah_luar_jatim') || 0))"
  }
];

// 4. INPUT PRODUKSI/PENGELUARAN & NILAI OUTPUT/PENDAPATAN
const secInputOutputComponents = [
  cssInnerHtml('input_output'),
  sectionHeaderHtml('INPUT PRODUKSI/PENGELUARAN', 'input_head'),
  {
    label: '<span class="q-num">13</span> - Apakah Usaha meningkatkan kapasitas untuk memenuhi permintaan terkait event Gandrung Sewu?',
    dataKey: 'tingkat_kapasitas',
    type: 26,
    required: true,
    options: [
      { label: 'Ya', value: '1' },
      { label: 'Tidak', value: '2' }
    ]
  },
  dividerHtml('14', 'Bentuk peningkatan kapasitas:', '', 'r14_divider'),
  {
    label: '<span class="q-num">14.1</span> - Menambah jam operasional',
    dataKey: 'kapasitas_jam_operasional',
    type: 16,
    required: false,
    enableCondition: "getValue('tingkat_kapasitas')?.[0]?.value == '1'",
    componentEnable: ['tingkat_kapasitas']
  },
  {
    label: '<span class="q-num">14.2</span> - Menambah produksi',
    dataKey: 'kapasitas_produksi',
    type: 16,
    required: false,
    enableCondition: "getValue('tingkat_kapasitas')?.[0]?.value == '1'",
    componentEnable: ['tingkat_kapasitas']
  },
  {
    label: '<span class="q-num">14.3</span> - Menambah stok',
    dataKey: 'kapasitas_stok',
    type: 16,
    required: false,
    enableCondition: "getValue('tingkat_kapasitas')?.[0]?.value == '1'",
    componentEnable: ['tingkat_kapasitas']
  },
  {
    label: '<span class="q-num">14.4</span> - Menambah tempat usaha',
    dataKey: 'kapasitas_tempat',
    type: 16,
    required: false,
    enableCondition: "getValue('tingkat_kapasitas')?.[0]?.value == '1'",
    componentEnable: ['tingkat_kapasitas']
  },
  {
    label: '<span class="q-num">14.5</span> - Menambah peralatan',
    dataKey: 'kapasitas_peralatan',
    type: 16,
    required: false,
    enableCondition: "getValue('tingkat_kapasitas')?.[0]?.value == '1'",
    componentEnable: ['tingkat_kapasitas']
  },
  {
    label: '<span class="q-num">14.6</span> - Menambah kendaraan',
    dataKey: 'kapasitas_kendaraan',
    type: 16,
    required: false,
    enableCondition: "getValue('tingkat_kapasitas')?.[0]?.value == '1'",
    componentEnable: ['tingkat_kapasitas']
  },
  {
    label: '<span class="q-num">14.7</span> - Lainnya (sebutkan)',
    dataKey: 'kapasitas_lainnya',
    type: 25,
    required: false,
    enableCondition: "getValue('tingkat_kapasitas')?.[0]?.value == '1'",
    componentEnable: ['tingkat_kapasitas']
  },
  dividerHtml('15', 'Total pengeluaran Terkait Event Gandrung Sewu', '', 'r15_divider'),
  dividerHtml('15.a', 'Upah/gaji', '', 'r15a_divider'),
  {
    label: '<span class="q-num">15.a.1</span> - Dari Banyuwangi',
    dataKey: 'biaya_upah_banyuwangi',
    type: 20,
    required: false,
    prefix: 'Rp'
  },
  {
    label: '<span class="q-num">15.a.2</span> - Di Luar Banyuwangi (Di Jawa Timur)',
    dataKey: 'biaya_upah_jatim',
    type: 20,
    required: false,
    prefix: 'Rp'
  },
  {
    label: '<span class="q-num">15.a.3</span> - Di Luar Jawa Timur',
    dataKey: 'biaya_upah_luar_jatim',
    type: 20,
    required: false,
    prefix: 'Rp'
  },
  dividerHtml('15.b', 'Biaya operasional (air, listrik, pulsa, internet, pemeliharaan, biaya angkutan, sewa peralatan, promosi, kebersihan, pendaftaran, dll)', '', 'r15b_divider'),
  {
    label: '<span class="q-num">15.b.1</span> - Dari Banyuwangi',
    dataKey: 'biaya_operasional_banyuwangi',
    type: 20,
    required: false,
    prefix: 'Rp'
  },
  {
    label: '<span class="q-num">15.b.2</span> - Di Luar Banyuwangi (Di Jawa Timur)',
    dataKey: 'biaya_operasional_jatim',
    type: 20,
    required: false,
    prefix: 'Rp'
  },
  {
    label: '<span class="q-num">15.b.3</span> - Di Luar Jawa Timur',
    dataKey: 'biaya_operasional_luar_jatim',
    type: 20,
    required: false,
    prefix: 'Rp'
  },
  dividerHtml('15.c', 'Biaya produksi (bahan baku, dll)', '', 'r15c_divider'),
  {
    label: '<span class="q-num">15.c.1</span> - Dari Banyuwangi',
    dataKey: 'biaya_produksi_banyuwangi',
    type: 20,
    required: false,
    prefix: 'Rp'
  },
  {
    label: '<span class="q-num">15.c.2</span> - Di Luar Banyuwangi (Di Jawa Timur)',
    dataKey: 'biaya_produksi_jatim',
    type: 20,
    required: false,
    prefix: 'Rp'
  },
  {
    label: '<span class="q-num">15.c.3</span> - Di Luar Jawa Timur',
    dataKey: 'biaya_produksi_luar_jatim',
    type: 20,
    required: false,
    prefix: 'Rp'
  },
  dividerHtml('15.d', 'Biaya pembelian barang yg dijual (untuk perdagangan)', '', 'r15d_divider'),
  {
    label: '<span class="q-num">15.d.1</span> - Dari Banyuwangi',
    dataKey: 'biaya_beli_banyuwangi',
    type: 20,
    required: false,
    prefix: 'Rp'
  },
  {
    label: '<span class="q-num">15.d.2</span> - Di Luar Banyuwangi (Di Jawa Timur)',
    dataKey: 'biaya_beli_jatim',
    type: 20,
    required: false,
    prefix: 'Rp'
  },
  {
    label: '<span class="q-num">15.d.3</span> - Di Luar Jawa Timur',
    dataKey: 'biaya_beli_luar_jatim',
    type: 20,
    required: false,
    prefix: 'Rp'
  },
  sectionHeaderHtml('NILAI OUTPUT/PENDAPATAN', 'output_head'),
  dividerHtml('16', 'Total Nilai produksi/penjualan/pendapatan Terkait Event Gandrung Sewu', '', 'r16_divider'),
  {
    label: '<span class="q-num">16.a</span> - Nilai produksi/penjualan/pendapatan barang dan jasa',
    dataKey: 'nilai_output_utama',
    type: 20,
    required: true,
    prefix: 'Rp'
  },
  {
    label: '<span class="q-num">16.b</span> - Pendapatan lainnya yang dihasilkan',
    dataKey: 'nilai_output_lainnya',
    type: 20,
    required: false,
    prefix: 'Rp'
  },
  {
    label: 'Catatan',
    dataKey: 'catatan',
    type: 30,
    required: false,
    hint: 'Tuliskan catatan tambahan jika ada...'
  }
];

// Normalize component common properties
function normalize(comp) {
  return {
    disablePaste: false,
    tabular: false,
    encrypted: false,
    enableRemark: false,
    presetMaster: false,
    disableInput: false,
    disableInitial: false,
    isCapital: false,
    isEditable: false,
    isEditableList: true,
    ...comp
  };
}

const finalTemplate = {
  id: templateId,
  title: 'KUESIONER USAHA/TENANT EVENT GANDRUNG SEWU',
  dataKey: 'kuesioner_usaha_gandrung_sewu',
  acronym: 'usaha_gandrung_sewu',
  description: 'Kuesioner Usaha/Tenant Event Gandrung Sewu',
  version: '0.0.0',
  components: [
    [
      {
        label: 'PENGANTAR',
        dataKey: 'pengantar',
        description: 'PENGANTAR',
        type: 1,
        components: [secPengantarComponents.map(normalize)]
      },
      {
        label: 'IDENTITAS & KARAKTERISTIK USAHA',
        dataKey: 'identitas_usaha',
        description: 'IDENTITAS & KARAKTERISTIK USAHA',
        type: 1,
        components: [secIdentitasComponents.map(normalize)]
      },
      {
        label: 'TENAGA KERJA',
        dataKey: 'tenaga_kerja',
        description: 'TENAGA KERJA',
        type: 1,
        components: [secTenagaKerjaComponents.map(normalize)]
      },
      {
        label: 'INPUT PRODUKSI & NILAI OUTPUT',
        dataKey: 'input_output',
        description: 'INPUT PRODUKSI/PENGELUARAN DAN NILAI OUTPUT/PENDAPATAN',
        type: 1,
        components: [secInputOutputComponents.map(normalize)]
      }
    ]
  ]
};

if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

fs.writeFileSync(targetJson, JSON.stringify(finalTemplate, null, 2), 'utf8');
console.log(`Template JSON berhasil dibuat: ${targetJson}`);
