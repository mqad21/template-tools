import openpyxl
import json
import re

excel_path = r"C:\Users\qadri\Projects\template-tools\templates\6397ceef-efc2-462a-9007-6998e341c308\src\kuesioner_gbset.xlsx"
template_path = r"C:\Users\qadri\Projects\template-tools\templates\6397ceef-efc2-462a-9007-6998e341c308\template.json"

with open(template_path, 'r', encoding='utf-8') as f:
    tpl_data = json.load(f)

sections = tpl_data.get('components', [[]])[0]

def flatten_comps(items):
    out = []
    if not isinstance(items, list):
        return out
    for it in items:
        if isinstance(it, list):
            out.extend(flatten_comps(it))
        elif isinstance(it, dict):
            out.append(it)
            if "components" in it and it["components"]:
                out.extend(flatten_comps(it["components"]))
    return out

json_sections = {}
for sec in sections:
    sec_key = sec.get("dataKey")
    comps = flatten_comps(sec.get("components", []))
    json_sections[sec_key] = comps

wb = openpyxl.load_workbook(excel_path, read_only=True, data_only=True)
sheet = wb['261029 GB.SET27-Gabung IRIO']

all_rows = []
for r_idx, row in enumerate(sheet.iter_rows(values_only=True), 1):
    non_empty = [(col_idx, str(val).strip()) for col_idx, val in enumerate(row) if val is not None and str(val).strip()]
    if non_empty:
        all_rows.append((r_idx, non_empty))

def clean_html(text):
    if not text:
        return ""
    return re.sub(r'<[^>]+>', ' ', text).strip()

def check_block(b_name, sec_key, r_start, r_end):
    rows = [r for r in all_rows if r_start <= r[0] <= r_end]
    comps = json_sections.get(sec_key, [])
    
    # Analyze comps enabling & validations
    enabled_comps = [c['dataKey'] for c in comps if c.get('enable')]
    val_comps = [c['dataKey'] for c in comps if c.get('validations') or c.get('validation')]
    
    # Extract questions from Excel rows
    excel_q_list = []
    current_q_num = None
    current_q_text = ""
    current_skips = []
    current_rules = []
    
    for r_idx, cells in rows:
        row_str = " | ".join([f"{c}:{v}" for c, v in cells])
        
        # Check skip instructions
        for c, v in cells:
            if any(kw in v.lower() for kw in ["lanjut ke", "→ lanjut", "jika", "hanya untuk", "diisi jika", "khusus"]):
                current_skips.append(f"R{r_idx}: {v}")
            if any(kw in v.lower() for kw in ["harus sama", "jumlah dari", "penjumlahan", "total =", "sama dengan"]):
                current_rules.append(f"R{r_idx}: {v}")
                
        # Check question number pattern
        found_q = None
        for c, v in cells:
            m = re.match(r'^(\d{3,4}[a-z]?)\s*[\.\)]?\s*$', v, re.IGNORECASE)
            if m:
                found_q = m.group(1)
                break
        if found_q:
            excel_q_list.append((r_idx, found_q, row_str[:100]))
            
    print(f"\n==========================================")
    print(f"{b_name} -> {sec_key}")
    print(f"Total Excel Questions found: {len(excel_q_list)}")
    print(f"Total JSON Comps: {len(comps)} (with enable: {len(enabled_comps)}, with val: {len(val_comps)})")
    if current_skips:
        print(f"Excel Skips/Conditions ({len(current_skips)}):")
        for s in current_skips[:5]:
            print(f"  * {s}")
    if current_rules:
        print(f"Excel Validation/Rules ({len(current_rules)}):")
        for rl in current_rules[:5]:
            print(f"  * {rl}")

check_block("BLOK III", "sec_karakteristik_khusus_usaha", 244, 412)
check_block("BLOK IV", "sec_beban_pengeluaran_keuangan", 413, 686)
check_block("BLOK V", "sec_pendapatan_keuangan", 687, 1233)
check_block("BLOK VI", "sec_neraca_keuangan", 1234, 1320)
check_block("BLOK VII", "sec_tenaga_kerja", 1321, 1444)
check_block("BLOK VIII", "sec_digitalisasi", 1445, 1656)
check_block("BLOK IX", "sec_inovasi_pengembangan", 1657, 2033)
check_block("BLOK X", "sec_ekonomi_lingkungan", 2034, 2161)
check_block("BLOK XI", "sec_catatan_lapangan", 2162, 2191)
check_block("BLOK XII", "sec_keterangan_petugas_responden", 2192, 2250)
