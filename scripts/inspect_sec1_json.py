import json

template_path = r"C:\Users\qadri\Projects\template-tools\templates\6397ceef-efc2-462a-9007-6998e341c308\template.json"
with open(template_path, 'r', encoding='utf-8') as f:
    data = json.load(f)

sec1 = data['components'][0][1] # sec_pengenalan_tempat
print("Section 1:", sec1.get("dataKey"), sec1.get("label"))

def dump_comps(comps, depth=0):
    for c in comps:
        prefix = "  " * depth
        c_type = c.get("type")
        key = c.get("dataKey")
        label = str(c.get("label", ""))[:60].replace("\n", " ")
        enable = c.get("enable")
        val = c.get("validations") or c.get("validation")
        sub = c.get("components", [])
        extra = []
        if enable:
            extra.append(f"enable={enable}")
        if val:
            extra.append(f"val={val}")
        extra_str = f" [{' ; '.join(extra)}]" if extra else ""
        print(f"{prefix}- [{c_type}] {key}: {label}{extra_str}")
        if sub:
            dump_comps(sub, depth + 1)

dump_comps(sec1.get("components", []))
