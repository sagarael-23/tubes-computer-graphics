// Moh Angga Rusmana, 5520125096
// Lantai, dinding, dan tiang
import * as THREE from 'three';
import {woodTexture} from './textures.js';

export function createRoom(scene) {
    const phong = o => new THREE.MeshPhongMaterial(o);
    const add = (geo, m, x, y, z) => {
        const o = new THREE.Mesh(geo, m);
        o.position.set(x, y, z);
        o.receiveShadow = true;
        scene.add(o);
        return o;
    };

    add(new THREE.BoxGeomtry(7, .1, 6), phong({
        map: woodTexture('#9c7248', 3)
    }), 0, -.05, 0);
    const bambu = phong({ color: 0xc8a75c });
    const batang = new THREE.CylinderGeometry(.075, .075, 2.7, 10);

  for (let x = -3.4; x <= 3.41; x += .17) add(batang, bambu, x, 1.35, -3);       // dinding belakang
  for (let z = -2.85; z <= .01; z += .17) add(batang, bambu, -3.45, 1.35, z);    // dinding kiri

  const tiang = phong({map : woodTexture('#5e3c22')});
  for (const [x, z] of [[3.4, -2.9], [3.4, 2.9], [-3.4, 2.9]]) add(new THREE.BoxGeometry(.18, 3, .18), tiang, x, 1.5, z);
}