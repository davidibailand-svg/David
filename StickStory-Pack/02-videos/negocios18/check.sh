# check.sh <mp4> : streams, first frame, loudness, black/frozen spans, contact sheet with 48 frames
f=$1; O=/tmp/claude-0/-home-user/57f7ead9-6778-5921-b310-67281666be11/scratchpad/n18; n=$(basename $f .mp4)
ffprobe -v error -show_entries stream=codec_type,duration,start_time -of csv=p=0 $f; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $f)
(ffmpeg -hide_banner -i $f -vn -af ebur128=peak=true -f null - 2>&1 | grep -E "^ +(I|Peak):" | tail -2) &
(ffmpeg -hide_banner -skip_frame nokey -i $f -an -vf "scale=320:-1,blackdetect=d=0.3:pix_th=0.05" -f null - 2>&1 | grep black_start) &
for i in $(seq 0 47); do t=$(python3 -c "print($D*($i+.5)/48)"); echo "-ss $t -i $f -frames:v 1 -vf scale=400:-1 $O/c_$(printf %02d $i).jpg"; done | xargs -P 3 -L 1 ffmpeg -v error -y
wait; ffmpeg -v error -y -i $O/c_%02d.jpg -vf tile=6x8 -frames:v 1 $O/$n.jpg; ls -la $f
