import json,sys,os,urllib.request as u
def g(url):
    r=u.Request(url,headers={'User-Agent':'asset-fetch/1.0'});return u.urlopen(r,timeout=120).read()
def model(n,res='1k'):
    f=json.loads(g(f'https://api.polyhaven.com/files/{n}'))['blend' if 0 else 'gltf'][res]['gltf']
    d=f'ph/{n}';os.makedirs(d,exist_ok=True);open(f'{d}/{n}.gltf','wb').write(g(f['url']))
    for k,v in f['include'].items():
        os.makedirs(os.path.dirname(f'{d}/{k}'),exist_ok=True);open(f'{d}/{k}','wb').write(g(v['url']))
    print(n,sum(v['size'] for v in f['include'].values())//1024,'KB')
def tex(n,res='1k',maps=('Diffuse','nor_gl','Rough')):
    f=json.loads(g(f'https://api.polyhaven.com/files/{n}'));os.makedirs('ph/tex',exist_ok=True)
    for m in maps:
        if m in f: open(f'ph/tex/{n}_{m}.jpg','wb').write(g(f[m][res]['jpg']['url']))
    print(n,[k for k in f][:12])
def hdr(n,res='2k'):
    f=json.loads(g(f'https://api.polyhaven.com/files/{n}'));open(f'ph/{n}.hdr','wb').write(g(f['hdri'][res]['hdr']['url']));print(n)
from concurrent.futures import ThreadPoolExecutor as T
def s(f,*a):
    try:f(*a)
    except Exception as e:print('GRESKA',a,repr(e))
with T(8) as t:
    for n in ['yellow_onion','brass_candleholders','dining_chair_02','wine_bottles_01','GreenChair_01','round_wooden_table_01','round_wooden_table_02','food_lime_01','gallinera_chair','modern_arm_chair_01','bar_chair_round_01','fish_knife']:t.submit(s,model,n)
    for n in ['smoked_walnut_veneer','walnut_veneer','black_walnut_veneer_01','rough_linen','velour_velvet','wood_table_001']:t.submit(s,tex,n)
    for n in ['warm_restaurant_night','warm_restaurant','warm_bar']:t.submit(s,hdr,n)
