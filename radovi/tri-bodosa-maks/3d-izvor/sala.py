# Sala restorana „Tri bođoša“ u stvarnim merama (m). Iz nje: pozadina naslovne i osvetljenje jela.
import bpy,math,random,sys,mathutils
V=mathutils.Vector; random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene; S.render.engine='CYCLES'; S.cycles.device='CPU'
def mat(n,c,r=.5,m=0,em=None,es=0,tex=None,sc=1,sheen=0,coat=0,tam=1):
    M=bpy.data.materials.new(n);M.use_nodes=True;b=M.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r;b.inputs['Metallic'].default_value=m
    b.inputs['Sheen Weight'].default_value=sheen;b.inputs['Coat Weight'].default_value=coat
    if em:b.inputs['Emission Color'].default_value=(*em,1);b.inputs['Emission Strength'].default_value=es
    if tex:
        N=M.node_tree.nodes;L=M.node_tree.links;co=N.new('ShaderNodeTexCoord');mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(sc,)*3
        L.new(co.outputs['Object'],mp.inputs[0])
        for k,i,cs in(('Diffuse','Base Color','sRGB'),('Rough','Roughness','Non-Color')):
            t=N.new('ShaderNodeTexImage');t.image=bpy.data.images.load(f'/home/user/maks/ph/tex/{tex}_{k}.jpg');t.image.colorspace_settings.name=cs;t.projection='BOX';t.projection_blend=.2
            L.new(mp.outputs[0],t.inputs[0])
            if k=='Diffuse' and tam!=1:
                g=N.new('ShaderNodeMix');g.data_type='RGBA';g.blend_type='MULTIPLY';g.inputs[0].default_value=1;g.inputs[7].default_value=(tam,tam*.86,tam*.74,1);L.new(t.outputs[0],g.inputs[6]);L.new(g.outputs[2],b.inputs[i])
            else:L.new(t.outputs[0],b.inputs[i])
    return M
zid=mat('zid',(.012,.045,.03),.75);plafon=mat('plafon',(.008,.02,.015),.9);pod=mat('pod',(.1,.05,.03),.3,tex='smoked_walnut_veneer',sc=.8,tam=.26)
orah=mat('orah',(.1,.05,.03),.4,tex='walnut_veneer',sc=.9,tam=.75);mesing=mat('mesing',(.72,.46,.18),.24,1)
somot=mat('somot',(.014,.075,.045),.8,sheen=.8);krem=mat('krem',(.8,.7,.52),.7,em=(1,.62,.28),es=5)
def dodaj(o,m):o.data.materials.clear();o.data.materials.append(m);return o
def kutija(x,y,z,a,b,c,m,r=.03):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z));o=bpy.context.object;o.scale=(a,b,c);bpy.ops.object.transform_apply(scale=True)
    if r:
        d=o.modifiers.new('b','BEVEL');d.width=r;d.segments=4;bpy.ops.object.shade_smooth()
    return dodaj(o,m)
def valjak(x,y,z,r,h,m,rr=None):
    bpy.ops.mesh.primitive_cone_add(vertices=48,radius1=r,radius2=rr or r,depth=h,location=(x,y,z));o=bpy.context.object;bpy.ops.object.shade_smooth();return dodaj(o,m)
# prostor: gost sedi u (0,0), gleda ka +y
kutija(0,5,-.05,16,16,.1,pod,0);kutija(0,5,3.95,16,16,.1,plafon,0)
kutija(0,11,2,16,.2,4,zid,0);kutija(-7,5,2,.2,16,4,zid,0);kutija(7,5,2,.2,16,4,zid,0);kutija(0,-3,2,16,.2,4,zid,0)
for i in range(110):kutija(-6.9+i*.1255,10.86,.95,.055,.06,1.9,orah,.008)
for i in range(120):kutija(-6.86,-2.8+i*.115,.95,.06,.05,1.9,orah,.008);kutija(6.86,-2.8+i*.115,.95,.06,.05,1.9,orah,.008)
kutija(0,10.84,1.93,14,.12,.05,mesing,.01)
# separei uz zadnji i bočne zidove
def separe(x,y,rot,n=8):
    s=[]
    s.append(kutija(0,0,.24,n*.24,.62,.46,somot,.06))
    for i in range(n):
        o=kutija((i-(n-1)/2)*.24,.26,.86,.236,.2,.86,somot,.095);s.append(o)
    e=bpy.data.objects.new('e',None);S.collection.objects.link(e)
    for o in s:o.parent=e
    e.location=(x,y,0);e.rotation_euler=(0,0,rot)
for x in(-4.6,-1.55,1.55,4.6):separe(x,10.2,0,10)
for y in(2.6,5.4,8):separe(-6.3,y,math.pi/2,9);separe(6.3,y,-math.pi/2,9)
def uvezi(n):
    a=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=f'/home/user/maks/ph/{n}/{n}.gltf');return [o for o in bpy.data.objects if o not in a]
def skloni(L):
    for o in L:o.location=(0,0,-60);o.hide_render=True
def kopija(L,x,y,z,r,sc=1):
    e=bpy.data.objects.new('e',None);S.collection.objects.link(e)
    for o in L:
        if o.type!='MESH':continue
        c=o.copy();S.collection.objects.link(c);c.parent=e;c.matrix_local=o.matrix_world
    e.location=(x,y,z);e.rotation_euler=(0,0,r);e.scale=(sc,)*3
