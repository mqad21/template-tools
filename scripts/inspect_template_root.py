import json

template_path = r"C:\Users\qadri\Projects\template-tools\templates\6397ceef-efc2-462a-9007-6998e341c308\template.json"

with open(template_path, 'r', encoding='utf-8') as f:
    data = json.load(f)

comps = data.get("components", [])
print(f"Root components count: {len(comps)}")

for i, comp in enumerate(comps):
    c_type = comp.get("type")
    c_key = comp.get("dataKey")
    c_label = comp.get("label", "")
    children = comp.get("components", [])
    print(f"[{i}] Type {c_type}: {c_key} | Label: {c_label[:60]} | Children: {len(children)}")
