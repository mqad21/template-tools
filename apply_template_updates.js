const fs = require('fs');
const xlsx = require('xlsx');

const dir = 'templates/ca1eaacf-e770-40ea-97ed-c92f46b42af1';
const tplPath = dir + '/template.json';
const valPath = dir + '/validation.json';

const tpl = JSON.parse(fs.readFileSync(tplPath, 'utf8'));
const valJson = JSON.parse(fs.readFileSync(valPath, 'utf8'));

// Helper to wrap bilingual text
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

// 1. SECTION 1 (karakteriksti)
// Existing: bagian1_head (0), nama (1), jk (2), usia (3), peran_utama (4), asal_negara (5), provinsi (6), kabupaten (7), pintu_masuk (8), css_karakteriksti (9)
const sec1 = tpl.components[0]['1'];
const c1 = sec1.components[0];

// Update nama
c1['1'].label = biQ('1', 'Nama', 'Name');
// Update jk
c1['2'].label = biQ('2', 'Jenis Kelamin', 'Sex');
c1['2'].options = [
  { label: bi('(1) Laki-laki', '(1) Male'), value: '1', open: false, description: '' },
  { label: bi('(2) Perempuan', '(2) Female'), value: '2', open: false, description: '' }
];
// Update usia
c1['3'].label = biQ('3', 'Usia (Berdasarkan ulang tahun terakhir)', 'Age (As of your last birthday)');

