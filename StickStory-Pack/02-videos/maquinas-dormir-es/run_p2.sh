set -e
cd /home/user/stickstory/StickStory-Pack/00-setup/engine
npx remotion render MaqDormirP2ESAudio /home/user/stickstory/StickStory-Pack/02-videos/maquinas-dormir-es/sfx_p2_raw.wav --codec=wav --log=error
ffmpeg -y -v error -i /home/user/stickstory/StickStory-Pack/02-videos/maquinas-dormir-es/sfx_p2_raw.wav -af "apad=pad_dur=1.0,loudnorm=I=-16:TP=-1.5:LRA=11" -ar 48000 /home/user/stickstory/StickStory-Pack/02-videos/maquinas-dormir-es/mix_p2.wav
find /tmp -maxdepth 1 -name 'remotion-webpack-bundle-*' -type d -exec rm -rf {} +
echo AUDIO_OK
bash ../tools/render_long.sh MaqDormirP2ES /home/user/stickstory/StickStory-Pack/02-videos/maquinas-dormir-es/es_p2.mp4 /home/user/stickstory/StickStory-Pack/02-videos/maquinas-dormir-es/mix_p2.wav 60
echo DONE_P2
