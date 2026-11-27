from PIL import Image, ImageDraw, ImageFilter
import math, random
OUT='../assets/'
NAVY=(27,53,86,255); GREEN=(79,174,106,255); GREEN_D=(52,140,80,255)
def bez(p0,p1,p2,p3,n=28):
    pts=[]
    for i in range(n+1):
        t=i/n; u=1-t
        pts.append((u**3*p0[0]+3*u*u*t*p1[0]+3*u*t*t*p2[0]+t**3*p3[0], u**3*p0[1]+3*u*u*t*p1[1]+3*u*t*t*p2[1]+t**3*p3[1]))
    return pts
def quad(p0,q,p2,n=24):
    return bez(p0,(p0[0]+2/3*(q[0]-p0[0]),p0[1]+2/3*(q[1]-p0[1])),(p2[0]+2/3*(q[0]-p2[0]),p2[1]+2/3*(q[1]-p2[1])),p2,n)
def sc(pts,S): return [(x*S,y*S) for x,y in pts]
def outline(img,k,color=(255,255,255,255)):
    a=img.split()[3].filter(ImageFilter.MaxFilter(k)).filter(ImageFilter.GaussianBlur(1.2))
    bg=Image.new('RGBA',img.size,color); bg.putalpha(a); bg.alpha_composite(img); return bg
def vgrad(size,top,bot):
    g=Image.linear_gradient('L').resize(size)
    a=Image.new('RGBA',size,top); b=Image.new('RGBA',size,bot); return Image.composite(b,a,g)
def star(d,cx,cy,r,S,fill):
    pts=[]
    for i in range(8):
        a=math.pi/4*i-math.pi/2; rr=r if i%2==0 else r*.35
        pts.append(((cx+rr*math.cos(a))*S,(cy+rr*math.sin(a))*S))
    d.polygon(pts,fill=fill,outline=(255,255,255,255))

