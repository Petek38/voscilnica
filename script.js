
import * as THREE from
    'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

// ==========================================
// SETUP
// ==========================================

const container = document.getElementById('three-container');

const scene = new THREE.Scene();
scene.background = null;

const camera = new THREE.PerspectiveCamera(
    50,
    window.innerWidth / window.innerHeight,
    0.1,
    100
);

camera.position.set(0, 0, 17);

const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance'
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;

container.appendChild(renderer.domElement);

// ==========================================
// LIGHTING
// ==========================================

scene.add(new THREE.AmbientLight(0xc9e6d5, 1.8));

const moonLight = new THREE.PointLight(0xffdf9a, 25, 30);
moonLight.position.set(5, 7, 3);
scene.add(moonLight);

const treeLight = new THREE.PointLight(0x1b9b61, 14, 15);
treeLight.position.set(-5, 0, 2);
scene.add(treeLight);

// ==========================================
// BACKGROUND MOON
// ==========================================

const moonGroup = new THREE.Group();

const moon = new THREE.Mesh(
    new THREE.SphereGeometry(0.85, 48, 48),
    new THREE.MeshBasicMaterial({
        color: 0xffe6aa
    })
);

moonGroup.add(moon);

const moonGlow = new THREE.Mesh(
    new THREE.SphereGeometry(1.12, 32, 32),
    new THREE.MeshBasicMaterial({
        color: 0xffd98a,
        transparent: true,
        opacity: 0.09,
        side: THREE.BackSide
    })
);

moonGroup.add(moonGlow);
moonGroup.position.set(6, 4.7, -4);
scene.add(moonGroup);

// ==========================================
// DISTANT STARS
// ==========================================

const backgroundStars = new THREE.Group();

for (let i = 0; i < 130; i++) {
    const star = new THREE.Mesh(
        new THREE.SphereGeometry(
            0.012 + Math.random() * 0.025,
            6,
            6
        ),
        new THREE.MeshBasicMaterial({
            color: Math.random() > 0.5 ? 0xffe7ac : 0xffffff
        })
    );

    star.position.set(
        (Math.random() - 0.5) * 35,
        (Math.random() - 0.5) * 19,
        -6 - Math.random() * 5
    );

    backgroundStars.add(star);
}

scene.add(backgroundStars);

// ==========================================
// SNOWY MOUNTAINS
// ==========================================

const mountains = new THREE.Group();

const mountainMaterial = new THREE.MeshStandardMaterial({
    color: 0x173b35,
    roughness: 1,
    flatShading: true
});

const snowMaterial = new THREE.MeshStandardMaterial({
    color: 0xdce9dc,
    roughness: 1,
    flatShading: true
});

function createMountain(x, height, width, depth) {
    const mountain = new THREE.Group();

    const base = new THREE.Mesh(
        new THREE.ConeGeometry(width, height, 5),
        mountainMaterial
    );

    base.position.y = height / 2;
    mountain.add(base);

    const snowCap = new THREE.Mesh(
        new THREE.ConeGeometry(width * 0.25, height * 0.36, 5),
        snowMaterial
    );

    snowCap.position.y = height * 0.82;
    mountain.add(snowCap);

    mountain.position.set(x, -6.5, depth);
    mountains.add(mountain);
}

createMountain(-10, 5, 4, -7);
createMountain(-6, 3.8, 3.2, -6);
createMountain(0, 4.5, 3.8, -8);
createMountain(7, 5.5, 4, -7);
createMountain(11, 3.5, 3, -6);

scene.add(mountains);

// ==========================================
// CHRISTMAS TREE
// ==========================================

const tree = new THREE.Group();

const treeMaterials = [
    new THREE.MeshStandardMaterial({
        color: 0x08643a,
        roughness: 0.9
    }),
    new THREE.MeshStandardMaterial({
        color: 0x0b7744,
        roughness: 0.85
    }),
    new THREE.MeshStandardMaterial({
        color: 0x075331,
        roughness: 0.9
    })
];

// Multiple tree layers
for (let i = 0; i < 5; i++) {
    const radius = 1.8 - i * 0.28;
    const height = 2.25;

    const branch = new THREE.Mesh(
        new THREE.ConeGeometry(radius, height, 32, 4),
        treeMaterials[i % treeMaterials.length]
    );

    branch.position.y = i * 0.9 - 1.7;
    branch.rotation.y = Math.PI / 5;
    tree.add(branch);
}

