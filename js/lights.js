// Moh Angga Rusmana, 5520125096
// Lampu dan cahaya
import * as THREE from 'three';

export function setupLights(scene, lampu) {
    const hemi = new THREE.HemisphereLight(0xdfefff, 0x6b5030, 1);
    const sun = new THREE.DirectionalLight(0xfff1d6, 1.5);
    sun.position.set(4, 7, 5);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6});
    scene.add(hemi, sun);

    const $ = id => document.getElementById(id);
    let malam = false;
    function terapkan() {
        scene.background = new THREE.Color(malam ? 0x0b1026 : 0xa9d6f5);
        hemi.intensity = malam ? .15 : 1;
        lampu.userData.light.intensity = malam ? 8 : 0;
        lampu.userData.bulb.material.emissiveIntensity = malam ? 1 : .15;
        $('dayNight').textContent = malam ? 'Mode Siang' : 'Mode Malam';
    }
    const slider = () => {sun.intensity = +$('intensity').value;
        sun.color.set($('color').value);};
        $('intensity').oninput = $('color').oninput = slider;
        $('dayNight').onclick = () => {
            malam = !malam;
            $('intensity').value = malam ? .2 : 1.5;
            $('color').value = malam ? '#8fa8ff' : '#fff1d6';
            slider(); terapkan();
        };
        slider(); terapkan();
    }