set -e
seg(){ python3 cuadros.py $1 $2 | ffmpeg -v error -y -f rawvideo -framerate 30 -pixel_format bgra -video_size 1920x1080 -i - -vf "scale=out_color_matrix=bt709,format=yuv420p" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -crf 17 -preset fast -threads 1 s$1.mp4; }
seg 0 1203 & seg 1203 2406 & seg 2406 3609 & wait
printf "file 's0.mp4'\nfile 's1203.mp4'\nfile 's2406.mp4'\n" > l.txt; O=/home/user/stickstory/estrella_intro_2min.mp4
ffmpeg -v error -y -f concat -safe 0 -i l.txt -i mix_raw.wav -map 0:v -map 1:a -af "loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=out:st=120.15:d=0.15" -ar 48000 -c:v copy -c:a aac -b:a 192k -movflags +faststart $O; echo OK
