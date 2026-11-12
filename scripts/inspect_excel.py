import openpyxl

excel_path = r"C:\Users\qadri\Projects\template-tools\templates\6397ceef-efc2-462a-9007-6998e341c308\src\kuesioner_gbset.xlsx"

wb = openpyxl.load_workbook(excel_path, read_only=True)
sheet_names = wb.sheetnames
print("Sheet names:", sheet_names)

sheet1 = wb[sheet_names[0]]
print("Sheet 1 name:", sheet_names[0])
print(f"Max row: {sheet1.max_row}, Max column: {sheet1.max_column}")

# Read first 50 rows of sheet 1
rows = []
for i, row in enumerate(sheet1.iter_rows(values_only=True), 1):
    non_empty = [f"c{col_idx}:{val}" for col_idx, val in enumerate(row) if val is not None]
    if non_empty:
        rows.append((i, " | ".join(non_empty[:10])))
    if len(rows) >= 50:
        break

for r_num, content in rows:
    print(f"R{r_num}: {content[:140]}")
