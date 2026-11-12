import json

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

total = 0
has_enable = 0
has_val = 0
has_required = 0

for sec in sections:
    comps = flatten_comps(sec.get("components", []))
    for c in comps:
        total += 1
        if c.get("enable"):
            has_enable += 1
        if c.get("validations") or c.get("validation"):
            has_val += 1
        if c.get("required"):
            has_required += 1

print(f"Total comps in template: {total}")
print(f"Has enable expression: {has_enable}")
print(f"Has validations: {has_val}")
print(f"Has required: {has_required}")
