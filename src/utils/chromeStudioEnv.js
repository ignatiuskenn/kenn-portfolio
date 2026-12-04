// Pure Three.js helper that builds a high-contrast virtual studio reflection map for liquid chrome
import * as THREE from 'three';

export function buildChromeStudioEnv(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  // Virtual dark room containing bright light strips to create sharp metallic highlights
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x040405);

  const brightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const midMat = new THREE.MeshBasicMaterial({ color: 0xb8b8c2 });
  const softMat = new THREE.MeshBasicMaterial({ color: 0x686872 });

  const strips = [
    { pos: [6, 5, 4], rot: [0, -0.7, 0.25], scale: [1.4, 14, 1], mat: brightMat },
    { pos: [-7, 2, 5], rot: [0, 0.85, -0.35], scale: [2.4, 15, 1], mat: brightMat },
    { pos: [0, 9, 2], rot: [Math.PI / 2.2, 0, 0.3], scale: [14, 1.6, 1], mat: brightMat },
    { pos: [4, -6, 5], rot: [-0.6, -0.5, 0], scale: [10, 1.8, 1], mat: midMat },
    { pos: [-5, -5, -4], rot: [0.4, 0.6, 0.2], scale: [12, 2.2, 1], mat: midMat },
    { pos: [0, 0, -9], rot: [0, 0, 0.45], scale: [3.2, 16, 1], mat: softMat },
  ];

  const planeGeo = new THREE.PlaneGeometry(1, 1);
  strips.forEach((s) => {
    const mesh = new THREE.Mesh(planeGeo, s.mat);
    mesh.position.set(...s.pos);
    mesh.rotation.set(...s.rot);
    mesh.scale.set(...s.scale);
    envScene.add(mesh);
  });

  // Bake studio scene into a prefiltered environment texture, then dispose temporary objects
  const renderTarget = pmrem.fromScene(envScene, 0.02);

  planeGeo.dispose();
  brightMat.dispose();
  midMat.dispose();
  softMat.dispose();
  pmrem.dispose();

  return renderTarget;
}
