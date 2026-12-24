import bpy,numpy as np
bpy.ops.wm.open_mainfile(filepath='/home/user/maks/jelo_nisko.blend')
for n in('viljuska','noz'):
    me=bpy.data.objects[n].data;me.calc_loop_triangles()
    np.savez(f'pec/{n}.npz',P=np.array([v.co for v in me.vertices],'f4'),N=np.array([v.normal for v in me.vertices],'f4'),U=np.zeros((len(me.vertices),2),'f4'),I=np.array([i for t in me.loop_triangles for i in t.vertices],'u4'))
