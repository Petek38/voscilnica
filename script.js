import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

// SCENE
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    65,
    window.innerWidth / window.innerHeight,
    0.1,
    100
);

camera.position.z = 9;

// RENDERER
const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
);

document
    .getElementById('three-container')
    .appendChild(renderer.domElement);

// LIGHTS
const ambient = new THREE.AmbientLight(0xffffff, 1.5);
scene.add(ambient);

const goldLight = new THREE.PointLight(0xffcc66, 30);
goldLight.position.set(3, 4, 5);
scene.add(goldLight);

// 3D CHRISTMAS TREE
const tree = new THREE.Group();

const greenMaterial = new THREE.MeshStandardMaterial({
    color: 0x087a43,
    roughness: 0.4,
    metalness: 0.1
});

for (let i = 0; i < 4; i++) {
    const geometry = new THREE.ConeGeometry(
        1.8 - i * 0.3,
        2.2,
        32
    );

    const cone = new THREE.Mesh(
        geometry,
        greenMaterial
    );

    cone.position.y = i * 0.95 - 1.2;
    tree.add(cone);
}

// TREE STAR
const starGeometry = new THREE.OctahedronGeometry(0.35);

const starMaterial = new THREE.MeshStandardMaterial({
    color: 0xffd45c,
    emissive: 0xffaa00,
    emissiveIntensity: 2
});

const star = new THREE.Mesh(starGeometry, starMaterial);
star.position.y = 3.1;
tree.add(star);

// TREE POSITION
tree.position.set(-3.5, 0, -1);
tree.scale.setScalar(0.8);

scene.add(tree);

// SNOW PARTICLES
const snowCount = 1800;

const snowGeometry = new THREE.BufferGeometry();
const snowPositions = new Float32Array(snowCount * 3);
const snowSpeeds = [];

for (let i = 0; i < snowCount; i++) {
    snowPositions[i * 3] =
        (Math.random() - 0.5) * 25;

    snowPositions[i * 3 + 1] =
        Math.random() * 18 - 9;

    snowPositions[i * 3 + 2] =
        (Math.random() - 0.5) * 15;

    snowSpeeds.push(0.01 + Math.random() * 0.025);
}

snowGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(snowPositions, 3)
);

const snowMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.045,
    transparent: true,
    opacity: 0.85
});

const snow = new THREE.Points(
    snowGeometry,
    snowMaterial
);

scene.add(snow);

// GOLDEN PARTICLES
const sparkleGeometry = new THREE.BufferGeometry();
const sparklePositions = [];

for (let i = 0; i < 150; i++) {
    sparklePositions.push(
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 8
    );
}

sparkleGeometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(sparklePositions, 3)
);

const sparkleMaterial = new THREE.PointsMaterial({
    color: 0xffd36b,
    size: 0.055,
    transparent: true,
    opacity: 0.9
});

const sparkles = new THREE.Points(
    sparkleGeometry,
    sparkleMaterial
);

scene.add(sparkles);

// MOUSE INTERACTION
let mouseX = 0;
let mouseY = 0;

window.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX / window.innerWidth - 0.5) * 0.5;
    mouseY = (event.clientY / window.innerHeight - 0.5) * 0.5;
});

// ANIMATION
function animate() {
    requestAnimationFrame(animate);

    const positions = snow.geometry.attributes.position.array;

    for (let i = 0; i < snowCount; i++) {
        positions[i * 3 + 1] -= snowSpeeds[i];

        if (positions[i * 3 + 1] < -9) {
            positions[i * 3 + 1] = 9;
        }
    }

    snow.geometry.attributes.position.needsUpdate = true;

    tree.rotation.y += 0.003;
    star.rotation.y += 0.015;

    sparkles.rotation.y += 0.0005;

    camera.position.x += (mouseX - camera.position.x) * 0.02;
    camera.position.y += (-mouseY - camera.position.y) * 0.02;

    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
}

animate();

// RESPONSIVE
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );
});
