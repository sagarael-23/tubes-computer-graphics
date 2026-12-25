// Moh Angga Rusmana, 5520125096
// Tekstur foto kelompok dan tekstur prosedural
import * as THREE from "three";

function canvasTexture(draw) {
    const c = document.createElement('Canvas');
    c.width = c.height = 256;
    draw(c.getContext('2d'));
    const t = new THREE.canvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
}

export function woodTexture(base = '#8a5a32', repeat = 1) {
    const t = canvasTexture(g => {
        g.fillStyle = base;
        g.fillRect(0, 0, 256, 256);
        g.fillStyle = 'rgba(0, 0, 0, .25)';
    for (let x = 0; x < 256; x += 32) g.fillRect(x, 0, 3, 256);
    for (let y = 20; y < 256; y += 47) g.fillRect(0, y, 256, 1);
    });
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat, repeat);
    return t;
}

// foto kelompok
export function photoMaterial() {
    const placeholder = canvasTexture(g => {
        g.fillStyle = '#ddd';
        g.fillRect(0, 0, 256, 256);
        g.fillStyle = '#333';
        g.font = '22px sans-serif';
        g.textAlign = 'center';
        g.fillText('FOTO KELOMPOK', 128, 120);
    });

    const mat = new THREE.MeshBasicMaterial({map: placeholder});
    new THREE.TextureLoader().load('assets/foto-kelompok.jpeg', t => {
        t.colorSpace = THREE.SRGBColorSpace;
        mat.map = t;
        mat.needsUpdate = true;
    },
    undefined,
    () => console.info('assets/foto-kelompok.jpeg belum ada')
);
return mat;
}