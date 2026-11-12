import json

template_path = r"C:\Users\qadri\Projects\template-tools\templates\6397ceef-efc2-462a-9007-6998e341c308\template.json"
with open(template_path, 'r', encoding='utf-8') as f:
    data = json.load(f)

sec1 = data['components'][0][1]

def find_comps(grid):
    flat = []
    if isinstance(grid, list):
        for item in grid:
            flat.extend(find_comps(item))
    elif isinstance(grid, dict):
        flat.append(grid)
        if "components" in grid and grid["components"]:
            flat.extend(find_comps(grid["components"]))
    return flat

comps = find_comps(sec1.get("components", []))

print("All components in Section 1 (sec_pengenalan_tempat):")
for i, c in enumerate(comps):
    k = c.get("dataKey")
    lbl = c.get("label", "")
    t = c.get("type")
    req = c.get("required")
    pm = c.get("presetMaster")
    dis = c.get("disabled") or c.get("disabledInput")
    print(f"[{i}] key: {k} | type: {t} | req: {req} | presetMaster: {pm} | disabled: {dis} | label: {lbl[:40]}")
