@echo off
set FFMPEG=C:\Users\sokkh\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.1-full_build\bin\ffmpeg.exe
set VID=d:\PERSONAL\Readme\zap-website\public\Video

cd /d "%VID%"

echo Compressing Building.mp4...
%FFMPEG% -i Building.mp4 -c:v libx264 -crf 28 -c:a aac -b:a 128k -vf scale=1280:-2 -movflags +faststart -pix_fmt yuv420p -y Building_compressed.mp4

echo Compressing Beginning.mp4...
%FFMPEG% -i Beginning.mp4 -c:v libx264 -crf 28 -c:a aac -b:a 128k -vf scale=1280:-2 -movflags +faststart -pix_fmt yuv420p -y Beginning_compressed.mp4

echo Compressing journey.mp4...
%FFMPEG% -i journey.mp4 -c:v libx264 -crf 28 -c:a aac -b:a 128k -vf scale=1280:-2 -movflags +faststart -pix_fmt yuv420p -y journey_compressed.mp4

echo Compressing Japan Stays.mp4...
%FFMPEG% -i "Japan Stays.mp4" -c:v libx264 -crf 28 -c:a aac -b:a 128k -vf scale=1280:-2 -movflags +faststart -pix_fmt yuv420p -y "Japan Stays_compressed.mp4"

echo Compressing my_journey.mp4...
%FFMPEG% -i my_journey.mp4 -c:v libx264 -crf 28 -c:a aac -b:a 128k -vf scale=1280:-2 -movflags +faststart -pix_fmt yuv420p -y my_journey_compressed.mp4

echo Compressing japn_stay.mp4...
%FFMPEG% -i japn_stay.mp4 -c:v libx264 -crf 28 -c:a aac -b:a 128k -vf scale=1280:-2 -movflags +faststart -pix_fmt yuv420p -y japn_stay_compressed.mp4

echo Compressing cambodia_aset.mp4...
%FFMPEG% -i cambodia_aset.mp4 -c:v libx264 -crf 28 -c:a aac -b:a 128k -vf scale=1280:-2 -movflags +faststart -pix_fmt yuv420p -y cambodia_aset_compressed.mp4

echo Compressing Education.mp4...
%FFMPEG% -i Education.mp4 -c:v libx264 -crf 28 -c:a aac -b:a 128k -vf scale=1280:-2 -movflags +faststart -pix_fmt yuv420p -y Education_compressed.mp4

echo Compressing rental.mp4...
%FFMPEG% -i rental.mp4 -c:v libx264 -crf 28 -c:a aac -b:a 128k -vf scale=1280:-2 -movflags +faststart -pix_fmt yuv420p -y rental_compressed.mp4

echo Compressing World Travel.mp4...
%FFMPEG% -i "World Travel.mp4" -c:v libx264 -crf 28 -c:a aac -b:a 128k -vf scale=1280:-2 -movflags +faststart -pix_fmt yuv420p -y "World Travel_compressed.mp4"

echo Done compressing all videos.
pause