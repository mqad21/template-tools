const fs = require('fs');
const path = require('path');
const {
  listSections,
  listComponents,
  getComponentDetail,
  saveQuestion,
  moveSectionPosition,
  compileTemplate
} = require('./core/api');

const TEMPLATE_ID = '02253659-12a6-4889-b66a-ac4e9c218d4d';

function wrapSpan(idText, enText) {
  return `<span data-id="${idText}" data-en="${enText}">${idText}</span>`;
}

// Kamus aturan validasi lengkap sesuai Excel Metadata dan Rule Validasi
const rulesMap = {
  // A. Pengenalan Tempat
  kecamatan: [
    { expression: '!kecamatan', type: 2, idMsg: 'Harap isikan kecamatan', enMsg: 'Please select sub-district' }
  ],
  desa_kelurahan: [
    { expression: '!desa_kelurahan', type: 2, idMsg: 'Harap isikan desa/kelurahan', enMsg: 'Please enter village/urban village' }
  ],
  jarak_lokasi_event: [
    { expression: '!jarak_lokasi_event', type: 2, idMsg: 'Harap isikan jarak rumah dengan titik kegiatan/akses utama event', enMsg: 'Please select proximity of house to event venue' }
  ],
  lama_tinggal: [
    { expression: '!lama_tinggal', type: 2, idMsg: 'Harap isikan lama tinggal di lingkungan sekarang', enMsg: 'Please select duration of residence in current neighborhood' }
  ],

  // B. Profil Rumah Tangga
  jumlah_art: [
    { expression: '!jumlah_art', type: 2, idMsg: 'Harap isikan jumlah anggota rumah tangga', enMsg: 'Please enter number of household members' },
    { expression: 'jumlah_art !== null && jumlah_art < 1', type: 2, idMsg: 'Jumlah anggota rumah tangga minimal 1 orang', enMsg: 'Number of household members must be at least 1 person' },
    { expression: 'jumlah_art !== null && jumlah_art > 30', type: 1, idMsg: 'Jumlah anggota rumah tangga melebihi 30 orang, mohon pastikan kembali kebenaran datanya', enMsg: 'Household size exceeds 30 members, please verify data accuracy' }
  ],
  no_urut_art: [
    { expression: '!no_urut_art', type: 2, idMsg: 'Nomor urut ART belum terisi', enMsg: 'Household member number is required' }
  ],
  nama_art: [
    { expression: '!nama_art', type: 2, idMsg: 'Harap isikan nama anggota rumah tangga', enMsg: 'Please enter household member name' }
  ],
  jenis_kelamin_art: [
    { expression: '!jenis_kelamin_art', type: 2, idMsg: 'Harap isikan jenis kelamin', enMsg: 'Please select gender' }
  ],
  hubungan_krt: [
    { expression: '!hubungan_krt', type: 2, idMsg: 'Harap isikan hubungan dengan kepala rumah tangga', enMsg: 'Please select relationship to head of household' }
  ],
  umur_art: [
    { expression: '!umur_art', type: 2, idMsg: 'Harap isikan umur', enMsg: 'Please enter age' },
    { expression: 'umur_art !== null && (umur_art < 0 || umur_art > 120)', type: 2, idMsg: 'Umur harus berada pada rentang 0 hingga 120 tahun', enMsg: 'Age must be between 0 and 120 years' }
  ],
  pendidikan_tertinggi: [
    { expression: '!pendidikan_tertinggi', type: 2, idMsg: 'Harap isikan pendidikan tertinggi yang ditamatkan', enMsg: 'Please select highest education completed' }
  ],
  pekerjaan_utama: [
    { expression: '!pekerjaan_utama', type: 2, idMsg: 'Harap isikan kegiatan/pekerjaan utama', enMsg: 'Please select main activity/occupation' }
  ],
  pekerjaan_utama_lainnya: [
    { expression: 'pekerjaan_utama == 9 && !pekerjaan_utama_lainnya', type: 2, idMsg: 'Harap isi kegiatan/pekerjaan utama lainnya', enMsg: 'Please specify other main activity/occupation' }
  ],
  keterlibatan_gandrung: [
    { expression: '!keterlibatan_gandrung', type: 2, idMsg: 'Harap isikan keterlibatan dalam aktivitas Gandrung Sewu', enMsg: 'Please select involvement in Gandrung Sewu activities' }
  ],
  periode_keterlibatan: [
    { expression: '(keterlibatan_gandrung == 1 || keterlibatan_gandrung == 2 || keterlibatan_gandrung == 3) && !periode_keterlibatan', type: 2, idMsg: 'Harap isikan periode keterlibatan dalam aktivitas Gandrung Sewu', enMsg: 'Please enter period of involvement in Gandrung Sewu activities' }
  ],
  status_tempat_tinggal: [
    { expression: '!status_tempat_tinggal', type: 2, idMsg: 'Harap isikan status tempat tinggal', enMsg: 'Please select housing tenure status' }
  ],
  status_tinggal_lainnya: [
    { expression: 'status_tempat_tinggal == 4 && !status_tinggal_lainnya', type: 2, idMsg: 'Harap isi status tempat tinggal lainnya', enMsg: 'Please specify other housing tenure status' }
  ],
  pendapatan_per_bulan: [
    { expression: '!pendapatan_per_bulan', type: 2, idMsg: 'Harap isikan rata-rata pendapatan rumah tangga per bulan', enMsg: 'Please select average monthly household income' }
  ],

  // C. Keterlibatan terhadap Event
  mengetahui_event: [
    { expression: '!mengetahui_event || (Array.isArray(mengetahui_event) && mengetahui_event.length === 0)', type: 2, idMsg: 'Harap isikan hal yang diketahui tentang event Gandrung Sewu', enMsg: 'Please select awareness items regarding Gandrung Sewu' }
  ],
  sumber_informasi: [
    { expression: '!sumber_informasi || (Array.isArray(sumber_informasi) && sumber_informasi.length === 0)', type: 2, idMsg: 'Harap isikan sumber informasi event Gandrung Sewu', enMsg: 'Please select information sources about Gandrung Sewu' }
  ],
  bentuk_keterlibatan: [
    { expression: '!bentuk_keterlibatan || (Array.isArray(bentuk_keterlibatan) && bentuk_keterlibatan.length === 0)', type: 2, idMsg: 'Harap isikan keterlibatan dalam pelaksanaan event tahun ini', enMsg: 'Please select involvement in this year\'s event' }
  ],
  rasa_bangga: [
    { expression: '!rasa_bangga', type: 2, idMsg: 'Harap isikan jawaban C4', enMsg: 'Please select response for item C4' }
  ],
  mengajak_kerabat: [
    { expression: '!mengajak_kerabat', type: 2, idMsg: 'Harap isikan jawaban C5', enMsg: 'Please select response for item C5' }
  ],
  perluas_relasi: [
    { expression: '!perluas_relasi', type: 2, idMsg: 'Harap isikan jawaban C6', enMsg: 'Please select response for item C6' }
  ],
  perbandingan_penonton: [
    { expression: '!perbandingan_penonton', type: 2, idMsg: 'Harap isikan perbandingan jumlah penonton dengan tahun lalu', enMsg: 'Please select comparison of spectator numbers' }
  ],
  kualitas_pelaksanaan: [
    { expression: '!kualitas_pelaksanaan', type: 2, idMsg: 'Harap isikan perbandingan pelaksanaan event dengan tahun lalu', enMsg: 'Please select comparison of event execution' }
  ],
  dampak_lingkungan: [
    { expression: '!dampak_lingkungan || (Array.isArray(dampak_lingkungan) && dampak_lingkungan.length === 0)', type: 2, idMsg: 'Harap isikan dampak event terhadap lingkungan', enMsg: 'Please select environmental impact items' }
  ],
  alasan_tidak_berdampak: [
    { expression: '(Array.isArray(dampak_lingkungan) ? dampak_lingkungan.includes("6") : String(dampak_lingkungan).includes("6")) && !alasan_tidak_berdampak', type: 2, idMsg: 'Harap sebutkan alasan tidak berdampak', enMsg: 'Please specify reason for no negative impact' }
  ],
  usulan_perbaikan: [
    { expression: '!usulan_perbaikan || (Array.isArray(usulan_perbaikan) && usulan_perbaikan.length === 0)', type: 2, idMsg: 'Harap isikan hal yang perlu diperbaiki/ditingkatkan', enMsg: 'Please select aspects needing improvement' }
  ],

  // D. Dampak Ekonomi Rumah Tangga
  tambahan_pendapatan: [
    { expression: '!tambahan_pendapatan', type: 2, idMsg: 'Harap isikan apakah ada anggota rumah tangga yang memperoleh pekerjaan/penghasilan tambahan terkait event', enMsg: 'Please select response for item D1' }
  ],
  nama_pekerja: [
    { expression: 'tambahan_pendapatan != 4 && (keterlibatan_gandrung == 1 || keterlibatan_gandrung == 2) && !nama_pekerja', type: 2, idMsg: 'Harap pilih ART yang terlibat sebagai pekerja', enMsg: 'Please specify household member involved as worker' }
  ],
  lokasi_bekerja: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pekerja && !lokasi_bekerja', type: 2, idMsg: 'Harap isikan tempat/lokasi bekerja', enMsg: 'Please enter workplace/location of work' }
  ],
  jenis_pekerjaan: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pekerja && !jenis_pekerjaan', type: 2, idMsg: 'Harap isikan jenis pekerjaan', enMsg: 'Please enter type of job' }
  ],
  deskripsi_pekerjaan: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pekerja && !deskripsi_pekerjaan', type: 2, idMsg: 'Harap isikan deskripsi pekerjaan yang dilakukan', enMsg: 'Please enter job description' }
  ],
  jam_kerja_harian: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pekerja && !jam_kerja_harian', type: 2, idMsg: 'Harap isikan rata-rata jam kerja per hari', enMsg: 'Please enter average working hours per day' },
    { expression: 'jam_kerja_harian !== null && (jam_kerja_harian <= 0 || jam_kerja_harian > 24)', type: 2, idMsg: 'Jam kerja per hari harus berada di antara 0 dan 24 jam', enMsg: 'Daily working hours must be between 0 and 24 hours' }
  ],
  ikut_pelatihan: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pekerja && !ikut_pelatihan', type: 2, idMsg: 'Harap isikan apakah dilakukan training sebelum bekerja', enMsg: 'Please specify whether training was received' }
  ],
  nama_pelatihan: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pekerja && ikut_pelatihan == 1 && !nama_pelatihan', type: 2, idMsg: 'Harap sebutkan training yang dilakukan', enMsg: 'Please specify training received' }
  ],
  upah_pekerja: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pekerja && !upah_pekerja', type: 2, idMsg: 'Harap isikan total upah/gaji selama keterlibatan Gandrung Sewu', enMsg: 'Please enter total wages/salary for Gandrung Sewu' },
    { expression: 'upah_pekerja !== null && upah_pekerja < 0', type: 2, idMsg: 'Upah/gaji tidak boleh bernilai negatif', enMsg: 'Wages/salary cannot be negative' }
  ],
  upah_ditinggalkan: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pekerja && (pekerjaan_utama >= 3 && pekerjaan_utama <= 9) && !upah_ditinggalkan', type: 1, idMsg: 'Cek kembali isian. ART memiliki pekerjaan rutin, rata-rata upah/gaji pekerjaan rutin belum terisi', enMsg: 'Verification notice: Member has routine job but routine wage is unfilled' }
  ],
  alasan_beralih_pekerjaan: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pekerja && (pekerjaan_utama >= 3 && pekerjaan_utama <= 9) && !alasan_beralih_pekerjaan', type: 1, idMsg: 'Cek kembali isian. ART memiliki pekerjaan rutin, alasan pekerjaan saat ini belum terisi', enMsg: 'Verification notice: Member has routine job but reason for event job is unfilled' }
  ],
  nama_pengusaha: [
    { expression: 'tambahan_pendapatan != 4 && keterlibatan_gandrung == 3 && !nama_pengusaha', type: 2, idMsg: 'Harap pilih ART yang berusaha', enMsg: 'Please specify household member operating business' }
  ],
  lapangan_usaha: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (!lapangan_usaha || (Array.isArray(lapangan_usaha) && lapangan_usaha.length === 0))', type: 2, idMsg: 'Harap isikan lapangan usaha', enMsg: 'Please select line of business' }
  ],
  usaha_makanan_minuman: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (Array.isArray(lapangan_usaha) ? lapangan_usaha.includes("1") : String(lapangan_usaha).includes("1")) && !usaha_makanan_minuman', type: 2, idMsg: 'Harap isikan rincian lapangan usaha (menjual makanan/minuman berupa)', enMsg: 'Please specify food/beverage items sold' }
  ],
  usaha_souvenir: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (Array.isArray(lapangan_usaha) ? lapangan_usaha.includes("2") : String(lapangan_usaha).includes("2")) && !usaha_souvenir', type: 2, idMsg: 'Harap isikan rincian lapangan usaha (menjual souvenir/aksesoris berupa)', enMsg: 'Please specify souvenir items sold' }
  ],
  luas_tempat_parkir: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (Array.isArray(lapangan_usaha) ? lapangan_usaha.includes("3") : String(lapangan_usaha).includes("3")) && !luas_tempat_parkir', type: 2, idMsg: 'Harap isikan rincian lapangan usaha (menyewakan tempat parkir dengan luas (m2))', enMsg: 'Please enter parking area in m2' }
  ],
  jumlah_sewa_kendaraan: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (Array.isArray(lapangan_usaha) ? lapangan_usaha.includes("4") : String(lapangan_usaha).includes("4")) && !jumlah_sewa_kendaraan', type: 2, idMsg: 'Harap isikan rincian lapangan usaha (menyewakan kendaraan (jumlah unit))', enMsg: 'Please enter number of vehicles rented out' }
  ],
  jumlah_sewa_kamar: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (Array.isArray(lapangan_usaha) ? lapangan_usaha.includes("5") : String(lapangan_usaha).includes("5")) && !jumlah_sewa_kamar', type: 2, idMsg: 'Harap isikan rincian lapangan usaha (menyewakan rumah/kamar (jumlah))', enMsg: 'Please enter quantity of houses/rooms rented out' }
  ],
  satuan_sewa_kamar: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (Array.isArray(lapangan_usaha) ? lapangan_usaha.includes("5") : String(lapangan_usaha).includes("5")) && !satuan_sewa_kamar', type: 2, idMsg: 'Harap isikan satuan jumlah sewa (unit rumah atau kamar)', enMsg: 'Please select rental unit measurement' }
  ],
  sewa_perlengkapan: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (Array.isArray(lapangan_usaha) ? lapangan_usaha.includes("6") : String(lapangan_usaha).includes("6")) && !sewa_perlengkapan', type: 2, idMsg: 'Harap isikan rincian lapangan usaha (menyewakan perlengkapan berupa)', enMsg: 'Please specify equipment rented out' }
  ],
  jasa_wisata_hiburan: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (Array.isArray(lapangan_usaha) ? lapangan_usaha.includes("7") : String(lapangan_usaha).includes("7")) && !jasa_wisata_hiburan', type: 2, idMsg: 'Harap isikan rincian lapangan usaha (jasa pemandu/foto/hiburan berupa)', enMsg: 'Please specify service details provided' }
  ],
  lapangan_usaha_lainnya: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (Array.isArray(lapangan_usaha) ? lapangan_usaha.includes("8") : String(lapangan_usaha).includes("8")) && !lapangan_usaha_lainnya', type: 2, idMsg: 'Harap isikan rincian lapangan usaha (lapangan usaha lainnya, sebutkan)', enMsg: 'Please specify other line of business' }
  ],
  lokasi_usaha: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && !lokasi_usaha', type: 2, idMsg: 'Harap isikan lokasi/tempat usaha', enMsg: 'Please enter business location/venue' }
  ],
  jam_operasional_usaha: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && !jam_operasional_usaha', type: 2, idMsg: 'Harap isikan waktu buka dan tutup usaha', enMsg: 'Please enter business operating hours' }
  ],
  periode_kegiatan_usaha: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && !periode_kegiatan_usaha', type: 2, idMsg: 'Harap isikan periode tanggal kegiatan usaha', enMsg: 'Please enter dates of business activity' }
  ],
  omzet_usaha_event: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && !omzet_usaha_event', type: 2, idMsg: 'Harap isikan berapa pendapatan/omzet usaha selama pelaksanaan Gandrung Sewu? (Rp)', enMsg: 'Please enter business revenue/turnover during Gandrung Sewu' },
    { expression: 'omzet_usaha_event !== null && omzet_usaha_event < 0', type: 2, idMsg: 'Pendapatan/omzet tidak boleh bernilai negatif', enMsg: 'Turnover cannot be negative' }
  ],
  pengeluaran_usaha_event: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && !pengeluaran_usaha_event', type: 2, idMsg: 'Harap isikan berapa pengeluaran usaha selama pelaksanaan Gandrung Sewu? (Rp)', enMsg: 'Please enter business expenses during Gandrung Sewu' },
    { expression: 'pengeluaran_usaha_event !== null && pengeluaran_usaha_event < 0', type: 2, idMsg: 'Pengeluaran tidak boleh bernilai negatif', enMsg: 'Expenses cannot be negative' }
  ],
  omzet_ditinggalkan: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (pekerjaan_utama >= 3 && pekerjaan_utama <= 9) && !omzet_ditinggalkan', type: 1, idMsg: 'Cek kembali isian. ART memiliki pekerjaan rutin, rata-rata upah/gaji pekerjaan rutin belum terisi', enMsg: 'Verification notice: Member has routine job but routine earnings is unfilled' }
  ],
  alasan_beralih_usaha: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && (pekerjaan_utama >= 3 && pekerjaan_utama <= 9) && !alasan_beralih_usaha', type: 1, idMsg: 'Cek kembali isian. ART memiliki pekerjaan rutin, alasan pekerjaan saat ini belum terisi', enMsg: 'Verification notice: Member has routine job but reason for event business is unfilled' }
  ],
  jumlah_pekerja_saat_ini: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && !jumlah_pekerja_saat_ini', type: 2, idMsg: 'Harap isikan berapa jumlah pekerja saat ini?', enMsg: 'Please enter current number of workers' },
    { expression: 'jumlah_pekerja_saat_ini !== null && jumlah_pekerja_saat_ini < 1', type: 2, idMsg: 'Jumlah pekerja minimal 1 orang', enMsg: 'Number of workers must be at least 1 person' }
  ],
  penambahan_pekerja: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && !penambahan_pekerja', type: 2, idMsg: 'Harap isikan apakah ada penambahan pekerja selama event Gandrung Sewu', enMsg: 'Please specify whether additional workers were hired' }
  ],
  jumlah_pekerja_tambahan: [
    { expression: 'tambahan_pendapatan != 4 && !!nama_pengusaha && penambahan_pekerja == 1 && !jumlah_pekerja_tambahan', type: 2, idMsg: 'Harap isikan jumlah penambahan pekerja', enMsg: 'Please enter number of additional workers hired' },
    { expression: 'jumlah_pekerja_tambahan !== null && jumlah_pekerja_tambahan < 1', type: 2, idMsg: 'Jumlah pekerja tambahan minimal 1 orang', enMsg: 'Additional workers must be at least 1 person' }
  ],
  perbandingan_omzet: [
    { expression: 'tambahan_pendapatan != 4 && !perbandingan_omzet', type: 2, idMsg: 'Harap isikan perbandingan omzet/pendapatan usaha saat event', enMsg: 'Please select comparison of turnover/earnings during event' }
  ],
  biaya_tambahan: [
    { expression: 'tambahan_pendapatan != 4 && !biaya_tambahan', type: 2, idMsg: 'Harap isikan apakah rumah tangga mengeluarkan biaya tambahan karena event', enMsg: 'Please specify whether additional expenses were incurred' }
  ],
  nilai_biaya_tambahan: [
    { expression: 'tambahan_pendapatan != 4 && biaya_tambahan == 2 && !nilai_biaya_tambahan', type: 2, idMsg: 'Harap isikan perkiraan biaya tambahan', enMsg: 'Please enter estimated additional expenses' },
    { expression: 'nilai_biaya_tambahan !== null && nilai_biaya_tambahan < 0', type: 2, idMsg: 'Biaya tambahan tidak boleh bernilai negatif', enMsg: 'Additional expenses cannot be negative' }
  ],
  dorongan_usaha_baru: [
    { expression: '!dorongan_usaha_baru', type: 2, idMsg: 'Harap isikan apakah event mendorong rumah tangga mencoba/mengembangkan usaha baru', enMsg: 'Please select whether event encouraged new business venture' }
  ],
  alasan_usaha_baru: [
    { expression: '(dorongan_usaha_baru == 1 || dorongan_usaha_baru == 2 || dorongan_usaha_baru == 3) && !alasan_usaha_baru', type: 2, idMsg: 'Harap sebutkan alasan', enMsg: 'Please enter reason' }
  ],
  kenaikan_harga_barang: [
    { expression: '!kenaikan_harga_barang', type: 2, idMsg: 'Harap isikan apakah harga barang/jasa yang biasa dibeli berubah saat event', enMsg: 'Please specify price changes of goods/services during event' }
  ],
  komoditas_kenaikan_harga: [
    { expression: '(kenaikan_harga_barang == 2 || kenaikan_harga_barang == 3) && !komoditas_kenaikan_harga', type: 2, idMsg: 'Harap isikan barang/jasa yang harganya paling terasa naik', enMsg: 'Please specify goods/services with noticeable price rise' }
  ],
  tambahan_pengeluaran_harga: [
    { expression: '(kenaikan_harga_barang == 2 || kenaikan_harga_barang == 3) && !tambahan_pengeluaran_harga', type: 2, idMsg: 'Harap isikan perkiraan tambahan pengeluaran', enMsg: 'Please enter estimated additional expenditure' },
    { expression: 'tambahan_pengeluaran_harga !== null && tambahan_pengeluaran_harga < 0', type: 2, idMsg: 'Tambahan pengeluaran tidak boleh bernilai negatif', enMsg: 'Additional expenditure cannot be negative' }
  ],
  satuan_tambahan_pengeluaran: [
    { expression: '(kenaikan_harga_barang == 2 || kenaikan_harga_barang == 3) && !satuan_tambahan_pengeluaran', type: 2, idMsg: 'Harap isikan satuan perkiraan tambahan pengeluaran (per hari/per periode)', enMsg: 'Please select expenditure period unit' }
  ],
  dampak_ekonomi_keseluruhan: [
    { expression: '!dampak_ekonomi_keseluruhan', type: 2, idMsg: 'Harap isikan dampak ekonomi Gandrung Sewu bagi rumah tangga', enMsg: 'Please select overall economic impact' }
  ],
  alasan_dampak_ekonomi: [
    { expression: '!alasan_dampak_ekonomi', type: 2, idMsg: 'Harap sebutkan alasan', enMsg: 'Please enter reason' }
  ]
};

