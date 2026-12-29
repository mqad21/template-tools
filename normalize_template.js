const fs = require('fs');

const dir = 'templates/ca1eaacf-e770-40ea-97ed-c92f46b42af1';
const tplPath = dir + '/template.json';
const tpl = JSON.parse(fs.readFileSync(tplPath, 'utf8'));

function bi(id, en) {
  const i = (id || '').trim();
  const e = (en || i).trim();
  return `<span data-id="${i}" data-en="${e}">${i}</span>`;
}

function biQ(no, id, en) {
  const i = (id || '').trim();
  const e = (en || i).trim();
  return `<span class="q-num">${no}</span> - <span data-id="${i}" data-en="${e}">${i}</span>`;
}

// Convert top-level block to array of sections
let rawSections = tpl.components[0];
let sections = Array.isArray(rawSections) ? rawSections : Object.values(rawSections);

// Convert each section's components to array of component objects
sections = sections.map(sec => {
  let rawComps = sec.components && sec.components[0];
  let comps = Array.isArray(rawComps) ? rawComps : (rawComps ? Object.values(rawComps) : []);
  return {
    ...sec,
    type: 1, // ensure section type is 1
    components: [comps]
  };
});

// 1. SECTION 1: [karakteriksti]
const s1 = sections.find(s => s.dataKey === 'karakteriksti');
let c1 = s1.components[0];

// Map existing comps by dataKey
const c1Map = {};
c1.forEach(c => { c1Map[c.dataKey] = c; });

c1Map['nama'].label = biQ('1', 'Nama', 'Name');
c1Map['nama'].type = 25;
c1Map['nama'].questionTypeId = 25;

c1Map['jk'].label = biQ('2', 'Jenis Kelamin', 'Sex');
c1Map['jk'].type = 26;
c1Map['jk'].questionTypeId = 26;
c1Map['jk'].options = [
  { label: bi('(1) Laki-laki', '(1) Male'), value: '1', open: false, description: '' },
  { label: bi('(2) Perempuan', '(2) Female'), value: '2', open: false, description: '' }
];

c1Map['usia'].label = biQ('3', 'Usia (Berdasarkan ulang tahun terakhir)', 'Age (As of your last birthday)');
c1Map['usia'].type = 28;
c1Map['usia'].questionTypeId = 28;

const compPendidikan = {
  dataKey: 'pendidikan',
  label: biQ('4', 'Jenjang Pendidikan Tertinggi yang ditamatkan (Berdasarkan ijazah pendidikan terakhir)', 'Highest Level of Education Completed (Based on your highest educational certificate)'),
  type: 26,
  questionTypeId: 26,
  required: true,
  tabular: false,
  encrypted: false,
  isEditableList: true,
  options: [
    { label: bi('(1) Tidak/belum Sekolah/ Tidak Tamat SD/MI', '(1) No formal education / Primary school incomplete'), value: '1', open: false, description: '' },
    { label: bi('(2) SD/MI', '(2) Primary school / Islamic primary school'), value: '2', open: false, description: '' },
    { label: bi('(3) SMP/MTs', '(3) Junior high school / Islamic junior high school'), value: '3', open: false, description: '' },
    { label: bi('(4) SMA/MA/SMK', '(4) Senior high school / Vocational high school'), value: '4', open: false, description: '' },
    { label: bi('(5) D1/D2/D3', '(5) Diploma (D1/D2/D3)'), value: '5', open: false, description: '' },
    { label: bi('(6) D4/S1', '(6) Bachelor\'s degree (D4/S1)'), value: '6', open: false, description: '' },
    { label: bi('(7) S2/S3', '(7) Master\'s / Doctorate (S2/S3)'), value: '7', open: false, description: '' }
  ]
};

const compAktivitas = {
  dataKey: 'aktivitas_utama',
  label: biQ('5', 'Apa aktivitas utama Anda? (pilih salah satu yang utama)', 'What is your main activity? (select one)'),
  type: 26,
  questionTypeId: 26,
  required: true,
  tabular: false,
  encrypted: false,
  isEditableList: true,
  options: [
    { label: bi('(1) Bekerja', '(1) Working / Employed'), value: '1', open: false, description: '' },
    { label: bi('(2) Mengurus Rumah Tangga', '(2) Housekeeping / Homemaker'), value: '2', open: false, description: '' },
    { label: bi('(3) Pelajar/Mahasiswa', '(3) Student'), value: '3', open: false, description: '' },
    { label: bi('(4) Pensiunan', '(4) Retired'), value: '4', open: false, description: '' },
    { label: bi('(5) Tidak Bekerja', '(5) Unemployed / Not working'), value: '5', open: false, description: '' }
  ]
};