// Trunk
const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.25, 1.1, 12),
    new THREE.MeshStandardMaterial({
        color: 0x654021
    })
);

trunk.position.y = -2.7;
tree.add(trunk);

// Tree star
const treeStar = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.33),
    new THREE.MeshStandardMaterial({
        color: 0xffdf70,
        emissive: 0xffbd36,
        emissiveIntensity: 2.5,
        metalness: 0.6
    })
);

treeStar.position.y = 3;
tree.add(treeStar);

// Tree star glow
const starGlow = new THREE.PointLight(0xffc95b, 5, 4);
starGlow.position.copy(treeStar.position);
tree.add(starGlow);

// Tree position
tree.position.set(-5.3, -0.5, -1.5);
tree.scale.setScalar(1.05);

scene.add(tree);

// ==========================================
// CHRISTMAS LIGHTS
// ==========================================

const lights = [];

const lightColors = [
    0xffcf57,
    0xff5b64,
    0x69d8ff,
    0x6dff9c,
    0xfff0d0
];

for (let i = 0; i < 65; i++) {
    const y = Math.random() * 4.3 - 1.9;
    const radius = 1.8 * (1 - (y + 1.7) / 5.3);

    const angle = i * 2.399;

    const color = lightColors[i % lightColors.length];

    const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.065, 12, 12),
        new THREE.MeshStandardMaterial({
            color,
            emissive: color,
            emissiveIntensity: 1.8,
            roughness: 0.2
        })
    );

    bulb.position.set(
        Math.cos(angle) * radius,
        y,
        Math.sin(angle) * radius
    );

    tree.add(bulb);

    lights.push({
        bulb,
        phase: Math.random() * Math.PI * 2,
        speed: 1 + Math.random() * 2
    });
}

// ==========================================
// TREE ORNAMENTS
// ==========================================

const ornaments = [];

const ornamentColors = [
    0xc52e43,
    0xe7bd60,
    0xd9e8df,
    0x398f70
];

for (let i = 0; i < 24; i++) {
    const y = Math.random() * 4.1 - 1.7;
    const radius = 1.8 * (1 - (y + 1.7) / 5.3);

    const angle = Math.random() * Math.PI * 2;
    const color = ornamentColors[i % ornamentColors.length];

    const ornament = new THREE.Mesh(
        new THREE.SphereGeometry(0.105, 20, 20),
        new THREE.MeshStandardMaterial({
            color,
            metalness: 0.75,
            roughness: 0.2,
            emissive: color,
            emissiveIntensity: 0.15
        })
    );

    ornament.position.set(
        Math.cos(angle) * radius,
        y,
        Math.sin(angle) * radius
    );

    tree.add(ornament);
    ornaments.push(ornament);
}

// ==========================================
// FALLING SNOW
// ==========================================

const snowLayers = [];

function createSnow(count, size, speed, opacity, depth) {
    const geometry = new THREE.BufferGeometry();

    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count);

    for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 29;
        positions[i * 3 + 1] = Math.random() * 19 - 9;
        positions[i * 3 + 2] = depth + Math.random() * 4;

        velocities[i] = speed * (0.5 + Math.random());
    }

    geometry.setAttribute(
        'position',
        new THREE.BufferAttribute(positions, 3)
    );

    const material = new THREE.PointsMaterial({
        color: 0xffffff,
        size,
        transparent: true,
        opacity,
        depthWrite: false
    });

    const particles = new THREE.Points(geometry, material);

    scene.add(particles);

    snowLayers.push({
        particles,
        velocities,
        count
    });
}

createSnow(900, 0.035, 0.018, 0.65, -1);
createSnow(450, 0.065, 0.032, 0.85, 1);
createSnow(120, 0.11, 0.045, 0.95, 3);

// ==========================================
// MOUSE INTERACTION
// ==========================================

let mouseX = 0;
let mouseY = 0;

let targetX = 0;
let targetY = 0;

window.addEventListener('pointermove', (event) => {
    targetX = (event.clientX / window.innerWidth - 0.5) * 2;
    targetY = (event.clientY / window.innerHeight - 0.5) * 2;
});