def fairy(mood):
    S=12; W,H=200*S,190*S
    im=Image.new('RGBA',(W,H),(0,0,0,0))
    glow=Image.new('RGBA',(W,H),(255,255,255,0)); ImageDraw.Draw(glow).ellipse([30*S,48*S,170*S,168*S],fill=(255,255,255,170))
    im.alpha_composite(glow.filter(ImageFilter.GaussianBlur(12*S)))
    d=ImageDraw.Draw(im)
    for sign in (0,1):
        f=(lambda p:(200-p[0],p[1])) if sign else (lambda p:p)
        pts=bez(f((60,95)),f((20,60)),f((8,100)),f((24,128)))+bez(f((24,128)),f((42,128)),f((56,116)),f((62,105)))
        d.polygon(sc(pts,S),fill=(112,200,134,255),outline=GREEN_D,width=int(1.6*S))
        v=[f((60,100)),f((24,116))]; d.line(sc(v,S),fill=(170,226,185,255),width=int(1.6*S))
    circ=[(70,118,34),(130,118,34),(100,88,52),(100,128,40)]
    ol=Image.new('RGBA',(W,H),(0,0,0,0)); od=ImageDraw.Draw(ol)
    for x,y,r in circ: od.ellipse([(x-r-3)*S,(y-r-3)*S,(x+r+3)*S,(y+r+3)*S],fill=(176,214,240,255))
    im.alpha_composite(ol)
    m=Image.new('L',(W,H),0); md=ImageDraw.Draw(m)
    for x,y,r in circ: md.ellipse([(x-r)*S,(y-r)*S,(x+r)*S,(y+r)*S],fill=255)
    body=vgrad((W,H),(255,255,255,255),(208,233,249,255)); im.paste(body,(0,0),m)
    hl=Image.new('RGBA',(W,H),(255,255,255,0)); ImageDraw.Draw(hl).ellipse([62*S,50*S,100*S,76*S],fill=(255,255,255,255))
    im.alpha_composite(hl.filter(ImageFilter.GaussianBlur(5*S)))
    d=ImageDraw.Draw(im)
    lf=bez((100,38),(90,10),(122,6),(128,22))+bez((128,22),(116,22),(106,30),(100,38))
    d.polygon(sc(lf,S),fill=(112,200,134,255),outline=GREEN_D,width=int(1.4*S))
    d.line(sc([(100,37),(121,17)],S),fill=(170,226,185,255),width=int(1.4*S))
    ch=Image.new('RGBA',(W,H),(255,140,160,0)); cd=ImageDraw.Draw(ch)
    for cx in (66,134): cd.ellipse([(cx-9)*S,(106-7)*S,(cx+9)*S,(106+7)*S],fill=(255,140,160,190))
    im.alpha_composite(ch.filter(ImageFilter.GaussianBlur(2*S))); d=ImageDraw.Draw(im)
    def eye(cx,cy,rx,ry):
        d.ellipse([(cx-rx)*S,(cy-ry)*S,(cx+rx)*S,(cy+ry)*S],fill=NAVY)
        d.ellipse([(cx+rx*.1)*S,(cy-ry*.6)*S,(cx+rx*.8)*S,(cy-ry*.05)*S],fill=(255,255,255,255))
    def happy(cx,cy): d.arc([(cx-8)*S,(cy-6)*S,(cx+8)*S,(cy+8)*S],200,340,fill=NAVY,width=int(3.6*S))
    red=(201,59,90,255)
    def grin():
        g=quad((86,104),(100,134),(114,104)); d.polygon(sc(g,S),fill=red)
        d.pieslice([94*S,114*S,106*S,128*S],180,360,fill=(255,130,150,255)) if False else None
        d.ellipse([93*S,116*S,107*S,126*S],fill=(255,132,150,255))
        d.polygon(sc(quad((86,104),(100,110),(114,104)),S),fill=(255,255,255,255))
    if mood=='idle':
        eye(82,92,6,8.5); eye(118,92,6,8.5)
        d.arc([88*S,98*S,112*S,120*S],25,155,fill=NAVY,width=int(3.8*S))
    elif mood=='surprised':
        eye(82,91,8,11); eye(118,91,8,11)
        d.ellipse([92*S,104*S,108*S,126*S],fill=red); d.ellipse([95*S,115*S,105*S,125*S],fill=(255,132,150,255))
        for cx in (82,118): d.arc([(cx-12)*S,70*S,(cx+12)*S,84*S],200,340,fill=NAVY,width=int(2.4*S))
    elif mood=='playful':
        eye(82,92,6,8.5); happy(118,94); grin()
    else:
        happy(82,94); happy(118,94); grin()
        for x,y,r in [(18,38,12),(176,30,14),(160,64,8),(30,70,8)]: star(d,x,y,r,S,(255,201,60,255))
    im=im.resize((600,570),Image.LANCZOS); im.save(OUT+f'fairy_{mood}.png')

def bird(frame):
    S=4; W,H=300*S,230*S
    im=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(im)
    body=(255,122,89,255); dark=(226,86,62,255)
    d.polygon(sc([(205,112),(272,84),(280,122),(270,152),(205,142)],S),fill=dark)
    d.ellipse([80*S,70*S,220*S,172*S],fill=body)
    d.ellipse([98*S,108*S,200*S,170*S],fill=(255,214,170,255))
    d.ellipse([46*S,52*S,134*S,138*S],fill=body)
    d.polygon(sc([(52,86),(14,98),(52,110)],S),fill=(255,196,60,255))
    d.polygon(sc([(78,56),(70,30),(98,48)],S),fill=dark)
    d.polygon(sc([(88,52),(88,22),(108,46)],S),fill=dark)
    d.ellipse([70*S,80*S,86*S,98*S],fill=NAVY); d.ellipse([76*S,82*S,82*S,89*S],fill=(255,255,255,255))
    d.ellipse([84*S,98*S,100*S,110*S],fill=(255,140,160,200))
    if frame==1: wing=[(130,112),(166,28),(222,18),(214,74),(196,116)]
    else: wing=[(130,124),(176,196),(236,214),(222,156),(194,126)]
    d.polygon(sc(wing,S),fill=dark)
    inner=[(140,114),(170,52),(208,44),(200,86),(190,114)] if frame==1 else [(140,124),(176,172),(214,182),(206,148),(190,126)]
    d.polygon(sc(inner,S),fill=(255,150,118,255))
    im=outline(im,19); im=im.resize((300,230),Image.LANCZOS); im.save(OUT+f'bird_{frame}.png')

