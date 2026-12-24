import OpenEXR,numpy as np,subprocess,sys
from PIL import Image,ImageFilter
f=OpenEXR.File('sala.exr');ch={}
for p in f.parts:
    for k,v in p.channels.items():ch[k]=v.pixels
if len(sys.argv)>1 and sys.argv[1]=='k':print({k:v.shape for k,v in ch.items()})
def get(n):
    k=[q for q in ch if n in q][0];a=ch[k].astype('f4');return a[...,:3] if a.ndim==3 else np.stack([ch[k[:-1]+c] for c in 'RGB'],-1).astype('f4')
base=get('Combined');G=[get(f'Combined_g{i}') if any(f'Combined_g{i}' in q for q in ch) else get(f'g{i}') for i in range(3)]
W,H=1280,720
def sm(a):return np.stack([np.asarray(Image.fromarray(a[...,c],'F').resize((W,H),Image.BOX)) for c in range(3)],-1)
def agx(c,ex=1.0):
    c=c*ex;c=c@np.array([[.6274,.0691,.0164],[.3293,.9195,.0880],[.0433,.0113,.8956]],'f4')
    c=c@np.array([[.856627153315983,.137318972929847,.11189821299995],[.0951212405381588,.761241990602591,.0767994186031903],[.0482516061458583,.101439036467562,.811302368396859]],'f4')
    x=np.clip((np.log2(np.maximum(c,1e-10))+12.47393)/(4.026069+12.47393),0,1);x2=x*x;x4=x2*x2
    c=15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232
    # pojačan kontrast i boja, kao u AgX - Medium High Contrast
    l=c@np.array([.2126,.7152,.0722],'f4');c=np.maximum(c,0)**1.12;c=np.maximum(l,0)[...,None]**1.12+1.18*(c-np.maximum(l,0)[...,None]**1.12)
    c=c@np.array([[1.1271005818144368,-.1413297634984383,-.14132976349843826],[-.11060664309660323,1.157823702216272,-.11060664309660294],[-.016493938717834573,-.016493938717834257,1.2519364065950405]],'f4')
    c=np.maximum(c,0)**2.2;c=c@np.array([[1.6605,-.1246,-.0182],[-.5876,1.1329,-.1006],[-.0728,-.0083,1.1187]],'f4');c=np.clip(c,0,1)
    return np.where(c<=.0031308,c*12.92,1.055*c**(1/2.4)-.055)
b=sm(base);g=[sm(x) for x in G];print(b.mean(),[x.mean() for x in g],[x.max() for x in g])
r=np.random.default_rng(4)
def faza(s):
    a=r.random((H//s+2,W//s+2)).astype('f4')*6.283;return np.asarray(Image.fromarray(a,'F').resize((W,H),Image.BICUBIC))
F=[faza(46) for _ in g];K=[2,3,3]
g=[x*np.clip((x.max(-1,keepdims=True)-.6)/2,0,1) for x in g]
wb=np.array([.84,1.0,1.34],'f4');yy,xx=np.mgrid[0:H,0:W].astype('f4');vin=1-.42*np.clip(((xx/W-.5)**2*1.7+(yy/H-.42)**2*1.6)*2.2,0,1);L_=np.clip(b.max(-1,keepdims=True)/2.5-.2,0,1);b*=(wb*(1-L_)+np.array([.95,.84,.66],'f4')*L_)*vin[...,None];g=[sum(np.roll(x,(i,j),(0,1)) for i in(-1,0,1) for j in(-1,0,1))/9*np.array([.95,.84,.66],'f4')*vin[...,None] for x in g]
N=200;px=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','25','-i','-','-c:v','libx264','-crf','25','-preset','slow','-pix_fmt','yuv420p','-movflags','+faststart','sala.mp4'],stdin=subprocess.PIPE)
for t in range(N if len(sys.argv)<2 else 1):
    a=2*np.pi*t/N;x=b.copy()
    for i in range(3):x+=((.42*np.sin(K[i]*a+F[i])-.2))[...,None]*g[i]
    im=(agx(np.maximum(x,0),.62)*255+.5).astype('u1')
    if t==0:Image.fromarray(im).save('sala0.png')
    px.stdin.write(im.tobytes())
px.stdin.close();px.wait()
