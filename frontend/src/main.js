import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const container = document.getElementById('poisson');

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ alpha: true }); 
renderer.setClearColor(0xffffff, 0);
renderer.setSize(container.clientWidth, container.clientHeight);

container.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0x47b9cd, 1));
const light = new THREE.DirectionalLight(0xFFF94A, 4);
light.position.set(1, 1, 1);
scene.add(light);

const loader = new GLTFLoader();
let poisson = new THREE.Object3D();

loader.load(new URL('./3D/poisson.glb', import.meta.url).href, function (gltf) {
  poisson = gltf.scene;
  scene.add(poisson);
}, undefined, function (error) {
  console.error(error);
});

renderer.setAnimationLoop(function (time) {
  poisson.rotation.y += -0.01;
  renderer.render(scene, camera);
});

window.addEventListener('resize', () => {
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(container.clientWidth, container.clientHeight);
});