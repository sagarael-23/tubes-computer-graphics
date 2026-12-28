// Moh Angga Rusmana, 5520125096
// Integrasi semua modul
import * as THREE from 'three';
import {createRoom} from './scene.js';
import {createObjects} from './objects.js';
import {setupCamera} from './camera.js';
import { setupTransform } from './transform.js';
import {setupLights} from './lights.js';

const view = document.getElementById('view');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
view.appendChild(renderer.domElement);

const scene = new THREE.Scene();
createRoom(scene);
const benda = createObjects(scene);
const { camera, orbit } = setupCamera(renderer.domElement);
setupTransform({ scene, camera, orbit, dom: renderer.domElement, benda });
setupLights(scene, benda.find(o => o.name === 'Lampu gantung'));

let flat = false, wire = false;
const setiapMaterial = fn => scene.traverse(o => { if (o.isMesh) { fn(o.material); o.material.needsUpdate = true; } });
document.getElementById('shading').onclick = e => {
  flat = !flat; setiapMaterial(m => { m.flatShading = flat; });
  e.target.textContent = flat ? 'Smooth shading' : 'Flat shading';
};
document.getElementById('wire').onclick = () => { wire = !wire; setiapMaterial(m => { m.wireframe = wire; }); };

new ResizeObserver(() => {
  const w = view.clientWidth, h = view.clientHeight;
  renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
}).observe(view);
renderer.setAnimationLoop(() => { orbit.update(); renderer.render(scene, camera); });