const compPekerjaan = {
  dataKey: 'pekerjaan_utama',
  label: biQ('6', 'Apa pekerjaan utama/jabatan Anda?', 'What is your main occupation/job position?'),
  description: bi(
    'Contoh kasus untuk ASN:\n- Manajer, yaitu Deputi, Direktur\n- Profesional, yaitu Dosen, Guru, Statistisi\n- Teknisi, yaitu Pengawas perbatasan, Petugas pemeriksa paspor, Petugas imigrasi, Petugas bea cukai',
    'Examples for civil servants:\n- Manager, e.g. deputy or director\n- Professional, e.g. lecturer, teacher, statistician\n- Technician, e.g. border inspector, passport examiner, immigration officer, customs officer'
  ),
  type: 25,
  questionTypeId: 25,
  required: true,
  tabular: false,
  encrypted: false,
  isEditableList: true,
  enableCondition: "getValue('aktivitas_utama') == 1"
};

const compKategoriPekerjaan = {
  dataKey: 'kategori_pekerjaan',
  label: biQ('6.a', 'Kategori Pekerjaan Utama (otomatis muncul sesuai digit pertama isian responden)', 'Main Occupation Category (automatically displayed based on the first digit of the respondent’s entry)'),
  type: 26,
  questionTypeId: 26,
  required: true,
  tabular: false,
  encrypted: false,
  isEditableList: true,
  enableCondition: "getValue('aktivitas_utama') == 1",
  options: [
    { label: bi('(0) TNI dan Polri', '(0) Armed Forces and Police'), value: '10', open: false, description: '' },
    { label: bi('(1) Pimpinan / Manajer', '(1) Managers / Executives'), value: '1', open: false, description: '' },
    { label: bi('(2) Tenaga Profesional', '(2) Professionals'), value: '2', open: false, description: '' },
    { label: bi('(3) Teknisi / Asisten Profesional', '(3) Technicians and Associate Professionals'), value: '3', open: false, description: '' },
    { label: bi('(4) Staf Administrasi / Tata Usaha', '(4) Clerical Support Workers'), value: '4', open: false, description: '' },
    { label: bi('(5) Pekerja Jasa dan Penjualan', '(5) Service and Sales Workers'), value: '5', open: false, description: '' },
    { label: bi('(6) Pekerja Pertanian, Perkebunan, Kehutanan, dan Perikanan', '(6) Skilled Agricultural, Forestry and Fishery Workers'), value: '6', open: false, description: '' },
    { label: bi('(7) Pekerja Produksi / Kerajinan', '(7) Craft and Related Trades Workers'), value: '7', open: false, description: '' },
    { label: bi('(8) Operator Mesin / Pengemudi', '(8) Plant and Machine Operators and Assemblers'), value: '8', open: false, description: '' },
    { label: bi('(9) Buruh / Pekerja Kasar', '(9) Elementary Occupations'), value: '9', open: false, description: '' }
  ]
};

const compPeran = c1Map['peran_utama'];
compPeran.label = biQ('7', 'Apa peran utama Anda dalam Gandrung Sewu? (pilih salah satu yang utama)', 'What is your main role at Gandrung Sewu? (select one)');
compPeran.type = 26;
compPeran.questionTypeId = 26;
compPeran.options = [
  { label: bi('(1) Pengunjung umum', '(1) General visitor'), value: '1', open: false, description: '' },
  { label: bi('(2) Pengunjung khusus (tamu undangan)', '(2) Special visitor (invited guest)'), value: '2', open: false, description: '' },
  { label: bi('(3) Penari Gandrung', '(3) Gandrung dancer'), value: '3', open: false, description: '' },
  { label: bi('(4) Pengisi acara lain (contoh: keroncong, band, dll)', '(4) Other performer (e.g. kroncong, band, etc.)'), value: '4', open: false, description: '' },
  { label: bi('(5) Pendamping penari/pendamping pengisi acara lain', '(5) Companion of dancer / performer'), value: '5', open: false, description: '' },
  { label: bi('(6) Panitia atau kru (termasuk relawan)', '(6) Committee or crew member (including volunteers)'), value: '6', open: false, description: '' },
  { label: bi('(7) Pemilik atau pekerja tenant', '(7) Tenant owner or worker'), value: '7', open: false, description: '' },
  { label: bi('(8) Lainnya, sebutkan ………….', '(8) Other, specify...'), value: '8', open: false, description: '' }
];

