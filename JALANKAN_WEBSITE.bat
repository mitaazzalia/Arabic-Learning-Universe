@echo off
setlocal
cd /d "%~dp0"

echo ================================================
echo Arabic Learning City - Firebase Edition - Jalankan Website
echo ================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js belum terpasang. Instal Node.js 20.19+ atau 22.12+ terlebih dahulu.
  goto failed
)

set NEED_INSTALL=0
if not exist "node_modules\vite\bin\vite.js" set NEED_INSTALL=1
if not exist "node_modules\react\package.json" set NEED_INSTALL=1
if not exist "node_modules\firebase\package.json" set NEED_INSTALL=1
if not exist "node_modules\@react-three\fiber\package.json" set NEED_INSTALL=1
if not exist "node_modules\@react-three\drei\package.json" set NEED_INSTALL=1
if not exist "node_modules\lucide-react\package.json" set NEED_INSTALL=1
if not exist "node_modules\framer-motion\package.json" set NEED_INSTALL=1

if "%NEED_INSTALL%"=="1" (
  echo Menyiapkan dependensi website. Pastikan koneksi internet aktif...
  call npm.cmd install --no-audit --no-fund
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
