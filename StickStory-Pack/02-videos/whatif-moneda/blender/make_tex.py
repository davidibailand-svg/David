# Generates the flat textures used by the Blender diorama scene.
import random, os
from PIL import Image, ImageDraw, ImageFont
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'tex')
F=lambda s,b=True: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf' if b else '/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', s)
def save(im,n): im.save(os.path.join(D,n))
# windows (RGBA)
for name,lit,seed in [('winA.png',.35,1),('winB.png',.55,2)]:
    r=random.Random(seed); im=Image.new('RGBA',(256,512),(0,0,0,0)); g=ImageDraw.Draw(im)
    for y in range(30,500,46):
        for x in range(24,240,52):
            g.rectangle([x,y,x+26,y+22],fill=(255,210,122,255) if r.random()<lit else (58,58,128,255))
    save(im,name)
# globe
r=random.Random(7); im=Image.new('RGB',(1024,512),(31,111,209)); g=ImageDraw.Draw(im)
for i in range(30):
    cx,cy=r.random()*1024,80+r.random()*352; w,h=36+r.random()*90,20+r.random()*60
    g.ellipse([cx-w,cy-h,cx+w,cy+h],fill=(127,224,138))
save(im,'globe.png')
def bill(blue):
    im=Image.new('RGB',(1024,512),(47,143,232) if blue else (93,154,88)); g=ImageDraw.Draw(im); lc=(191,227,255) if blue else (216,239,200)
    g.rectangle([32,32,992,480],outline=lc,width=18); g.ellipse([372,116,652,396],fill=lc)
    if blue:
        g.ellipse([400,144,624,368],fill=(47,143,232)); g.ellipse([430,190,520,260],fill=(157,240,166)); g.ellipse([520,280,590,330],fill=(157,240,166))
        for xy in [(170,190),(850,410)]: g.text(xy,'10',font=F(110),fill='white',anchor='mm')
        g.text((512,445),'GLOBE',font=F(48),fill='white',anchor='mm')
    else:
        g.text((512,256),'$',font=F(220),fill=(44,90,42),anchor='mm')
        for xy in [(170,190),(850,410)]: g.text(xy,'$',font=F(110),fill=(23,61,23),anchor='mm')
    return im
save(bill(True),'bill_blue.png'); save(bill(False),'bill_green.png')
def screen(txt,on):
    im=Image.new('RGB',(1024,384),(14,42,28)); g=ImageDraw.Draw(im); c=(125,255,176) if on else (47,107,74)
    g.text((440 if on else 512,192),txt,font=F(200,False),fill=c,anchor='mm')
    if on:
        g.ellipse([800,110,960,270],outline=c,width=16); g.ellipse([850,110,910,270],outline=c,width=12); g.line([800,190,960,190],fill=c,width=12)
    return im
save(screen('- - -',False),'scr_off.png'); save(screen('2.40',True),'scr_on.png')
im=Image.new('RGB',(1024,320),(255,244,220)); ImageDraw.Draw(im).text((512,160),'GAS · SHOP',font=F(170),fill=(196,85,60),anchor='mm'); save(im,'sign.png')
im=Image.new('RGBA',(512,256),(0,0,0,0)); g=ImageDraw.Draw(im); cols=[(232,93,93),(242,184,75),(75,179,242),(106,209,154),(176,122,242)]
for i in range(9): g.rounded_rectangle([12+i*56,60+(i%3)*12,52+i*56,240],radius=6,fill=cols[i%5]+(255,))
save(im,'shelf.png')
print('ok', os.listdir(D))
