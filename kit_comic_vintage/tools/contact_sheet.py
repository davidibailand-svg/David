import sys,glob,os
from PIL import Image, ImageDraw
fs=sorted(glob.glob(sys.argv[1]+'/f_*.jpg')); out=sys.argv[2]
w,h=480,270; cols=4; rows=(len(fs)+cols-1)//cols
im=Image.new('RGB',(cols*w,rows*h),'black'); d=ImageDraw.Draw(im)
for i,f in enumerate(fs):
    im.paste(Image.open(f).resize((w,h)),((i%cols)*w,(i//cols)*h)); d.text(((i%cols)*w+6,(i//cols)*h+4),os.path.basename(f)[2:9].lstrip('0'),fill='yellow')
im.save(out)
