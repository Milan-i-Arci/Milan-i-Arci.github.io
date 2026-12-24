# Punjena paprika u stvarnim merama (m): tanjir 27 cm, paprika oko 9 cm. Visoka mreža -> niska mreža + pečene teksture -> GLB
import bpy,math,random,sys,os,bmesh
import mathutils; from mathutils import Vector as V, noise
random.seed(3); BRZO='brzo' in sys.argv
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;S.render.engine='CYCLES';S.cycles.device='CPU'
def N(p,s,o=3): return noise.fractal(p*s,1,2,o)
def mreza(n,v,f,uv=None):
    if n in('sos','tanjir'):f=[tuple(reversed(q)) for q in f]
    m=bpy.data.meshes.new(n);m.from_pydata(v,[],f);m.update();o=bpy.data.objects.new(n,m);S.collection.objects.link(o)
    for p in m.polygons:p.use_smooth=True
    if uv:
        l=m.uv_layers.new(name='UV')
        for p in m.polygons:
            us=[uv[i] for i in p.vertices];mx=max(u[0] for u in us)
            for li,i in zip(p.loop_indices,p.vertices):
                u=list(uv[i]);l.data[li].uv=(u[0]+(1 if mx-u[0]>.5 else 0),u[1])
    return o
def obrtno(n,prof,seg,F=None,zatv=False):
    """rotaciona površ: prof=[(r,z)], F(r,z,ugao,t)->(x,y,z)"""
    v=[];uv=[];f=[];M=len(prof)
    for j,(r,z) in enumerate(prof):
        for i in range(seg):
            a=i/seg*2*math.pi;t=j/(M-1);v.append(F(r,z,a,t) if F else (r*math.cos(a),r*math.sin(a),z));uv.append((i/seg,t))
    for j in range(M-1):
        for i in range(seg):
            k=(i+1)%seg;f.append((j*seg+i,j*seg+k,(j+1)*seg+k,(j+1)*seg+i))
    return mreza(n,v,f,uv)
def kriva(P,n):
    """Catmull-Rom kroz tačke profila"""
    out=[];Q=[P[0]]+P+[P[-1]]
    for i in range(1,len(Q)-2):
        for k in range(n):
            t=k/n;a,b,c,d=(V((*q,0)) for q in Q[i-1:i+3])
            w=.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3);out.append((max(w.x,.00001),w.y))
    return out+[P[-1]]
# ---- materijal graditelj
def M(n):
    m=bpy.data.materials.new(n);m.use_nodes=True;return m,m.node_tree.nodes,m.node_tree.links,m.node_tree.nodes['Principled BSDF']
def ramp(ns,ls,fac,st):
    r=ns.new('ShaderNodeValToRGB');e=r.color_ramp.elements
    while len(e)<len(st):e.new(.5)
    for q,(p,c) in zip(e,st):q.position=p;q.color=(*c,1) if len(c)==3 else c
    ls.new(fac,r.inputs[0]);return r.outputs[0]
def sum_(ns,ls,sc,det=6,ro=.6,dis=0,vec=None):
    t=ns.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=sc;t.inputs['Detail'].default_value=det;t.inputs['Roughness'].default_value=ro;t.inputs['Distortion'].default_value=dis
    if vec is None:
        c=ns.new('ShaderNodeTexCoord');vec=c.outputs['Object']
    ls.new(vec,t.inputs['Vector']);return t.outputs['Fac']
def mix(ns,ls,f,a,b,bl='MIX'):
    m=ns.new('ShaderNodeMix');m.data_type='RGBA';m.blend_type=bl
    for i,x in((0,f),(6,a),(7,b)):
        if hasattr(x,'links'):ls.new(x,m.inputs[i])
        else:m.inputs[i].default_value=x if i==0 else (*x,1)
    return m.outputs[2]
def mapa(ns,ls,x,a,b,c,d):
    m=ns.new('ShaderNodeMapRange');ls.new(x,m.inputs[0]);[setattr(m.inputs[i+1],'default_value',q) for i,q in enumerate((a,b,c,d))];return m.outputs[0]
