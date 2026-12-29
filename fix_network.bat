@echo off
echo ====================================================
echo  MEMPERBAIKI KONEKSI INTERNET (MENGHAPUS RUTE GHOST ETHERNET)
echo ====================================================
echo Menghapus rute mati 192.168.100.1...
route delete 0.0.0.0 192.168.100.1
echo Mengutamakan Wi-Fi...
powershell -Command "Set-NetIPInterface -InterfaceAlias 'Wi-Fi 2' -InterfaceMetric 10"
echo Membersihkan cache DNS...
ipconfig /flushdns
echo.
echo ====================================================
echo  BERHASIL! Silakan coba buka browser kembali.
echo ====================================================
pause

