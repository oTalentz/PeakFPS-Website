@echo off
chcp 65001 >nul
echo ╔══════════════════════════════════════════════════════════╗
echo ║                                                           ║
echo ║   PeakFPS - Software de Otimização de PC para Gamers   ║
echo ║                                                           ║
echo ║   Iniciando servidor...                                   ║
echo ║                                                           ║
echo ╚══════════════════════════════════════════════════════════╝
echo.

cd /d "%~dp0"

rem Verificar se node está instalado
where node >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo ❌ Node.js não está instalado!
    echo Por favor, instale o Node.js 18+ em https://nodejs.org/
    pause
    exit /b 1
)

rem Instalar dependências se necessário
if not exist "node_modules" (
    echo 📦 Instalando dependências...
    npm install
)

rem Iniciar servidor
echo 🚀 Iniciando servidor PeakFPS...
echo.
echo Servidor estará disponível em: http://localhost:3000
echo.
echo Pressione Ctrl+C para parar o servidor
echo.

node src/server/index.js

pause
