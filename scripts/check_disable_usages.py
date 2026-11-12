import json

template_path = r"C:\Users\qadri\Projects\template-tools\templates\6397ceef-efc2-462a-9007-6998e341c308\template.json"
with open(template_path, 'r', encoding='utf-8') as f:
    data = json.load(f)

def find_disables(node, path=""):
    if isinstance(node, dict):
        if "disableInput" in node or "disabledInput" in node or "disabled" in node:
            print(f"{path}: disableInput={node.get('disableInput')}, disabledInput={node.get('disabledInput')}, disabled={node.get('disabled')}, dataKey={node.get('dataKey')}")
        for k, v in node.items():
            find_disables(v, f"{path}.{k}")
    elif isinstance(node, list):
        for i, item in enumerate(node):
            find_disables(item, f"{path}[{i}]")

find_disables(data)
