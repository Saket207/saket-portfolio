@echo off
if exist "public\images\project-1.webp" del "public\images\project-1.webp"
if exist "public\images\project-2.webp" del "public\images\project-2.webp"
if exist "public\images\project-3.webp" del "public\images\project-3.webp"
if exist "public\images\project-4.webp" del "public\images\project-4.webp"
if exist "public\images\project-5.webp" del "public\images\project-5.webp"
if exist "public\images\placeholder.webp" del "public\images\placeholder.webp"
if exist "public\images\next1.webp" del "public\images\next1.webp"
if exist "public\images\next2.webp" del "public\images\next2.webp"
if exist "public\images\test_write_access.txt" del "public\images\test_write_access.txt"
echo Cleanup completed.
dir public\images /b
