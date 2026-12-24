# mreže + teksture + okolina -> assets/js/scena-podaci.js (sve u jednom, da radi i preko file://)
import numpy as np,json,base64,io,OpenEXR
from PIL import Image,ImageFilter
b=lambda a:base64.b64encode(a.tobytes()).decode()
def slika(im,q,sz=None):
    if sz:im=im.resize((sz,sz),Image.LANCZOS)
    o=io.BytesIO();im.save(o,'WEBP',quality=q,method=6);return 'data:image/webp;base64,'+base64.b64encode(o.getvalue()).decode()
M={};T={}
for n in('paprika','poklopac','peteljka','fil','sos','pire','persun','tanjir','zrno','viljuska','noz'):
    z=np.load(f'pec/{n}.npz');P=z['P'];lo=P.min(0);ob=float((P.max(0)-lo).max());U=z['U'];us=float(max(U.max(),1))
    M[n]=dict(p=b(((P-lo)/ob*65535).round().astype('<u2')),n=b((z['N']*127).round().astype('i1')),u=b((np.clip(U/us,0,1)*65535).round().astype('<u2')),i=b(z['I'].astype('<u2')),o=lo.tolist(),s=ob,us=us)
R=dict(paprika=(1024,82),poklopac=(512,82),peteljka=(256,80),fil=(1024,80),sos=(1024,78),pire=(1024,78),persun=(512,82),tanjir=(1024,80))
for n,(sz,q) in R.items():
    c=Image.open(f'pec/{n}_DIFFUSE.png').convert('RGB');no=Image.open(f'pec/{n}_NORMAL.png').convert('RGB');r=Image.open(f'pec/{n}_ROUGHNESS.png').convert('L');a=Image.open(f'pec/{n}_AO.png').convert('L').filter(ImageFilter.GaussianBlur(2))
    met=Image.new('L',c.size,0)
    if n=='tanjir':
        A=np.asarray(c).astype(int);W=(A[...,0]-A[...,2]>85)&(A[...,2]<115)&(A.mean(-1)>70);met=Image.fromarray((W*255).astype('u1')).filter(ImageFilter.GaussianBlur(1.5))
    T[n]=dict(c=slika(c,q),n=slika(no,88),m=slika(Image.merge('RGB',(a,r,met)),75,sz//2))
for n,k in(('sto','smoked_walnut_veneer'),('lan','rough_linen')):
    T[n]={q:slika(Image.open(f'ph/tex/{k}_{m}.jpg').convert('RGB'),70 if q=='c' else 72,1024 if n=='sto' else 512) for q,m in(('c','Diffuse'),('n','nor_gl'),('m','Rough'))}
# okolina: RGBE, 512x256
import bpy
im=bpy.data.images.load('/home/user/maks/okolina.hdr');w,h=im.size;px=np.empty(w*h*4,'f4');im.pixels.foreach_get(px);px=np.flipud(px.reshape(h,w,4))[...,:3];e=px.reshape(h//2,2,w//2,2,3).mean((1,3))
mx=np.maximum(e.max(-1),1e-9);ex=np.ceil(np.log2(mx));rgbe=np.concatenate([np.clip(e/2.0**(ex[...,None])*255.99,0,255),(ex+128)[...,None]],-1).astype('u1')
# kao WebP bez gubitka (dve slike) pakuje se loše; gzip kroz DecompressionStream nije svuda, pa čist base64
D=dict(m=M,t=T,env=dict(w=w//2,h=h//2,d=b(rgbe)))
s='/* Napravljeno skriptom 3d-izvor/pakuj.py, ne menjati ručno. */\nwindow.SCENA_PODACI='+json.dumps(D,separators=(',',':'))+';\n'
open('sajt/assets/js/scena-podaci.js','w').write(s);print(len(s)//1024,'KB',{n:sum(len(v) for v in t.values())//1024 for n,t in T.items()},sum(len(x) for m in M.values() for x in m.values() if isinstance(x,str))//1024)
