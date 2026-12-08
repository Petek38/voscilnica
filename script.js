
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

// SCENE
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    100
);

camera.position.set(0, 0, 12);

// RENDERER
const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true
});

renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
);

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

document
    .getElementById('three-container')
    .appendChild(renderer.domElement);

// LIGHTING
scene.add(new THREE.AmbientLight(0xffffff, 1.5));

const light = new THREE.PointLight(0xffcc66, 40);
light.position.set(-5, 5, 5);
scene.add(light);

// CHRISTMAS TREE
const tree = new THREE.Group();

const greenMaterial = new THREE.MeshStandardMaterial({
    color: 0x08723b,
    roughness: 0.7
});

// Tree layers
for (let i = 0; i < 4; i++) {
    const cone = new THREE.Mesh(
        new THREE.ConeGeometry(
            1.5 - i * 0.22,
            1.8,
            32
        ),
        greenMaterial
    );

    cone.position.y = i * 0.9 - 1.2;
    tree.add(cone);
}

// Tree trunk
const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.25, 0.8, 16),
    new THREE.MeshStandardMaterial({ color: 0x754421 })
);

trunk.position.y = -2.2;
tree.add(trunk);

// STAR
const star = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.3),
    new THREE.MeshStandardMaterial({
        color: 0xffd75e,
        emissive: 0xffb000,
        emissiveIntensity: 2
    })
);

star.position.y = 2.5;
tree.add(star);

// ORNAMENTS
const ornamentColors = [
    0xffd45c,
    0xc8324a,
    0xffffff,
    0x4abf91
];

for (let i = 0; i < 18; i++) {
    const y = Math.random() * 3.6 - 1.4;
    const radius = 1.5 - (y + 1.2) * 0.22;

    const angle = Math.random() * Math.PI * 2;

    const ornament = new THREE.Mesh(
        new THREE.SphereGeometry(0.09, 12, 12),
        new THREE.MeshStandardMaterial({
            color: ornamentColors[i % 4],
            emissive: ornamentColors[i % 4],
            emissiveIntensity: 0.5,
            metalness: 0.5,
            roughness: 0.2
        })
    );

    ornament.position.set(
        Math.cos(angle) * radius,
        y,
        Math.sin(angle) * radius
    );

    tree.add(ornament);
}

// Place tree to the left of the card
tree.position.set(-5.1, -0.3, -1.5);
tree.scale.setScalar(0.9);

scene.add(tree);

// SNOW
const snowCount = 1400;

const snowGeometry = new THREE.BufferGeometry();
const snowPositions = new Float32Array(snowCount * 3);
const snowSpeeds = new Float32Array(snowCount);

for (let i = 0; i < snowCount; i++) {
    snowPositions[i * 3] =
        (Math.random() - 0.5) * 25;

    snowPositions[i * 3 + 1] =
        (Math.random() - 0.5) * 18;

    snowPositions[i * 3 + 2] =
        (Math.random() - 0.5) * 10;

    snowSpeeds[i] = 0.008 + Math.random() * 0.02;
}

snowGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(snowPositions, 3)
);

const snow = new THREE.Points(
    snowGeometry,
    new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.045,
        transparent: true,
        opacity: 0.85
    })
);

scene.add(snow);

// GOLDEN STARS
const starCount = 120;
const starPositions = new Float32Array(starCount * 3);

for (let i = 0; i < starCount; i++) {
    starPositions[i * 3] = (Math.random() - 0.5) * 22;
    starPositions[i * 3 + 1] = (Math.random() - 0.5) * 14;
    starPositions[i * 3 + 2] = -2;
}

const starGeometry = new THREE.BufferGeometry();

starGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(starPositions, 3)
);

const goldenStars = new THREE.Points(
    starGeometry,
    new THREE.PointsMaterial({
        color: 0xffd36b,
        size: 0.055,
        transparent: true,
        opacity: 0.8
    })
);

scene.add(goldenStars);

// MOUSE INTERACTION
let mouseX = 0;

window.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX / window.innerWidth - 0.5);
});

// ANIMATION
function animate() {
    requestAnimationFrame(animate);

    const positions = snow.geometry.attributes.position.array;

    for (let i = 0; i < snowCount; i++) {
        const index = i * 3;

        positions[index + 1] -= snowSpeeds[i];
        positions[index] += Math.sin(
            performance.now() * 0.0005 + i
        ) * 0.002;

        if (positions[index + 1] < -9) {
            positions[index + 1] = 9;
            positions[index] = (Math.random() - 0.5) * 25;
        }
    }

    snow.geometry.attributes.position.needsUpdate = true;

    // Tree animation
    tree.rotation.y += 0.002;
    tree.rotation.z = Math.sin(
        performance.now() * 0.0005
    ) * 0.015;

    tree.rotation.y += mouseX * 0.0005;

    // Star animation
    star.rotation.y += 0.015;

    // Golden particles
    goldenStars.rotation.z += 0.0001;

    renderer.render(scene, camera);
}

animate();

// RESIZE
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );
});
