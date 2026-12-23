import sys
from escena import render
for t in sys.argv[2:]:render(round(float(t)*30),1920).write_to_png(f'{sys.argv[1]}/{t}.png')