const compPeranLainnya = {
  dataKey: 'peran_utama_lainnya',
  label: biQ('7.a', 'Sebutkan peran utama lainnya', 'Specify other main role'),
  type: 25,
  questionTypeId: 25,
  required: true,
  tabular: false,
  encrypted: false,
  isEditableList: true,
  enableCondition: "getValue('peran_utama') == 8"
};

c1Map['asal_negara'].label = biQ('8', 'Asal Negara', 'Country of Origin');
c1Map['provinsi'].label = biQ('9', 'Provinsi tempat tinggal (ditanyakan hanya jika R.8 = Indonesia)', 'Province of residence (Ask only if Q8 = Indonesia)');
c1Map['kabupaten'].label = biQ('10', 'Kabupaten/Kota tempat tinggal:', 'Regency/City of residence:');
c1Map['pintu_masuk'].label = biQ('11', 'Pintu masuk kedatangan di Indonesia (ditanyakan hanya jika R.8 != Indonesia)', 'Port of entry to Indonesia (Ask only if Q8 != Indonesia)');

s1.components[0] = [
  c1Map['bagian1_head'],
  c1Map['nama'],
  c1Map['jk'],
  c1Map['usia'],
  compPendidikan,
  compAktivitas,
  compPekerjaan,
  compKategoriPekerjaan,
  compPeran,
  compPeranLainnya,
  c1Map['asal_negara'],
  c1Map['provinsi'],
  c1Map['kabupaten'],
  c1Map['pintu_masuk'],
  c1Map['css_karakteriksti']
];

// 2. SECTION 2: [bagian2]
const s2 = sections.find(s => s.dataKey === 'bagian2');
const c2Map = {};
s2.components[0].forEach(c => { c2Map[c.dataKey] = c; });

