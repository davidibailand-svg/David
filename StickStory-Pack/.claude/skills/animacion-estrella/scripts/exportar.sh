#!/usr/bin/env bash
set -euo pipefail
dir="$(cd "$(dirname "$0")" && pwd)"
py="${PYTHON:-python3}"
voz="${1:?Indica el archivo de audio}"
salida="${2:-prueba.mp4}"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
export XDG_CACHE_HOME="$tmp"
export PYTHONDONTWRITEBYTECODE=1
"$py" "$dir/musica.py" "$voz" "$tmp/mix.wav"
sub=()
if [[ -n "${3:-}" ]]; then
  sub=(-i "$3" -map 0:v -map 1:a -map 2:s -c:s mov_text -disposition:s:0 0)
fi
"$py" "$dir/cuadros.py" | ffmpeg -v error -n -f rawvideo -framerate 30 -pixel_format bgra -video_size 1280x720 -i - -i "$tmp/mix.wav" "${sub[@]}" -vf "scale=out_color_matrix=bt709,format=yuv420p" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -crf 18 -maxrate 2450k -bufsize 4200k -preset veryfast -threads 3 -c:a aac -b:a 192k -movflags +faststart "$salida"
ffprobe -v error -show_entries stream=codec_name,nb_frames,duration:format=size "$salida"