def bump(ns,ls,b,h,s,d):
    n=ns.new('ShaderNodeBump');n.inputs['Strength'].default_value=s;n.inputs['Distance'].default_value=d;ls.new(h,n.inputs['Height']);ls.new(n.outputs[0],b.inputs['Normal'])
def zpos(ns,ls,a,b):
    c=ns.new('ShaderNodeTexCoord');s=ns.new('ShaderNodeSeparateXYZ');ls.new(c.outputs['Object'],s.inputs[0]);return mapa(ns,ls,s.outputs['Z'],a,b,0,1)
NIZ='nisko' in sys.argv
SEG=112 if NIZ else 420; DP=6 if NIZ else 16
# ---- PAPRIKA (babura, pečena): šuplja, zid 5 mm
def oblik(a,t,faza=0):
    # 4 režnja, jači pri vrhu i pri dnu
    rez=.5+.5*math.cos(4*a+faza+.35*math.sin(a));return 1-.18*(1-rez)**1.6*(.35+.9*abs(t-.42)**.8)+.035*math.cos(a+1)+.02*math.cos(3*a+2)
SP=[(.0004,.0045),(.008,.0016),(.017,.0018),(.0245,.0085),(.0295,.021),(.0335,.037),(.036,.052),(.0362,.063),(.0335,.0715),(.0305,.0745)]
UN=[(.0285,.0742),(.0278,.0715),(.030,.063),(.0312,.052),(.0288,.037),(.0245,.022),(.0185,.013),(.008,.0095),(.0004,.0095)]
def pap(r,z,a,t,seme=0,spolja=True):
    h=min(max(z/.0745,0),1);q=oblik(a,h,seme);x=r*q*math.cos(a);y=r*q*math.sin(a)
    x+=.004*math.sin(z*30+seme);z2=z*(1+.035*math.cos(a*1+seme)*h)
    p=V((x,y,z2+seme*3));w=N(p,38,2)*.0014
    if spolja:  # nabrana, pečena koža
        c_,s_=math.cos(a)*2.6,math.sin(a)*2.6;nab=abs(noise.noise(V((c_*1.5+seme,s_*1.5,z*24))+V((N(p,40),N(p,33),0))*.8));w+=-.00075*max(0,1-nab*4)*(.25+.75*h)+N(p,190,3)*.0002+N(p,85,2)*.0004
    n=V((math.cos(a),math.sin(a),0));p2=V((x,y,z2))+n*w;return tuple(p2)
