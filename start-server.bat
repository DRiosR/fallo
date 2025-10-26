@echo off
echo ========================================
echo    INICIANDO SERVIDOR MATHQUEST
echo ========================================
echo.

REM Cambiar al directorio del servidor
cd /d "%~dp0server"

echo Directorio actual: %CD%
echo Puerto: 3001
echo URL: http://localhost:3001
echo Estado: http://localhost:3001/api/status
echo Socket.IO: http://localhost:3001/socket.io/
echo.

REM Verificar que node_modules existe
if not exist "node_modules" (
    echo Instalando dependencias...
    npm install
    echo.
)

echo Iniciando servidor...
echo Presiona Ctrl+C para detener el servidor
echo.

node index.js

echo.
echo Servidor detenido.
pause
