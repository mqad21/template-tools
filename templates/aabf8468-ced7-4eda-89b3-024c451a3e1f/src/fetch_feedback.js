/**
 * Fetch feedback from Google Sheets (CAWI SPKRT 2027) and save as CSV, JSON, and Markdown knowledge.
 * Usage: node templates/aabf8468-ced7-4eda-89b3-024c451a3e1f/src/fetch_feedback.js
 */
const fs = require('fs');
const path = require('path');

const SHEET_ID = '1EqqJ4x9FPNB4snZcmnREU_xXtZ7HAt7qA1y6FVp-AzA';
const GID = '0';
const SOURCE_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/edit?gid=${GID}#gid=${GID}`;
const EXPORT_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${GID}`;

const OUT_DIR = __dirname;

/**
 * Parse RFC 4180 CSV text into a 2D array of strings.
 */
function parseCSV(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(field);
        field = '';
      } else if (ch === '\r' && next === '\n') {
        row.push(field);
        rows.push(row);
        row = [];
        field = '';
        i++;
      } else if (ch === '\n' || ch === '\r') {
        row.push(field);
        rows.push(row);
        row = [];
        field = '';
      } else {
        field += ch;
      }
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows;
}

function toObjects(rows) {
  if (rows.length === 0) return [];
  const headers = rows[0].map((h) => h.trim());
  const records = [];

  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    if (r.every((cell) => !cell || !cell.trim())) continue;
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h || `col_${idx + 1}`] = (r[idx] ?? '').trim();
    });
    records.push(obj);
  }
  return { headers, records };
}

function toMarkdown(headers, records, fetchedAt) {
  const lines = [
    '# Knowledge Feedback: CAWI SPKRT 2027',
    '',
    `- **Template ID**: \`aabf8468-ced7-4eda-89b3-024c451a3e1f\``,
    `- **Source**: [CAWI SPKRT 2027 - Google Sheets](${SOURCE_URL})`,
    `- **Fetched At**: \`${fetchedAt}\``,
    `- **Total Items**: ${records.length}`,
    '',
    '---',
    '',
  ];

  records.forEach((rec, idx) => {
    const no = rec['No'] || String(idx + 1);
    const tanggal = rec['Tanggal'] || '-';
    const cawi = rec['CAWI'] || '(kosong)';
    const title = cawi.split('\n')[0].slice(0, 100);

    lines.push(`## #${no} — ${title}`);
    lines.push('');
    lines.push(`- **Tanggal**: ${tanggal}`);
    if (rec['Screenshot CAWI']) {
      lines.push(`- **Screenshot CAWI**: ${rec['Screenshot CAWI']}`);
    }
    if (rec['IPD']) {
      lines.push(`- **IPD**: ${rec['IPD']}`);
    }
    lines.push('');
    lines.push('**CAWI / Kondisi Saat Ini:**');
    lines.push('');
    lines.push(cawi);
    lines.push('');
    lines.push('**Usulan / Perbaikan / Pertanyaan:**');
    lines.push('');
    lines.push(rec['Usulan/Perbaikan/Pertanyaan'] || '(kosong)');
    lines.push('');
    lines.push('---');
    lines.push('');
  });

  return lines.join('\n');
}

async function main() {
  const res = await fetch(EXPORT_URL, { redirect: 'follow' });
  if (!res.ok) {
    throw new Error(`Failed to fetch Google Sheet: HTTP ${res.status} ${res.statusText}`);
  }
  const csvText = await res.text();
  const rows = parseCSV(csvText);
  const { headers, records } = toObjects(rows);
  const fetchedAt = new Date().toISOString();

  const csvPath = path.join(OUT_DIR, 'feedback_cawi_spkrt2027.csv');
  const jsonPath = path.join(OUT_DIR, 'feedback_cawi_spkrt2027.json');
  const mdPath = path.join(OUT_DIR, 'FEEDBACK_KNOWLEDGE.md');

  fs.writeFileSync(csvPath, csvText, 'utf8');
  fs.writeFileSync(
    jsonPath,
    JSON.stringify({ sourceUrl: SOURCE_URL, fetchedAt, headers, total: records.length, items: records }, null, 2),
    'utf8'
  );
  fs.writeFileSync(mdPath, toMarkdown(headers, records, fetchedAt), 'utf8');

  console.log(`Fetched ${records.length} feedback items.`);
  console.log(`Headers: ${headers.join(' | ')}`);
  console.log(`Saved:\n- ${csvPath}\n- ${jsonPath}\n- ${mdPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
