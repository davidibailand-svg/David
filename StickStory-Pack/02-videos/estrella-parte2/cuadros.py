import sys
from escena import render
for i in range(int(sys.argv[1]),int(sys.argv[2])):
    sys.stdout.buffer.write(render(i,1920).get_data())
