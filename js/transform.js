import * as THREE from 'three';
import { TransformControls } from 'three/addons/controls/TransformControls.js';

export function setupTransform({ scene, camera, orbit, dom, benda }) {
  const tc = new TransformControls(camera, dom);
  scene.add(tc.getHelper());
  tc.addEventListener('dragging-changed', e => { orbit.enabled = !e.value; });

  const pick = document.getElementById('pick');
  benda.forEach((o, i) => pick.add(new Option(o.name, i)));
  let aktif;
  const pilih = i => { aktif = benda[i]; pick.value = i; tc.attach(aktif); };
  pick.onchange = () => pilih(+pick.value);
  pilih(0);

  // klik (bukan drag) untuk memilih
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let x0, y0;
  dom.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; });
  dom.addEventListener('pointerup', e => {
    if (tc.axis || Math.hypot(e.clientX - x0, e.clientY - y0) > 4) return;
    const r = dom.getBoundingClientRect();
    ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(ndc, camera);
    let o = ray.intersectObjects(benda, true)[0]?.object;
    while (o && !benda.includes(o)) o = o.parent;
    if (o) pilih(benda.indexOf(o));
  });

  const all = s => document.querySelectorAll(s);
  all('[data-mode]').forEach(b => b.onclick = () => tc.setMode(b.dataset.mode));
  all('[data-move]').forEach(b => b.onclick = () => {
    const [axis, d] = b.dataset.move.split(','); aktif.position[axis] += +d;
  });
  all('[data-rot]').forEach(b => b.onclick = () => { aktif.rotation.y += THREE.MathUtils.degToRad(+b.dataset.rot); });
  all('[data-scale]').forEach(b => b.onclick = () => aktif.scale.multiplyScalar(+b.dataset.scale));
  document.getElementById('reset').onclick = () => {
    const { p, r, s } = aktif.userData.awal;
    aktif.position.copy(p); aktif.rotation.copy(r); aktif.scale.copy(s);
  };
}