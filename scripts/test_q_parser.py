import openpyxl
import re
import json

excel_path = r"C:\Users\qadri\Projects\template-tools\templates\6397ceef-efc2-462a-9007-6998e341c308\src\kuesioner_gbset.xlsx"
wb = openpyxl.load_workbook(excel_path, read_only=True, data_only=True)
sheet = wb['261029 GB.SET27-Gabung IRIO']

# Scan lines to see question number patterns
q_pattern = re.compile(r'^\s*(\d{3,4}[a-z]?|[a-z]\.|\d{1,2}\.)\s*$', re.IGNORECASE)
num_pattern = re.compile(r'^\s*(\d{3,4})\s*[\.\:\-]?\s*$', re.IGNORECASE)

records = []
current_block = "PREAMBLE"

for r_idx, row in enumerate(sheet.iter_rows(values_only=True), 1):
    non_empty = [(col_idx, str(val).strip()) for col_idx, val in enumerate(row) if val is not None and str(val).strip()]
    if not non_empty:
        continue
    
    # Check if block header
    first_col_val = non_empty[0][1]
    if any(first_col_val.upper().startswith(b) for b in ["BLOK ", "PENGANTAR", "TATA CARA"]):
        current_block = first_col_val.split("\n")[0]
        records.append({"row": r_idx, "type": "BLOCK", "text": current_block})
        continue
    
    # Check if contains question number
    q_num = None
    q_label = None
    q_col = None
    for c_idx, val in non_empty:
        # Check matching 101., 102., 201., etc.
        m = re.match(r'^(\d{3,4})\s*[\.\)]\s*(.*)$', val)
        if m:
            q_num = m.group(1)
            q_label = m.group(2)
            q_col = c_idx
            break
        elif re.match(r'^\d{3,4}$', val):
            q_num = val
            q_col = c_idx
            break
            
    if q_num:
        # get rest of text in row
        rest = [v for c, v in non_empty if c != q_col]
        records.append({
            "row": r_idx,
            "type": "QUESTION",
            "block": current_block,
            "q_num": q_num,
            "label": q_label or (rest[0] if rest else ""),
            "all_cells": non_empty
        })

print(f"Total question headers found with 3-4 digit regex: {len([r for r in records if r['type'] == 'QUESTION'])}")
for r in records[:40]:
    if r['type'] == 'BLOCK':
        print(f"\n=== {r['text']} (Row {r['row']}) ===")
    else:
        print(f"  R{r['row']} [{r['q_num']}] {r['label'][:60]}")
