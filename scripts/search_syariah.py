import openpyxl

excel_path = r"C:\Users\qadri\Projects\template-tools\templates\6397ceef-efc2-462a-9007-6998e341c308\src\kuesioner_gbset.xlsx"
wb = openpyxl.load_workbook(excel_path, read_only=True)
sheet = wb['261029 GB.SET27-Gabung IRIO']

found = []
for r_idx, row in enumerate(sheet.iter_rows(values_only=True), 1):
    for c_idx, val in enumerate(row):
        if val and "syariah" in str(val).lower():
            found.append((r_idx, c_idx, str(val).strip()))

print(f"Total 'syariah' occurrences: {len(found)}")
for r, c, val in found[:20]:
    print(f"Row {r}, Col {c}: {val[:100]}")
