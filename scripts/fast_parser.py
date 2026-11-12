import openpyxl
import json
import re

excel_path = r"C:\Users\qadri\Projects\template-tools\templates\6397ceef-efc2-462a-9007-6998e341c308\src\kuesioner_gbset.xlsx"
template_path = r"C:\Users\qadri\Projects\template-tools\templates\6397ceef-efc2-462a-9007-6998e341c308\template.json"

print("1. Loading template.json...")
with open(template_path, 'r', encoding='utf-8') as f:
    tpl_data = json.load(f)

# Collect all components from template.json
# Structure: tpl_data['components'][0] is list of section dicts
sections = tpl_data.get('components', [[]])[0]
print(f"Loaded {len(sections)} sections from template.json")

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

json_sections_map = {}
all_json_comps = {}

for sec in sections:
    sec_key = sec.get("dataKey")
    sec_label = sec.get("label", "")
    comps = flatten_comps(sec.get("components", []))
    json_sections_map[sec_key] = {
        "title": sec_label,
        "dataKey": sec_key,
        "components": comps
    }
    for c in comps:
        k = c.get("dataKey")
        if k:
            all_json_comps[k] = {
                "section": sec_key,
                "dataKey": k,
                "label": c.get("label", ""),
                "type": c.get("type"),
                "enable": c.get("enable"),
                "validations": c.get("validations") or c.get("validation"),
                "options": c.get("options")
            }

print(f"Total components in template.json: {len(all_json_comps)}")

print("2. Loading Excel Sheet 1 via iter_rows...")
wb = openpyxl.load_workbook(excel_path, read_only=True, data_only=True)
sheet = wb['261029 GB.SET27-Gabung IRIO']

excel_rows = []
for r_idx, row in enumerate(sheet.iter_rows(values_only=True), 1):
    non_empty = [(col_idx, val) for col_idx, val in enumerate(row) if val is not None and str(val).strip()]
    if non_empty:
        excel_rows.append((r_idx, non_empty))

print(f"Total non-empty rows in Excel Sheet 1: {len(excel_rows)}")

# Output summary to JSON for comprehensive analysis
with open("D:/shared/template-tools/scripts/parsed_summary.json", "w", encoding="utf-8") as out_f:
    json.dump({
        "json_sections": {k: {"title": v["title"], "count": len(v["components"])} for k, v in json_sections_map.items()},
        "total_json_comps": len(all_json_comps),
        "total_excel_rows": len(excel_rows)
    }, out_f, indent=2)

print("Parsed summary written successfully.")
