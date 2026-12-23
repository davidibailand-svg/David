printf "file 's0.mp4'\nfile 's1203.mp4'\nfile 's2406.mp4'\n" > l.txt; O=/home/user/stickstory/estrella_intro_2min.mp4
ffmpeg -v error -y -f concat -safe 0 -i l.txt -i mix_raw.wav -map 0:v -map 1:a -af "loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=out:st=120.15:d=0.15" -ar 48000 -c:v copy -c:a aac -b:a 192k -movflags +faststart $O; echo OK
