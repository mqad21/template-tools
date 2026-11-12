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

json_sections = {sec.get("dataKey"): flatten_comps(sec.get("components", [])) for sec in sections}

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

def inspect_blocks(names_ranges):
    for b_name, sec_key, r_start, r_end in names_ranges:
        print(f"\n==========================================")
        print(f"AUDIT {b_name} ({sec_key}) - Rows {r_start}-{r_end}")
        b_rows = [r for r in all_rows if r_start <= r[0] <= r_end]
        
        # print questions detected
        found_questions = []
        for r_idx, cells in b_rows:
            row_str = " | ".join([f"{c}:{v}" for c, v in cells])
            for c, v in cells:
                m = re.match(r'^(\d{3,4}[a-z]?)\s*[\.\)]?\s*$', v, re.IGNORECASE)
                if m:
                    found_questions.append((r_idx, m.group(1), row_str[:120]))
                    break
        
        comps = json_sections.get(sec_key, [])
        print(f"Excel questions found ({len(found_questions)}):")
        for r, qn, txt in found_questions:
            print(f"  R{r} [{qn}]: {txt}")
            
        print(f"JSON Comps ({len(comps)}):")
        for c in comps[:15]:
            k = c.get("dataKey")
            lbl = clean_html(c.get("label", ""))[:50]
            print(f"  - {k} ({c.get('type')}): {lbl}")
        if len(comps) > 15:
            print(f"  ... and {len(comps) - 15} more comps")

inspect_blocks([
    ("BLOK VI", "sec_neraca_keuangan", 1234, 1320),
    ("BLOK VII", "sec_tenaga_kerja", 1321, 1444),
    ("BLOK VIII", "sec_digitalisasi", 1445, 1656),
    ("BLOK IX", "sec_inovasi_pengembangan", 1657, 2033),
    ("BLOK X", "sec_ekonomi_lingkungan", 2034, 2161),
    ("BLOK XI", "sec_catatan_lapangan", 2162, 2191),
    ("BLOK XII", "sec_keterangan_petugas_responden", 2192, 2250)
])
