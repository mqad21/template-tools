# DESIGN.md — Fasih Form Studio (`apps/web`)

## Identity & Purpose
**Fasih Form Studio** adalah workbench penyunting instrumen survei FASIH (BPS). Antarmuka ini dirancang untuk operator dan perancang kuesioner yang bekerja berjam-jam memeriksa blok, `dataKey`, ekspresi logika, dan pratinjau formulir.

## Mode & Dials
- **Mode:** Operate (alat kerja padat informasi, scanability & kejelasan hierarki di atas dekorasi)
- **ENERGY:** 1 (tenang, presisi, tanpa efek *glow* atau gradient dekoratif)
- **RHYTHM:** 2 (komposisi terstruktur antara palet, kanvas, inspektor, dan pratinjau)
- **MOTION:** 1 (transisi fungsional singkat saja; tanpa animasi loop tak berujung)

## Color System (R-29)
- **Neutral Surface:** Warm paper-slate (`150 14% 98%` light / `170 22% 6%` dark) dengan garis batas tegas (`160 12% 88%` / `170 14% 17%`).
- **Primary Core:** Deep Survey Teal (`175 77% 26%` light / `173 65% 42%` dark), selaras dengan standar `.q-group-divider` kuesioner (`#0f766e`).
- **Semantic Accents:** Hanya untuk status nyata (Emerald = siap/tersinkron, Amber = belum disimpan, Red = galat).

## Typography & Scale (R-06, R-25)
- Teks kontrol dan label utama memakai ukuran `12px–14px` dengan kontras memenuhi WCAG AA.
- Hindari label mikro `<11px` dan hindari `uppercase tracking-widest` berulang pada label biasa.
- Font monospace hanya untuk `dataKey`, UUID, shortcut keyboard, dan kode/JSON.

## Elevation, Radius & Motion (R-10, R-11, R-12, R-19)
- **Radius:** Skala konsisten `--radius: 0.375rem` (`6px` kontrol, `8px` panel/kartu, `10px` dialog).
- **Elevation:** Panel terpasang datar dengan border `1px`; bayangan (`shadow-lg`) hanya untuk dialog/popover mengambang.
- **No Slop Rules:** Tanpa orb `blur-xl animate-pulse`, tanpa `animate-ping` permanen, tanpa gradient dekoratif, dan hormati `prefers-reduced-motion: reduce`.