(async () => {
  console.log('Mulai sinkronisasi seluruh rule validasi ke server FASIH...');
  const secRes = await listSections(TEMPLATE_ID);
  const serverSections = secRes.data || [];
  let totalSaved = 0;

  for (const sec of serverSections) {
    const compsRes = await listComponents(sec.id);
    const comps = compsRes.data || [];

    for (const sc of comps) {
      const rules = rulesMap[sc.dataKey];
      if (!rules || rules.length === 0) continue;

      const det = (await getComponentDetail(sc.id)).data;
      if (!det) continue;

      const validationList = rules.map((r, idx) => {
        const exist = (det.validation || [])[idx];
        return {
          id: exist ? exist.id : undefined,
          dataKey: sc.dataKey,
          componentValidation: sc.dataKey,
          validations: [],
          isDeleted: false,
          expression: r.expression,
          type: r.type || 2,
          errorMessage: wrapSpan(r.idMsg, r.enMsg),
          status: null
        };
      });

      const payload = {
        ...det,
        validation: validationList
      };
      delete payload.options;
      delete payload.validations;

      const saveRes = await saveQuestion(payload);
      if (saveRes && saveRes.success !== false) {
        totalSaved += validationList.length;
        process.stdout.write('+');
      } else {
        console.error(`\nGagal menyimpan validasi untuk ${sc.dataKey}:`, saveRes);
      }
    }
  }

  console.log(`\nSelesai! Total ${totalSaved} rule validasi berhasil disimpan ke server.`);

  // Susun urutan seksi
  const desiredKeys = ['pengantar', 'pengenalan_tempat', 'profil_rt', 'keterlibatan_event', 'dampak_ekonomi', 'catatan_seksi'];
  for (let idx = 0; idx < desiredKeys.length; idx++) {
    const key = desiredKeys[idx];
    const sec = serverSections.find(s => s.dataKey === key);
    if (sec) {
      await moveSectionPosition({ id: sec.id, position: idx });
    }
  }

  // Kompilasi server
  console.log('Memicu kompilasi server FASIH...');
  const compRes = await compileTemplate(TEMPLATE_ID);
  console.log('Kompilasi selesai:', compRes.message || 'Sukses');

  // Buat validation.json lokal
  const testFunctions = [];
  for (const [varName, rules] of Object.entries(rulesMap)) {
    testFunctions.push({
      dataKey: varName,
      componentValidation: [varName],
      validations: rules.map(r => ({
        test: `(function(){ try { return Boolean(${r.expression}); } catch(e) { return false; } })()`,
        message: wrapSpan(r.idMsg, r.enMsg),
        type: r.type || 2,
        errorMessage: wrapSpan(r.idMsg, r.enMsg)
      }))
    });
  }

  const valDoc = {
    description: 'Aturan Validasi Kuesioner Survei Rumah Tangga Event Gandrung Sewu 2026',
    dataKey: 'survei_rumah_tangga_gandrung_sewu_2026',
    version: '1.0.0',
    testFunctions: testFunctions
  };

  const valPath = path.resolve(__dirname, `../templates/${TEMPLATE_ID}/validation.json`);
  fs.writeFileSync(valPath, JSON.stringify(valDoc, null, 2), 'utf8');
  console.log(`validation.json lokal berhasil dibuat dengan ${testFunctions.length} variabel dan ${totalSaved} aturan!`);
})();
