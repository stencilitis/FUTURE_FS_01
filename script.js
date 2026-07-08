/* ============================================
   NAV: solid border once scrolled
   ============================================ */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

/* ============================================
   SCROLL REVEAL
   ============================================ */
const revealTargets = document.querySelectorAll(
  '.section-head, .about__copy, .about__facts, .skill-group, .card, .future__card, .contact__grid'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealTargets.forEach(el => io.observe(el));

/* ============================================
   CARD TILT (3D micro-interaction)
   ============================================ */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  document.querySelectorAll('.tilt').forEach(card => {
    let rect;
    const strength = 8;

    card.addEventListener('mouseenter', () => { rect = card.getBoundingClientRect(); });

    card.addEventListener('mousemove', (e) => {
      if (!rect) rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * strength;
      const ry = (px - 0.5) * strength;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });
}

/* ============================================
   HERO 3D ORB — Three.js
   ============================================ */
(function initOrb(){
  const container = document.getElementById('orb-canvas');
  if (!container || typeof THREE === 'undefined') return;

  const width = container.clientWidth;
  const height = container.clientHeight;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
  camera.position.set(0, 0, 6.2);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  container.appendChild(renderer.domElement);

  // Nude-toned gradient via vertex colors on a high-detail icosphere
  const geometry = new THREE.IcosahedronGeometry(1.7, 24);
  const colorTop = new THREE.Color(0xE8D2C2);   // pale nude highlight
  const colorMid = new THREE.Color(0xC79E86);   // warm nude
  const colorBase = new THREE.Color(0x8C6B63);  // deep taupe shadow

  const posAttr = geometry.attributes.position;
  const colors = [];
  for (let i = 0; i < posAttr.count; i++){
    const y = posAttr.getY(i);
    const t = (y + 1.7) / 3.4; // 0..1
    const c = new THREE.Color();
    if (t > 0.55){
      c.lerpColors(colorMid, colorTop, (t - 0.55) / 0.45);
    } else {
      c.lerpColors(colorBase, colorMid, t / 0.55);
    }
    colors.push(c.r, c.g, c.b);
  }
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

  const material = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.42,
    metalness: 0.08,
    flatShading: false,
  });

  const orb = new THREE.Mesh(geometry, material);
  scene.add(orb);

  // subtle inner glow shell
  const glowGeo = new THREE.IcosahedronGeometry(1.78, 16);
  const glowMat = new THREE.MeshBasicMaterial({
    color: 0xF3E4D6,
    transparent: true,
    opacity: 0.06,
    side: THREE.BackSide,
  });
  const glow = new THREE.Mesh(glowGeo, glowMat);
  scene.add(glow);

  // lights: warm key + soft cool fill for a "3d minimalist" matte look
  const keyLight = new THREE.DirectionalLight(0xFFF3E6, 1.4);
  keyLight.position.set(3, 4, 5);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xC9AFC2, 0.5);
  fillLight.position.set(-4, -2, 2);
  scene.add(fillLight);

  const ambient = new THREE.AmbientLight(0xFBF2E9, 0.55);
  scene.add(ambient);

  let mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  const clock = new THREE.Clock();

  function animate(){
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    orb.rotation.y = t * 0.18;
    orb.rotation.x = Math.sin(t * 0.25) * 0.08;

    if (!prefersReducedMotion){
      orb.position.y = Math.sin(t * 0.6) * 0.12;
      camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.02;
      camera.position.y += (-mouseY * 0.3 - camera.position.y) * 0.02;
      camera.lookAt(0, 0, 0);
    }

    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
})();
