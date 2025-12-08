@echo off
echo Mounting current directory to drive X: to bypass path issues...
subst X: "%CD%"
if errorlevel 1 (
    echo Failed to mount drive X:. It might be in use.
    echo Please try renaming your folder "IR_project & Assignment" to "IR_project_Assignment".
    pause
    exit /b
)

echo Switching to X: drive...
X:
echo Starting Frontend...
call npm run dev

echo Cleaning up...
subst X: /d
pause
