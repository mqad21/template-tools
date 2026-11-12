import json
import os

template_path = r"C:\Users\qadri\Projects\template-tools\templates\6397ceef-efc2-462a-9007-6998e341c308\template.json"

with open(template_path, 'r', encoding='utf-8') as f:
    data = json.load(f)

print("Template Title:", data.get("title") or data.get("name") or data.get("description"))
print("Template Keys:", list(data.keys()))

sections = data.get("sections", [])
print(f"Total sections: {len(sections)}")

for i, sec in enumerate(sections):
    sec_title = sec.get("title") or sec.get("label") or sec.get("name")
    sec_key = sec.get("dataKey")
    components = sec.get("components", []) or sec.get("questions", [])
    print(f"[{i}] Section: {sec_key} | {sec_title} | Components: {len(components)}")
