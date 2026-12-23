set -e
seg(){ python3 cuadros.py $1 $2 | ffmpeg -v error -y -f rawvideo -framerate 30 -pixel_format bgra -video_size 1920x1080 -i - -vf "scale=out_color_matrix=bt709,format=yuv420p" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -crf 17 -preset fast -threads 1 s$1.mp4; }
seg 0 300 & seg 300 600 & seg 600 900 & wait
printf "file 's0.mp4'\nfile 's300.mp4'\nfile 's600.mp4'\n" > l.txt; O=/home/user/stickstory
LN="loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=out:st=29.85:d=0.15"
ffmpeg -v error -y -f concat -safe 0 -i l.txt -i mix_raw.wav -map 0:v -map 1:a -af "$LN" -ar 48000 -c:v copy -c:a aac -b:a 192k -movflags +faststart $O/prueba_estrella_30s.mp4
ffmpeg -v error -y -f concat -safe 0 -i l.txt -i voz.wav -map 0:v -map 1:a -af "$LN" -ar 48000 -ac 2 -c:v copy -c:a aac -b:a 192k -movflags +faststart $O/prueba_estrella_30s_solo_voz.mp4