// New R4: pendidikan (Single Choice / Radio: 26)
const compPendidikan = {
  dataKey: 'pendidikan',
  label: biQ('4', 'Jenjang Pendidikan Tertinggi yang ditamatkan (Berdasarkan ijazah pendidikan terakhir)', 'Highest Level of Education Completed (Based on your highest educational certificate)'),
  type: 26,
  required: true,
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

// New R5: aktivitas_utama (Single Choice / Radio: 26)
const compAktivitas = {
  dataKey: 'aktivitas_utama',
  label: biQ('5', 'Apa aktivitas utama Anda? (pilih salah satu yang utama)', 'What is your main activity? (select one)'),
  type: 26,
  required: true,
  options: [
    { label: bi('(1) Bekerja', '(1) Working / Employed'), value: '1', open: false, description: '' },
    { label: bi('(2) Mengurus Rumah Tangga', '(2) Housekeeping / Homemaker'), value: '2', open: false, description: '' },
    { label: bi('(3) Pelajar/Mahasiswa', '(3) Student'), value: '3', open: false, description: '' },
    { label: bi('(4) Pensiunan', '(4) Retired'), value: '4', open: false, description: '' },
    { label: bi('(5) Tidak Bekerja', '(5) Unemployed / Not working'), value: '5', open: false, description: '' }
  ]
};

// New R6: pekerjaan_utama (Text: 25, enabled if aktivitas_utama == 1)
const compPekerjaan = {
  dataKey: 'pekerjaan_utama',
  label: biQ('6', 'Apa pekerjaan utama/jabatan Anda?', 'What is your main occupation/job position?'),
  description: bi(
    'Contoh kasus untuk ASN:\n- Manajer, yaitu Deputi, Direktur\n- Profesional, yaitu Dosen, Guru, Statistisi\n- Teknisi, yaitu Pengawas perbatasan, Petugas pemeriksa paspor, Petugas imigrasi, Petugas bea cukai',
    'Examples for civil servants:\n- Manager, e.g. deputy or director\n- Professional, e.g. lecturer, teacher, statistician\n- Technician, e.g. border inspector, passport examiner, immigration officer, customs officer'
  ),
  type: 25,
  required: true,
  enableCondition: "getValue('aktivitas_utama') == 1"
};

// New R6_kategori: kategori_pekerjaan (Single Choice / Radio: 26, enabled if aktivitas_utama == 1)
const compKategoriPekerjaan = {
  dataKey: 'kategori_pekerjaan',
  label: biQ('6.a', 'Kategori Pekerjaan Utama (otomatis muncul sesuai digit pertama isian responden)', 'Main Occupation Category (automatically displayed based on the first digit of the respondent’s entry)'),
  type: 26,
  required: true,
  enableCondition: "getValue('aktivitas_utama') == 1",
  options: [
    { label: bi('(0) TNI dan Polri', '(0) Armed Forces and Police'), value: '0', open: false, description: '' },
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

// Update R7: peran_utama
const compPeran = c1['4'];
compPeran.label = biQ('7', 'Apa peran utama Anda dalam Gandrung Sewu? (pilih salah satu yang utama)', 'What is your main role at Gandrung Sewu? (select one)');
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

// New R7_lainnya: peran_utama_lainnya (Text: 25, enabled if peran_utama == 8)
const compPeranLainnya = {
  dataKey: 'peran_utama_lainnya',
  label: biQ('7.a', 'Sebutkan peran utama lainnya', 'Specify other main role'),
  type: 25,
  required: true,
  enableCondition: "getValue('peran_utama') == 8"
};

// Update R8: asal_negara
c1['5'].label = biQ('8', 'Asal Negara', 'Country of Origin');
// Update R9: provinsi
c1['6'].label = biQ('9', 'Provinsi tempat tinggal (ditanyakan hanya jika R.8 = Indonesia)', 'Province of residence (Ask only if Q8 = Indonesia)');
// Update R10: kabupaten
c1['7'].label = biQ('10', 'Kabupaten/Kota tempat tinggal:', 'Regency/City of residence:');
// Update R11: pintu_masuk
c1['8'].label = biQ('11', 'Pintu masuk kedatangan di Indonesia (ditanyakan hanya jika R.8 != Indonesia)', 'Port of entry to Indonesia (Ask only if Q8 != Indonesia)');

// Rebuild section 1 components order
const newC1 = {
  '0': c1['0'], // bagian1_head
  '1': c1['1'], // nama
  '2': c1['2'], // jk
  '3': c1['3'], // usia
  '4': compPendidikan,
  '5': compAktivitas,
  '6': compPekerjaan,
  '7': compKategoriPekerjaan,
  '8': compPeran,
  '9': compPeranLainnya,
  '10': c1['5'], // asal_negara
  '11': c1['6'], // provinsi
  '12': c1['7'], // kabupaten
  '13': c1['8'], // pintu_masuk
  '14': c1['9']  // css_karakteriksti
};
sec1.components[0] = newC1;

// 2. SECTION 2 (bagian2)
const sec2 = tpl.components[0]['2'];
const c2 = sec2.components[0];
// tujuan_perjalanan (12)
c2['1'].label = biQ('12', 'Apa tujuan utama perjalanan Anda kali ini? (pilih salah satu yang utama)', 'What is the main purpose of your trip to Banyuwangi this time? (select one)');
c2['2'].label = biQ('12.a', 'Sebutkan tujuan perjalanan lainnya', 'Specify other main purpose of your trip');
// q10_divider -> 13
c2['3'].label = `<div class="q-group-header"><div class="q-group-title"><span class="q-num">13</span> <span data-id="Berapa orang dalam kelompok perjalanan Anda, termasuk Anda?" data-en="How many people are in your travel party, including yourself?">Berapa orang dalam kelompok perjalanan Anda, termasuk Anda?</span></div></div>`;
c2['4'].label = biQ('13.a', 'Total: ____ orang', 'Total: ____ people');
c2['5'].label = biQ('13.b', 'Yang menghadiri event Gandrung Sewu: ____ orang', 'Number attending the Gandrung Sewu event: ____ people');
// rencana_pp (14)
c2['6'].label = biQ('14', 'Pada kunjungan ke Gandrung Sewu, apakah Anda berencana melakukan perjalanan Pulang-Pergi pada hari yang sama?', 'For your visit to Gandrung Sewu, do you plan to travel to the event and return home on the same day?');
// malam_perjalanan (15)
c2['7'].label = biQ('15', 'Berapa malam Anda berencana melakukan perjalanan?', 'How many nights do you plan to spend on this trip?');
// tambah_tinggal (16)
c2['8'].label = biQ('16', 'Apakah Anda menambah lama tinggal di Banyuwangi khusus karena Gandrung Sewu?', 'Are you extending your stay in Banyuwangi specifically because of Gandrung Sewu?');
c2['9'].label = biQ('16.a', 'Berapa hari tambahan lama tinggal di Banyuwangi khusus karena Gandrung Sewu?', 'How many additional days are you extending your stay in Banyuwangi?');
// akomodasi_utama (17)
c2['10'].label = biQ('17', 'Selama melakukan kunjungan ke Gandrung Sewu, apa akomodasi utama (paling lama) yang Anda gunakan?', 'During your visit to Gandrung Sewu, what was your main accommodation (the type used for the longest period)?');
c2['11'].label = biQ('17.a', 'Sebutkan jenis akomodasi lainnya', 'Specify other type of accommodation');
// angkutan (18)
c2['12'].label = biQ('18', 'Angkutan apa saja yang Anda gunakan menuju Event Gandrung Sewu? (dapat dipilih lebih dari satu)', 'What modes of transport did you use to get to the Gandrung Sewu event? (select all that apply)');
// beli_paket_perjalanan (19)
c2['14'].label = biQ('19', 'Apakah dalam kunjungan ke Gandrung Sewu membeli paket perjalanan/liburan/tour?', 'Did you purchase a travel/holiday/tour package for your visit to Gandrung Sewu?');
// jenis_paket (20)
c2['15'].label = biQ('20', 'Paket perjalanan/liburan/tour yang digunakan saat melakukan kunjungan ke Gandrung Sewu (paling sedikit dua pilihan)', 'What was included in the travel/holiday/tour package used for your visit to Gandrung Sewu? (select at least two)');
c2['16'].label = biQ('20.a', 'Sebutkan jenis paket lainnya', 'Specify other package items');
// harga_paket (21)
c2['17'].label = biQ('21', 'Berapa harga paket perjalanan/liburan/tour yang Anda beli per orang? (rupiah)', 'What was the price of the travel/holiday/tour package per person? (IDR)');

// 3. SECTION 3 (bagian3)
const sec3 = tpl.components[0]['3'];
const c3 = sec3.components[0];
// motivasi_utama (22)
c3['1'].label = biQ('22', 'Apa alasan/motivasi utama Anda menghadiri Event Gandrung Sewu? (pilih salah satu yang utama)', 'What was your main reason/motivation for attending the Gandrung Sewu event? (select one)');
c3['2'].label = biQ('22.a', 'Sebutkan alasan/motivasi lainnya', 'Specify other reason/motivation');
// sumber_informasi (23)
c3['3'].label = biQ('23', 'Dari mana Anda mengetahui informasi mengenai Event Gandrung Sewu? (pilih salah satu)', 'Where did you hear about the Gandrung Sewu event? (select one)');
c3['4'].label = biQ('23.a', 'Sebutkan sumber informasi lainnya', 'Specify other source of information');
// kegiatan_perjalanan (24)
c3['5'].label = biQ('24', 'Kegiatan apa saja yang Anda lakukan pada perjalanan ini? (dapat dipilih lebih dari satu)', 'What activities did you engage in during this trip? (select all that apply)');
// kesan_kunjungan (25)
c3['7'].label = biQ('25', 'Apa kesan Anda terhadap kunjungan ke Gandrung Sewu?', 'What was your overall impression of your visit to Gandrung Sewu?');
// alasan_kesan (26)
c3['9'].label = biQ('26', 'Apa alasan Anda memiliki kesan tersebut?', 'What is the reason for your impression?');
// ikut_kembali (27)
c3['10'].label = biQ('27', 'Apakah Anda berniat untuk mengikuti kembali event Gandrung Sewu di masa yang akan datang?', 'Do you intend to attend the Gandrung Sewu event again in the future?');
// niat_mengajak (28)
c3['11'].label = biQ('28', 'Apakah Anda berniat mengajak saudara, rekan, atau kolega untuk menghadiri Gandrung Sewu pada penyelenggaraan berikutnya?', 'Do you intend to invite relatives, friends, or colleagues to attend the next Gandrung Sewu event?');
// berbagi_pengalaman (29)
c3['12'].label = biQ('29', 'Apakah Anda berencana membagikan pengalaman Anda menghadiri Gandrung Sewu melalui media sosial?', 'Do you plan to share your experience of attending Gandrung Sewu on social media?');

// 4. SECTION 4 (bagian4)
const sec4 = tpl.components[0]['4'];
const c4 = sec4.components[0];
// p_akomodasi (30)
c4['3'].label = biQ('30', 'Akomodasi/Penginapan', 'Accommodation');
// p_mamin (31)
c4['4'].label = biQ('31', 'Makanan/Minuman', 'Food and beverages');
// transportasi header (32)
c4['5'].label = `<div class="q-group-header"><div class="q-group-title"><span class="q-num">32</span> <span data-id="Transportasi/Angkutan" data-en="Transportation">Transportasi/Angkutan</span></div></div>`;
c4['6'].label = biQ('32.a', 'Angkutan udara', 'Air transport');
c4['7'].label = biQ('32.b', 'Angkutan laut', 'Sea transport');
c4['8'].label = biQ('32.c', 'Angkutan sungai, danau, dan penyeberangan', 'River, lake, and ferry transport');
c4['9'].label = biQ('32.d', 'Angkutan darat – kereta api/listrik', 'Land transport – rail/electric rail');
c4['10'].label = biQ('32.e', 'Angkutan darat – umum/online', 'Land transport – public/online services');
c4['11'].label = biQ('32.f', 'Angkutan darat – pribadi (isikan pengeluaran pembelian BBM dan biaya Tol)', 'Land transport – private vehicle (enter fuel and toll expenses)');
c4['12'].label = biQ('32.g', 'Angkutan darat – sewa tanpa sopir', 'Land transport – rental vehicle without a driver');
c4['13'].label = biQ('32.h', 'Total Transportasi/Angkutan', 'Total transportation expenses');

// cenderamata header (33)
c4['14'].label = `<div class="q-group-header"><div class="q-group-title"><span class="q-num">33</span> <span data-id="Cendera mata/Oleh-oleh/Buah Tangan" data-en="Souvenirs/gifts">Cendera mata/Oleh-oleh/Buah Tangan</span></div></div>`;
c4['15'].label = biQ('33.a', 'Kerajinan dan produk seni', 'Handicrafts and art products');
c4['16'].label = biQ('33.b', 'Makanan dan minuman khas', 'Local specialty foods and beverages');
c4['17'].label = biQ('33.c', 'Pakaian, fesyen, dan tekstil', 'Clothing, fashion, and textiles');
c4['18'].label = biQ('33.d', 'Produk kecantikan dan perawatan berbahan lokal', 'Beauty and personal-care products made from local ingredients');
c4['19'].label = biQ('33.e', 'Produk khas lainnya', 'Other local specialty products');
c4['20'].label = biQ('33.f', 'Total Cendera mata/Oleh-oleh/Buah Tangan', 'Total souvenir and gift expenses');

// p_belanja (34)
c4['21'].label = biQ('34', 'Belanja (Tidak untuk Dijual Kembali)', 'Shopping (Not for Resale)');
// p_hiburan (35)
c4['22'].label = biQ('35', 'Hiburan/Rekreasi', 'Entertainment/Recreation');
// p_olahraga (36)
c4['23'].label = biQ('36', 'Olahraga', 'Sports');
// p_kesehatan (37)
c4['24'].label = biQ('37', 'Kesehatan/Kecantikan', 'Health/Beauty');
// p_pemandu (38)
c4['25'].label = biQ('38', 'Pemandu Wisata/Tour Guide', 'Tour Guide');
// p_lainnya (39)
c4['26'].label = biQ('39', 'Biaya Lainnya', 'Other expenses');
// total_pengeluaran (Total A)
c4['27'].label = `<div class="q-group-header" style="border-left: 5px solid #2563eb;"><div class="q-group-title"><span data-id="Total Pengeluaran Selama Perjalanan" data-en="Total Trip Expenditure">Total Pengeluaran Selama Perjalanan</span></div></div>`;

// SUB-BAGIAN B: PENGELUARAN KHUSUS EVENT
// akomodasi_khusus (40)
c4['30'].label = biQ('40', 'Akomodasi/Penginapan tambahan khusus untuk event Gandrung Sewu', 'Additional accommodation/lodging specifically for the Gandrung Sewu event');
// mamin_khusus (41)
c4['31'].label = biQ('41', 'Makanan/Minuman selama event Gandrung Sewu', 'Food and beverages during the Gandrung Sewu event');
// tranport_p header (42)
c4['32'].label = `<div class="q-group-header"><div class="q-group-title"><span class="q-num">42</span> <span data-id="Transportasi/Angkutan" data-en="Transportation">Transportasi/Angkutan</span></div></div>`;
c4['33'].label = biQ('42.a', 'Angkutan darat – kereta api/listrik', 'Land transport – rail/electric rail');
c4['34'].label = biQ('42.b', 'Angkutan darat – umum/online', 'Land transport – public/online services');
c4['35'].label = biQ('42.c', 'Angkutan darat – pribadi (isikan pengeluaran pembelian BBM dan biaya Tol)', 'Land transport – private vehicle (enter fuel and toll expenses)');
c4['36'].label = biQ('42.d', 'Angkutan darat – sewa tanpa sopir', 'Land transport – rental vehicle without a driver');
c4['37'].label = biQ('42.e', 'Total Transportasi/Angkutan', 'Total transportation expenses');

// cenderamata2 header (43)
c4['38'].label = `<div class="q-group-header"><div class="q-group-title"><span class="q-num">43</span> <span data-id="Cendera mata/Oleh-oleh/Buah Tangan" data-en="Souvenirs/gifts">Cendera mata/Oleh-oleh/Buah Tangan</span></div></div>`;
c4['39'].label = biQ('43.a', 'Kerajinan dan produk seni', 'Handicrafts and art products');
c4['40'].label = biQ('43.b', 'Makanan dan minuman khas', 'Local specialty foods and beverages');
c4['41'].label = biQ('43.c', 'Pakaian, fesyen, dan tekstil', 'Clothing, fashion, and textiles');
c4['42'].label = biQ('43.d', 'Produk kecantikan dan perawatan berbahan lokal', 'Beauty and personal-care products made from local ingredients');
c4['43'].label = biQ('43.e', 'Produk khas lainnya', 'Other local specialty products');
c4['44'].label = biQ('43.f', 'Total Cendera mata/Oleh-oleh/Buah Tangan', 'Total souvenir and gift expenses');

// p_belanja_event (44)
c4['45'].label = biQ('44', 'Belanja (Tidak untuk Dijual Kembali) di event Gandrung Sewu', 'Shopping (Not for Resale) at the Gandrung Sewu event');
// p_tiket_event (45)
c4['46'].label = biQ('45', 'Tiket Masuk event Gandrung Sewu', 'Admission ticket to the Gandrung Sewu event');
// p_pemandu_event (46)
c4['47'].label = biQ('46', 'Pemandu Wisata/Tour Guide untuk event Gandrung Sewu', 'Tour Guide for the Gandrung Sewu event');
// p_lainnya_event (47)
c4['48'].label = biQ('47', 'Biaya Lainnya terkait event Gandrung Sewu', 'Other expenses related to the Gandrung Sewu event');
// total_event (Total B)
c4['49'].label = `<div class="q-group-header" style="border-left: 5px solid #2563eb;"><div class="q-group-title"><span data-id="Total Pengeluaran Khusus Event Gandrung Sewu" data-en="Total Expenditure Specific to Gandrung Sewu Event">Total Pengeluaran Khusus Event Gandrung Sewu</span></div></div>`;

// 5. SECTION 5 (bagian5)
const sec5 = tpl.components[0]['5'];
const c5 = sec5.components[0];
// R48: saran (Change to Single Choice: Radio: 26)
const compSaran = {
  dataKey: 'saran',
  label: biQ('48', 'Apakah Anda memiliki saran untuk meningkatkan kualitas penyelenggaraan Gandrung Sewu pada masa mendatang?', 'Do you have any suggestions to improve future editions of Gandrung Sewu?'),
  type: 26,
  required: true,
  options: [
    { label: bi('(1) Tidak', '(1) No'), value: '1', open: false, description: '' },
    { label: bi('(2) Ya', '(2) Yes'), value: '2', open: false, description: '' }
  ]
};

// R48_ya: saran_isi (TextArea: 30, enabled if saran == 2)
const compSaranIsi = {
  dataKey: 'saran_isi',
  label: biQ('48.a', 'Tuliskan saran Anda', 'Please enter your suggestion'),
  type: 30,
  required: true,
  enableCondition: "getValue('saran') == 2"
};

// R49: no_hp (Text: 25)
c5['2'].label = biQ('49', 'Nomor HP responden (opsional)', 'Respondent mobile number (optional)');

// Rebuild section 5 components order
const newC5 = {
  '0': c5['0'], // saran_head
  '1': compSaran,
  '2': compSaranIsi,
  '3': c5['2'], // no_hp
  '4': c5['3']  // css_bagian5
};
sec5.components[0] = newC5;

// 6. SECTION 6 (catatan_seksi)
const sec6 = tpl.components[0]['6'];
const c6 = sec6.components[0];
c6['1'].label = bi('Catatan', 'Notes');

// Save updated template.json
fs.writeFileSync(tplPath, JSON.stringify(tpl, null, 2));
console.log('Template.json updated successfully!');
