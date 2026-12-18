from PIL import Image, ImageDraw
import math
S=2048
im=Image.new("RGB",(S,S),(29,107,58))
d=ImageDraw.Draw(im)
cx,cy=S//2,S//2
# tandan buah: lingkaran-lingkaran kecil putih membentuk oval (zona aman tengah)
pts=[]
rows=[(-1.5,2),(-0.5,3),(0.5,3),(1.5,2)]
r=115
for y,n in rows:
    for i in range(n):
        x=(i-(n-1)/2)*2.35*r
        pts.append((cx+x, cy+y*250+90))
for x,y in pts:
    d.ellipse([x-r,y-r,x+r,y+r],fill=(255,255,255))
# daun / pelepah di atas
for ang in (-55,-20,20,55):
    a=math.radians(ang-90)
    L=520
    ex,ey=cx+L*math.cos(a), cy-330-0+L*math.sin(a)*0.55
    d.line([(cx,cy-330),(ex,ey)],fill=(255,255,255),width=70)
im.resize((512,512),Image.LANCZOS).save("ikon-512.png",optimize=True)
im.resize((192,192),Image.LANCZOS).save("ikon-192.png",optimize=True)
im.resize((180,180),Image.LANCZOS).save("ikon-180.png",optimize=True)
