// Naslovna scena: punjena paprika. 1 jedinica = 10 cm; modeli su u metrima, pa se množe sa 10.
// Tanjir 27 cm, paprika 7,5 cm visine, viljuška 20 cm, nož 22 cm, čaša za vino 21 cm.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, InstancedMesh, BufferGeometry, BufferAttribute, LatheGeometry, PlaneGeometry, Vector2, Vector3,
  Quaternion, Euler, Matrix4, Color, MeshPhysicalMaterial, MeshStandardMaterial, MeshBasicMaterial, ShaderMaterial, Texture, DataTexture, SpotLight, PointLight, DirectionalLight,
  PMREMGenerator, EquirectangularReflectionMapping, HalfFloatType, RGBAFormat, LinearFilter, SRGBColorSpace, LinearSRGBColorSpace, RepeatWrapping, NeutralToneMapping,
  PCFShadowMap, DoubleSide, DataUtils, AdditiveBlending
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const st = x => x < 0 ? 0 : x > 1 ? 1 : x, meko = x => { x = st(x); return x * x * x * (x * (6 * x - 15) + 10); };
const deo = (p, a, b) => meko((p - a) / (b - a)), mesaj = (a, b, t) => a + (b - a) * t;
const bajtovi = s => { const b = atob(s), n = b.length, a = new Uint8Array(n); for (let i = 0; i < n; i++) a[i] = b.charCodeAt(i); return a.buffer; };

function mreza(d) {
  const P = new Uint16Array(bajtovi(d.p)), N = new Int8Array(bajtovi(d.n)), U = new Uint16Array(bajtovi(d.u)), k = P.length / 3;
  const p = new Float32Array(P.length), n = new Float32Array(N.length), u = new Float32Array(U.length);
  for (let i = 0; i < k; i++) for (let j = 0; j < 3; j++) { p[i * 3 + j] = P[i * 3 + j] / 65535 * d.s + d.o[j]; n[i * 3 + j] = N[i * 3 + j] / 127; }
  for (let i = 0; i < u.length; i++) u[i] = U[i] / 65535 * d.us;
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(p, 3)); g.setAttribute('normal', new BufferAttribute(n, 3)); g.setAttribute('uv', new BufferAttribute(u, 2));
  g.setIndex(new BufferAttribute(new Uint16Array(bajtovi(d.i)), 1)); return g;
}

// Kamera i položaj prizora po toku skrola: [p, visina, udaljenost, visina pogleda, bočno]
const KAMERA = {
  siroko: [[0, 1.95, 7.3, .62, 0], [.16, 1.35, 6.4, .75, 0], [.34, 4.35, 10.2, 4.1, 0], [.64, 4.35, 10.2, 4.1, 0], [.84, 1.7, 7.0, .8, 0], [1, 2.35, 9.4, .95, 0]],
  usko: [[0, 2.35, 9.6, .5, 0], [.16, 1.7, 8.4, .7, 0], [.34, 4.4, 16.8, 4.1, 0], [.64, 4.4, 16.8, 4.1, 0], [.84, 2.2, 9.4, .75, 0], [1, 3.4, 13, .8, 0]]
};
// pomeraj slike u delovima ekrana, da tekst uvek ima svoje mesto: [p, x, y]
const POMERAJ = { siroko: [[0, .19, .12], [.16, .17, .08], [.34, .19, .035], [.64, .19, .035], [.84, .12, .06], [1, 0, .17]], usko: [[0, 0, .20], [.16, 0, .06], [.34, 0, -.105], [.64, 0, -.105], [.84, 0, .05], [1, 0, .15]] };
function tok(K, p) {
  let i = 0; while (i < K.length - 2 && p > K[i + 1][0]) i++;
  const a = K[i], b = K[i + 1], t = meko((p - a[0]) / (b[0] - a[0])); return a.map((v, j) => mesaj(v, b[j], t));
}

