import json

template_path = r"C:\Users\qadri\Projects\template-tools\templates\6397ceef-efc2-462a-9007-6998e341c308\template.json"

with open(template_path, 'r', encoding='utf-8') as f:
    data = json.load(f)

comps = data.get("components", [])
print(f"type of comps: {type(comps)}, len: {len(comps)}")
if isinstance(comps, list) and len(comps) > 0:
    first = comps[0]
    print(f"type of first: {type(first)}, len if list: {len(first) if isinstance(first, list) else 'not list'}")
    if isinstance(first, list):
        for i, item in enumerate(first):
            print(f"  [{i}] type: {item.get('type')}, key: {item.get('dataKey')}, label: {str(item.get('label'))[:50]}")
