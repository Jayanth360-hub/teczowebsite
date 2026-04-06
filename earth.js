import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';

const canvas = document.getElementById("earthCanvas");

const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 5;

// Renderer
const renderer = new THREE.WebGLRenderer({
  canvas,
  alpha: true
});
renderer.setSize(window.innerWidth, window.innerHeight);

// 🌍 EARTH
const geometry = new THREE.SphereGeometry(2, 64, 64);

const material = new THREE.MeshBasicMaterial({
  color: 0x3b82f6,
  wireframe: true,
  transparent: true,
  opacity: 0.3
});

const earth = new THREE.Mesh(geometry, material);
scene.add(earth);

// 🌟 GLOW
const glowGeometry = new THREE.SphereGeometry(2.2, 32, 32);
const glowMaterial = new THREE.MeshBasicMaterial({
  color: 0x38bdf8,
  transparent: true,
  opacity: 0.08,
  side: THREE.BackSide
});

const glow = new THREE.Mesh(glowGeometry, glowMaterial);
scene.add(glow);

// LIGHT
const light = new THREE.PointLight(0x3b82f6, 1);
light.position.set(5, 5, 5);
scene.add(light);


// ============================
// 🪐 TEXT ORBIT (FIXED POSITION)
// ============================

const group = new THREE.Group();
scene.add(group);

const text = "TECZOSOFTWARES";
const radius = 2.4; // 🔥 little closer (better look)

for (let i = 0; i < text.length; i++) {

  const textCanvas = document.createElement("canvas");
  const ctx = textCanvas.getContext("2d");

  textCanvas.width = 256;
  textCanvas.height = 256;

  ctx.fillStyle = "#e7eced";
  ctx.font = "bold 90px Arial"; // 🔥 font fix (Poppins sometimes fails in canvas)
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text[i], 128, 128);

  const texture = new THREE.CanvasTexture(textCanvas);
  const mat = new THREE.SpriteMaterial({ map: texture });

  const sprite = new THREE.Sprite(mat);

  const angle = (i / text.length) * Math.PI * 2;

  sprite.position.x = Math.cos(angle) * radius;
  sprite.position.z = Math.sin(angle) * radius;

  sprite.scale.set(0.6, 0.6, 0.6);

  group.add(sprite);
}


// ============================
// 🎬 ANIMATION
// ============================

function animate() {
  requestAnimationFrame(animate);

  earth.rotation.y += 0.003;
  glow.rotation.y -= 0.001;

  group.rotation.y += 0.01; // ✅ now safe

  renderer.render(scene, camera);
}

animate();


// ============================
// 📱 RESPONSIVE
// ============================

window.addEventListener("resize", () => {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
});