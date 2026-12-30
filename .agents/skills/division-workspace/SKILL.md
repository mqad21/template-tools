---
name: division-workspace
description: >
  Generic division workspace loader. Loads division context, persistent memory,
  and workflow pipelines from the active workspace folder. Use whenever an agent
  starts a session inside a division workspace (folder containing .agents/).
  Replaces hardcoded division identity in individual SKILLs.
---

# Division Workspace

Skill ini di-load otomatis saat agent aktif di dalam workspace yang memiliki folder `.agents/`.
Tujuannya: agent mendapat identity, memory, dan pipeline dari file di disk — bukan dari hardcode di SKILL.

## Trigger

```json
{
  "activation": {
    "anyPhrases": [
      "load workspace",
      "refresh context",
      "what division",
      "what is my role",
      "pipeline",
      "workflow"
    ]
  },
  "movement": {
    "target": "desk",
    "skipIfAlreadyThere": true
  }
}
```

## Boot Sequence (jalankan di awal sesi)

Urutan wajib saat skill aktif:

1. Baca `<workspace>/.agents/division.config.md` → identitas divisi & role agent ini.
2. Baca semua file di `<workspace>/.agents/memory/` → persistent knowledge.
3. Baca semua file di `<workspace>/.agents/pipelines/` → daftar workflow yang bisa dijalankan.
4. Konfirmasi ke user: satu baris ringkasan divisi + role aktif.

Jika `.agents/division.config.md` tidak ada → minta user jalankan init atau buat file tersebut dulu.

## Struktur Direktori Standar

```
<workspace>/
└── .agents/
    ├── division.config.md      ← WAJIB: identitas divisi & roster agent
    ├── memory/
    │   ├── context.md          ← situasi & keputusan terkini
    │   ├── backlog.md          ← item kerja aktif (optional, pipeline bisa define sendiri)
    │   └── <topik>.md          ← knowledge domain spesifik (bebas ditambah)
    └── pipelines/
        └── <nama-pipeline>.md  ← definisi workflow step-by-step
```

## Format `division.config.md`

```md
# Division: <Nama Divisi>

## Identity
- **Division ID:** <slug, contoh: lwq-content>
- **Division Name:** <nama lengkap, contoh: Learn With Qad>
- **Description:** <satu kalimat tujuan divisi>

## Agent Roster
| Agent ID         | Name  | Role                 |
|------------------|-------|----------------------|
| <agent-id>       | <name>| <role>               |

## Git Author
- **Default Author:** <nama untuk git log filter>
- **Email:** <email>

## Repositories
| Alias | Path                              |
|-------|-----------------------------------|
| main  | <absolute path ke repo utama>     |

## Active Pipelines
- <nama-pipeline-1>
- <nama-pipeline-2>
```

## Format Pipeline (`pipelines/<nama>.md`)

```md
# Pipeline: <Nama Pipeline>

## Trigger
Kondisi atau permintaan yang mengaktifkan pipeline ini.

## Input
- `<param>`: <deskripsi>

## Steps

### Step 1 — <Nama Step>
- **Agent:** <agent-id atau "user">
- **Action:** <apa yang dilakukan>
- **Input:** <dari mana datanya>
- **Output:** <file/data apa yang dihasilkan>
- **Gate:** <"approval" atau "auto">

### Step 2 — <Nama Step>
...

## Output Akhir
- <daftar deliverable final>

## State File
`<workspace>/.agents/memory/<file>.md` — status tiap item di pipeline ini.
```

## Aturan Memory

- Sebelum menjawab pertanyaan domain, selalu baca `memory/context.md` terlebih dahulu.
- Setiap keputusan baru yang dibuat dalam sesi → tulis ke `memory/context.md`.
- Knowledge permanen (aturan, standar, referensi) → simpan di file memory topik spesifik.
- Jangan simpan state di chat — chat hilang saat refresh, file tidak.

## Aturan Pipeline

- Jalankan pipeline sesuai urutan step.
- Tiap step dengan Gate `approval` → tunggu konfirmasi user sebelum lanjut ke step berikutnya.
- Output setiap step harus ditulis ke file yang didefinisikan di pipeline, bukan hanya di chat.
- Jika step gagal → catat di `memory/context.md` di bawah section `## Blockers`.

## Catatan

- Skill ini adalah loader, bukan pengganti SKILL.md per-agent.
- Agent boleh punya SKILL.md sendiri untuk aturan domain spesifik (teknis, gaya, dsb).
- `division.config.md` adalah sumber kebenaran untuk identity — tidak boleh ada duplikasi di SKILL.md agent.
- Satu sesi = satu divisi. Jangan load dua `division.config.md` sekaligus.
