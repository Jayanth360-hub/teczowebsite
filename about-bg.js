import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';

const canvas = document.getElementById("bg");

// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 10;

// Renderer
const renderer = new THREE.WebGLRenderer({
  canvas,
  alpha: true
});
renderer.setSize(window.innerWidth, window.innerHeight);

// ---------------- PARTICLES (from ParticleField.tsx)
const particleCount = 300;
const particlesGeometry = new THREE.BufferGeometry();

const positions = new Float32Array(particleCount * 3);

for (let i = 0; i < particleCount; i++) {
  positions[i * 3] = (Math.random() - 0.5) * 20;
  positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
  positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
}

particlesGeometry.setAttribute(
  'position',
  new THREE.BufferAttribute(positions, 3)
);

const particlesMaterial = new THREE.PointsMaterial({
  size: 0.05,
  color: 0x3b82f6,
  transparent: true,
  opacity: 0.6
});

const particles = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particles);

// ---------------- FLOATING GEOMETRY (from FloatingGeometry.tsx)
function createShape(type, color, position) {
  let geometry;

  switch (type) {
    case "icosahedron":
      geometry = new THREE.IcosahedronGeometry(1, 1);
      break;
    case "torus":
      geometry = new THREE.TorusGeometry(1, 0.3, 16, 100);
      break;
    case "octahedron":
      geometry = new THREE.OctahedronGeometry(1);
      break;
    default:
      geometry = new THREE.BoxGeometry();
  }

  const material = new THREE.MeshBasicMaterial({
    color,
    wireframe: true,
    transparent: true,
    opacity: 0.2
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...position);

  scene.add(mesh);
  return mesh;
}

const shapes = [
  createShape("icosahedron", 0x3b82f6, [-4, 2, -5]),
  createShape("torus", 0x06b6d4, [4, -2, -6]),
  createShape("octahedron", 0x8b5cf6, [0, 3, -7]),
];

// ---------------- WAVE GRID (from WaveGrid.tsx)
const gridGeo = new THREE.PlaneGeometry(20, 20, 40, 40);
const gridMat = new THREE.PointsMaterial({
  color: 0x3b82f6,
  size: 0.04,
  transparent: true,
  opacity: 0.4
});

const grid = new THREE.Points(gridGeo, gridMat);
grid.rotation.x = -Math.PI / 2;
grid.position.y = -3;
scene.add(grid);

// ---------------- LIGHT
const light = new THREE.PointLight(0x3b82f6, 1);
light.position.set(5, 5, 5);
scene.add(light);

// ---------------- ANIMATION
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const time = clock.getElapsedTime();

  // particles rotation
  particles.rotation.y += 0.0005;

  // floating shapes animation
  shapes.forEach((shape, i) => {
    shape.rotation.x += 0.005;
    shape.rotation.y += 0.005;
    shape.position.y += Math.sin(time + i) * 0.002;
  });

  // wave grid animation
  const pos = gridGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getY(i);
    pos.setZ(i, Math.sin(x * 0.5 + time) * Math.cos(z * 0.5 + time) * 0.3);
  }
  pos.needsUpdate = true;

  renderer.render(scene, camera);
}

animate();

// Resize
window.addEventListener("resize", () => {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
});