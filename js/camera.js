
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export function setupCamera(dom) {
  const camera = new THREE.PerspectiveCamera(60, 1, .1, 100);
  const orbit = new OrbitControls(camera, dom);
  orbit.enableDamping = true;
  function lihat(pos, target) {
    orbit.enableDamping = false; orbit.update();          // hentikan sisa gerakan
    camera.position.set(...pos); orbit.target.set(...target); orbit.update();
    orbit.enableDamping = true;
  }
  const views = {
    viewFront: [[0, 1.6, 8], [0, 1.2, 0]],
    viewTop: [[0, 9, .001], [0, 0, 0]],   // .001: hindari arah pandang sejajar vektor up
    viewFree: [[5, 4, 6], [0, .8, 0]],
  };
  for (const [id, v] of Object.entries(views)) document.getElementById(id).onclick = () => lihat(...v);
  lihat(...views.viewFree);
  return { camera, orbit };
}