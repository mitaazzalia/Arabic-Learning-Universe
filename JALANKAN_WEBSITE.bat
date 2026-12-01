@echo off
setlocal
cd /d "%~dp0"

echo ================================================
echo Arabic Learning City - Jalankan Website
echo ================================================
echo.

if not exist "node_modules\" (
  echo Menyiapkan paket website untuk pertama kali...
  call npm.cmd install
  if errorlevel 1 goto failed
)

echo.
echo Menjalankan website...
echo Setelah Vite siap, buka http://localhost:5173
echo Jangan tutup jendela ini selama website digunakan.
echo.
call npm.cmd run dev -- --open
if errorlevel 1 goto failed

goto end

:failed
echo.
echo Ada kendala saat menjalankan website.
echo Pastikan Node.js sudah terpasang dan koneksi internet aktif.
pause

:end
endlocal
