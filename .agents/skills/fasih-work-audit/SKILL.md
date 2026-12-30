---
name: fasih-work-audit
description: Audit dan kumpulkan riwayat kerjaan/commit git lintas repositori ekosistem FASIH (fasih-form, fasih-monorepo-new/fasih-papi, backend microservices) untuk periode tertentu berdasarkan author. Gunakan saat butuh bukti kerja, audit log, atau bahan laporan kinerja.
---

# FASIH Work Audit Skill

Gunakan skill ini untuk mengumpulkan dan memetakan kontribusi pekerjaan di seluruh repositori FASIH pada periode waktu tertentu (misal Triwulan tertentu).

## Lokasi Repositori Utama

1. **FASIH Form Engine**: `C:/Users/qadri/Projects/ics/fasih-form`
2. **FASIH Monorepo / Web Entry & PAPI**: `C:/Users/qadri/Projects/ics/fasih-monorepo-new`
   - Subfolder fokus: `fasih-papi/`
3. **FASIH Backend Services**:
   - `C:/Users/qadri/Projects/ics/backend/assignment-general`
   - `C:/Users/qadri/Projects/ics/backend/submit`
   - `C:/Users/qadri/Projects/ics/backend/analytic`
   - `C:/Users/qadri/Projects/ics/backend/access-control`
   - `C:/Users/qadri/Projects/ics/backend/survey`
   - `C:/Users/qadri/Projects/ics/backend/mobile-api-gateway`
4. **Repositori Tambahan (jika relevan)**:
   - `C:/Users/qadri/Projects/ics/papi-app`
   - `C:/Users/qadri/Projects/ics/assignment-general`
   - `C:/Users/qadri/Projects/ics/assignment-submit`
   - `C:/Users/qadri/Projects/ics/survey-service`

## Prosedur Audit

### 1. Penentuan Parameter
- **Author**: Default `Qadri` atau `muhammad.qadri@bps.go.id`.
- **Rentang Tanggal**:
  - TW I: `YYYY-01-01` s.d. `YYYY-03-31`
  - TW II: `YYYY-04-01` s.d. `YYYY-06-30`
  - TW III: `YYYY-07-01` s.d. `YYYY-09-30`
  - TW IV: `YYYY-10-01` s.d. `YYYY-12-31`

### 2. Eksekusi Perintah Git
Jalankan git log ringkas per repositori tanpa pager:
```bash
git --no-pager -C "<REPO_PATH>" log --author="Qadri" --since="<START_DATE>" --until="<END_DATE>" --format="%ad | %h | %s" --date=short
```

Untuk melihat rincian file yang disentuh pada commit tertentu:
```bash
git --no-pager -C "<REPO_PATH>" show --stat <COMMIT_HASH>
```

### 3. Klasifikasi Kategori Pekerjaan
Kelompokkan commit ke dalam topik modul FASIH:
- **Fasih Form Engine**:
  - Validasi & Engine logic (force submit, summary error, rule execution).
  - Komponen UI (foto reload, nested input, radio/checkbox, theme persistence, locale switcher).
  - Data sanitization & security (emoji prevention, safe storage).
  - CAWI / Self-enumeration features.
- **Fasih Web Entry & PAPI**:
  - Assignment Management & Tabular View.
  - Form engine hook integration & auto-save on navigation.
  - SE2026 theme & UI refinements.
  - PDF generation / worker & documentation.
  - Auth interceptor (401 redirect).
- **Backend & API Integrations**:
  - Assignment endpoint (soft delete, responsibility payload).
  - Submission worker (pending assignment mode).
  - Caching & performance (Redis cache, Elastic search sort).

### 4. Output Ringkasan
Keluarkan matriks ringkasan:
- Repositori
- Tanggal & Hash
- Judul Pekerjaan
- Modul/Fitur Terdampak
- Nilai Manfaat Teknis / Bisnis
