import bpy,sys,math
bpy.ops.wm.open_mainfile(filepath='/home/user/maks/sala.blend');S=bpy.context.scene
kind,w,h,spp,out=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),sys.argv[5]
c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);S.collection.objects.link(o);S.camera=o
if kind=='env':
    c.type='PANO';c.panorama_type='EQUIRECTANGULAR';o.location=(0,.45,.95);o.rotation_euler=(math.pi/2,0,0)
    for m in bpy.data.materials:
        if m.name.startswith('sij'):m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=60
    S.render.image_settings.file_format='HDR'
else:
    c.lens=float(sys.argv[6]) if len(sys.argv)>6 else 28;o.location=(0,-.35,1.12);o.rotation_euler=(math.radians(float(sys.argv[7]) if len(sys.argv)>7 else 92),0,0);c.sensor_width=36
    fs=float(sys.argv[8]) if len(sys.argv)>8 else 0
    if fs:c.dof.use_dof=True;c.dof.focus_distance=1.4;c.dof.aperture_fstop=fs
    
    if not out.endswith('png'):S.render.image_settings.media_type='MULTI_LAYER_IMAGE'
    S.render.image_settings.file_format='PNG' if out.endswith('png') else 'OPEN_EXR_MULTILAYER'
S.cycles.samples=spp;S.cycles.use_denoising=True;S.cycles.max_bounces=6;S.cycles.sample_clamp_indirect=4;S.cycles.use_adaptive_sampling=True
S.render.resolution_x=w;S.render.resolution_y=h;S.render.resolution_percentage=100;S.render.filepath=out;S.render.use_persistent_data=True
bpy.ops.render.render(write_still=True)
