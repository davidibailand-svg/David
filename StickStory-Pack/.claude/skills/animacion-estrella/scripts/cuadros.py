import sys
from escena import render, frames
for i in range(frames):
    sys.stdout.buffer.write(render(i,1280).get_data())
