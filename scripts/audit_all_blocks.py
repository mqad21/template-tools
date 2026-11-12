import openpyxl
import json
import re

excel_path = r"C:\Users\qadri\Projects\template-tools\templates\6397ceef-efc2-462a-9007-6998e341c308\src\kuesioner_gbset.xlsx"
template_path = r"C:\Users\qadri\Projects\template-tools\templates\6397ceef-efc2-462a-9007-6998e341c308\template.json"

with open(template_path, 'r', encoding='utf-8') as f:
    tpl_data = json.load(f)

sections = tpl_data.get('components', [[]])[0]

def flatten_comps(items):
    out = []
    if not isinstance(items, list):
        return out
    for it in items:
        if isinstance(it, list):
            out.extend(flatten_comps(it))
        elif isinstance(it, dict):
            out.append(it)
            if "components" in it and it["components"]:
                out.extend(flatten_comps(it["components"]))
    return out

json_sections = {}
for sec in sections:
    sec_key = sec.get("dataKey")
    comps = flatten_comps(sec.get("components", []))
    json_sections[sec_key] = {
        "title": sec.get("label", ""),
        "comps": comps
    }

wb = openpyxl.load_workbook(excel_path, read_only=True, data_only=True)
sheet = wb['261029 GB.SET27-Gabung IRIO']

all_rows = []
for r_idx, row in enumerate(sheet.iter_rows(values_only=True), 1):
    non_empty = [(col_idx, str(val).strip()) for col_idx, val in enumerate(row) if val is not None and str(val).strip()]
    if non_empty:
        all_rows.append((r_idx, non_empty))

def clean_html(text):
    if not text:
        return ""
    return re.sub(r'<[^>]+>', ' ', text).strip()

# Block definitions with their rows and corresponding JSON section key
blocks_config = [
    ("BLOK I", "sec_pengenalan_tempat", 41, 103),
    ("BLOK II", "sec_karakteristik_umum_usaha", 104, 243),
    ("BLOK III", "sec_karakteristik_khusus_usaha", 244, 412),
    ("BLOK IV", "sec_beban_pengeluaran_keuangan", 413, 686),
    ("BLOK V", "sec_pendapatan_keuangan", 687, 1233),
    ("BLOK VI", "sec_neraca_keuangan", 1234, 1320),
    ("BLOK VII", "sec_tenaga_kerja", 1321, 1444),
    ("BLOK VIII", "sec_digitalisasi", 1445, 1656),
    ("BLOK IX", "sec_inovasi_pengembangan", 1657, 2033),
    ("BLOK X", "sec_ekonomi_lingkungan", 2034, 2161),
    ("BLOK XI", "sec_catatan_lapangan", 2162, 2191),
    ("BLOK XII", "sec_keterangan_petugas_responden", 2192, 2250),
]

audit_results = {}

for b_name, sec_key, start_r, end_r in blocks_config:
    b_rows = [r for r in all_rows if start_r <= r[0] <= end_r]
    j_comps = json_sections.get(sec_key, {}).get("comps", [])
    
    # Extract questions from Excel
    excel_questions = []
    current_q = None
    
    for r_idx, cells in b_rows:
        row_str = " | ".join([f"{c}:{v}" for c, v in cells])
        
        # Check routing / instructions / skip notes
        has_skip = any(kw in row_str.lower() for kw in ["lanjut ke", "→ lanjut", "jika ", "hanya untuk", "diisi jika"])
        has_rule = any(kw in row_str.lower() for kw in ["harus sama", "rincian", "jumlah dari", "penjumlahan", "total", "="])
        
        # Detect question number
        detected_num = None
        for c, v in cells:
            m = re.match(r'^(\d{3,4}[a-z]?|[a-z]\.|\d{1,2}\.)\s*$', v, re.IGNORECASE)
            if m:
                detected_num = v
                break
            m2 = re.match(r'^(\d{3,4})\s*[\.\)]\s*(.*)$', v)
            if m2:
                detected_num = m2.group(1)
                break
                
        excel_questions.append({
            "row": r_idx,
            "detected_num": detected_num,
            "text": row_str,
            "has_skip": has_skip,
            "has_rule": has_rule,
            "cells": cells
        })
    
    # Analyze JSON components
    comps_summary = []
    for c in j_comps:
        comps_summary.append({
            "dataKey": c.get("dataKey"),
            "type": c.get("type"),
            "label": clean_html(c.get("label", ""))[:80],
            "enable": c.get("enable"),
            "validations": c.get("validations") or c.get("validation")
        })
        
    audit_results[b_name] = {
        "section_key": sec_key,
        "section_title": json_sections.get(sec_key, {}).get("title"),
        "excel_row_count": len(b_rows),
        "json_comp_count": len(j_comps),
        "excel_questions": excel_questions,
        "json_comps": comps_summary
    }

# Save raw audit structure
with open("D:/shared/template-tools/scripts/audit_structure.json", "w", encoding="utf-8") as f:
    json.dump({b: {
        "section_key": d["section_key"],
        "excel_rows": d["excel_row_count"],
        "json_comps": d["json_comp_count"]
    } for b, d in audit_results.items()}, f, indent=2)

print("Audit structure built successfully:")
for b, d in audit_results.items():
    print(f"- {b} ({d['section_key']}): Excel rows: {d['excel_row_count']} | JSON comps: {d['json_comp_count']}")
