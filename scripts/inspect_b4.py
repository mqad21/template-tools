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

print("=== DETAILED BLOK IV ===")
b4_rows = [r for r in all_rows if 413 <= r[0] <= 686]
for r_idx, cells in b4_rows:
    row_str = " | ".join([f"{c}:{v}" for c, v in cells])
    # check for question markers 401, 402, 403, 404, 405, 406, 407, 408
    for c, v in cells:
        m = re.match(r'^(4\d{2}[a-z]?)\s*[\.\)]?\s*$', v, re.IGNORECASE)
        if m:
            print(f"R{r_idx} [{m.group(1)}]: {row_str[:120]}")

print("\nJSON Comps in sec_beban_pengeluaran_keuangan:")
comps = json_sections.get("sec_beban_pengeluaran_keuangan", [])
for c in comps:
    k = c.get("dataKey")
    lbl = clean_html(c.get("label", ""))[:60]
    t = c.get("type")
    # print sample of key comps
    if any(p in k for p in ["401", "402", "403", "404", "405", "406", "407", "total", "beban", "biaya"]):
        print(f"  {k} ({t}): {lbl}")
print(f"Total comps in BLOK IV JSON: {len(comps)}")
