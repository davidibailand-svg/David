# Miniaturas ES estilo "plano azul + flecha roja". Uso: python3 miniaturas_estilo.py carpeta_salida carpeta_recortes
import sys,math,numpy as np,cairo,escena
from PIL import Image,ImageFilter,ImageChops
G=vars(escena);O,R=sys.argv[1:3];W,H=1920,1080
def layer(fn):
    s=cairo.ImageSurface(cairo.FORMAT_ARGB32,W,H);G['T']=G['TE']=.9;G['setup'](s);G['cast']('star');fn(G['c']);s.flush()
    a=np.frombuffer(s.get_data(),np.uint8).reshape(H,W,4).astype(float);al=a[...,3:4];rgb=np.where(al>0,a[...,2::-1]*255/np.maximum(al,1),0)
    return Image.fromarray(np.dstack([rgb,al]).clip(0,255).astype(np.uint8),'RGBA')
def solid(al,col):
    i=Image.new('RGBA',(W,H),col+(0,));i.putalpha(al);return i
def under(base,l,glow=None,gr=45,shadow=True,k=1.5):
    al=l.getchannel('A')
    if glow:base.alpha_composite(solid(al.filter(ImageFilter.GaussianBlur(gr)).point(lambda v:min(255,int(v*k))),glow))
    if shadow:base.alpha_composite(solid(ImageChops.offset(al,8,14).filter(ImageFilter.GaussianBlur(12)).point(lambda v:int(v*.75)),(0,4,14)))
    base.alpha_composite(l)
def david(f,h,x,y,flip=False,out=9):
    i=Image.open(f'{R}/{f}').convert('RGBA');w=round(i.width*h/i.height);i=i.resize((w,h),Image.LANCZOS)
    if flip:i=i.transpose(Image.FLIP_LEFT_RIGHT)
    l=Image.new('RGBA',(W,H));l.paste(i,(x,y));al=l.getchannel('A').filter(ImageFilter.MaxFilter(out)).filter(ImageFilter.GaussianBlur(1))
    o=solid(al,(6,8,16));o.alpha_composite(l);return o
def fondo(cx,cy,mesa):
    yy,xx=np.mgrid[0:H,0:W];d=np.hypot((xx-cx)/1150,(yy-cy)/760).clip(0,1)[...,None]
    im=Image.fromarray((np.array([10,58,112])*(1-d)+np.array([3,20,46])*d).astype(np.uint8)).convert('RGBA')
    def g(c):
        c.set_source_rgba(.55,.75,1,.13);c.set_line_width(2)
        for x in range(60,W,120):c.move_to(x,0);c.line_to(x,H)
        for y in range(60,H,120):c.move_to(0,y);c.line_to(W,y)
        c.stroke();c.set_source_rgba(.55,.72,.95,.75)
        for m,q,w in((28,42,3),(42,0,2.5)):
            c.set_line_width(w);a,b,e,f=m,m,W-m,H-m
            if q:
                c.new_path();c.arc_negative(a,b,q,math.pi/2,0);c.line_to(e-q,b);c.arc_negative(e,b,q,math.pi,math.pi/2);c.line_to(e,f-q);c.arc_negative(e,f,q,1.5*math.pi,math.pi);c.line_to(a+q,f);c.arc_negative(a,f,q,0,-math.pi/2);c.close_path()
            else:c.rectangle(a+14,b+14,e-a-28,f-b-28)
            c.stroke()
        if mesa:
            p=cairo.LinearGradient(0,1010,0,H);p.add_color_stop_rgb(0,.45,.25,.15);p.add_color_stop_rgb(1,.24,.12,.07);c.rectangle(-9,1012,W+18,90);c.set_source(p);c.fill_preserve();c.set_source_rgb(.03,.02,.04);c.set_line_width(8);c.stroke()
    im.alpha_composite(layer(g));return im
def texto(c,s,x,y,size,col,al=0,w=.1):
    c.select_font_face('Anton',0,0);c.set_font_size(size);e=c.text_extents(s);c.move_to(x-al*e.width-e.x_bearing,y);c.text_path(s)
    c.set_line_join(1);c.set_source_rgb(.02,.03,.08);c.set_line_width(size*w);c.stroke_preserve();c.set_source_rgb(*col);c.fill();return e.width
def flecha(c,P,w0,w1,head,hw):
    # cinta bezier que se ensancha, con punta
    t=np.linspace(0,1,60)[:,None];p=[np.array(q,float) for q in P];b=(1-t)**3*p[0]+3*(1-t)**2*t*p[1]+3*(1-t)*t*t*p[2]+t**3*p[3]
    d=np.gradient(b,axis=0);d/=np.hypot(*d.T)[:,None];n=np.c_[-d[:,1],d[:,0]];w=(w0+(w1-w0)*t)/2
    L=b+n*w;Q=b-n*w;tip=b[-1]+d[-1]*head
    pts=[*L,b[-1]+n[-1]*hw/2-d[-1]*head*.12,tip,b[-1]-n[-1]*hw/2-d[-1]*head*.12,*Q[::-1]]
    c.new_path()
    for q in pts:c.line_to(*q)
    c.close_path();g=cairo.LinearGradient(*b[0],*tip);g.add_color_stop_rgb(0,.72,.02,.05);g.add_color_stop_rgb(.55,1,.08,.08);g.add_color_stop_rgb(1,1,.16,.12)
    c.set_line_join(1);c.set_source_rgb(.05,.02,.05);c.set_line_width(16);c.stroke_preserve();c.set_source(g);c.fill()
    c.set_source_rgba(1,.65,.6,.55);c.set_line_width(7);c.new_path()
    for q,o,ww in zip(b[4:-3],n[4:-3],w[4:-3]):c.line_to(*(q-o*(ww-13)))
    c.stroke()
BL=(1,1,1);AM=(1,.9,0);CE=(.62,.8,1)
def m1():
    im=fondo(1430,520,True)
    under(im,david('d1.png',900,1010,116),(20,150,255),60)
    under(im,layer(lambda c:flecha(c,[(812,225),(1010,300),(1020,500),(880,610)],50,104,120,230)),None)
    def tr(c):c.scale(1.5,1.5);G['truck'](226,662,.56)
    under(im,layer(tr),(255,170,60),40,k=1.1)
    def tx(c):
        texto(c,'ENTRAN',98,150,84,CE);texto(c,'$7,500',92,415,270,BL)
        texto(c,'QUEDAN',640,798,66,CE);texto(c,'$2,400',634,980,176,AM)
    under(im,layer(tx));return im
def m2():
    im=fondo(1250,640,False)
    def po(c):c.scale(1.5,1.5);G['roast'](905,512,1.62,0,False)
    under(im,layer(po),(255,170,50),70,k=1.6)
    def tg(c):c.scale(1.5,1.5);G['tag'](917,610,1.12,'$4.99',-.06)
    under(im,layer(tg))
    under(im,david('d2.png',790,-10,290,True),(20,150,255),55)
    def tx(c):
        w=0;c.select_font_face('Anton',0,0);c.set_font_size(215);a=c.text_extents('¿MAL ').x_advance;b=c.text_extents('NEGOCIO?').x_advance;x=960-(a+b)/2
        texto(c,'¿MAL',x,268,215,BL);texto(c,'NEGOCIO?',x+a,268,215,AM)
    under(im,layer(tx));return im
for n,f in((1,m1),(2,m2)):f().convert('RGB').save(f'{O}/miniatura_estilo_{n}.png')
