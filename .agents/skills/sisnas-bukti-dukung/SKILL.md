---
name: sisnas-bukti-dukung
description: Susun narasi teknis dan dokumen bukti dukung pengembangan SISNAS FASIH (format laporan triwulanan BPS). Mengubah riwayat commit dan fitur teknis menjadi narasi formal dengan struktur Latar Belakang, Fitur/Solusi yang Dikembangkan, Arsitektur/Alur Teknis, serta Panduan Tangkapan Layar.
---

# SISNAS Bukti Dukung Generator Skill

Gunakan skill ini untuk menyusun narasi bukti dukung resmi pengembangan FASIH (Triwulanan / TW) berdasarkan data commit dan hasil audit dari `fasih-work-audit`.

## Struktur Baku Laporan Bukti Dukung BPS

Setiap poin pengembangan fitur disusun dengan pola formal:
1. **Judul Fitur/Pengembangan** (Gaya judul dokumen SISNAS FASIH)
2. **Latar Belakang / Masalah Lapangan** (Urgensi bisnis, kendala pengguna/petugas, isu performa, temuan audit)
3. **Deskripsi Solusi & Fitur yang Dikembangkan** (Fungsionalitas baru, mekanisme kerja, interaksi antarmuka)
4. **Implementasi Teknis / Alur Arsitektur** (Perubahan engine, modul front-end/microfrontend, endpoint backend, state management, caching)
5. **Dampak & Manfaat** (Peningkatan keandalan data, efisiensi waktu petugas, pencegahan kehilangan data)
6. **Rekomendasi Tangkapan Layar (Bukti Fisik)** (Panduan screenshot antarmuka atau potongan kode untuk dilampirkan ke file Word/PDF)

## Template Narasi per Modul

### 1. Pengembangan Fasih PAPI & Web Entry
Gunakan saat mendokumentasikan fitur-fitur di `fasih-papi` dan integrasi backend terkait:
- **Latar Belakang**: Kebutuhan pengentrian data berbasis dokumen fisik (PAPI) melalui peramban web (Web Entry) oleh operator/pengawas di kantor, transisi antar moda pengumpulan data, serta kebutuhan tampilan tabular multi-assignment untuk percepatan alokasi.
- **Fitur Utama**:
  - *Tampilan Tabular Assignment List*: Mempermudah monitoring dan seleksi data dalam jumlah banyak secara ringkas.
  - *Auto-Save on Exit & Route Change*: Mencegah data hilang ketika operator berpindah halaman atau menutup tab tanpa sengaja.
  - *Dukungan Tema Sensus Ekonomi 2026 (SE2026)*: Konsistensi visual dan kenyamanan operator.
  - *Dukungan Geolocation Dialog & External Data Fetch*: Validasi titik koordinat dan pengayaan data referensi dinamis.
  - *Session Security & 401 Interceptor*: Penanganan sesi habis dengan redirect aman ke halaman login/logout.
  - *Optimasi Backend (Redis & Soft Delete)*: Endpoint penugasan khusus Web Entry dengan respons cepat melalui Redis caching dan audit trail tanggung jawab penugasan (responsibility).

### 2. Optimize Fasih Form Component
Gunakan saat mendokumentasikan fitur-fitur di `fasih-form`:
- **Latar Belakang**: Kendala pengisian instrumen kuesioner digital yang dinamis di lapangan, validasi input yang kaku, kegagalan render file foto, input teks yang mengandung karakter tidak standar (emoji), dan kebutuhan moda mandiri (CAWI/Self-Enumeration).
- **Fitur Utama**:
  - *Tracking Progres & Completion Section/Roster*: Indikator visual status penyelesaian per bagian kuesioner.
  - *Tombol Muat Ulang Input Foto & Pratinjau*: Petugas dapat memuat ulang gambar dari memori lokal/galeri tanpa harus mengulang proses kamera.
  - *Text Sanitization & Prevent Emoji*: Sanitasi otomatis karakter khusus dan emoji sebelum tersimpan ke basis data untuk mencegah inkonsistensi encoding backend.
  - *Penyempurnaan Engine Validation & Force Submit*: Fleksibilitas submit dengan penanganan peringatan validasi summary saat force submit.
  - *Moda Self-Enumeration (CAWI)*: Dukungan modal submit mandiri dan pengalih bahasa (locale switcher) pada header kuesioner.
  - *Persistensi Skala Font & Mode Gelap*: Pengaturan tampilan pengguna tersimpan aman pada penyimpanan lokal perangkat.

## Format Output untuk Disisipkan ke Dokumen Word

Jika diminta menghasilkan teks untuk disalin ke Word:
- Gunakan bahasa Indonesia formal kedinasan BPS.
- Gunakan gaya penulisan naratif yang lugas tanpa istilah slang.
- Berikan label subbab yang sinkron dengan daftar isi dokumen utama.
