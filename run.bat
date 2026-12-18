@echo off
setlocal EnableDelayedExpansion
title Legal Aid Portal - One Click Launcher
cd /d "%~dp0"

echo.
echo ============================================================
echo   Legal Aid ^& Rights Awareness Portal - Launcher
echo ============================================================
echo.

rem ---------- 1. Check Java 17+ ----------
where java >nul 2>&1
if errorlevel 1 (
  echo [ERROR] Java was not found in PATH. Install Java 17 or newer.
  goto :Fail
)

set "JMAJOR=0"
for /f "tokens=3" %%v in ('java -version 2^>^&1 ^| findstr /i "version"') do (
  set "JV=%%v"
  set "JV=!JV:"=!"
  for /f "tokens=1,2 delims=." %%a in ("!JV!") do (
    if "%%a"=="1" (
      set "JMAJOR=%%b"
    ) else (
      set "JMAJOR=%%a"
    )
  )
)
if !JMAJOR! LSS 17 (
  echo [ERROR] Java 17 or newer is required. Detected major version: !JMAJOR!
  goto :Fail
)
echo [OK] Java detected (major version !JMAJOR!)

rem ---------- 2. Find Maven ----------
set "MVN="
for %%I in (mvn.cmd) do if not "%%~$PATH:I"=="" set "MVN=%%~$PATH:I"
if not defined MVN if exist "%MAVEN_HOME%\bin\mvn.cmd" set "MVN=%MAVEN_HOME%\bin\mvn.cmd"
if not defined MVN if exist "%M2_HOME%\bin\mvn.cmd" set "MVN=%M2_HOME%\bin\mvn.cmd"
if not defined MVN if exist "C:\Users\tahse\AppData\Local\Programs\Apache\apache-maven-3.10.3\bin\mvn.cmd" set "MVN=C:\Users\tahse\AppData\Local\Programs\Apache\apache-maven-3.10.3\bin\mvn.cmd"
if defined MVN (
  echo [OK] Maven found: !MVN!
) else (
  echo [WARN] Maven was not found. Using an existing built JAR if available.
)

rem ---------- 3. Choose a port (8080, then 8081...) ----------
set "PORT="
set "ALREADY=0"
for %%P in (8080 8081 8082 8083 8084 8085) do (
  if not defined PORT (
    call :Health %%P
    if not errorlevel 1 (
      set "PORT=%%P"
      set "ALREADY=1"
    ) else (
      netstat -ano | findstr ":%%P " | findstr LISTENING >nul
      if errorlevel 1 set "PORT=%%P"
    )
  )
)
if not defined PORT (
  echo [ERROR] Ports 8080-8085 are unavailable. Free a port and run again.
  goto :Fail
)

if "!ALREADY!"=="1" (
  echo [OK] Backend is already responding on port !PORT!
  goto :Open
)

echo [INFO] Selected port: !PORT!

rem ---------- 4. Build backend ----------
set "JAR=target\legal-aid-portal-0.0.1-SNAPSHOT.jar"
if defined MVN (
  echo [INFO] Building the Spring Boot application. Please wait...
  call "!MVN!" -q -DskipTests clean package
  if errorlevel 1 (
    echo [ERROR] Maven build failed.
    goto :Fail
  )
) else if not exist "!JAR!" (
  echo [ERROR] No built JAR found at !JAR! and Maven is unavailable.
  goto :Fail
)

rem ---------- 5. Start backend ----------
echo [INFO] Starting backend on port !PORT!...
start "LegalAidBackend" /MIN java -jar "!JAR!" --server.port=!PORT!

rem ---------- 6. Wait for /api/health ----------
echo [INFO] Waiting for the API to become ready...
set /a TRIES=0
:WaitLoop
call :Health !PORT!
if not errorlevel 1 goto :Open
set /a TRIES+=1
if !TRIES! GEQ 60 (
  echo [ERROR] Backend did not become ready in time. Check the LegalAidBackend window.
  goto :Fail
)
ping -n 2 127.0.0.1 >nul
goto :WaitLoop

:Open
set "URL=http://localhost:!PORT!/index.html"
echo.
echo [OK] Frontend: !URL!
echo [OK] API:      http://localhost:!PORT!/api/health

set "CHROME="
for %%P in (
  "%ProgramFiles%\Google\Chrome\Application\chrome.exe"
  "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
  "%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe"
) do (
  if exist "%%~P" set "CHROME=%%~P"
)
if defined CHROME (
  echo [INFO] Opening in Chrome...
  start "" "!CHROME!" "!URL!"
) else (
  echo [WARN] Chrome was not found. Opening in the default browser...
  start "" "!URL!"
)
echo.
echo Done. You can close this window.
exit /b 0

:Health
powershell -NoProfile -Command "try { $r = Invoke-WebRequest -Uri 'http://localhost:%1/api/health' -UseBasicParsing -TimeoutSec 2; if ($r.StatusCode -eq 200) { exit 0 } else { exit 1 } } catch { exit 1 }"
exit /b %errorlevel%

:Fail
echo.
echo Launch failed. Please review the message above.
pause
exit /b 1
