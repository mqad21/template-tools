# Handoff: Riwayat Edit Template ke Server QD (FASIH Questionnaire Designer) via AI

> Disusun 2026-11-12 untuk migrasi ke IDE lain. "Server QD" = **FASIH Questionnaire Designer**, API di `https://fasih-survey.bps.go.id/designer/api/...` (butuh VPN BPS + token SSO). Preview/assignment lewat `https://fasih-sm.bps.go.id`.
>
> **Catatan keterbatasan:** log percakapan AI untuk periode Okt 2026 (saat hampir semua kerja template dilakukan) tidak tersimpan (transkrip kosong). Isi di bawah direkonstruksi dari artefak yang masih ada: file & timestamp di `tools/`, `templates/`, `.agents/skills`, git log, dan beberapa percakapan Nov 2026. Bagian "kronologi" sifatnya inferensi dari timestamp.

---

## 1. Peta Proyek (semua di `C:\Users\qadri\Projects\`)

| Proyek | Fungsi |
|---|---|
| `template-tools/` | Monorepo utama. Studio web (React 19 + Vite + Tailwind 4 + Monaco + Zustand), Chrome extension, `templates/`, `tools/` (CLI + ratusan skrip), `.agents/skills/` |
| `update-template/` | Terjemahan massal label/opsi/pesan validasi **langsung via SQL Server** (schema `designer.*`) memakai notebook Jupyter |
| `fasih-cli/`, `fasih-scripts/`, `scripts/` | Proyek terkait FASIH (inject data, Mongo, S3). Bukan edit template, tapi satu ekosistem |

## 2. Template yang Dikelola (`template-tools/templates/<uuid>/`)

| UUID | Template | Sumber acuan di folder |
|---|---|---|
| `ca1eaacf-e770-40ea-97ed-c92f46b42af1` | Gandrung Sewu – Survei **Pengunjung** (ID/EN) | PDF kuesioner FINAL REV 6, xlsx metadata & rule REV 4 (+ versi English) |
| `7bfda65f-c49a-4dbd-a0dd-6545a0c2b0b1` | Gandrung Sewu – Survei **Usaha** (ID/EN) | folder `tools/templates/7bfda65f.../` |
| `02253659-12a6-4889-b66a-ac4e9c218d4d` | Gandrung Sewu – Survei **Rumah Tangga** | PDF draft Indepth Rumah Tangga, `field_definitions.json`, `full_excel_rows.json` |
| `f10c5cd9-40df-4669-bf89-5d24feaabcf4` | Gandrung Sewu – **Indepth Usaha** | `kuesioner_indepth_usaha.pdf`, `metadata_dan_rule_indepth_usaha.xlsx` |
| `6397ceef-efc2-462a-9007-6998e341c308` | Survei Ekonomi Terintegrasi 2027 – GLADI BERSIH (UMK) | `src/UC_SE2026_UMK.pdf` (+ UC Produksi, Keuangan di root) |

Struktur standar tiap template: `src/` (PDF/instrumen), `template.json` (develop file resmi), `validation.json`, `backup/` (backup otomatis sebelum pull/sync, ratusan snapshot bertimestamp).

## 3. Alur Kerja Standar yang Dibentuk (inti "skill")

1. **PULL dulu** dari server sebelum edit lokal (supaya tidak menimpa perubahan tim lain).
2. Edit `template.json` / `validation.json` (lewat skrip yang digenerate AI dari PDF + xlsx metadata/rule).
3. **Format label**: `<span class="q-num">NO</span> - LABEL`, tanpa `<b>`, plus injeksi komponen CSS (`InnerHtml`, tipe 3, `dataKey: css_<sectionKey>`) di baris pertama tiap seksi.
4. **Sync** komponen ke server (`POST /designer/api/component/save-question`), lalu **reorder seksi**, lalu **compile** (`GET /designer/api/template/compile-template/{id}`), lalu **unduh develop file** (`GET /designer/api/template/develop/file/{id}`) ke `template.json`.
5. Untuk perbaikan kecil, pakai **granular `comp <templateId> <dataKey>`** (save + compile satu komponen). Ini rekomendasi utama.
6. Uji dengan **dummy filler** sampai submit bersih (tanpa error validasi).