// ==========================================
// ANIMATION
// ==========================================

const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const time = clock.getElapsedTime();

    mouseX += (targetX - mouseX) * 0.025;
    mouseY += (targetY - mouseY) * 0.025;

    // Tree floating and rotation
    tree.rotation.y = Math.sin(time * 0.25) * 0.08 + mouseX * 0.035;
    tree.rotation.x = mouseY * 0.025;

    tree.position.y = -0.5 + Math.sin(time * 0.6) * 0.04;

    // Star animation
    treeStar.rotation.y = time * 0.7;
    treeStar.rotation.z = Math.sin(time) * 0.15;

    starGlow.intensity = 4 + Math.sin(time * 3) * 1.5;

    // Individual blinking lights
    for (const light of lights) {
        const intensity =
            0.5 + (Math.sin(time * light.speed + light.phase) + 1) * 1.1;

        light.bulb.material.emissiveIntensity = intensity;
        light.bulb.scale.setScalar(0.8 + intensity * 0.12);
    }

    // Interactive ornament response
    for (let i = 0; i < ornaments.length; i++) {
        const ornament = ornaments[i];

        const distance = Math.abs(mouseX + 0.5);
        ornament.scale.setScalar(
            1 + Math.max(0, 0.2 - distance * 0.15)
        );
    }

    // Snow movement
    for (const layer of snowLayers) {
        const positions = layer.particles.geometry.attributes.position.array;

        for (let i = 0; i < layer.count; i++) {
            const index = i * 3;

            positions[index + 1] -= layer.velocities[i];

            positions[index] +=
                Math.sin(time + i * 0.1) * 0.002;

            if (positions[index + 1] < -9.5) {
                positions[index + 1] = 9.5;
                positions[index] = (Math.random() - 0.5) * 29;
            }
        }

        layer.particles.geometry.attributes.position.needsUpdate = true;
    }

    // Stars twinkle
    backgroundStars.rotation.y = Math.sin(time * 0.1) * 0.02;

    // Gentle camera movement
    camera.position.x += (mouseX * 0.25 - camera.position.x) * 0.015;
    camera.position.y += (-mouseY * 0.15 - camera.position.y) * 0.015;

    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
}

animate();

// ==========================================
// RESPONSIVE RESIZING
// ==========================================

function resize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    const mobile = window.innerWidth < 600;

    tree.position.x = mobile ? -4.5 : -5.3;
    tree.scale.setScalar(mobile ? 0.7 : 1.05);
}

window.addEventListener('resize', resize);
resize();

// ==========================================
// OPEN GREETING CARD
// ==========================================

const card = document.getElementById('card');
const openButton = document.getElementById('openCard');
const bottomHint = document.getElementById('bottomHint');

openButton.addEventListener('click', () => {
    card.classList.add('is-open');

    bottomHint.textContent = 'VESELE PRAZNIKE ♥';

    // Small star burst
    treeStar.material.emissiveIntensity = 4;

    setTimeout(() => {
        treeStar.material.emissiveIntensity = 2.5;
    }, 1200);
});

// ==========================================
// OPTIONAL GENERATED CHIMES
// ==========================================

let audioContext = null;
let soundEnabled = false;

const soundButton = document.getElementById('soundControl');
const soundIcon = document.getElementById('soundIcon');

function playChime(frequency, delay = 0) {
    if (!audioContext || !soundEnabled) return;

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0, audioContext.currentTime + delay);
    gain.gain.linearRampToValueAtTime(
        0.07,
        audioContext.currentTime + delay + 0.03
    );

    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + delay + 1.5
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start(audioContext.currentTime + delay);
    oscillator.stop(audioContext.currentTime + delay + 1.6);
}

function playMelody() {
    const notes = [523.25, 659.25, 783.99, 659.25, 880];

    notes.forEach((note, index) => {
        playChime(note, index * 0.5);
    });
}

soundButton.addEventListener('click', async () => {
    if (!audioContext) {
        audioContext = new AudioContext();
    }

    if (audioContext.state === 'suspended') {
        await audioContext.resume();
    }

    soundEnabled = !soundEnabled;

    soundButton.classList.toggle('playing', soundEnabled);

    soundIcon.textContent = soundEnabled ? '♫' : '♪';

    if (soundEnabled) {
        playMelody();
    }
});
