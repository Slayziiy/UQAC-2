import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const container = document.getElementById('scene-aquarium');

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  container.clientWidth / container.clientHeight,
  0.1,
  1000
);
camera.position.z = 2;

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setClearColor(0xffffff, 0);
container.appendChild(renderer.domElement);

const ambientLight = new THREE.AmbientLight(0xffffff, 1);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
directionalLight.position.set(5, 5, 5);
scene.add(directionalLight);

const loader = new GLTFLoader();
const textureLoader = new THREE.TextureLoader();

const maxPoissons = 20;
let poissonsActuels = [];
let modelePoissonOriginal = null;

loader.load(new URL('./3D/aquarium.glb', import.meta.url).href, function (gltf) {
  const aquarium = gltf.scene;
  aquarium.rotation.y = Math.PI / 2;

  const box = new THREE.Box3().setFromObject(aquarium);
  const center = box.getCenter(new THREE.Vector3());
  aquarium.position.sub(center);

  aquarium.traverse((child) => {
    if (child.isMesh) {
      if (child.material.name.toLowerCase().includes('glass') || child.material.opacity < 1) {
        child.material.transparent = true;
        child.material.depthWrite = false;
      }
    }
  });

  scene.add(aquarium);
}, undefined, function (error) {
  console.error("Erreur chargement aquarium :", error);
});

loader.load(new URL('./3D/poisson.glb', import.meta.url).href, function (gltf) {
  modelePoissonOriginal = gltf.scene;
}, undefined, function (error) {
  console.error("Erreur chargement poisson :", error);
});

window.ajouterPoisson = function(urlTexture) {
  if (poissonsActuels.length >= maxPoissons) {
    alert("L'aquarium est complet (maximum 10 poissons) !");
    return;
  }

  if (!modelePoissonOriginal) {
    console.warn("Le modèle du poisson n'est pas encore prêt.");
    return;
  }

  const nouveauPoisson = modelePoissonOriginal.clone();
  nouveauPoisson.scale.set(0.15, 0.15, 0.15);

  if (urlTexture) {
    textureLoader.load(urlTexture, (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.flipY = false;

      nouveauPoisson.traverse((child) => {
        if (child.isMesh) {
          child.material = new THREE.MeshStandardMaterial({
            map: texture,
            roughness: 0.4,
            metalness: 0.1
          });
          child.material.needsUpdate = true;
        }
      });
    });
  }

  nouveauPoisson.position.set(
    (Math.random() - 0.5) * 1.5,
    (Math.random() - 0.5) * 0.8,
    (Math.random() - 0.5) * 0.8
  );

  scene.add(nouveauPoisson);
  poissonsActuels.push(nouveauPoisson);
};

window.addEventListener('resize', () => {
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(container.clientWidth, container.clientHeight);
});

function animate() {
  requestAnimationFrame(animate);

  poissonsActuels.forEach((poisson) => {
    poisson.rotation.y += -0.01;
  });

  renderer.render(scene, camera);
}
animate();