def paprika(ime,seme):
    A=kriva(SP,DP);B=kriva(UN,DP//2);pr=A+B;k=len(A)/len(pr)
    return obrtno(ime,pr,SEG,lambda r,z,a,t:pap(r,z,a,t,seme,t<k))
paprika_=paprika('paprika',0)
m,ns,ls,b=M('m_paprika')
n1=sum_(ns,ls,34,8,.62,.4);z=zpos(ns,ls,0,.075);n2=sum_(ns,ls,120,5,.6)
c=ramp(ns,ls,n1,[(.28,(.30,.012,.006)),(.45,(.52,.028,.009)),(.6,(.66,.058,.012)),(.78,(.74,.13,.02))])
uz=ns.new('ShaderNodeTexWave');uz.inputs['Scale'].default_value=3
pec=mapa(ns,ls,sum_(ns,ls,52,9,.72,1.2),.585,.70,0,1);c=mix(ns,ls,pec,c,(.055,.014,.006));
okr=mapa(ns,ls,sum_(ns,ls,52,9,.72,1.2),.53,.62,0,.6);c0=c;c=mix(ns,ls,mapa(ns,ls,n2,.62,.75,0,.35),c,(.85,.24,.04))
ls.new(c,b.inputs['Base Color']);ls.new(mapa(ns,ls,n1,.3,.75,.2,.42),b.inputs['Roughness']);bump(ns,ls,b,sum_(ns,ls,420,4,.6),.25,.0006);paprika_.data.materials.append(m)
# ---- POKLOPAC sa peteljkom
def pok(r,z,a,t):
    q=oblik(a,.95);rr=min(r/.03,1);x=r*(1+(q-1)*rr)*math.cos(a);y=r*(1+(q-1)*rr)*math.sin(a);p=V((x,y,z))
    rebro=.0022*rr*(1-rr*.4)*math.cos(4*a+.35*math.sin(a));return (x,y,z+rebro+N(p,60,3)*.0007+N(p,240)*.00015)
PK=[(.0003,.0008),(.012,.0012),(.024,.0),(.0302,.0008),(.0315,.004),(.0305,.0078),(.0255,.0112),(.017,.0112),(.0105,.0088),(.0062,.0082),(.0003,.0084)]
poklopac=obrtno('poklopac',kriva(PK,DP),SEG,pok)
m2=m.copy();m2.name='m_poklopac';poklopac.data.materials.append(m2)
def pet(r,z,a,t):
    s=1+.13*math.cos(5*a)+.07*math.cos(3*a+1);k=max(0,(z-.0085)/.03);x=r*s*math.cos(a)+.010*k**1.7;y=r*s*math.sin(a)-.004*k**2;p=V((x,y,z));w=N(p,180,3)*.0004
    return (x+math.cos(a)*w,y+math.sin(a)*w,z+(.0012*math.cos(5*a) if t<.3 else 0)+w)
peteljka=obrtno('peteljka',kriva([(.0098,.0082),(.0092,.0096),(.0062,.0112),(.0043,.015),(.0036,.022),(.0037,.029),(.0044,.0345),(.0042,.0357),(.0002,.0352)],DP),96,pet)
m,ns,ls,b=M('m_peteljka');z=zpos(ns,ls,.008,.036);c=ramp(ns,ls,z,[(0,(.10,.20,.03)),(.5,(.09,.15,.03)),(.9,(.16,.15,.055)),(1,(.28,.22,.11))])
uzd=sum_(ns,ls,90,8,.7);c=mix(ns,ls,mapa(ns,ls,uzd,.5,.75,0,.7),c,(.045,.05,.014));ls.new(c,b.inputs['Base Color']);b.inputs['Roughness'].default_value=.6;bump(ns,ls,b,sum_(ns,ls,500,4),.4,.0006);peteljka.data.materials.append(m)
# ---- FIL: meso, pirinač, luk; kupola koja viri iz paprike
def fil(r,z,a,t):
    q=oblik(a,min(max((z+.052)/.0745,0),1));x=r*q*math.cos(a);y=r*q*math.sin(a);p=V((x,y,z));d=(V((x,y,z+.02))).normalized()
    v=noise.voronoi(p*210)[0];gr=(.5-min(v[0],.5))*.0030;w=N(p,95,4)*.0024+gr+N(p,420,2)*.0004;return tuple(p+d*w)
fil_=obrtno('fil',kriva([(.0003,-.0605),(.012,-.0585),(.021,-.048),(.0262,-.032),(.0288,-.016),(.0282,-.004),(.0272,.003),(.0245,.0095),(.0175,.0145),(.008,.0168),(.0003,.0172)],DP),SEG,fil)
m,ns,ls,b=M('m_fil');n=sum_(ns,ls,130,8,.7,.5);c=ramp(ns,ls,n,[(.25,(.17,.06,.032)),(.45,(.33,.145,.075)),(.6,(.47,.235,.125)),(.8,(.60,.36,.20))])
c=mix(ns,ls,mapa(ns,ls,sum_(ns,ls,60,5),.58,.72,0,.65),c,(.33,.05,.012));ls.new(c,b.inputs['Base Color']);ls.new(mapa(ns,ls,sum_(ns,ls,90),.35,.7,.22,.62),b.inputs['Roughness']);bump(ns,ls,b,sum_(ns,ls,700,5,.7),.5,.0008);fil_.data.materials.append(m)
# ---- PIRINAČ (jedno zrno, umnožava se)
zrno=obrtno('zrno',kriva([(.00001,-.0036),(.0007,-.0033),(.00115,-.002),(.00128,0),(.00118,.002),(.00075,.0032),(.00001,.0035)],4),14,lambda r,z,a,t:(r*math.cos(a)+.05*z*z*40,r*math.sin(a)*.85,z))
m,ns,ls,b=M('m_zrno');b.inputs['Base Color'].default_value=(.82,.66,.42,1);b.inputs['Roughness'].default_value=.33;zrno.data.materials.append(m)
# ---- SOS: gusta barica preko tanjira
def rs(a):return 1+.10*math.cos(2*a+.6)+.07*math.cos(3*a+2)+.045*math.cos(5*a+1)+.02*math.cos(9*a)
def sos(r,z,a,t):
    k=rs(a) if r>.02 else 1+(rs(a)-1)*r/.02;x=r*k*math.cos(a);y=r*k*math.sin(a);p=V((x,y,0));return (x,y,z+(N(p,42,3)*.0011+N(p,150,2)*.00032)*(1 if .05<t<.72 else 0))
sos_=obrtno('sos',kriva([(.0003,.0042),(.02,.0043),(.045,.0043),(.062,.0040),(.0705,.0031),(.0738,.0016),(.0742,.0004),(.072,-.0004),(.045,-.0004),(.0003,-.0004)],DP),SEG,sos)
m,ns,ls,b=M('m_sos');n=sum_(ns,ls,48,8,.65,.6);c=ramp(ns,ls,n,[(.3,(.30,.018,.004)),(.5,(.46,.045,.007)),(.7,(.60,.11,.014)),(.85,(.66,.2,.03))]);c=mix(ns,ls,mapa(ns,ls,sum_(ns,ls,330,3),.66,.72,0,.7),c,(.12,.012,.003))
ls.new(c,b.inputs['Base Color']);ls.new(mapa(ns,ls,n,.35,.75,.1,.3),b.inputs['Roughness']);bump(ns,ls,b,sum_(ns,ls,260,6,.7),.35,.001);sos_.data.materials.append(m)
# ---- PIRE: gust oblak sa tragom kašike
def pire(r,z,a,t):
    # spiralni zavoj kašike
    q=1+.10*math.cos(a*2+.5)+.05*math.cos(3*a);x=r*q*math.cos(a);y=r*q*math.sin(a)*.86;h=z/.03;sp=math.sin(a*1+h*9.2-1.2);p=V((x,y,z));d=V((x,y,z*.9+.004)).normalized()
    w=.0024*(abs(math.sin(a*.5+h*7.5))*2-1)*(1 if .06<h<.93 else .3)+N(p,55,3)*.0022+N(p,150,4)*.0009+N(p,480,3)*.00025;return tuple(p+d*w)
pire_=obrtno('pire',kriva([(.0003,-.0005),(.026,-.0004),(.0315,.003),(.0325,.0085),(.0295,.0155),(.0235,.0215),(.0155,.0265),(.0072,.0302),(.0003,.0318)],DP),SEG,pire)
m,ns,ls,b=M('m_pire');n=sum_(ns,ls,60,7,.6);c=ramp(ns,ls,n,[(.3,(.80,.62,.33)),(.55,(.90,.77,.50)),(.8,(.94,.86,.64))]);ls.new(c,b.inputs['Base Color']);ls.new(mapa(ns,ls,n,.3,.7,.34,.55),b.inputs['Roughness']);bump(ns,ls,b,sum_(ns,ls,480,5,.7),.35,.0007);pire_.data.materials.append(m)
# ---- PERŠUN: tri lista na dršci, svaki sa režnjevima i debljinom
def list_(cx,cy,ug,vel):
    v=[];uv=[];f=[];K=72;R=7
    for j in range(R+1):
        for i in range(K+1):
            a=-2.35+4.7*i/K
            o=(.55+.45*abs(math.cos(a*1.5)))*(1-.16*abs(math.sin(a*7.5))-.05*abs(math.sin(a*19)))*(1.08 if abs(a)<.8 else .9)
            r=vel*o*(j/R);x=r*math.cos(a);y=r*math.sin(a);zz=.12*r*r/vel*math.cos(3*a)+.10*r*math.sin(a*7.5)*(j/R)+.0009*math.sin(r*900+a)
            v.append((cx+x*math.cos(ug)-y*math.sin(ug),cy+x*math.sin(ug)+y*math.cos(ug),zz+.0045*math.sin(j/R*1.5)));uv.append((x/vel/2.2+.5,y/vel/2.2+.5))
    for j in range(R):
        for i in range(K):f.append((j*(K+1)+i,j*(K+1)+i+1,(j+1)*(K+1)+i+1,(j+1)*(K+1)+i))
    return v,uv,f
Vv=[];Uv=[];Ff=[]
for cx,cy,ug,ve in((.008,0,0,.0165),(.0015,.0065,1.3,.0140),(.0015,-.0065,-1.3,.0140)):
    v,u,f=list_(cx,cy,ug,ve);o=len(Vv);Vv+=v;Uv+=u;Ff+=[tuple(i+o for i in q) for q in f]
for j in range(13):
    for i in range(8):
        a=i/8*6.2832;t=j/12;Vv.append((.008-.034*t,.0007*math.cos(a)+.003*t*t,.0007*math.sin(a)+.003*(1-t)));Uv.append((.02,.02+.01*i))
o=len(Vv)-13*8
for j in range(12):
    for i in range(8):Ff.append((o+j*8+i,o+j*8+(i+1)%8,o+j*8+8+(i+1)%8,o+j*8+8+i))
persun=mreza('persun',Vv,Ff);l=persun.data.uv_layers.new(name='UV')
for p in persun.data.polygons:
    for li,i in zip(p.loop_indices,p.vertices):l.data[li].uv=Uv[i]
m,ns,ls,b=M('m_persun');co=ns.new('ShaderNodeTexCoord');n=sum_(ns,ls,190,7,.7);c=ramp(ns,ls,n,[(.3,(.035,.15,.012)),(.55,(.085,.27,.025)),(.8,(.17,.40,.05))]);ls.new(c,b.inputs['Base Color']);b.inputs['Roughness'].default_value=.42
w=ns.new('ShaderNodeTexWave');w.wave_type='BANDS';w.inputs['Scale'].default_value=170;w.inputs['Distortion'].default_value=3;ls.new(co.outputs['Object'],w.inputs[0]);bump(ns,ls,b,w.outputs[1],.35,.0005);persun.data.materials.append(m)
# ---- TANJIR: tamnozelena glazura, mesingani trag na ivici, neglazirano dno
TA=[(.0003,.0065),(.05,.0065),(.078,.0068),(.088,.0085),(.094,.0125),(.100,.0165),(.118,.0195),(.1335,.0222),(.1352,.0218),(.1348,.0205),(.118,.0172),(.100,.0135),(.093,.0085),(.080,.0040),(.066,.0030),(.064,.0),(.060,.0),(.058,.0028),(.0003,.0032)]
tanjir=obrtno('tanjir',kriva(TA,DP//2),SEG,lambda r,z,a,t:(r*math.cos(a)*(1+.0022*math.cos(2*a)+.0012*math.cos(5*a)),r*math.sin(a)*(1+.0022*math.cos(2*a)+.0012*math.cos(5*a)),z+.0005*math.cos(3*a+1)*(r/.13)+N(V((r*math.cos(a),r*math.sin(a),0)),30)*.00035))
m,ns,ls,b=M('m_tanjir');co=ns.new('ShaderNodeTexCoord');sp=ns.new('ShaderNodeSeparateXYZ');ls.new(co.outputs['Object'],sp.inputs[0]);le=ns.new('ShaderNodeVectorMath');le.operation='LENGTH';mm=ns.new('ShaderNodeVectorMath');mm.operation='MULTIPLY';mm.inputs[1].default_value=(1,1,0);ls.new(co.outputs['Object'],mm.inputs[0]);ls.new(mm.outputs[0],le.inputs[0])
n=sum_(ns,ls,26,8,.65);c=ramp(ns,ls,n,[(.3,(.62,.54,.40)),(.55,(.74,.67,.53)),(.8,(.80,.75,.63))]);peg=mapa(ns,ls,sum_(ns,ls,520,2,.5),.70,.73,0,.75);c=mix(ns,ls,peg,c,(.18,.10,.045))
iv=mapa(ns,ls,le.outputs['Value'],.1312,.1330,0,1);c=mix(ns,ls,iv,c,(.30,.15,.05));ls.new(c,b.inputs['Base Color']);ls.new(mapa(ns,ls,n,.3,.7,.13,.26),b.inputs['Roughness']);bump(ns,ls,b,sum_(ns,ls,120,5),.12,.0008);tanjir.data.materials.append(m)
# ---- PRIBOR (viljuška 20 cm, nož 22 cm), duž y ose
def loft(ime,st,seg=20):
    v=[];f=[]
    for (y,x,z,w,h) in st:
        for i in range(seg):
            a=i/seg*2*math.pi;ca,sa=math.cos(a),math.sin(a);v.append((x+w/2*math.copysign(abs(ca)**.75,ca),y,z+h/2*math.copysign(abs(sa)**.9,sa)))
    n=len(st)
    for j in range(n-1):
        for i in range(seg):k=(i+1)%seg;f.append((j*seg+i,j*seg+k,(j+1)*seg+k,(j+1)*seg+i))
    f.append(tuple(reversed(range(seg))));f.append(tuple((n-1)*seg+i for i in range(seg)));return v,f
def gl(st,n=5):
    out=[]
    for i in range(len(st)-1):
        a,b=st[i],st[i+1]
        for k in range(n):
            t=k/n;t=t*t*(3-2*t);out.append(tuple(p+(q-p)*t for p,q in zip(a,b)))
    return out+[st[-1]]
dr=[(-.1,0,.0032,.003,.0012),(-.0985,0,.0032,.014,.0028),(-.09,0,.0032,.0185,.0034),(-.05,0,.0042,.0125,.0036),(0,0,.0068,.007,.0036),(.022,0,.0075,.0062,.0034)]
def sastavi(ime,L):
    V_=[];F_=[]
    for v,f in L:o=len(V_);V_+=v;F_+=[tuple(i+o for i in q) for q in f]
    return mreza(ime,V_,F_)
zub=[loft('z',gl([(.058,x*.85,.0046,.0044,.0019),(.075,x,.0042,.0036,.0018),(.093,x*1.02,.0066,.0028,.0015),(.0985,x*1.02,.0078,.0009,.0007)],4),12) for x in(-.0087,-.0029,.0029,.0087)]
sastavi('viljuska',[loft('d',gl(dr+[(.036,0,.0062,.015,.0026),(.048,0,.0050,.0225,.0022),(.061,0,.0046,.0228,.0020),(.063,0,.0046,.022,.0012)]))]+zub)
sastavi('noz',[loft('n',gl([(-.11,0,.003,.003,.001),(-.108,0,.0032,.014,.003),(-.09,0,.0036,.0185,.0048),(-.04,0,.0038,.0145,.0055),(-.006,0,.0036,.0115,.005),(.004,.001,.003,.0175,.0022),(.03,.0015,.003,.0205,.0018),(.07,.0008,.003,.0200,.0016),(.097,-.003,.003,.0125,.0014),(.110,-.0075,.003,.002,.0008)]))])
bpy.ops.wm.save_as_mainfile(filepath='/home/user/maks/jelo_nisko.blend' if NIZ else '/home/user/maks/jelo_visoko.blend');print('OK',[ (o.name,len(o.data.vertices)) for o in S.objects])
