import openpyxl

excel_path = r"C:\Users\qadri\Projects\template-tools\templates\6397ceef-efc2-462a-9007-6998e341c308\src\kuesioner_gbset.xlsx"
wb = openpyxl.load_workbook(excel_path, read_only=True)
sheet = wb['261029 GB.SET27-Gabung IRIO']

# Let's inspect column headers or what appears in row 1-5 and column 30-50 across various rows
for r in [1, 2, 3, 4, 5, 41, 42, 43, 60, 84, 86, 104, 105, 106, 110, 120, 150, 200, 244, 250]:
    row = [sheet.cell(r, c).value for c in range(1, 55)]
    items = [(c, str(v).strip()) for c, v in enumerate(row, 1) if v is not None and str(v).strip()]
    if items:
        print(f"Row {r:3d}: " + " | ".join([f"c{c}:{v[:40]}" for c, v in items[:8]]))
