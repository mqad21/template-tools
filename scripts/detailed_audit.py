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

# Map json section index to its details
json_sections = []
for idx, sec in enumerate(sections):
    sec_key = sec.get("dataKey")
    sec_label = sec.get("label", "")
    comps = flatten_comps(sec.get("components", []))
    json_sections.append({
        "index": idx,
        "dataKey": sec_key,
        "label": sec_label,
        "components": comps
    })

wb = openpyxl.load_workbook(excel_path, read_only=True, data_only=True)
sheet = wb['261029 GB.SET27-Gabung IRIO']

excel_rows = []
for r_idx, row in enumerate(sheet.iter_rows(values_only=True), 1):
    non_empty = [(col_idx, str(val).strip()) for col_idx, val in enumerate(row) if val is not None and str(val).strip()]
    if non_empty:
        excel_rows.append((r_idx, non_empty))

print(f"Total non-empty Excel rows: {len(excel_rows)}")

# Slice Excel rows by Block
block_ranges = [
    ("BLOK I", 41, 103),
    ("BLOK II", 104, 243),
    ("BLOK III", 244, 412),
    ("BLOK IV", 413, 686),
    ("BLOK V", 687, 1233),
    ("BLOK VI", 1234, 1320),
    ("BLOK VII", 1321, 1444),
    ("BLOK VIII", 1445, 1656),
    ("BLOK IX", 1657, 2033),
    ("BLOK X", 2034, 2161),
    ("BLOK XI", 2162, 2191),
    ("BLOK XII", 2192, 2250)
]

# Quick print of count of rows per block
for b_name, start_r, end_r in block_ranges:
    b_rows = [r for r, cells in excel_rows if start_r <= r <= end_r]
    print(f"{b_name} (rows {start_r}-{end_r}): {len(b_rows)} non-empty rows")
