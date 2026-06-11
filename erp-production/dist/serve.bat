@echo off
where python >nul 2>&1
if %ERRORLEVEL% == 0 (
    python "%~dp0serve.py"
) else (
    where python3 >nul 2>&1
    if %ERRORLEVEL% == 0 (
        python3 "%~dp0serve.py"
    ) else (
        echo.
        echo  Python is not installed.
        echo  Install it from https://www.python.org  or the Microsoft Store,
        echo  then run this file again.
        echo.
        pause
    )
)
