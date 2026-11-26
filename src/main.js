import * as THREE from 'three';
import { gsap } from 'gsap';
import './style.css';

// Soft, interactive 3D star field.
const mount = document.querySelector('#universe');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(65, innerWidth / innerHeight, 0.1, 100);
camera.position.z = 12;
const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.setClearColor(0x000000, 0);
mount.appendChild(renderer.domElement);

const starCount = 850;
const positions = new Float32Array(starCount * 3);
const colors = new Float32Array(starCount * 3);
for (let i = 0; i < starCount; i++) {
  positions[i * 3] = (Math.random() - .5) * 38;
  positions[i * 3 + 1] = (Math.random() - .5) * 26;
  positions[i * 3 + 2] = (Math.random() - .5) * 24;
  const blue = Math.random() > .48;
  colors[i * 3] = blue ? .48 : .72;
  colors[i * 3 + 1] = blue ? .62 : .48;
  colors[i * 3 + 2] = 1;
}
const starGeometry = new THREE.BufferGeometry();
starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
starGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
const stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({ size: .055, vertexColors: true, transparent: true, opacity: .9 }));
scene.add(stars);

const globe = new THREE.Group();
const sphere = new THREE.Mesh(
  new THREE.IcosahedronGeometry(2.35, 4),
  new THREE.MeshStandardMaterial({ color: 0x6947d9, emissive: 0x29146f, emissiveIntensity: .65, roughness: .28, metalness: .35, flatShading: true })
);
globe.add(sphere);
const wire = new THREE.Mesh(new THREE.IcosahedronGeometry(2.43, 2), new THREE.MeshBasicMaterial({ color: 0x8eabff, wireframe: true, transparent: true, opacity: .22 }));
globe.add(wire);
const ring = new THREE.Mesh(new THREE.TorusGeometry(3.05, .018, 8, 180), new THREE.MeshBasicMaterial({ color: 0xb5a0ff, transparent: true, opacity: .75 }));
ring.rotation.x = 1.05; ring.rotation.y = .35; globe.add(ring);
globe.position.set(5.6, .2, -1.5);
scene.add(globe);
scene.add(new THREE.AmbientLight(0x9bb4ff, 1.8));
const keyLight = new THREE.PointLight(0x9c78ff, 55, 30); keyLight.position.set(4, 5, 7); scene.add(keyLight);
const blueLight = new THREE.PointLight(0x3f8cff, 35, 25); blueLight.position.set(-5, -2, 4); scene.add(blueLight);

let pointerX = 0, pointerY = 0;
addEventListener('pointermove', (e) => {
  pointerX = (e.clientX / innerWidth - .5) * 2;
  pointerY = (e.clientY / innerHeight - .5) * 2;
});
function render() {
  requestAnimationFrame(render);
  stars.rotation.y += .00022;
  globe.rotation.y += .0025;
  globe.rotation.x = pointerY * .08;
  globe.position.y = .2 + Math.sin(performance.now() * .00055) * .13;
  camera.position.x += (pointerX * .28 - camera.position.x) * .018;
  camera.position.y += (-pointerY * .2 - camera.position.y) * .018;
  camera.lookAt(0, 0, 0);
  renderer.render(scene, camera);
}
render();
addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

// Entrance and scroll reveals.
gsap.from('.hero h1', { y: 45, opacity: 0, duration: 1.1, ease: 'power3.out', delay: .15 });
gsap.from('.hero-art', { scale: .72, opacity: 0, duration: 1.4, ease: 'elastic.out(1, .7)', delay: .35 });
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('shown');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: .13 });
document.querySelectorAll('.chapter-card, .time-card, .reason, .love-copy, .letter-card, .game-panel').forEach(el => observer.observe(el));

