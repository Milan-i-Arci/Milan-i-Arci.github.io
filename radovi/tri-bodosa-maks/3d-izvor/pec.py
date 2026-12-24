# pečenje: visoka mreža -> teksture niske mreže; izvoz u base64 za three.js (radi i preko file://)
import bpy,sys,numpy as np,json,os,math
V=dict(paprika=1024,poklopac=512,peteljka=256,fil=1024,sos=1024,pire=1024,persun=512,tanjir=1024,zrno=0)
samo=sys.argv[1:] or list(V);os.makedirs('pec',exist_ok=True)
bpy.ops.wm.open_mainfile(filepath='/home/user/maks/jelo_visoko.blend');S=bpy.context.scene;S.render.engine='CYCLES'
H={n:bpy.data.objects[n] for n in V}
for n,o in H.items():o.name='V_'+n
with bpy.data.libraries.load('/home/user/maks/jelo_nisko.blend') as (a,b):b.objects=[n for n in V]
Lo={}
for o in b.objects:S.collection.objects.link(o);Lo[o.name]=o
for o in S.objects:o.hide_render=True
S.render.bake.use_selected_to_active=True;S.render.bake.margin=8
for n in samo:
    lo=Lo[n];hi=H[n];sz=V[n];me=lo.data;me.calc_loop_triangles()
    # geometrija: temena po (teme,uv)
    uvl=me.uv_layers.active.data if me.uv_layers else None;mp={};P=[];Nn=[];U=[];I=[]
    cn=me.corner_normals
    for t in me.loop_triangles:
        for li in t.loops:
            vi=me.loops[li].vertex_index;u=tuple(round(x,5) for x in uvl[li].uv) if uvl else (0,0);k=(vi,u)
            if k not in mp:mp[k]=len(P);P.append(tuple(me.vertices[vi].co));Nn.append(tuple(cn[li].vector) if n=='persun' else tuple(me.vertices[vi].normal));U.append(u)
            I.append(mp[k])
    np.savez(f'pec/{n}.npz',P=np.array(P,'f4'),N=np.array(Nn,'f4'),U=np.array(U,'f4'),I=np.array(I,'u4'));print(n,len(P),len(I)//3)
    if not sz:continue
    lo.hide_render=hi.hide_render=False
    m=bpy.data.materials.new('p');m.use_nodes=True;me.materials.clear();me.materials.append(m);tn=m.node_tree.nodes.new('ShaderNodeTexImage');m.node_tree.nodes.active=tn
    bpy.ops.object.select_all(action='DESELECT');hi.select_set(True);lo.select_set(True);bpy.context.view_layer.objects.active=lo
    S.render.bake.cage_extrusion=.0035 if n!='persun' else .0006;S.render.bake.max_ray_distance=.008 if n!='persun' else .0015
    for tip,spp in(('DIFFUSE',4),('ROUGHNESS',4),('NORMAL',8),('AO',48)):
        im=bpy.data.images.new(f'{n}_{tip}',sz,sz,float_buffer=False);im.colorspace_settings.name='sRGB' if tip=='DIFFUSE' else 'Non-Color';tn.image=im;S.cycles.samples=spp
        kw=dict(pass_filter={'COLOR'}) if tip=='DIFFUSE' else {}
        if tip=='AO':S.world=S.world or bpy.data.worlds.new('w');S.world.light_settings.distance=.03
        bpy.ops.object.bake(type=tip,**kw);im.filepath_raw=f'/home/user/maks/pec/{n}_{tip}.png';im.file_format='PNG';im.save()
    lo.hide_render=hi.hide_render=True
