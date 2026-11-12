import openpyxl

excel_path = r"C:\Users\qadri\Projects\template-tools\templates\6397ceef-efc2-462a-9007-6998e341c308\src\kuesioner_gbset.xlsx"
wb = openpyxl.load_workbook(excel_path, read_only=True)
sheet = wb['261029 GB.SET27-Gabung IRIO']

notes = []
for r in range(1, 400):
    row = [sheet.cell(r, c).value for c in range(35, 60)]
    for c_idx, val in enumerate(row, 35):
        if val is not None and str(val).strip():
            notes.append((r, c_idx, str(val).strip()))

print(f"Total notes in col 35-60 (first 400 rows): {len(notes)}")
for r, c, val in notes[:30]:
    print(f"Row {r:3d}, Col {c:2d}: {val[:80]}")