def leaf(name,col):
    S=8; W,H=96*S,48*S; im=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(im)
    top=[];bot=[]
    for i in range(41):
        t=i/40; x=8+80*t; y=24-17*math.sin(math.pi*t)*(1-.25*t); top.append((x,y)); bot.append((x,48-y))
    d.polygon(sc(top+bot[::-1],S),fill=col)
    dk=tuple(int(c*.72) for c in col[:3])+(255,)
    d.line(sc([(8,24),(88,24)],S),fill=dk,width=int(1.8*S))
    for x in (30,48,66): d.line(sc([(x,24),(x+10,14)],S)+sc([(x,24),(x+10,34)],S)[:0],fill=dk,width=int(1.2*S)); d.line(sc([(x,24),(x+10,34)],S),fill=dk,width=int(1.2*S))
    im=outline(im,11,(255,255,255,235)); im.resize((96,48),Image.LANCZOS).save(OUT+name)

def cloud(name,seed):
    random.seed(seed); S=3; W,H=640*S,320*S
    m=Image.new('L',(W,H),0); d=ImageDraw.Draw(m)
    d.rounded_rectangle([60*S,170*S,580*S,270*S],radius=50*S,fill=255)
    n=5+seed%2
    for i in range(n):
        cx=150+i*(340/(n-1))+random.randint(-20,20); r=random.randint(55,95)-abs(i-(n-1)/2)*14
        cy=190-r*.55
        d.ellipse([(cx-r)*S,(cy-r)*S,(cx+r)*S,(cy+r)*S],fill=255)
    m=m.filter(ImageFilter.GaussianBlur(2*S))
    im=Image.new('RGBA',(W,H),(255,255,255,0)); im.paste(vgrad((W,H),(255,255,255,255),(214,236,250,255)),(0,0),m)
    a=m.point(lambda v:int(v*.92)); im.putalpha(a)
    im.resize((640,320),Image.LANCZOS).save(OUT+name)

def kite():
    S=4; W=256*S; im=Image.new('RGBA',(W,W),(0,0,0,0)); d=ImageDraw.Draw(im)
    tail=[(128,170)]
    for i in range(1,7): tail.append((128+(18 if i%2 else -18),170+i*12))
    d.line(sc(tail,S),fill=(255,201,60,255),width=5*S,joint='curve')
    for i in range(1,7):
        x,y=tail[i]; d.polygon(sc([(x-9,y-6),(x+9,y-6),(x+9,y+6),(x-9,y+6)],S),fill=(255,107,90,255) if i%2 else (79,174,106,255))
    dia=[(128,28),(204,100),(128,176),(52,100)]
    d.polygon(sc(dia,S),fill=(255,107,90,255)); d.polygon(sc([(128,28),(204,100),(128,100)],S),fill=(255,150,120,255))
    d.line(sc([(128,28),(128,176)],S),fill=(255,255,255,255),width=5*S); d.line(sc([(52,100),(204,100)],S),fill=(255,255,255,255),width=5*S)
    im=outline(im,13); im.resize((256,256),Image.LANCZOS).save(OUT+'kite.png')

for m in ('idle','surprised','playful','cheer'): fairy(m)
bird(1); bird(2)
leaf('leaf_green.png',GREEN); leaf('leaf_yellow.png',(255,201,60,255)); leaf('leaf_coral.png',(255,125,100,255))
for i in range(3): cloud(f'cloud_{i+1}.png',i+3)
kite()
print('ok')