bpy.context.view_layer.update()
stolica=uvezi('GreenChair_01');bpy.context.view_layer.update()
def sto(x,y,r=.42,lampa=True,st=()):
    valjak(x,y,.735,r,.03,orah);valjak(x,y,.717,r*.99,.012,mesing);valjak(x,y,.37,.03,.7,mesing);valjak(x,y,.012,r*.55,.024,mesing)
    if lampa:
        valjak(x,y,.755,.05,.012,mesing);valjak(x,y,.86,.006,.2,mesing);valjak(x,y,.985,.085,.1,krem,.05)
    for i in range(2):
        a=random.random()*6;px,py=x+math.cos(a)*r*.6,y+math.sin(a)*r*.6
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.038,location=(px,py,.87),segments=24,ring_count=12);o=bpy.context.object;o.scale=(1,1,1.25);dodaj(o,staklo);valjak(px,py,.79,.004,.07,staklo)
    for a in st:kopija(stolica,x+math.cos(a)*(r+.42),y+math.sin(a)*(r+.42),0,a-math.pi/2)
staklo=mat('staklo',(1,1,1),.02);staklo.node_tree.nodes['Principled BSDF'].inputs['Transmission Weight'].default_value=1
for x in(-5.2,-3.9,-2.2,-.9,.9,2.2,3.9,5.2):sto(x,9.45,.36,st=(-math.pi/2,))
for y in(2.6,5.4,8):sto(-5.45,y,.38,st=(0,));sto(5.45,y,.38,st=(math.pi,))
sto(-2.5,3.7,.5,st=(.4,2.2,4));sto(2.7,4.2,.5,st=(1,2.6,5));sto(-1,6.6,.5,st=(0,3.1));sto(1.7,7,.5,st=(.8,3.7));sto(-3.4,6.9,.45,st=(1.6,4.6));sto(3.7,7.1,.45,st=(1.6,4.6))
skloni(stolica)
# tri krošnje: mesingana stabla čije grane drže plafon
sijalice=[]
def grana(p,d,l,r,n,put):
    pts=[p];q=p.copy();dd=d.copy()
    for i in range(6):
        dd=(dd+V((random.gauss(0,.1),random.gauss(0,.1),random.gauss(0,.05)))).normalized()
        if q.z<2.7 and n<5:dd.z=max(dd.z,.16)
        if q.z>3.55:dd.z*=.2
        if q.z>3.72:dd.z=min(dd.z,-.02)
        q=q+dd*l/6;pts.append(q.copy())
    put.append((pts,r))
    if n==0:sijalice.append(q.copy());return
    if n<4:
        for k in(2,4):sijalice.append(pts[k]+V((0,0,-.03)))
    for k in range(random.choice((2,3,3)) if n<5 else 5):
        a=random.random()*6.283 if n==5 else 0
        ax=V((random.gauss(0,1),random.gauss(0,1),random.gauss(0,.4))).normalized()
        nd=(mathutils.Matrix.Rotation(random.uniform(.35,.8),3,ax)@dd).normalized()
        if n==5:nd=V((math.cos(k*1.257+a*.1),math.sin(k*1.257+a*.1),.9)).normalized()
        grana(pts[-1] if k<2 or n==5 else pts[3],nd,l*random.uniform(.68,.86),r*.6,n-1,put)
for i,(x,y) in enumerate(((-3.1,5.3),(.15,8.3),(3.2,5.8))):
    put=[];grana(V((x,y,0)),V((0,0,1)),1.7,.05,5,put)
    cu=bpy.data.curves.new('k','CURVE');cu.dimensions='3D';cu.bevel_depth=1;cu.bevel_resolution=2
    for pts,r in put:
        s=cu.splines.new('POLY');s.points.add(len(pts)-1)
        for j,p in enumerate(pts):s.points[j].co=(*p,1);s.points[j].radius=r*(1-.3*j/len(pts))
    o=bpy.data.objects.new('krosnja',cu);S.collection.objects.link(o);cu.materials.append(mesing)
print('sijalica',len(sijalice))
gr=[mat(f'sij{i}',(1,.8,.5),.5,em=(1,.62,.27),es=120) for i in range(3)]
me=[]
for i in range(3):
    bpy.ops.mesh.primitive_ico_sphere_add(radius=.0115,subdivisions=2);o=bpy.context.object;me.append(dodaj(o,gr[i]));o.location=(0,-50,0)
for j,p in enumerate(sijalice):
    c=me[j%3].copy();S.collection.objects.link(c);c.location=p;c.lightgroup=f'g{j%3}'
# svetlo krošnji koje stiže do stolova (mnogo sitnih sijalica = velika meka površina)
def povrsina(x,y,z,a,b,e,c,rot=(0,0,0)):
    l=bpy.data.lights.new('l','AREA');l.shape='RECTANGLE';l.size=a;l.size_y=b;l.energy=e;l.color=c;o=bpy.data.objects.new('l',l);S.collection.objects.link(o);o.location=(x,y,z);o.rotation_euler=rot;return o
for x,y in((-3.1,5.3),(.15,8.3),(3.2,5.8)):
    o=povrsina(x,y,3.7,2.6,2.6,70,(1,.72,.42));o.visible_camera=False;o.visible_glossy=False
for x in(-5,-1.7,1.7,5):o=povrsina(x,10.55,3.6,1.6,.1,16,(1,.7,.4),(math.radians(-20),0,0));o.visible_camera=False
for i in range(3):bpy.context.view_layer.lightgroups.add(name=f'g{i}')
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.004,.008,.007,1)
S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast'
bpy.ops.wm.save_as_mainfile(filepath='/home/user/maks/sala.blend')
