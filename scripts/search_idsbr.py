import json

template_path = r"C:\Users\qadri\Projects\template-tools\templates\6397ceef-efc2-462a-9007-6998e341c308\template.json"
with open(template_path, 'r', encoding='utf-8') as f:
    data = json.load(f)

def search_keys(node, path=""):
    if isinstance(node, dict):
        for k, v in node.items():
            if k == "dataKey" and ("idsbr" in str(v).lower() or "prelist" in str(v).lower()):
                print(f"Found at {path}: dataKey = {v}, label = {node.get('label', '')[:40]}")
            search_keys(v, f"{path}.{k}")
    elif isinstance(node, list):
        for i, item in enumerate(node):
            search_keys(item, f"{path}[{i}]")

search_keys(data)
