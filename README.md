# FASIH Form Studio (Template Tools)

Aplikasi studio dan editor visual untuk perancangan, simulasi (*live preview*), inspeksi aturan validasi, dan debugging kuesioner **FASIH Form Engine (BPS)**.

---

## 🚀 Memulai (Quick Start)

### Prasyarat
- Node.js (v18+)
- `pnpm` (disarankan) atau `npm`

### Instalasi & Menjalankan Dev Server

```bash
# Instal dependensi monorepo
pnpm install

# Jalankan web studio (default port 80 / localhost)
pnpm dev

# Atau build bundle produksi
pnpm build
```

Akses web studio melalui browser: `http://localhost/` atau `http://ff-studio.local/`.

---

## 🌐 Navigasi URL & Parameter (URL Routing)

Aplikasi mendukung parameter URL fleksibel baik melalui **Path**, **Hash**, maupun **Query String**. Anda dapat membagikan link langsung (*deep link*) ke template atau assignment tertentu.

### 1. Akses Template Langsung via Path (`/<uuid>`)

Buka langsung template tertentu dengan memasukkan UUID template di URL:

```
http://localhost/{template-uuid}
```

**Contoh:**
- `http://localhost/02253659-12a6-4889-b66a-ac4e9c218d4d`
- `http://localhost/ca1eaacf-e770-40ea-97ed-c92f46b42af1/`
- `http://localhost/template/02253659-12a6-4889-b66a-ac4e9c218d4d`
- `http://localhost/t/02253659-12a6-4889-b66a-ac4e9c218d4d`

> **Catatan:** Ketika berganti template melalui UI (*Template Switcher*), URL di address bar browser otomatis diperbarui ke `/{uuid}` via History API tanpa me-reload halaman. Tombol **Back** dan **Forward** browser juga dapat digunakan untuk berpindah antar riwayat template.

---

### 2. Akses Template via Hash Route (`#/<uuid>`)

Berguna untuk mode Chrome Extension atau static hosting:

- `http://localhost/#/02253659-12a6-4889-b66a-ac4e9c218d4d`
- `http://localhost/#02253659-12a6-4889-b66a-ac4e9c218d4d`
- `http://localhost/#/template/02253659-12a6-4889-b66a-ac4e9c218d4d`

---

### 3. Daftar Parameter Query (`?param=...`)

Anda dapat menggabungkan parameter query dengan path `/uuid` maupun di root URL:

| Parameter | Alias | Deskripsi & Nilai yang Didukung | Contoh |
| :--- | :--- | :--- | :--- |
| `templateId` | `id`, `template`, `uuid` | UUID template yang ingin dibuka | `?templateId=02253659-12a6-4889-b66a-ac4e9c218d4d` |
| `assignmentId` | `assignment` | ID penugasan/sample data yang ingin otomatis dimuat | `?assignmentId=h7tezr` |
| `token` | `bearer`, `bearerToken` | Bearer Token FASIH untuk sinkronisasi server | `?token=eyJhbGci...` |
| `view` | `mode` | Mode tampilan studio: `preview`, `split`, atau `builder` (alias: `canvas`) | `?view=builder` atau `?view=split` |
| `preview` | `previewMode` | Ukuran viewport form preview: `mobile` atau `desktop` | `?preview=desktop` |
| `tab` | `sidebar` | Tab sidebar aktif: `template`, `validation`, `components`, `presets`, `responses`, `principals`, `assignment` | `?tab=validation` |
| `dataKey` | `key`, `component` | Langsung menyeleksi rincian/komponen pertanyaan tertentu | `?dataKey=r301` |

---

### 4. Contoh Kombinasi URL

- **Buka Template Langsung di Tampilan Builder:**
  ```
  http://localhost/02253659-12a6-4889-b66a-ac4e9c218d4d?view=builder
  ```

- **Buka Template dengan Mode Split dan Viewport Desktop:**
  ```
  http://localhost/ca1eaacf-e770-40ea-97ed-c92f46b42af1?view=split&preview=desktop
  ```

- **Buka Template Bersama Data Penugasan (Assignment):**
  ```
  http://localhost/02253659-12a6-4889-b66a-ac4e9c218d4d?assignmentId=h7tezr
  ```

- **Buka Template Langsung ke Tab Validasi dan Fokus ke Rincian Tertentu:**
  ```
  http://localhost/02253659-12a6-4889-b66a-ac4e9c218d4d?tab=validation&dataKey=r301
  ```

---

## 🔍 Cara Kerja Pencarian & Pemuatan Template

Ketika Anda mengakses sebuah UUID template melalui URL:

1. **LocalStorage Browser**: Aplikasi memeriksa apakah data template (`template.json` dan `validation.json`) sudah tersimpan di cache lokal browser.
2. **Workspace Lokal (`templates/<uuid>/`)**: Jika belum ada di browser, Vite Dev Server otomatis mencari file template di direktori `templates/{uuid}/` pada workspace proyek. Jika ditemukan, data otomatis dimuat dan disimpan ke cache browser.
3. **Auto-Discovery**: Saat aplikasi dibuka, folder template yang ada di direktori `templates/` otomatis didaftarkan ke dropdown *Local Templates*.
4. **Auto-Sync Server FASIH**: Jika template tidak ditemukan di lokal dan Anda memiliki Bearer Token aktif (baik dari Settings maupun parameter `?token=`), aplikasi otomatis mengambil draft template atau versi rilis terbaru dari server FASIH BPS.

---

## 📁 Struktur Monorepo

- `apps/web/`: Frontend studio berbasis React 19, Vite, Tailwind CSS v4, Monaco Editor, dan Zustand.
- `apps/extension/`: Chrome Extension FASIH Form Studio untuk integrasi langsung di portal FASIH.
- `packages/shared/`: Tipe data bersama, skema komponen, dan utilitas form engine.
- `templates/`: Koleksi template kuesioner lokal (`template.json`, `validation.json`, metadata).
- `tools/`: Kumpulan skrip pengujian, normalisasi, dan automasi kuesioner.