function napravi(platno, D, opc) {
  const R = new WebGLRenderer({ canvas: platno, alpha: true, antialias: true, powerPreference: 'high-performance' });
  R.toneMapping = NeutralToneMapping; R.toneMappingExposure = .8; R.shadowMap.enabled = true; R.shadowMap.type = PCFShadowMap; R.setClearColor(0, 0);
  const S = new Scene(), C = new PerspectiveCamera(26, 1, .5, 60);

  /* svetlo: sala restorana, izračunata oko samog stola */
  const E = D.env, B = new Uint8Array(bajtovi(E.d)), H = new Uint16Array(E.w * E.h * 4);
  for (let y = 0; y < E.h; y++) for (let x = 0; x < E.w; x++) {
    const i = (y * E.w + x) * 4, j = ((E.h - 1 - y) * E.w + x) * 4, f = Math.pow(2, B[i + 3] - 136);
    H[j] = DataUtils.toHalfFloat(Math.min(B[i] * f, 6e4)); H[j + 1] = DataUtils.toHalfFloat(Math.min(B[i + 1] * f * .93, 6e4)); H[j + 2] = DataUtils.toHalfFloat(Math.min(B[i + 2] * f * 1.12, 6e4)); H[j + 3] = 15360;
  }
  const et = new DataTexture(H, E.w, E.h, RGBAFormat, HalfFloatType); et.mapping = EquirectangularReflectionMapping; et.colorSpace = LinearSRGBColorSpace; et.minFilter = et.magFilter = LinearFilter; et.needsUpdate = true;
  const pm = new PMREMGenerator(R); S.environment = pm.fromEquirectangular(et).texture; S.environmentIntensity = 1.1; S.environmentRotation.y = -Math.PI / 2; et.dispose(); pm.dispose();
  const sunce = new SpotLight('#ffe4c4', 360, 0, .36, .75, 2); sunce.position.set(-5.2, 8.2, 3.4); sunce.target.position.set(0, .3, 0); sunce.castShadow = true;
  sunce.shadow.mapSize.set(2048, 2048); sunce.shadow.camera.near = 4; sunce.shadow.camera.far = 18; sunce.shadow.radius = 5; sunce.shadow.bias = -.0004; sunce.shadow.normalBias = .018; S.add(sunce, sunce.target);
  const iza = new SpotLight('#ffb56a', 240, 0, .5, .8, 2); iza.position.set(4.6, 5.4, -6); iza.target.position.set(0, .8, 0); S.add(iza, iza.target);
  const hladno = new DirectionalLight('#ffe9d6', .5); hladno.position.set(3, 2, 6); S.add(hladno);

  /* materijali */
  const slike = [], maxA = R.capabilities.getMaxAnisotropy();
  function tex(uri, boja, pon) {
    const t = new Texture(); t.colorSpace = boja ? SRGBColorSpace : ''; t.anisotropy = Math.min(8, maxA); t.wrapS = RepeatWrapping; if (pon) { t.wrapT = RepeatWrapping; t.repeat.set(...pon); }
    const im = new Image(); slike.push(new Promise((ok, ne) => { im.onload = () => { t.image = im; t.needsUpdate = true; ok(); }; im.onerror = ne; })); im.src = uri; return t;
  }
  // svetlost koja blago prolazi kroz hranu: topliji i mekši prelaz ka senci
  function prozirno(m, boja, jac) {
    m.onBeforeCompile = s => {
      s.uniforms.pBoja = { value: new Color(boja) }; s.uniforms.pJac = { value: jac };
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 pBoja;uniform float pJac;')
        .replace('#include <opaque_fragment>', `float pRub=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.2);
        outgoingLight+=diffuseColor.rgb*pBoja*pJac*(.35+pRub);\n#include <opaque_fragment>`);
    }; return m;
  }
  function mat(n, o) {
    const t = D.t[n], q = Object.assign({ map: tex(t.c, 1), normalMap: tex(t.n) }, o); const orm = tex(t.m);
    q.roughnessMap = q.aoMap = orm; q.roughness = q.roughness || 1; q.aoMapIntensity = 1; if (n === 'tanjir') { q.metalnessMap = orm; q.metalness = 1; } return new MeshPhysicalMaterial(q);
  }
  const mPap = prozirno(mat('paprika', { clearcoat: .8, clearcoatRoughness: .2, envMapIntensity: 1.5, normalScale: new Vector2(1.1, 1.1), side: DoubleSide }), '#ff3a10', .09);
  const mPok = prozirno(mat('poklopac', { clearcoat: .8, clearcoatRoughness: .16, envMapIntensity: 1.5, side: DoubleSide }), '#ff3a10', .09);
  const mFil = prozirno(mat('fil', { normalScale: new Vector2(1.4, 1.4), clearcoat: .22, clearcoatRoughness: .35 }), '#ff9a5a', .12);
  const mSos = prozirno(mat('sos', { clearcoat: 1, clearcoatRoughness: .07, normalScale: new Vector2(.9, .9), envMapIntensity: 1.7 }), '#ff3a10', .07);
  const mPire = prozirno(mat('pire', { normalScale: new Vector2(1.1, 1.1), clearcoat: .12, clearcoatRoughness: .4 }), '#ffd896', .16);
  const mPer = prozirno(mat('persun', { side: DoubleSide }), '#9dff4a', .3);
  const mPet = prozirno(mat('peteljka', {}), '#b6e04a', .12), mTan = mat('tanjir', { clearcoat: .6, clearcoatRoughness: .08 });
  const mZrno = prozirno(new MeshPhysicalMaterial({ color: '#efdcb4', roughness: .34, clearcoat: .35, clearcoatRoughness: .3 }), '#ffe2ac', .25);
  const mCelik = new MeshPhysicalMaterial({ color: '#d8b06a', metalness: 1, roughness: .2 });
  const mStaklo = new MeshPhysicalMaterial({ color: '#ffffff', roughness: .03, metalness: 0, transparent: true, opacity: .13, side: DoubleSide, envMapIntensity: 2.4, depthWrite: false, specularIntensity: 1 });

  mStaklo.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'float gR=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.4);diffuseColor.a=mix(.05,.62,gR);outgoingLight+=vec3(1.,.86,.64)*gR*.10;\n#include <opaque_fragment>'); };

  /* jelo: grupa u merama i osama modela (z nagore) */
  const jelo = new Group(); jelo.rotation.x = -Math.PI / 2; jelo.scale.setScalar(10); const nosac = new Group(); nosac.add(jelo); S.add(nosac);
  const delovi = [], KAD = { tanjir: [0, .01, .98, .99], sos: [.215, .335, .655, .715], pire: [.18, .31, .675, .74], paprika: [.215, .33, .66, .725], fil: [.165, .30, .705, .795], poklopac: [.15, .28, .755, .825], persun: [.14, .26, .765, .83] };
  const e = (x, y, z) => new Quaternion().setFromEuler(new Euler(x, y, z, 'ZYX'));
  function dodaj(ime, m, A, Br, B, Brr, red, tab, mer) {
    const o = new Mesh(mreza(D.m[ime]), m); if (ime === 'sos') o.scale.set(.88, .88, 1); o.castShadow = o.receiveShadow = true; const g = new Group(); g.add(o); jelo.add(g);
    delovi.push({ ime, g, A: new Vector3(...A), qa: e(...Br), B: new Vector3(...B), qb: e(...Brr), red, tab, m: mer || 1 }); return g;
  }
  const UZ = opc.usko;
  const X = UZ ? .072 : .083, Z1 = UZ ? .135 : .128, Z2 = -.008, Z3 = UZ ? -.142 : -.136;
  const O = [0, 0, .395]; // središte lebdenja iznad stola (m)
  const T = (x, z, y = 0) => [O[0] + x, O[1] + y, O[2] + z];
  dodaj('tanjir', mTan, [0, 0, 0], [0, 0, 0], [0, .02, .02], [0, 0, .5], 0);
  dodaj('sos', mSos, [0, 0, .0062], [0, 0, 0], T(X + .002, Z2 + .002), [.80, .12, .5], .10, 4, .74);
  dodaj('pire', mPire, [.046, .014, .0085], [0, 0, 0], T(-X, Z3 - .012), [.24, 0, .7], .06, 5);
  dodaj('paprika', mPap, [-.022, -.004, .0088], [0, 0, .4], T(-X + .004, Z1 - .042), [.16, .10, 1.0], .16, 1);
  dodaj('fil', mFil, [-.022, -.004, .0735], [0, 0, .4], T(-X, Z2 + .026), [.12, -.1, 1.3], .22, 3);
  const pk = dodaj('poklopac', mPok, [-.002, -.004, .0885], [.06, .42, .4], T(-X + .016, Z1 + .053), [.34, .30, 1.1], .28);
  const pet = new Mesh(mreza(D.m.peteljka), mPet); pet.castShadow = pet.receiveShadow = true; pk.add(pet);
  dodaj('persun', mPer, [.045, .012, .0405], [0, 0, .9], T(X + .004, Z3), [1.02, 0, -1.2], .02, 6); const persun = delovi[delovi.length - 1].g;
  persun.children[0].material = mPer;

  /* pirinač: u filu, a zatim kao šaka zrna u vazduhu */
  const fg = delovi.find(d => d.ime === 'fil').g.children[0].geometry, fp = fg.attributes.position, fn = fg.attributes.normal, BR = 190, zrna = new InstancedMesh(mreza(D.m.zrno), mZrno, BR), Zr = [];
  let sem = 11; const sl = () => (sem = (sem * 16807) % 2147483647) / 2147483647, vx = new Vector3(1, 0, 0);
  const fil = delovi.find(d => d.ime === 'fil');
  for (let i = 0; i < BR; i++) {
    let k; do k = Math.floor(sl() * fp.count); while (fp.getZ(k) < (i < 105 ? -.002 : -.05));
    const no = new Vector3().fromBufferAttribute(fn, k), po = new Vector3().fromBufferAttribute(fp, k).addScaledVector(no, .0003);
    const q = new Quaternion().setFromUnitVectors(vx, no).multiply(new Quaternion().setFromAxisAngle(vx, sl() * 6.28));
    const a = sl() * 6.283, c = sl() * 2 - 1, r = .036 * Math.cbrt(sl()), s = Math.sqrt(1 - c * c);
    Zr.push({ po, q, b: new Vector3(...T(X + s * Math.cos(a) * r, Z1 + .004 + c * r * .9, s * Math.sin(a) * r)), qb: new Quaternion(sl() - .5, sl() - .5, sl() - .5, sl() - .5).normalize(), f: sl(), v: .74 + sl() * .25 });
  }
  zrna.castShadow = zrna.receiveShadow = true; zrna.frustumCulled = false; jelo.add(zrna);

  /* sto */
  const mSto = new MeshPhysicalMaterial({ map: tex(D.t.sto.c, 1, [.17, .17]), normalMap: tex(D.t.sto.n, 0, [.17, .17]), roughnessMap: tex(D.t.sto.m, 0, [.17, .17]), color: '#5d3f2f', roughness: .85, clearcoat: .35, clearcoatRoughness: .28, envMapIntensity: .75 });
  const gs = new RoundedBoxGeometry(17, .34, 9.6, 5, .16), up = gs.attributes.position, uu = gs.attributes.uv; for (let i = 0; i < up.count; i++) uu.setXY(i, up.getZ(i), up.getX(i));
  const sto = new Mesh(gs, mSto); sto.position.set(0, -.17, .5); sto.receiveShadow = true; S.add(sto);
  // meka senka tik ispod tanjira
  const ms = new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { j: { value: 1 }, s: { value: 1 } }, vertexShader: 'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 v;uniform float j,s;void main(){float r=length(v);gl_FragColor=vec4(.012,.006,.003,j*.82*smoothstep(1.,.45-.3*s,r));}' });
  const senka = new Mesh(new PlaneGeometry(3.3, 3.3), ms); senka.rotation.x = -Math.PI / 2; senka.position.y = .004; S.add(senka);

  /* postavljen sto: pribor, salveta, čaša, lampa */
  const post = new Group(); S.add(post);
  const komad = (g, m, x, y, z, ry = 0) => { const o = new Mesh(g, m); o.position.set(x, y, z); o.rotation.y = ry; o.castShadow = o.receiveShadow = true; post.add(o); return o; };
  const lath = (P, n = 72) => { const v = P.map(q => new Vector2(q[0], q[1])); return new LatheGeometry(v, n); };
  const mLan = new MeshPhysicalMaterial({ map: tex(D.t.lan.c, 1, [1.6, 3]), normalMap: tex(D.t.lan.n, 0, [1.6, 3]), roughness: .95, color: '#2f6b50', sheen: .5, sheenColor: new Color('#7fb096'), sheenRoughness: .6 });
  const gl = new RoundedBoxGeometry(1, .07, 2.35, 6, .034); { const p = gl.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + .012 * Math.sin(p.getZ(i) * 2.1 + p.getX(i) * 1.7)); gl.computeVertexNormals(); }
  komad(gl, mLan, -2.2, .05, .12, .03); { const g2 = gl.clone(); g2.scale(.96, .8, .985); komad(g2, mLan, -2.21, .105, .12, .035); }
  const pribor = n => { const g = mreza(D.m[n]); g.rotateX(-Math.PI / 2); g.scale(10, 10, 10); return g; };
  komad(pribor('viljuska'), mCelik, -2.2, .14, .1, .035); komad(pribor('noz'), mCelik, 1.78, .0, .1, -.02);
  const caja = [[.36, 0], [.355, .015], [.2, .035], [.06, .06], [.038, .14], [.035, .5], [.036, .82], [.06, .92], [.2, 1.02], [.36, 1.2], [.42, 1.42], [.415, 1.65], [.37, 1.92], [.33, 2.12]];
  const glat = (P, n) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const t = k / n; o.push([0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t))); } } o.push(P[P.length - 1]); return o; };
  const ca = komad(lath(glat(caja, 6), 80), mStaklo, 2.35, 0, -1.55); ca.castShadow = false; ca.renderOrder = 3;
  const vino = new MeshPhysicalMaterial({ color: '#3a0410', roughness: .06, clearcoat: 1, clearcoatRoughness: .02, transparent: true, opacity: .94 });
  const vp = glat(caja.slice(8, 11), 6).map(q => [q[0] * .955, q[1] + .012]); komad(lath([[0.0001, 1.0], ...vp, [vp[vp.length - 1][0] * .97, 1.425], [.0001, 1.42]], 64), vino, 2.35, 0, -1.55).renderOrder = 2;
  const mMes = new MeshStandardMaterial({ color: '#c79445', metalness: 1, roughness: .26 }), lx = -2.75, lz = -2.35;
  komad(lath([[.0001, .09], [.40, .085], [.43, .06], [.43, .0]]), mMes, lx, 0, lz); komad(lath([[.045, .08], [.03, .16], [.028, 1.62], [.0001, 1.64]], 24), mMes, lx, 0, lz);
  const mAb = new MeshStandardMaterial({ color: '#f1dfbb', roughness: .9, side: DoubleSide, emissive: '#ff9a48', emissiveIntensity: 1.35 }); const ab = komad(lath([[.62, 1.22], [.6, 1.24], [.36, 1.95], [.345, 1.96]], 64), mAb, lx, 0, lz); ab.castShadow = false; mAb.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vY;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvY=position.y;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vY;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance*=.45+.95*exp(-pow((vY-1.45)/.32,2.));'); };
  const lampa = new PointLight('#ffa552', 7, 9, 2); lampa.position.set(lx, 1.3, lz); post.add(lampa);

  /* para iznad toplog jela */
  const mp = new ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { t: { value: 0 }, j: { value: 1 } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 v;uniform float t,j;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    float m(vec2 p){return n(p)*.55+n(p*2.1+3.)*.3+n(p*4.3+7.)*.15;}
    void main(){vec2 p=v;float y=p.y;p.x+=(m(vec2(y*2.2-t*.16,t*.05))-.5)*.62*y;p.x+=sin(y*5.-t*.5)*.035*y;
    float s=smoothstep(.34*(.35+y*.8),0.,abs(p.x-.5)),f=m(vec2(p.x*7.,y*2.6-t*.26));f=smoothstep(.42,.80,f);
    gl_FragColor=vec4(vec3(1.,.95,.87),s*f*.20*j*smoothstep(0.,.18,y)*smoothstep(1.,.35,y));}` });
  const para = new Mesh(new PlaneGeometry(2.4, 3.6), mp); para.position.set(-.05, 2.45, .15); para.renderOrder = 5; S.add(para);

  let W = 1, V = 1, usko = false, p = 0, mis = [0, 0], misc = [0, 0];
  const v1 = new Vector3(), q1 = new Quaternion(), m1 = new Matrix4(), sk = new Vector3(), oz = {}, mf = new Matrix4(), po = new Vector3();
  function stanje(P, sad) {
    p = P; const s = sad / 1000, lebdi = st((P - .2) / .12) * st((.76 - P) / .12);
    delovi.forEach((d, i) => {
      const t4 = KAD[d.ime], a = deo(P, t4[0], t4[1]), z = deo(P, t4[2], t4[3]), k = a * (1 - z);
      d.k = k; const lk = d.ime === 'fil' ? .15 : d.ime === 'poklopac' ? .06 : .02; d.g.position.lerpVectors(d.A, d.B, k); d.g.position.z += 2 * k * (1 - k) * lk; if (d.ime === 'fil') { const s2 = k * k * (3 - 2 * k); d.g.position.x = mesaj(d.A.x, d.B.x, s2 * k); d.g.position.z = d.A.z + (d.B.z - d.A.z) * k + 4 * k * (1 - k) * .05 + (1 - Math.pow(1 - st(k * 3), 2)) * (1 - k) * .10; }
      d.g.scale.setScalar(mesaj(1, d.m, k));
    if (lebdi && d.tab) { d.g.position.z += Math.sin(s * .8 + i * 1.7) * .0022 * k; }
      d.g.quaternion.slerpQuaternions(d.qa, d.qb, k); if (lebdi) d.g.quaternion.premultiply(q1.setFromEuler(new Euler(0, Math.sin(s * .45 + i) * .035 * k, Math.sin(s * .33 + i * 2) * .10 * k)));
    });
    // tanjir se odmakne nadole i nestane iz kadra dok sastojci lebde
    const ta = delovi[0]; ta.g.position.z = mesaj(0, .10, deo(P, .13, .22)) * (1 - deo(P, .8, .9)) + 0; if (P > .22 && P < .8) ta.g.position.z -= .34 * deo(P, .22, .33) * (1 - deo(P, .66, .8));
    const vuk = ta.g.position.z; delovi.forEach((d, i) => { if (i) d.g.position.z += Math.max(vuk, P > .5 ? 0 : vuk) * (1 - d.k); });
    fil.g.updateMatrix(); mf.copy(fil.g.matrix);
    Zr.forEach((r, i) => {
      const a = deo(P, .20 + r.f * .04, .32 + r.f * .03), z = deo(P, .665 + r.f * .02, .735 + r.f * .02), k = i % 5 === 0 ? 0 : a * (1 - z);
      v1.copy(r.po).applyMatrix4(mf); q1.copy(fil.g.quaternion).multiply(r.q); v1.lerp(r.b, k); if (k > .01) { v1.z += (Math.sin(s * .7 + r.f * 30) * .0018 + Math.sin(k * 3.14) * .01) * k; }
      q1.slerp(r.qb, k); sk.setScalar(r.v * mesaj(1, 1.25, k)); zrna.setMatrixAt(i, m1.compose(v1, q1, sk));
    }); zrna.instanceMatrix.needsUpdate = true;
    const viso = deo(P, .16, .34) * (1 - deo(P, .64, .8)) * 3.7; sunce.position.y = 8.2 + viso; sunce.target.position.y = .3 + viso; iza.position.y = 5.4 + viso; iza.target.position.y = .8 + viso;
    ms.uniforms.j.value = 1 - st(vuk / .09); ms.uniforms.s.value = st(vuk / .1); senka.visible = vuk < .09;
    post.visible = P > .5; const po2 = deo(P, .8, .93); post.position.y = 0; mp.uniforms.t.value = s; mp.uniforms.j.value = opc.mirno ? .5 : 1 - st((P - .1) / .06) + st((P - .93) / .06); para.visible = mp.uniforms.j.value > .01;
    void po2;
    const G = usko ? 'usko' : 'siroko', c = tok(KAMERA[G], P), o = tok(POMERAJ[G], P);
    misc[0] += (mis[0] - misc[0]) * .05; misc[1] += (mis[1] - misc[1]) * .05;
    const dah = opc.mirno ? 0 : 1; C.position.set(c[4] + Math.sin(s * .22) * .09 * dah + misc[0] * .35, c[1] + Math.sin(s * .17 + 1) * .04 * dah - misc[1] * .16, c[2]); C.lookAt(0, c[3], 0);
    C.setViewOffset(W, V, -o[1] * W, -o[2] * V, W, V); C.updateMatrixWorld();
    delovi.forEach(d => { if (d.tab) { po.setFromMatrixPosition(d.g.matrixWorld); oznaka(d.tab, d.g); } d.g.visible = !(d.ime === 'tanjir' && P > .34 && P < .64); });
    po.set(...T(X, Z1 + .004)); jelo.localToWorld(po); po.y -= dole[2]; proj(2, po);
  }
  function proj(n, w) { v1.copy(w).project(C); oz[n] = [(v1.x * .5 + .5) * W, (-v1.y * .5 + .5) * V]; }
  const dole = { 1: .56, 2: .50, 3: .52, 4: .56, 5: .30, 6: .34 };
  const sred = { 1: .037, 3: -.022, 5: .014, 4: 0, 6: 0 };
  function oznaka(n, g) { g.updateWorldMatrix(true, false); po.set(0, 0, sred[n] || 0).applyMatrix4(g.matrixWorld); po.y -= dole[n]; proj(n, po); }
  return {
    R, S, C, oz, slike: Promise.all(slike), delovi,
    velicina(w, h) { W = w; V = h; usko = w / h < .9; C.aspect = w / h; C.fov = usko ? 24 : 26; R.setPixelRatio(Math.min(devicePixelRatio || 1, opc.dpr || 2)); R.setSize(w, h, false); C.updateProjectionMatrix(); },
    mis(x, y) { mis = [x, y]; }, crtaj(P, sad) { stanje(P, sad); R.render(S, C); },
    ugasi() { S.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) for (const k in o.material) { const t = o.material[k]; if (t && t.isTexture) t.dispose(); } }); R.dispose(); }
  };
}
window.TBScena = { napravi };
