import bpy,math,sys,random
from mathutils import Vector as V
bpy.ops.wm.open_mainfile(filepath='/home/user/maks/jelo_visoko.blend');S=bpy.context.scene;O=bpy.data.objects
kind=sys.argv[1];out=sys.argv[2];spp=int(sys.argv[3])
random.seed(5)
def zrna(R,n,par,kom):
    for i in range(n):
        c=O['zrno'].copy();S.collection.objects.link(c);kom(c,i)
W=bpy.data.worlds.new('w');S.world=W;W.use_nodes=True;nt=W.node_tree;e=nt.nodes.new('ShaderNodeTexEnvironment');e.image=bpy.data.images.load('/home/user/maks/okolina.hdr');nt.links.new(e.outputs[0],nt.nodes['Background'].inputs[0]);nt.nodes['Background'].inputs[1].default_value=2.2
def L(p,s,en,c,t=(0,0,.05)):
    l=bpy.data.lights.new('l','AREA');l.size=s;l.energy=en;l.color=c;o=bpy.data.objects.new('l',l);S.collection.objects.link(o);o.location=p;o.rotation_euler=(V(t)-V(p)).to_track_quat('-Z','Y').to_euler()
L((-.45,-.1,.55),.22,3.2,(1,.86,.68));L((.5,.55,.4),.3,3.5,(1,.75,.48));L((0,-.8,.35),.5,.7,(.9,.95,1))
c=bpy.data.cameras.new('c');k=bpy.data.objects.new('c',c);S.collection.objects.link(k);S.camera=k;c.lens=60
if kind=='sve':
    for n,p,r in(('paprika',(-.022,-.004,.0088),.4),('poklopac',(-.012,-.004,.0835),.4),('fil',(-.022,-.004,.0735),.4),('sos',(0,0,.0062),0),('pire',(.046,.014,.0085),0),('persun',(.045,.012,.0405),.9)):
        O[n].location=p;O[n].rotation_euler=(0,0,r)
    O['poklopac'].rotation_euler=(.06,.42,.4);O['poklopac'].location=(-.002,-.004,.0885);O['peteljka'].location=O['poklopac'].location;O['peteljka'].rotation_euler=O['poklopac'].rotation_euler
    me=O['fil'].data;pv=[p for p in me.polygons if p.center.z>-.004]
    from mathutils import Quaternion as Q,Matrix
    for i in range(95):
        p=random.choice(pv);c2=O['zrno'].copy();S.collection.objects.link(c2)
        q=p.normal.to_track_quat('X','Z')@Q((1,0,0),random.random()*6.28)@Q((0,1,0),random.gauss(0,.35));c2.matrix_world=O['fil'].matrix_basis@Matrix.LocRotScale(p.center+p.normal*.0004,q,None)
    bpy.ops.mesh.primitive_plane_add(size=2);pl=bpy.context.object;m=bpy.data.materials.new('st');m.use_nodes=True;m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.05,.025,.014,1);pl.data.materials.append(m)
    k.location=(.0,-.5,.24);t=V((0,0,.045))
else:
    for o in list(O):
        if o.type=='MESH' and o.name!=kind and not(kind=='poklopac' and o.name=='peteljka'):o.hide_render=True
    bb=[V(q) for q in O[kind].bound_box];ce=sum(bb,V())/8;R=max((q-ce).length for q in bb);t=ce;k.location=ce+V((0,-1,.5)).normalized()*R*4.2
k.rotation_euler=(t-k.location).to_track_quat('-Z','Y').to_euler()
S.cycles.samples=spp;S.cycles.use_denoising=True;S.render.resolution_x=960 if kind=='sve' else 480;S.render.resolution_y=640 if kind=='sve' else 400;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.render.filepath=out;c.clip_start=.001
bpy.ops.render.render(write_still=True)
