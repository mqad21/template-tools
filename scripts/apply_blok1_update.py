import json
import shutil
import os
from datetime import datetime

paths = [
    r"C:\Users\qadri\Projects\template-tools\templates\6397ceef-efc2-462a-9007-6998e341c308\template.json",
    r"D:\shared\template-tools\templates\6397ceef-efc2-462a-9007-6998e341c308\template.json"
]

target_keys_101_105 = ['provinsi', 'kabupaten_kota', 'kecamatan', 'kelurahan_desa', 'nama_sls']

for p in paths:
    if not os.path.exists(p):
        continue
    
    # 1. Create backup
    backup_dir = os.path.join(os.path.dirname(p), "backup")
    os.makedirs(backup_dir, exist_ok=True)
    ts = datetime.now().strftime("%Y%m%d_%H%M%S")
    backup_file = os.path.join(backup_dir, f"template_{ts}_before_b1_idsbr.json")
    shutil.copyfile(p, backup_file)
    print(f"Backup created at: {backup_file}")

    # 2. Load JSON
    with open(p, 'r', encoding='utf-8') as f:
        data = json.load(f)

    sections = data['components'][0]
    
    # Task 2: Hapus komponen dengan dataKey 'idsbr_prelist' (lama)
    deleted_old_idsbr_prelist = False
    for sec in sections:
        new_grid = []
        for row in sec.get('components', []):
            if isinstance(row, list):
                new_row = []
                for comp in row:
                    if comp.get('dataKey') == 'idsbr_prelist':
                        deleted_old_idsbr_prelist = True
                        print(f"Deleted old idsbr_prelist from section {sec.get('dataKey')}")
                    else:
                        new_row.append(comp)
                new_grid.append(new_row)
            else:
                new_grid.append(row)
        sec['components'] = new_grid

    # Task 1 & 2:
    # - dataKey idsbr_usaha diganti idsbr_prelist
    # - pertanyaan 101-105 + 109 (provinsi, kabupaten_kota, kecamatan, kelurahan_desa, nama_sls, idsbr_prelist)
    #   dibuat presetMaster = True, disableInput = True, disabledInput = True, required = False
    modified_keys = []
    sec_pengenalan = None
    for sec in sections:
        if sec.get('dataKey') == 'sec_pengenalan_tempat':
            sec_pengenalan = sec
            break

    if sec_pengenalan:
        for row in sec_pengenalan.get('components', []):
            if isinstance(row, list):
                for comp in row:
                    k = comp.get('dataKey')
                    # Rename idsbr_usaha -> idsbr_prelist
                    if k == 'idsbr_usaha':
                        comp['dataKey'] = 'idsbr_prelist'
                        k = 'idsbr_prelist'
                        print(f"Renamed idsbr_usaha to idsbr_prelist")
                    
                    if k in target_keys_101_105 or k == 'idsbr_prelist':
                        comp['presetMaster'] = True
                        comp['disableInput'] = True
                        comp['disabledInput'] = True
                        comp['required'] = False
                        modified_keys.append(k)
                        print(f"Updated {k}: presetMaster=True, disableInput=True, required=False")

    # 3. Save JSON
    with open(p, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
    print(f"Saved changes to: {p}")
    print(f"Summary: deleted_old={deleted_old_idsbr_prelist}, modified_keys={modified_keys}")
