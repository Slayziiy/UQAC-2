import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const container = document.getElementById('mini-poisson');

if (container) {
  const scene = new THREE.Scene();

  const getSize = () => ({
    width: container.clientWidth || 120,
    height: container.clientHeight || 120
  });

  const initialSize = getSize();
  const camera = new THREE.PerspectiveCamera(
    75,
    initialSize.width / initialSize.height,
    0.1,
    1000
  );
  camera.position.z = 5;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setClearColor(0xffffff, 0);
  renderer.setSize(initialSize.width, initialSize.height);
  container.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0x47b9cd, 1.2));

  const light = new THREE.DirectionalLight(0xFFF94A, 4);
  light.position.set(1, 1, 1);
  scene.add(light);

  const loader = new GLTFLoader();
  let poisson = null;

  loader.load(
    new URL('./3D/poisson.glb', import.meta.url).href,
    function (gltf) {
      poisson = gltf.scene;
      poisson.scale.set(0.35, 0.35, 0.35);

      poisson.traverse((child) => {
        if (child.isMesh && child.material) {
          child.material.side = THREE.DoubleSide;
        }
      });

      scene.add(poisson);
    },
    undefined,
    function (error) {
      console.error('Erreur chargement mini-poisson :', error);
    }
  );

  renderer.setAnimationLoop(function () {
    if (poisson) {
      poisson.rotation.y += -0.015;
    }
    renderer.render(scene, camera);
  });

  window.addEventListener('resize', () => {
    const { width, height } = getSize();
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  });
}