if (c2Map['tujuan_perjalanan']) c2Map['tujuan_perjalanan'].label = biQ('12', 'Apa tujuan utama perjalanan Anda kali ini? (pilih salah satu yang utama)', 'What is the main purpose of your trip to Banyuwangi this time? (select one)');
if (c2Map['tujuan_perjalanan_lainnya']) c2Map['tujuan_perjalanan_lainnya'].label = biQ('12.a', 'Sebutkan tujuan perjalanan lainnya', 'Specify other main purpose of your trip');
if (c2Map['q10_divider']) c2Map['q10_divider'].label = `<div class="q-group-header"><div class="q-group-title"><span class="q-num">13</span> <span data-id="Berapa orang dalam kelompok perjalanan Anda, termasuk Anda?" data-en="How many people are in your travel party, including yourself?">Berapa orang dalam kelompok perjalanan Anda, termasuk Anda?</span></div></div>`;
if (c2Map['total_kelompok']) c2Map['total_kelompok'].label = biQ('13.a', 'Total: ____ orang', 'Total: ____ people');
if (c2Map['total_hadir']) c2Map['total_hadir'].label = biQ('13.b', 'Yang menghadiri event Gandrung Sewu: ____ orang', 'Number attending the Gandrung Sewu event: ____ people');
if (c2Map['rencana_pp']) c2Map['rencana_pp'].label = biQ('14', 'Pada kunjungan ke Gandrung Sewu, apakah Anda berencana melakukan perjalanan Pulang-Pergi pada hari yang sama?', 'For your visit to Gandrung Sewu, do you plan to travel to the event and return home on the same day?');
if (c2Map['malam_perjalanan']) c2Map['malam_perjalanan'].label = biQ('15', 'Berapa malam Anda berencana melakukan perjalanan?', 'How many nights do you plan to spend on this trip?');
if (c2Map['tambah_tinggal']) c2Map['tambah_tinggal'].label = biQ('16', 'Apakah Anda menambah lama tinggal di Banyuwangi khusus karena Gandrung Sewu?', 'Are you extending your stay in Banyuwangi specifically because of Gandrung Sewu?');
if (c2Map['tambah_tinggal_hari']) c2Map['tambah_tinggal_hari'].label = biQ('16.a', 'Berapa hari tambahan lama tinggal di Banyuwangi khusus karena Gandrung Sewu?', 'How many additional days are you extending your stay in Banyuwangi?');
if (c2Map['akomodasi_utama']) c2Map['akomodasi_utama'].label = biQ('17', 'Selama melakukan kunjungan ke Gandrung Sewu, apa akomodasi utama (paling lama) yang Anda gunakan?', 'During your visit to Gandrung Sewu, what was your main accommodation (the type used for the longest period)?');
if (c2Map['akomodasi_utama_lainnya']) c2Map['akomodasi_utama_lainnya'].label = biQ('17.a', 'Sebutkan jenis akomodasi lainnya', 'Specify other type of accommodation');
if (c2Map['angkutan']) c2Map['angkutan'].label = biQ('18', 'Angkutan apa saja yang Anda gunakan menuju Event Gandrung Sewu? (dapat dipilih lebih dari satu)', 'What modes of transport did you use to get to the Gandrung Sewu event? (select all that apply)');
if (c2Map['beli_paket_perjalanan']) c2Map['beli_paket_perjalanan'].label = biQ('19', 'Apakah dalam kunjungan ke Gandrung Sewu membeli paket perjalanan/liburan/tour?', 'Did you purchase a travel/holiday/tour package for your visit to Gandrung Sewu?');
if (c2Map['jenis_paket']) c2Map['jenis_paket'].label = biQ('20', 'Paket perjalanan/liburan/tour yang digunakan saat melakukan kunjungan ke Gandrung Sewu (paling sedikit dua pilihan)', 'What was included in the travel/holiday/tour package used for your visit to Gandrung Sewu? (select at least two)');
if (c2Map['jenis_paket_lainnya']) c2Map['jenis_paket_lainnya'].label = biQ('20.a', 'Sebutkan jenis paket lainnya', 'Specify other package items');
if (c2Map['harga_paket']) c2Map['harga_paket'].label = biQ('21', 'Berapa harga paket perjalanan/liburan/tour yang Anda beli per orang? (rupiah)', 'What was the price of the travel/holiday/tour package per person? (IDR)');

// 3. SECTION 3: [bagian3]
const s3 = sections.find(s => s.dataKey === 'bagian3');
const c3Map = {};
s3.components[0].forEach(c => { c3Map[c.dataKey] = c; });

if (c3Map['motivasi_utama']) c3Map['motivasi_utama'].label = biQ('22', 'Apa alasan/motivasi utama Anda menghadiri Event Gandrung Sewu? (pilih salah satu yang utama)', 'What was your main reason/motivation for attending the Gandrung Sewu event? (select one)');
if (c3Map['motivasi_utama_lainnya']) c3Map['motivasi_utama_lainnya'].label = biQ('22.a', 'Sebutkan alasan/motivasi lainnya', 'Specify other reason/motivation');
if (c3Map['sumber_informasi']) c3Map['sumber_informasi'].label = biQ('23', 'Dari mana Anda mengetahui informasi mengenai Event Gandrung Sewu? (pilih salah satu)', 'Where did you hear about the Gandrung Sewu event? (select one)');
if (c3Map['sumber_informasi_lainnya']) c3Map['sumber_informasi_lainnya'].label = biQ('23.a', 'Sebutkan sumber informasi lainnya', 'Specify other source of information');
if (c3Map['kegiatan_perjalanan']) c3Map['kegiatan_perjalanan'].label = biQ('24', 'Kegiatan apa saja yang Anda lakukan pada perjalanan ini? (dapat dipilih lebih dari satu)', 'What activities did you engage in during this trip? (select all that apply)');
if (c3Map['kesan_kunjungan']) c3Map['kesan_kunjungan'].label = biQ('25', 'Apa kesan Anda terhadap kunjungan ke Gandrung Sewu?', 'What was your overall impression of your visit to Gandrung Sewu?');
if (c3Map['alasan_kesan']) c3Map['alasan_kesan'].label = biQ('26', 'Apa alasan Anda memiliki kesan tersebut?', 'What is the reason for your impression?');
if (c3Map['ikut_kembali']) c3Map['ikut_kembali'].label = biQ('27', 'Apakah Anda berniat untuk mengikuti kembali event Gandrung Sewu di masa yang akan datang?', 'Do you intend to attend the Gandrung Sewu event again in the future?');
if (c3Map['niat_mengajak']) c3Map['niat_mengajak'].label = biQ('28', 'Apakah Anda berniat mengajak saudara, rekan, atau kolega untuk menghadiri Gandrung Sewu pada penyelenggaraan berikutnya?', 'Do you intend to invite relatives, friends, or colleagues to attend the next Gandrung Sewu event?');
if (c3Map['berbagi_pengalaman']) c3Map['berbagi_pengalaman'].label = biQ('29', 'Apakah Anda berencana membagikan pengalaman Anda menghadiri Gandrung Sewu melalui media sosial?', 'Do you plan to share your experience of attending Gandrung Sewu on social media?');

