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

print("=== AUDIT BLOK II ===")
b2_rows = [r for r in all_rows if 104 <= r[0] <= 243]
b2_json_comps = json_sections.get("sec_karakteristik_umum_usaha", [])

for r_idx, cells in b2_rows:
    row_text = " | ".join([f"{c}:{v}" for c, v in cells])
    # print question headers and options
    if any(k in row_text.lower() for k in ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "lanjut", "khusus"]):
        print(f"R{r_idx}: {row_text[:140]}")

print("\nJSON Comps in sec_karakteristik_umum_usaha:")
for c in b2_json_comps:
    c_type = c.get("type")
    k = c.get("dataKey")
    lbl = clean_html(c.get("label", ""))[:60]
    en = c.get("enable")
    val = c.get("validations") or c.get("validation")
    print(f"  {k} ({c_type}): {lbl} | en:{bool(en)} | val:{bool(val)}")
