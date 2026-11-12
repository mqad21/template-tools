import json

template_path = r"C:\Users\qadri\Projects\template-tools\templates\6397ceef-efc2-462a-9007-6998e341c308\template.json"
with open(template_path, 'r', encoding='utf-8') as f:
    data = json.load(f)

def scan_props(node):
    props = set()
    if isinstance(node, dict):
        for k in node.keys():
            if "disable" in k.lower() or "preset" in k.lower() or "master" in k.lower():
                props.add(k)
        for v in node.values():
            props.update(scan_props(v))
    elif isinstance(node, list):
        for item in node:
            props.update(scan_props(item))
    return props

print("Matching property keys in template:", scan_props(data))