// 4. SECTION 4: [bagian4]
const s4 = sections.find(s => s.dataKey === 'bagian4');
const c4Map = {};
s4.components[0].forEach(c => { c4Map[c.dataKey] = c; });

if (c4Map['p_akomodasi']) c4Map['p_akomodasi'].label = biQ('30', 'Akomodasi/Penginapan', 'Accommodation');
if (c4Map['p_mamin']) c4Map['p_mamin'].label = biQ('31', 'Makanan/Minuman', 'Food and beverages');
if (c4Map['transportasi']) c4Map['transportasi'].label = `<div class="q-group-header"><div class="q-group-title"><span class="q-num">32</span> <span data-id="Transportasi/Angkutan" data-en="Transportation">Transportasi/Angkutan</span></div></div>`;
if (c4Map['angkutan_udara']) c4Map['angkutan_udara'].label = biQ('32.a', 'Angkutan udara', 'Air transport');
if (c4Map['angkutan_laut']) c4Map['angkutan_laut'].label = biQ('32.b', 'Angkutan laut', 'Sea transport');
if (c4Map['angkutan_air']) c4Map['angkutan_air'].label = biQ('32.c', 'Angkutan sungai, danau, dan penyeberangan', 'River, lake, and ferry transport');
if (c4Map['angkutan_kereta']) c4Map['angkutan_kereta'].label = biQ('32.d', 'Angkutan darat – kereta api/listrik', 'Land transport – rail/electric rail');
if (c4Map['angkutan_umum']) c4Map['angkutan_umum'].label = biQ('32.e', 'Angkutan darat – umum/online', 'Land transport – public/online services');
if (c4Map['angkutan_pribadi']) c4Map['angkutan_pribadi'].label = biQ('32.f', 'Angkutan darat – pribadi (isikan pengeluaran pembelian BBM dan biaya Tol)', 'Land transport – private vehicle (enter fuel and toll expenses)');
if (c4Map['angkutan_sewa']) c4Map['angkutan_sewa'].label = biQ('32.g', 'Angkutan darat – sewa tanpa sopir', 'Land transport – rental vehicle without a driver');
if (c4Map['angkutan_total']) c4Map['angkutan_total'].label = biQ('32.h', 'Total Transportasi/Angkutan', 'Total transportation expenses');

if (c4Map['cenderamata_head']) c4Map['cenderamata_head'].label = `<div class="q-group-header"><div class="q-group-title"><span class="q-num">33</span> <span data-id="Cendera mata/Oleh-oleh/Buah Tangan" data-en="Souvenirs/gifts">Cendera mata/Oleh-oleh/Buah Tangan</span></div></div>`;
if (c4Map['kerajinan']) c4Map['kerajinan'].label = biQ('33.a', 'Kerajinan dan produk seni', 'Handicrafts and art products');
if (c4Map['mamin_khas']) c4Map['mamin_khas'].label = biQ('33.b', 'Makanan dan minuman khas', 'Local specialty foods and beverages');
if (c4Map['pakaian']) c4Map['pakaian'].label = biQ('33.c', 'Pakaian, fesyen, dan tekstil', 'Clothing, fashion, and textiles');
if (c4Map['kecantikan']) c4Map['kecantikan'].label = biQ('33.d', 'Produk kecantikan dan perawatan berbahan lokal', 'Beauty and personal-care products made from local ingredients');
if (c4Map['produk_khas']) c4Map['produk_khas'].label = biQ('33.e', 'Produk khas lainnya', 'Other local specialty products');
if (c4Map['total_cenderamata']) c4Map['total_cenderamata'].label = biQ('33.f', 'Total Cendera mata/Oleh-oleh/Buah Tangan', 'Total souvenir and gift expenses');

