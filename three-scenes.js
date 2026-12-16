// NEURASYN — Universal Morphing 3D Particle Scrollytelling Engine (Three.js)
// Same 2,200 refined black/cobalt particles morph seamlessly across 6 visual chapters on scroll.

(function () {
  if (typeof THREE === 'undefined') return;

  const lerp = (a, b, t) => a + (b - a) * t;

  function initMorphingStory3D() {
    const container = document.getElementById('morph-3d-stage');
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 5.6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const COUNT = 2200;
    const currentPos = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);

    const ink = new THREE.Color(0x111113);
    const cobalt = new THREE.Color(0x1e40af);
    const slate = new THREE.Color(0x71717a);

    for (let i = 0; i < COUNT; i++) {
      const c = i % 8 === 0 ? cobalt : i % 3 === 0 ? slate : ink;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    // Precompute 6 compact, crisp 3D shapes (radius ~1.15 - 1.35 so it's balanced, not oversized)
    const shapes = {
      cortex: new Float32Array(COUNT * 3),
      duality: new Float32Array(COUNT * 3),
      neuron: new Float32Array(COUNT * 3),
      chip: new Float32Array(COUNT * 3),
      ecosystem: new Float32Array(COUNT * 3),
      roadmap: new Float32Array(COUNT * 3),
    };

    const golden = Math.PI * (3 - Math.sqrt(5));

    // 1. CORTEX (Compact Neural Sphere)
    for (let i = 0; i < COUNT; i++) {
      const y = 1 - (i / (COUNT - 1)) * 2;
      const rY = Math.sqrt(1 - y * y);
      const theta = golden * i;
      const fold = 1 + 0.1 * Math.sin(theta * 3) * Math.cos(y * 4);
      const r = 1.22 * fold;
      shapes.cortex[i * 3] = Math.cos(theta) * rY * r;
      shapes.cortex[i * 3 + 1] = y * r * 0.92;
      shapes.cortex[i * 3 + 2] = Math.sin(theta) * rY * r;
    }

    // 2. DUALITY (Two Interlocking Torus Rings: Human + Machine)
    for (let i = 0; i < COUNT; i++) {
      const isSecond = i >= COUNT / 2;
      const u = ((i % (COUNT / 2)) / (COUNT / 2)) * Math.PI * 2;
      const v = (i * 0.6180339) * Math.PI * 2;
      const R = 0.92;
      const r = 0.22;
      let x = (R + r * Math.cos(v)) * Math.cos(u);
      let y = (R + r * Math.cos(v)) * Math.sin(u);
      let z = r * Math.sin(v);
      if (isSecond) {
        // Rotate 90deg and offset slightly
        const nx = x * 0.35 + 0.35;
        const ny = z;
        const nz = y;
        x = nx; y = ny; z = nz;
      } else {
        x -= 0.35;
      }
      shapes.duality[i * 3] = x;
      shapes.duality[i * 3 + 1] = y;
      shapes.duality[i * 3 + 2] = z;
    }

    // 3. NEURON (Soma + Dendrites + Axon)
    for (let i = 0; i < COUNT; i++) {
      let x = 0, y = 0, z = 0;
      if (i < COUNT * 0.38) {
        // Soma sphere on left
        const idx = i / (COUNT * 0.38);
        const sy = 1 - idx * 2;
        const rY = Math.sqrt(Math.max(0, 1 - sy * sy));
        const th = golden * i;
        const r = 0.52;
        x = -0.95 + Math.cos(th) * rY * r;
        y = sy * r;
        z = Math.sin(th) * rY * r;
      } else if (i < COUNT * 0.62) {
        // Dendrite branches
        const branch = i % 6;
        const t = ((i % 90) / 90);
        const ang = (branch / 6) * Math.PI * 2;
        x = -0.95 - t * 0.75 * Math.abs(Math.cos(ang));
        y = Math.sin(ang) * t * 0.85;
        z = Math.cos(ang * 2) * t * 0.45;
      } else {
        // Axon + myelin rings extending right
        const t = (i - COUNT * 0.62) / (COUNT * 0.38);
        const ang = i * 0.45;
        const rad = 0.14 + (Math.floor(t * 4) % 2 === 0 ? 0.06 : -0.04);
        x = -0.45 + t * 2.1;
        y = Math.sin(t * 4) * 0.14 + Math.cos(ang) * rad;
        z = Math.sin(ang) * rad;
      }
      shapes.neuron[i * 3] = x;
      shapes.neuron[i * 3 + 1] = y;
      shapes.neuron[i * 3 + 2] = z;
    }

    // 4. 2.2MM CHIP (4 Stacked Square Silicon Planes)
    for (let i = 0; i < COUNT; i++) {
      const layer = i % 4;
      const side = Math.sqrt(COUNT / 4);
      const idx = Math.floor(i / 4);
      const gx = (idx % side) / side - 0.5;
      const gz = Math.floor(idx / side) / side - 0.5;
      const scale = layer === 1 ? 1.5 : 1.95;
      const yOffsets = [-0.66, -0.22, 0.22, 0.66];
      shapes.chip[i * 3] = gx * scale;
      shapes.chip[i * 3 + 1] = yOffsets[layer];
      shapes.chip[i * 3 + 2] = gz * scale;
    }

    // 5. ECOSYSTEM (6 Clustered Nodes in Orbit)
    for (let i = 0; i < COUNT; i++) {
      const node = i % 6;
      const ang = (node / 6) * Math.PI * 2;
      const cx = Math.cos(ang) * 1.15;
      const cy = Math.sin(ang * 2) * 0.35;
      const cz = Math.sin(ang) * 1.15;
      const localIdx = Math.floor(i / 6) / (COUNT / 6);
      const sy = 1 - localIdx * 2;
      const rY = Math.sqrt(Math.max(0, 1 - sy * sy));
      const th = golden * i;
      const r = 0.28;
      shapes.ecosystem[i * 3] = cx + Math.cos(th) * rY * r;
      shapes.ecosystem[i * 3 + 1] = cy + sy * r;
      shapes.ecosystem[i * 3 + 2] = cz + Math.sin(th) * rY * r;
    }

    // 6. ROADMAP / INVESTOR (Ascending Double Helix)
    for (let i = 0; i < COUNT; i++) {
      const t = i / COUNT;
      const strand = i % 2 === 0 ? 0 : Math.PI;
      const ang = t * Math.PI * 5 + strand;
      const r = 0.72 + t * 0.25;
      shapes.roadmap[i * 3] = Math.cos(ang) * r;
      shapes.roadmap[i * 3 + 1] = (t - 0.5) * 2.3;
      shapes.roadmap[i * 3 + 2] = Math.sin(ang) * r;
    }

    // Start at cortex
    currentPos.set(shapes.cortex);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(currentPos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.028,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });

    const points = new THREE.Points(geo, mat);
    const root = new THREE.Group();
    root.add(points);
    scene.add(root);

    let activeShape = 'cortex';
    const shapeLabel = document.getElementById('morph-stage-label');
    const LABELS = {
      cortex: '00 · NEURAL CORTEX',
      duality: '01 · TWO INTELLIGENCES',
      neuron: '02 · BIOLOGICAL NEURON',
      chip: '03 · 2.2MM SILICON STACK',
      ecosystem: '04 · 6-PILLAR ECOSYSTEM',
      roadmap: '05 · GROWTH HORIZON',
    };

    // Observe scroll chapters
    const chapters = document.querySelectorAll('[data-morph-shape]');
    if (chapters.length) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const s = entry.target.dataset.morphShape;
              if (shapes[s]) {
                activeShape = s;
                if (shapeLabel) shapeLabel.textContent = LABELS[s] || '';
              }
            }
          });
        },
        { threshold: 0.48 }
      );
      chapters.forEach((el) => obs.observe(el));
    }

    // Drag to rotate
    let dragging = false;
    let px = 0;
    let py = 0;
    let rotX = 0.15;
    let rotY = 0;

    container.addEventListener('pointerdown', (e) => {
      dragging = true;
      px = e.clientX;
      py = e.clientY;
    });
    window.addEventListener('pointerup', () => (dragging = false));
    window.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      rotY += (e.clientX - px) * 0.008;
      rotX += (e.clientY - py) * 0.008;
      px = e.clientX;
      py = e.clientY;
    });

    window.addEventListener('resize', () => {
      if (!container.clientWidth || !container.clientHeight) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    });

    const clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const targetArr = shapes[activeShape] || shapes.cortex;
      const posAttr = geo.attributes.position;

      for (let i = 0; i < COUNT * 3; i += 3) {
        const wave = activeShape === 'cortex' ? 1 + 0.02 * Math.sin(t * 1.6 + i * 0.01) : 1;
        posAttr.array[i] = lerp(posAttr.array[i], targetArr[i] * wave, 0.065);
        posAttr.array[i + 1] = lerp(posAttr.array[i + 1], targetArr[i + 1] * wave, 0.065);
        posAttr.array[i + 2] = lerp(posAttr.array[i + 2], targetArr[i + 2] * wave, 0.065);
      }
      posAttr.needsUpdate = true;

      root.rotation.y = rotY + t * 0.16;
      root.rotation.x = lerp(root.rotation.x, rotX, 0.08);

      renderer.render(scene, camera);
    }

    animate();
  }

  document.addEventListener('DOMContentLoaded', initMorphingStory3D);
})();