Aturan penting yang ditemukan (jangan hilang):
- Backend `save-section` **selalu memindahkan seksi yang disentuh ke posisi terakhir**, jadi wajib jalankan `move-section-position` 0..N-1 (delay ≥150 ms/panggilan) setelah save apa pun. Pemulihan: `cli.js reorder` lalu `cli.js compile`.
- Error "Template not exists" dicegah dengan pemetaan UUID seksi & komponen yang benar di `sync_engine.js`.
- Redirect 302 ke `fasih.bps.go.id` atau DNS gagal berarti VPN BPS belum nyala; cek VPN sebelum ganti token.
- Variabel (`type: 4`) wajib menyimpan `expression` dan `componentVar` (daftar dependensi reaktif), kalau tidak engine tidak re-evaluasi.
- Roster (Nested, tipe 2): dari luar roster akses kolom lewat `getValue('<col>#' + i)`; di dalam roster pakai `@$ROW$`. Filter roster harus mengembalikan array `{label, value}`. Loop pakai variabel jumlah (mis. `jumlah_art_roster`), bukan array roster.
- Multibahasa: label dibungkus `<span data-id="..." data-en="...">`.
- Auth: `.env` berisi `BEARER_TOKEN` / `SSO_PEGAWAI_TOKEN` (fallback: env var Windows user). **Token ini rahasia, jangan ikut dipindah atau di-commit** (`.env` sudah di `.gitignore` untuk `apps/web/.env`; root `.env` perlu dicek).

## 4. Tooling

### 4.1 CLI terpadu (`tools/cli.js`, dibuat/dirapikan ~22 Okt 2026)
`init | pull | format | sync | compile | comp | reorder | inspect | all` (+ mode Excel). Modul di `tools/core/`:
- `api.js`: klien REST FASIH, resolusi path template, pembacaan token
- `sync_engine.js`: sync per seksi, reorder, compile, unduh
- `component_engine.js`: save+compile per komponen
- `format_labels.js`: format label & CSS seksi
- `excel_engine.js`: proses template dari Excel metadata/rule
- `inspect_engine.js`: inspeksi struktur

Wrapper skill: `.agents/skills/fasih-designer/scripts/{cli,format_labels,sync_template}.js` meneruskan ke `tools/`.

### 4.2 Skrip ad-hoc di `tools/` (kronologi dari timestamp)
- **10-11 Okt** (`tools/archive/`): inspect/sync/reorder blok 1, `save_remaining_validations`, `finalize_sync`. Prototipe awal CLI.
- **12 Okt**: `build_usaha_template.js`, `apply_gandrung_banners.js`, `apply_bagian2_validations.js`, `sync_bagian2_server.js`.
- **13-14 Okt**: `apply_all_gandrung_validations.js`, `apply_b4_validations.js`, `update_7bfda65f.js`, `update_gandrung_multilingual.js`, `finish_all_multilingual.js`, `sync_validation_json.js`, `sync_all_validations_server.js`, `sync_catatan_and_compile.js`, `reorder_css_bottom.js`, `apply_clean_greeting.js`. Di root: `analyze_diff`, `detailed_diff`, `extract_rules`, `extract_questions`, `map_vars`, `generate_validation_json`, `normalize_template`, `apply_template_updates`, `update_all.js`, `build_gandrung_survey.js`, hasil `*_extracted.json`.
- **16 Okt** (Rumah Tangga): `build_rumah_tangga_template.js` (86 KB), `build_rumah_tangga_validation_json.js`, `sync_rumah_tangga_server.js`, `sync_all_rt_validations.js`, `sync_all_rt_with_new_datakeys.js`, `migrate_datakeys.js`, `refactor_rt_datakeys.js`, `verify_datakeys_map.js`, `verify_final_template.js`, `apply_dynamic_greeting.js`, serta `inspect_*`, `dump_*`, `check_*`, `test_save_val.js`. Root: `debug_dropdown`, `debug_pick_negara`, `debug_popover_dom`, `test_pick_robust`, `test_clean_submission`.
- **17-18 Okt** (uji submit Pengunjung & Usaha): `run_pengunjung_10`, `batch_pengunjung_20`, `chain_pengunjung_*`, `batch_*_usaha`, `chain_usaha_variatif`, `test_live_usaha_clean`, `test_submit_trace`, `fix_usaha_template_validations`, `fix_validation_json_usaha`, `fetch_server_template_usaha`, `compare_val_vs_comp`, `find_missing_questions`. Ada juga skrip yang berhubungan dengan halaman CAPTCHA (`capture_captcha`, `*_captcha*`, `bypass_*`). Itu eksperimen sesi lalu; sebaiknya **tidak dibawa** ke IDE baru dan JSON sesi/PNG-nya dihapus.
- **19-25 Okt**: `apply_r18_dynamic_options`, `update_jenis_usaha`, `check_dep_usaha`, `verify_usaha_compiled`, `inspect_r11_local`, `update_c11`, `comprehensive_fix.js`, `read_pdf.js`, `perfect_indepth_usaha.js` (Indepth Usaha), `temp_reorder_roster.js`; dump `pdf_dump`, `xlsx_dump`, `full_docx_dump`.
- **1 Nov**: `finalize_sync.cjs`, `check_sync_progress.mjs`; README diperbarui (URL routing, auto-sync).

> Folder `tools/` ±400 file. Yang layak dipertahankan hanya `cli.js` + `core/` + skill. Sisanya arsip/one-off.

