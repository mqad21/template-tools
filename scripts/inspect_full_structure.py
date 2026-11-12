import json
import openpyxl
import re
from bs4 import BeautifulSoup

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

json_sections = []
for sec in sections:
    sec_key = sec.get("dataKey")
    sec_label = sec.get("label", "")
    comps = flatten_comps(sec.get("components", []))
    json_sections.append({
        "dataKey": sec_key,
        "label": sec_label,
        "components": comps
    })

print(f"Loaded {len(json_sections)} sections from template.json")
for s in json_sections:
    print(f"  {s['dataKey']}: {s['label']} ({len(s['components'])} comps)")
