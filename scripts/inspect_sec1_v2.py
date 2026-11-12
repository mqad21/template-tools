import json

template_path = r"C:\Users\qadri\Projects\template-tools\templates\6397ceef-efc2-462a-9007-6998e341c308\template.json"
with open(template_path, 'r', encoding='utf-8') as f:
    data = json.load(f)

sec1 = data['components'][0][1] # sec_pengenalan_tempat
print("Section 1:", sec1.get("dataKey"), sec1.get("label"))

def flatten_components(grid):
    flat = []
    if not isinstance(grid, list):
        return flat
    for item in grid:
        if isinstance(item, list):
            flat.extend(flatten_components(item))
        elif isinstance(item, dict):
            flat.append(item)
            if "components" in item and item["components"]:
                flat.extend(flatten_components(item["components"]))
    return flat

flat_sec1 = flatten_components(sec1.get("components", []))
print(f"Total components in sec1: {len(flat_sec1)}")

for c in flat_sec1:
    c_type = c.get("type")
    key = c.get("dataKey")
    label = str(c.get("label", ""))[:60].replace("\n", " ")
    enable = c.get("enable")
    val = c.get("validations") or c.get("validation")
    extra = []
    if enable:
        extra.append(f"enable={enable}")
    if val:
        extra.append(f"val={len(val) if isinstance(val, list) else val}")
    extra_str = f" [{' ; '.join(extra)}]" if extra else ""
    print(f"- [{c_type}] {key}: {label}{extra_str}")