### 4.3 Studio web (`apps/web`, `apps/extension`)
Editor visual + live preview FasihForm engine, validation inspector, load assignment, compare dialog, sync dialog, proxy API (`apps/web/api/proxy.ts`, `proxy-sm.ts`, Vercel). Parameter URL: `templateId`, `assignmentId`, `token`, `view`, `preview`, `tab`, `dataKey`. Template ditemukan via localStorage, lalu `templates/<uuid>/`, lalu auto-sync server jika ada token. Riwayat percakapan terkait: Nov 3 (`pnpm dev` membuka "app selector" itu setelan Windows, bukan bug), Nov 6 (rencana metadata_options dari variabel & lookup memakai pola API di `FormPreview.tsx`). Perubahan uncommitted saat ini: `apps/extension/*`, `apps/web/*` (App, CompareDialog, FormPreview, LoadAssignmentDialog, PropertyEditor, SettingsDialog).

### 4.4 Terjemahan massal via SQL (`update-template/`)
Tiga pasang notebook: `translate-component-label`, `translate-component-option-label`, `translate-component-validation`.
- `extract_*.ipynb`: query `designer.component` / `designer.section` per `template_id` (contoh `0e7f804c-a8cf-4634-9a4f-958c6f2fa1b7`), filter yang belum bertanda `data-id`, tidak terhapus, lalu pecah jadi CSV per 20 record ke `output/`.
- Terjemahkan CSV lewat AI, simpan di `output-translated/`.
- `update_*.ipynb`: baca CSV terjemahan, `UPDATE` kolom `label` (component) atau `error_message` (`designer.validation`) berdasarkan `id`.
- Env: `DB_SERVER, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD, DB_TRUSTED_CONNECTION` (SQL Server, ODBC Driver 17). **Menulis langsung ke DB; selalu backup dulu dan coba di dev.**

## 5. Skill yang Dipakai / Dibuat

| Skill | Lokasi | Isi |
|---|---|---|
| `fasih-designer` | `template-tools/.agents/skills/fasih-designer/SKILL.md` | Seluruh poin bagian 1-3 di atas, kamus `ComponentType`, standar CSS & label, pola roster, protokol sync |
| `fasih-dummy-filler` | `template-tools/.agents/skills/fasih-dummy-filler/` (+`references/dom-mapping.md`, `scripts/filler.js`, `console-snippet.js`) | Otomasi isi data dummy CAPI/CAWI/Preview, struktur DOM `#dataKey`, diagnosis galat, submit bersih |
| `se2026-expert`, `kc-wilayah-reconciler`, `mssql`, `kysely`, dll. | `C:\Users\qadri\.gemini\config\skills\` | Skill global (SE2026 SQL, rekonsiliasi wilayah). Bukan edit template tapi dipakai di proyek sebelah |

Kamus tipe komponen (ringkas): Text 25, TextArea 30, Masking 24, InnerHtml 3, Variable 4, Radio 26, Select 27, Checkbox 29, MultiSelect 23, SingleCheck 16, Toggle 17, Number 28, Decimal 38, Currency 20, Date 11, Photo 32, Gps 33, Nested 2, NestedChild 5, Section 1, Group 10 (daftar lengkap ada di SKILL.md).

## 6. Pola Prompt AI yang Efektif
- "Pull dulu, baru ubah." Selalu sertakan PDF kuesioner + xlsx metadata/rule sebagai acuan.
- Minta skrip **generik per templateId** (bukan hardcode), lalu jalankan lewat `cli.js`.
- Perbaikan per `dataKey` dengan `comp`, jangan sync ratusan komponen sekaligus.
- Setelah tiap perubahan: compile, unduh develop file, lalu uji dengan dummy filler sampai tidak ada error.
- Setiap perubahan lokal punya backup di `backup/`; dasar rollback.

## 7. Checklist Migrasi ke IDE Lain
1. Pindahkan **folder proyek apa adanya** (`template-tools`, `update-template`) termasuk `.agents/skills/`. Banyak IDE (Cursor, Claude Code, Codex, Gemini CLI) membaca `AGENTS.md`, jadi salin ringkasan bagian 3 dan 4.1 ke `AGENTS.md` / `CLAUDE.md` / `.cursor/rules`.
2. Salin skill global yang relevan dari `C:\Users\qadri\.gemini\config\skills\` ke folder skill IDE baru.
3. **Jangan** salin `.env`, `captcha_session.json`, `bypass_session.json`, atau kredensial apa pun. Buat ulang `.env` dari token baru.
4. Commit atau stash perubahan `apps/` yang belum ter-commit sebelum pindah.
5. Opsional: pangkas `tools/` ke `cli.js` + `core/`, pindahkan sisanya ke `tools/archive/`.
6. Log percakapan Antigravity ada di `C:\Users\qadri\.gemini\antigravity\brain\<id>\.system_generated\logs\transcript.jsonl` bila perlu dicari lagi.

