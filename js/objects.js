// Mohamad Yusuf, 5520125048
// Semua Benda

import * as THREE from 'three';
import {woodTexture, photoMaterial} from './textures.js';

const mat = (color, extra = {}) => new THREE.MeshPhongMaterial({ color, shininess: 30, ...extra });
const wood = mat(0xffffff, { map: woodTexture() });

function mesh(geo, material, x = 0, y = 0, z = 0, parent) {
  const m = new THREE.Mesh(geo, material);
  m.position.set(x, y, z); m.castShadow = m.receiveShadow = true;
  parent?.add(m); return m;
}
const box = (w, h, d, m, x, y, z, p) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z, p);
const cyl = (rt, rb, h, m, x, y, z, p, seg = 20) => mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m, x, y, z, p);

function meja() {
  const g = new THREE.Group();
  box(2.2, .12, 1.3, wood, 0, .8, 0, g);
  for (const x of [-.95, .95]) for (const z of [-.5, .5]) box(.12, .75, .12, wood, x, .37, z, g);
  return g;
}
function bangku() {
  const g = new THREE.Group();
  box(2, .1, .45, wood, 0, .45, 0, g);
  for (const x of [-.85, .85]) box(.1, .4, .4, wood, x, .2, 0, g);
  return g;
}
function teko() {
  const g = new THREE.Group(), m = mat(0x2f6f6a, { shininess: 90 });
  mesh(new THREE.SphereGeometry(.22, 24, 16), m, 0, .22, 0, g);
  cyl(.08, .1, .06, m, 0, .45, 0, g);
  cyl(.03, .06, .3, m, .27, .27, 0, g).rotation.z = -Math.PI / 4;
  mesh(new THREE.TorusGeometry(.14, .03, 10, 24), m, -.22, .24, 0, g);
  return g;
}
function gelasKopi() {
  const g = new THREE.Group();
  const keramik = mat(0xf2eee6, { shininess: 80, side: THREE.DoubleSide });
  const kopi = mat(0x3b1f0e, { shininess: 100 });

  cyl(.17, .15, .02, keramik, 0, .01, 0, g);        // tatakan
  cyl(.085, .085, .01, keramik, 0, .025, 0, g);     // dasar gelas
  mesh(new THREE.CylinderGeometry(.11, .085, .2, 24, 1, true), keramik, 0, .12, 0, g); // badan
  mesh(new THREE.CircleGeometry(.106, 24), kopi, 0, .19, 0, g).rotation.x = -Math.PI / 2; // kopi
  mesh(new THREE.TorusGeometry(.05, .013, 10, 24), keramik, .14, .12, 0, g); // gagang
  return g;
}
function pot() {
  const g = new THREE.Group(), daun = mat(0x3f8f45);
  cyl(.28, .2, .4, mat(0xa4522f), 0, .2, 0, g);
  [[0, .7, 0], [.18, .55, .05], [-.17, .57, -.05]].forEach(([x, y, z]) =>
    mesh(new THREE.IcosahedronGeometry(.25, 1), daun, x, y, z, g));
  return g;
}
function rak() {
  const g = new THREE.Group();
  for (const x of [-.7, .7]) box(.08, 1.6, .4, wood, x, .8, 0, g);
  for (const y of [.15, .65, 1.15, 1.6]) box(1.48, .07, .4, wood, 0, y, 0, g);
  [0xb33a3a, 0xd9a441, 0x3a6ea5].forEach((c, i) => cyl(.12, .12, .28, mat(c), -.4 + i * .4, .82, 0, g));
  return g;
}
function lampu() {
  const g = new THREE.Group();
  cyl(.01, .01, .8, mat(0x222222), 0, .55, 0, g);
  cyl(.08, .32, .3, mat(0x6b3f22), 0, 0, 0, g);
  const bulb = mesh(new THREE.SphereGeometry(.1, 16, 12), mat(0xfff2b0, { emissive: 0xffcc66 }), 0, -.18, 0, g);
  bulb.castShadow = false;
  const light = new THREE.PointLight(0xffc477, 0, 9, 1.5); light.position.y = -.3; g.add(light);
  g.userData.bulb = bulb; g.userData.light = light;
  return g;
}
function bingkai() {
  const g = new THREE.Group();
  box(1.76, 1.36, .08, wood, 0, 0, 0, g);
  mesh(new THREE.PlaneGeometry(1.6, 1.2), photoMaterial(), 0, 0, .05, g);
  return g;
}

export function createObjects(scene) {
  const daftar = [
    ['Meja', meja(), [0, 0, 0]], ['Bangku depan', bangku(), [0, 0, 1.1]],
    ['Bangku belakang', bangku(), [0, 0, -1.1]], ['Teko', teko(), [.3, .86, 0]],
    ['Gelas kopi 1', gelasKopi(), [-.5, .86, .25]],
    ['Gelas kopi 2', gelasKopi(), [.7, .86, -.3]],
    ['Pot tanaman', pot(), [2.8, 0, 2]], ['Rak toples', rak(), [2.5, 0, -2.6]],
    ['Lampu gantung', lampu(), [0, 2.4, 0]], ['Foto kelompok', bingkai(), [-.8, 1.8, -2.88]],
  ];
  return daftar.map(([name, obj, pos]) => {
    obj.name = name; obj.position.set(...pos); scene.add(obj);
    obj.userData.awal = { p: obj.position.clone(), r: obj.rotation.clone(), s: obj.scale.clone() };
    return obj;
  });
}
