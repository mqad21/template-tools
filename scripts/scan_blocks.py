import openpyxl
import re

excel_path = r"C:\Users\qadri\Projects\template-tools\templates\6397ceef-efc2-462a-9007-6998e341c308\src\kuesioner_gbset.xlsx"
wb = openpyxl.load_workbook(excel_path, read_only=True)
sheet = wb['261029 GB.SET27-Gabung IRIO']

blocks = []
questions = []

curr_block = None

for r_idx, row in enumerate(sheet.iter_rows(values_only=True), 1):
    # join text
    non_empty = [(col_idx, str(val).strip()) for col_idx, val in enumerate(row) if val is not None and str(val).strip()]
    if not non_empty:
        continue
    
    line_str = " | ".join([f"{c}:{v}" for c, v in non_empty])
    
    # Check for block
    for c, v in non_empty:
        if v.upper().startswith("BLOK ") or "PENGENALAN TEMPAT" in v.upper() or "KARAKTERISTIK" in v.upper():
            if any(term in v.upper() for term in ["BLOK I", "BLOK II", "BLOK III", "BLOK IV", "BLOK V", "BLOK VI", "BLOK VII", "BLOK VIII", "BLOK IX", "BLOK X", "BLOK XI", "BLOK XII", "BLOK XIII", "BLOK XIV", "BLOK KUNJUNGAN", "PENGANTAR", "TATA CARA"]):
                blocks.append((r_idx, v, line_str))
                curr_block = v
                break

print(f"Total blocks found: {len(blocks)}")
for r, b, _ in blocks:
    print(f"Row {r}: {b}")
