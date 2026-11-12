import openpyxl

excel_path = r"C:\Users\qadri\Projects\template-tools\templates\6397ceef-efc2-462a-9007-6998e341c308\src\kuesioner_gbset.xlsx"
wb = openpyxl.load_workbook(excel_path, read_only=True)
sheet = wb['261029 GB.SET27-Gabung IRIO']

for r_idx in range(41, 105):
    row = [sheet.cell(r_idx, c).value for c in range(1, 50)]
    non_empty = [(c, str(v).strip()) for c, v in enumerate(row, 1) if v is not None and str(v).strip()]
    if non_empty:
        print(f"R{r_idx}: " + " | ".join([f"c{c}:{v}" for c, v in non_empty[:8]]))