if (c4Map['p_belanja']) c4Map['p_belanja'].label = biQ('34', 'Belanja (Tidak untuk Dijual Kembali)', 'Shopping (Not for Resale)');
if (c4Map['p_hiburan']) c4Map['p_hiburan'].label = biQ('35', 'Hiburan/Rekreasi', 'Entertainment/Recreation');
if (c4Map['p_olahraga']) c4Map['p_olahraga'].label = biQ('36', 'Olahraga', 'Sports');
if (c4Map['p_kesehatan']) c4Map['p_kesehatan'].label = biQ('37', 'Kesehatan/Kecantikan', 'Health/Beauty');
if (c4Map['p_pemandu']) c4Map['p_pemandu'].label = biQ('38', 'Pemandu Wisata/Tour Guide', 'Tour Guide');
if (c4Map['p_lainnya']) c4Map['p_lainnya'].label = biQ('39', 'Biaya Lainnya', 'Other expenses');
if (c4Map['total_pengeluaran']) c4Map['total_pengeluaran'].label = `<div class="q-group-header" style="border-left: 5px solid #2563eb;"><div class="q-group-title"><span data-id="Total Pengeluaran Selama Perjalanan" data-en="Total Trip Expenditure">Total Pengeluaran Selama Perjalanan</span></div></div>`;

if (c4Map['akomodasi_khusus']) c4Map['akomodasi_khusus'].label = biQ('40', 'Akomodasi/Penginapan tambahan khusus untuk event Gandrung Sewu', 'Additional accommodation/lodging specifically for the Gandrung Sewu event');
if (c4Map['mamin_khusus']) c4Map['mamin_khusus'].label = biQ('41', 'Makanan/Minuman selama event Gandrung Sewu', 'Food and beverages during the Gandrung Sewu event');
if (c4Map['tranport_p']) c4Map['tranport_p'].label = `<div class="q-group-header"><div class="q-group-title"><span class="q-num">42</span> <span data-id="Transportasi/Angkutan" data-en="Transportation">Transportasi/Angkutan</span></div></div>`;
if (c4Map['kereta_event']) c4Map['kereta_event'].label = biQ('42.a', 'Angkutan darat – kereta api/listrik', 'Land transport – rail/electric rail');
if (c4Map['umum_event']) c4Map['umum_event'].label = biQ('42.b', 'Angkutan darat – umum/online', 'Land transport – public/online services');
if (c4Map['pribadi_event']) c4Map['pribadi_event'].label = biQ('42.c', 'Angkutan darat – pribadi (isikan pengeluaran pembelian BBM dan biaya Tol)', 'Land transport – private vehicle (enter fuel and toll expenses)');
if (c4Map['sewa_event']) c4Map['sewa_event'].label = biQ('42.d', 'Angkutan darat – sewa tanpa sopir', 'Land transport – rental vehicle without a driver');
if (c4Map['total_trans_event']) c4Map['total_trans_event'].label = biQ('42.e', 'Total Transportasi/Angkutan', 'Total transportation expenses');