// Tiny side quest: tap the glowing hearts.
const game = document.querySelector('#heart-game');
const scoreEl = document.querySelector('#score');
const instruction = document.querySelector('#game-instruction');
const startBtn = document.querySelector('#start-game');
let score = 0, gameTimer = null, activeGame = false;
function endGame() {
  activeGame = false;
  clearInterval(gameTimer);
  game.querySelectorAll('.tap-heart').forEach(h => h.remove());
  instruction.innerHTML = score >= 10
    ? 'QUEST COMPLETE! ✨<br><small>YOU ARE THE HEART OF THIS UNIVERSE</small>'
    : `TIME'S UP! YOU GOT ${score} ♡<br><small>YOUR REAL REWARD IS STILL WAITING</small>`;
  instruction.classList.add('visible');
  startBtn.textContent = 'PLAY AGAIN ↻';
}
function spawnHeart() {
  if (!activeGame) return;
  const heart = document.createElement('button');
  heart.className = 'tap-heart';
  heart.type = 'button';
  heart.textContent = ['♥', '♡', '✦'][Math.floor(Math.random() * 3)];
  heart.style.left = `${8 + Math.random() * 82}%`;
  heart.style.top = `${12 + Math.random() * 72}%`;
  heart.addEventListener('click', () => {
    if (!activeGame) return;
    score++;
    scoreEl.textContent = `${score} / 10`;
    heart.remove();
    if (score >= 10) endGame();
    else spawnHeart();
  });
  game.appendChild(heart);
  gsap.fromTo(heart, { scale: 0, rotate: -25 }, { scale: 1, rotate: 0, duration: .35, ease: 'back.out(2)' });
  setTimeout(() => { if (heart.isConnected) heart.remove(); }, 1800);
}
startBtn.addEventListener('click', () => {
  clearInterval(gameTimer);
  game.querySelectorAll('.tap-heart').forEach(h => h.remove());
  score = 0; scoreEl.textContent = '0 / 10'; activeGame = true;
  instruction.classList.remove('visible');
  instruction.innerHTML = `CATCH THEM!<br><small>YOU'RE DOING GREAT</small>`;
  spawnHeart();
  gameTimer = setInterval(spawnHeart, 650);
  setTimeout(() => { if (activeGame) endGame(); }, 15000);
});

// Birthday kiss reward.
document.querySelector('#kiss-button').addEventListener('click', () => {
  const msg = document.querySelector('#kiss-message');
  msg.textContent = '💋 INFINITE KISS PASS UNLOCKED! Redeemable anytime, anywhere. No expiry. No limit. Terms: your wife gets unlimited hugs too.';
  for (let i = 0; i < 28; i++) {
    const bit = document.createElement('span');
    bit.className = 'confetti';
    bit.textContent = ['♥', '✦', '♡', '💜'][i % 4];
    bit.style.left = `${Math.random() * 100}%`;
    bit.style.setProperty('--drift', `${(Math.random() - .5) * 180}px`);
    bit.style.animationDelay = `${Math.random() * .6}s`;
    document.body.appendChild(bit);
    setTimeout(() => bit.remove(), 2600);
  }
  gsap.fromTo(msg, { scale: .8, opacity: 0 }, { scale: 1, opacity: 1, duration: .55, ease: 'back.out(2)' });
});

// Gentle floating decorative hearts.
for (let i = 0; i < 12; i++) {
  const h = document.createElement('span');
  h.className = 'ambient-heart';
  h.textContent = i % 2 ? '♡' : '✦';
  h.style.left = `${Math.random() * 100}%`;
  h.style.animationDuration = `${13 + Math.random() * 14}s`;
  h.style.animationDelay = `${Math.random() * -18}s`;
  document.body.appendChild(h);
}



/* OUR LOVE STORY MUSIC PLAYER */

const songCards = document.querySelectorAll(".song-card");
const songPlayer = document.getElementById("love-song-player");
const musicPlaceholder = document.getElementById("music-placeholder");
const nowPlayingTitle = document.getElementById("now-playing-title");
const nowPlayingStory = document.getElementById("now-playing-story");

songCards.forEach((card) => {
  card.addEventListener("click", () => {
    const videoId = card.dataset.videoId;
    const title = card.querySelector("strong").textContent;
    const story = card.querySelector("small").textContent;

    songCards.forEach((item) => item.classList.remove("active"));
    card.classList.add("active");

    nowPlayingTitle.textContent = title;
    nowPlayingStory.textContent = story;

    if (!videoId || videoId.includes("ADD_VIDEO_ID")) {
      const search = encodeURIComponent(title + " official video Tamil song");
      window.open(
        "https://www.youtube.com/results?search_query=" + search,
        "_blank",
        "noopener"
      );
      nowPlayingStory.textContent = "Find the official video and add its ID to the card.";
      return;
    }

    musicPlaceholder.style.display = "none";
    songPlayer.style.display = "block";
    songPlayer.src =
      "https://www.youtube-nocookie.com/embed/" +
      encodeURIComponent(videoId) +
      "?autoplay=1&rel=0";

    songPlayer.title = title;
  });
});