if (c4Map['cenderamata2']) c4Map['cenderamata2'].label = `<div class="q-group-header"><div class="q-group-title"><span class="q-num">43</span> <span data-id="Cendera mata/Oleh-oleh/Buah Tangan" data-en="Souvenirs/gifts">Cendera mata/Oleh-oleh/Buah Tangan</span></div></div>`;
if (c4Map['kerajinan_event']) c4Map['kerajinan_event'].label = biQ('43.a', 'Kerajinan dan produk seni', 'Handicrafts and art products');
if (c4Map['mamin_event']) c4Map['mamin_event'].label = biQ('43.b', 'Makanan dan minuman khas', 'Local specialty foods and beverages');
if (c4Map['pakaian_event']) c4Map['pakaian_event'].label = biQ('43.c', 'Pakaian, fesyen, dan tekstil', 'Clothing, fashion, and textiles');
if (c4Map['kecantikan_event']) c4Map['kecantikan_event'].label = biQ('43.d', 'Produk kecantikan dan perawatan berbahan lokal', 'Beauty and personal-care products made from local ingredients');
if (c4Map['khas_event']) c4Map['khas_event'].label = biQ('43.e', 'Produk khas lainnya', 'Other local specialty products');
if (c4Map['total_cenderamata_event']) c4Map['total_cenderamata_event'].label = biQ('43.f', 'Total Cendera mata/Oleh-oleh/Buah Tangan', 'Total souvenir and gift expenses');

if (c4Map['p_belanja_event']) c4Map['p_belanja_event'].label = biQ('44', 'Belanja (Tidak untuk Dijual Kembali) di event Gandrung Sewu', 'Shopping (Not for Resale) at the Gandrung Sewu event');
if (c4Map['p_tiket_event']) c4Map['p_tiket_event'].label = biQ('45', 'Tiket Masuk event Gandrung Sewu', 'Admission ticket to the Gandrung Sewu event');
if (c4Map['p_pemandu_event']) c4Map['p_pemandu_event'].label = biQ('46', 'Pemandu Wisata/Tour Guide untuk event Gandrung Sewu', 'Tour Guide for the Gandrung Sewu event');
if (c4Map['p_lainnya_event']) c4Map['p_lainnya_event'].label = biQ('47', 'Biaya Lainnya terkait event Gandrung Sewu', 'Other expenses related to the Gandrung Sewu event');
if (c4Map['total_event']) c4Map['total_event'].label = `<div class="q-group-header" style="border-left: 5px solid #2563eb;"><div class="q-group-title"><span data-id="Total Pengeluaran Khusus Event Gandrung Sewu" data-en="Total Expenditure Specific to Gandrung Sewu Event">Total Pengeluaran Khusus Event Gandrung Sewu</span></div></div>`;

// 5. SECTION 5: [bagian5]
const s5 = sections.find(s => s.dataKey === 'bagian5');
const c5Map = {};
s5.components[0].forEach(c => { c5Map[c.dataKey] = c; });

const compSaran = {
  dataKey: 'saran',
  label: biQ('48', 'Apakah Anda memiliki saran untuk meningkatkan kualitas penyelenggaraan Gandrung Sewu pada masa mendatang?', 'Do you have any suggestions to improve future editions of Gandrung Sewu?'),
  type: 26,
  questionTypeId: 26,
  required: true,
  tabular: false,
  encrypted: false,
  isEditableList: true,
  options: [
    { label: bi('(1) Tidak', '(1) No'), value: '1', open: false, description: '' },
    { label: bi('(2) Ya', '(2) Yes'), value: '2', open: false, description: '' }
  ]
};

const compSaranIsi = {
  dataKey: 'saran_isi',
  label: biQ('48.a', 'Tuliskan saran Anda', 'Please enter your suggestion'),
  type: 30,
  questionTypeId: 30,
  required: true,
  tabular: false,
  encrypted: false,
  isEditableList: true,
  enableCondition: "getValue('saran') == 2"
};

c5Map['no_hp'].label = biQ('49', 'Nomor HP responden (opsional)', 'Respondent mobile number (optional)');

s5.components[0] = [
  c5Map['saran_head'],
  compSaran,
  compSaranIsi,
  c5Map['no_hp'],
  c5Map['css_bagian5']
];

// 6. SECTION 6: [catatan_seksi]
const s6 = sections.find(s => s.dataKey === 'catatan_seksi');
const c6Map = {};
s6.components[0].forEach(c => { c6Map[c.dataKey] = c; });
c6Map['catatan'].label = bi('Catatan', 'Notes');

// Rebuild template.components as standard array of arrays
tpl.components = [sections];

fs.writeFileSync(tplPath, JSON.stringify(tpl, null, 2));
console.log('Template successfully normalized and updated!');
