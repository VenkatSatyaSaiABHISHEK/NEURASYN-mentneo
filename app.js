// NEURASYN — Interactive Visualizations & UI Logic

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initMobileMenu();
  initHeroNeuralCanvas();
  initNeuronSimulator();
  initLifSimulator();
  initTechnologyPillars();
  initEcosystemExplorer();
  initChipLayerInspector();
  initInvestorModal();
});

/* -----------------------------------------------------------
   1. Scroll Reveal
----------------------------------------------------------- */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  els.forEach((el) => observer.observe(el));
}

/* -----------------------------------------------------------
   2. Mobile Navigation Toggle
----------------------------------------------------------- */
function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
  });
}

/* -----------------------------------------------------------
   3. Hero Ambient Neural Mesh (Light Theme)
----------------------------------------------------------- */
function initHeroNeuralCanvas() {
  const canvas = document.getElementById('hero-neural-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let nodes = [];
  const NODE_COUNT = 34;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createNodes() {
    nodes = Array.from({ length: NODE_COUNT }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: 2 + Math.random() * 2.5,
      type: i % 2 === 0 ? 'bio' : 'ai', // bio = cyan/emerald, ai = blue/indigo
      phase: Math.random() * Math.PI * 2,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Update & draw connections
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;
      a.phase += 0.02;

      if (a.x < 0 || a.x > width) a.vx *= -1;
      if (a.y < 0 || a.y > height) a.vy *= -1;

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 155) {
          const alpha = (1 - dist / 155) * 0.22;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle =
            a.type !== b.type
              ? `rgba(8, 145, 178, ${alpha * 1.2})`
              : `rgba(37, 99, 235, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    // Draw nodes
    for (const n of nodes) {
      const pulse = 0.5 + 0.5 * Math.sin(n.phase);
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r + pulse * 1.1, 0, Math.PI * 2);
      ctx.fillStyle =
        n.type === 'bio' ? 'rgba(8, 145, 178, 0.55)' : 'rgba(37, 99, 235, 0.55)';
      ctx.fill();
    }

    requestAnimationFrame(draw);
  }

  resize();
  createNodes();
  draw();
  window.addEventListener('resize', () => {
    resize();
    createNodes();
  });
}

/* -----------------------------------------------------------
   4. Interactive Neuron-to-2.2mm-Chip Signal Simulator
----------------------------------------------------------- */
function initNeuronSimulator() {
  const canvas = document.getElementById('neuron-sim-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const triggerBtn = document.getElementById('sim-trigger-btn');
  const autoToggle = document.getElementById('sim-auto-toggle');
  const modeBtns = document.querySelectorAll('[data-sim-mode]');
  const statusEl = document.getElementById('sim-status-text');
  const latencyEl = document.getElementById('sim-latency-val');
  const bandwidthEl = document.getElementById('sim-bandwidth-val');
  const powerEl = document.getElementById('sim-power-val');

  let width = 0;
  let height = 0;
  let mode = 'implant'; // 'implant' (2.2mm chip) | 'noninvasive'
  let autoFire = true;
  let pulses = [];
  let waveHistory = new Array(80).fill(0);
  let frame = 0;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = 320;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function firePulse() {
    pulses.push({
      progress: 0, // 0 -> 1 across the full pipeline
      speed: mode === 'implant' ? 0.012 : 0.0085,
      amplitude: mode === 'implant' ? 1.0 : 0.72,
    });
    if (statusEl) {
      statusEl.textContent =
        mode === 'implant'
          ? 'Action potential acquired by 2.2mm Neurochip -> Neuromorphic decode -> Machine actuation'
          : 'EEG/neural field captured -> AI denoising -> Intent decoded for connected device';
    }
  }

  if (triggerBtn) {
    triggerBtn.addEventListener('click', firePulse);
  }

  if (autoToggle) {
    autoToggle.addEventListener('change', (e) => {
      autoFire = e.target.checked;
    });
  }

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.dataset.simMode;
      modeBtns.forEach((b) => {
        b.classList.remove('bg-slate-900', 'text-white');
        b.classList.add('bg-white', 'text-slate-700');
      });
      btn.classList.remove('bg-white', 'text-slate-700');
      btn.classList.add('bg-slate-900', 'text-white');

      if (latencyEl && bandwidthEl && powerEl) {
        if (mode === 'implant') {
          latencyEl.textContent = '< 2.4 ms';
          bandwidthEl.textContent = '1,024 ch (Target)';
          powerEl.textContent = 'Ultra-Low µW';
        } else {
          latencyEl.textContent = '12 - 18 ms';
          bandwidthEl.textContent = '64 - 128 ch';
          powerEl.textContent = 'Low mW Wearable';
        }
      }
      firePulse();
    });
  });

  function draw() {
    frame++;
    ctx.clearRect(0, 0, width, height);

    if (autoFire && frame % 95 === 0) {
      firePulse();
    }

    // Coordinates (responsive)
    const somaX = width * 0.16;
    const somaY = height * 0.44;
    const synapseX = width * 0.46;
    const chipX = width * 0.62;
    const machineX = width * 0.86;
    const midY = somaY;

    // 1. Draw Dendrites (left of soma)
    const dendriteAngles = [-0.95, -0.55, -0.2, 0.25, 0.65, 1.0];
    ctx.strokeStyle = 'rgba(8, 145, 178, 0.45)';
    ctx.lineWidth = 2;
    dendriteAngles.forEach((ang, idx) => {
      const len = 42 + (idx % 2) * 14;
      const ex = somaX - Math.cos(ang) * len;
      const ey = somaY - Math.sin(ang) * len;
      ctx.beginPath();
      ctx.moveTo(somaX, somaY);
      ctx.quadraticCurveTo(
        somaX - Math.cos(ang) * (len * 0.55),
        somaY - Math.sin(ang) * (len * 0.35) + (idx % 2 === 0 ? -8 : 8),
        ex,
        ey
      );
      ctx.stroke();

      // sub-branch
      ctx.beginPath();
      ctx.moveTo(ex, ey);
      ctx.lineTo(ex - 12, ey + (idx % 2 === 0 ? -10 : 10));
      ctx.stroke();
    });

    // 2. Draw Axon from Soma to Synapse
    ctx.beginPath();
    ctx.moveTo(somaX + 18, somaY);
    ctx.lineTo(synapseX - 10, midY);
    ctx.strokeStyle = 'rgba(14, 116, 144, 0.35)';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    // Myelin Sheath segments
    const myelinCount = 4;
    const axonStart = somaX + 34;
    const axonEnd = synapseX - 24;
    const segSpan = (axonEnd - axonStart) / myelinCount;
    for (let i = 0; i < myelinCount; i++) {
      const sx = axonStart + i * segSpan + 4;
      const sw = segSpan - 10;
      if (sw > 6) {
        ctx.fillStyle = 'rgba(207, 250, 254, 0.9)';
        ctx.strokeStyle = 'rgba(8, 145, 178, 0.5)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(sx, midY - 7, sw, 14, 7);
        ctx.fill();
        ctx.stroke();
      }
    }

    // 3. Draw Soma (Neuron Cell Body)
    const somaPulse = pulses.some((p) => p.progress < 0.15) ? 4 : 0;
    const gradSoma = ctx.createRadialGradient(somaX, somaY, 4, somaX, somaY, 24 + somaPulse);
    gradSoma.addColorStop(0, '#e0f2fe');
    gradSoma.addColorStop(0.55, '#38bdf8');
    gradSoma.addColorStop(1, '#0369a1');
    ctx.beginPath();
    ctx.arc(somaX, somaY, 20 + somaPulse * 0.4, 0, Math.PI * 2);
    ctx.fillStyle = gradSoma;
    ctx.fill();
    ctx.strokeStyle = '#fafafa';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Nucleus
    ctx.beginPath();
    ctx.arc(somaX, somaY, 7, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();

    // 4. Synaptic Interface -> 2.2mm Chip Link
    ctx.beginPath();
    ctx.setLineDash([5, 5]);
    ctx.moveTo(synapseX, midY);
    ctx.lineTo(chipX - 26, midY);
    ctx.strokeStyle = mode === 'implant' ? '#1e40af' : '#52525b';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.setLineDash([]);

    // 5. Draw 2.2mm Neurochip
    const chipActive = pulses.some((p) => p.progress >= 0.42 && p.progress <= 0.68);
    ctx.save();
    ctx.translate(chipX, midY);
    ctx.fillStyle = chipActive ? '#1e3a8a' : '#0f172a';
    ctx.strokeStyle = chipActive ? '#38bdf8' : '#3b82f6';
    ctx.lineWidth = chipActive ? 2.5 : 1.5;
    ctx.beginPath();
    ctx.roundRect(-24, -24, 48, 48, 8);
    ctx.fill();
    ctx.stroke();

    // Chip pins
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.5;
    for (let p = -14; p <= 14; p += 7) {
      ctx.beginPath();
      ctx.moveTo(p, -24);
      ctx.lineTo(p, -30);
      ctx.moveTo(p, 24);
      ctx.lineTo(p, 30);
      ctx.stroke();
    }

    // Inner die label
    ctx.fillStyle = '#e0f2fe';
    ctx.font = '600 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('2.2mm', 0, -2);
    ctx.fillStyle = '#38bdf8';
    ctx.font = '500 8px "JetBrains Mono", monospace';
    ctx.fillText('NEURO', 0, 9);
    ctx.restore();

    // 6. Chip -> Machine Intelligence Bus
    ctx.beginPath();
    ctx.moveTo(chipX + 24, midY);
    ctx.lineTo(machineX - 28, midY);
    ctx.strokeStyle = 'rgba(37, 99, 235, 0.35)';
    ctx.lineWidth = 3;
    ctx.stroke();

    // 7. Draw Intelligent Machine Node
    const machineActive = pulses.some((p) => p.progress >= 0.78);
    ctx.save();
    ctx.translate(machineX, midY);
    ctx.fillStyle = machineActive ? '#064e3b' : '#18181d';
    ctx.strokeStyle = machineActive ? '#34d399' : '#3f3f46';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(-28, -26, 56, 52, 12);
    ctx.fill();
    ctx.stroke();

    // Machine icon (robotic node rings)
    ctx.beginPath();
    ctx.arc(0, -3, 11, 0, Math.PI * 2);
    ctx.strokeStyle = machineActive ? '#34d399' : '#38bdf8';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -3, 4, 0, Math.PI * 2);
    ctx.fillStyle = machineActive ? '#34d399' : '#38bdf8';
    ctx.fill();

    ctx.fillStyle = '#fafafa';
    ctx.font = '600 8px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('MACHINE', 0, 19);
    ctx.restore();

    // 8. Animate Signal Pulses & Update Waveform
    let currentWaveSample = (Math.random() - 0.5) * 0.08;
    for (let i = pulses.length - 1; i >= 0; i--) {
      const p = pulses[i];
      p.progress += p.speed;

      let px = somaX;
      if (p.progress < 0.45) {
        // Soma -> Synapse
        const t = p.progress / 0.45;
        px = somaX + (synapseX - somaX) * t;
      } else if (p.progress < 0.62) {
        // Synapse -> Chip
        const t = (p.progress - 0.45) / 0.17;
        px = synapseX + (chipX - synapseX) * t;
      } else {
        // Chip -> Machine
        const t = (p.progress - 0.62) / 0.38;
        px = chipX + (machineX - chipX) * t;
      }

      // Draw crisp signal packet
      ctx.beginPath();
      ctx.arc(px, midY, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = p.progress < 0.5 ? '#fafafa' : '#38bdf8';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(px, midY, 11, 0, Math.PI * 2);
      ctx.fillStyle =
        p.progress < 0.5 ? 'rgba(250, 250, 250, 0.2)' : 'rgba(56, 189, 248, 0.25)';
      ctx.fill();

      // Spike in waveform when passing chip
      if (p.progress > 0.38 && p.progress < 0.68) {
        currentWaveSample += Math.sin((p.progress - 0.38) * 35) * p.amplitude;
      }

      if (p.progress >= 1) {
        pulses.splice(i, 1);
      }
    }

    // 9. Stage Labels
    ctx.fillStyle = '#a1a1aa';
    ctx.font = '600 9.5px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('01. Neuron', somaX, midY + 52);
    ctx.fillText('02. Signal', synapseX, midY + 52);
    ctx.fillText('03. 2.2mm Chip', chipX, midY + 52);
    ctx.fillText('04. Machine', machineX, midY + 52);

    // 10. Live Neural Waveform Strip at bottom
    waveHistory.push(currentWaveSample);
    waveHistory.shift();

    const waveTop = height - 48;
    const waveLeft = 24;
    const waveW = width - 48;
    ctx.fillStyle = 'rgba(24, 24, 29, 0.9)';
    ctx.beginPath();
    ctx.roundRect(waveLeft, waveTop - 16, waveW, 40, 8);
    ctx.fill();

    ctx.beginPath();
    waveHistory.forEach((val, idx) => {
      const wx = waveLeft + (idx / (waveHistory.length - 1)) * waveW;
      const wy = waveTop + 4 + val * 14;
      if (idx === 0) ctx.moveTo(wx, wy);
      else ctx.lineTo(wx, wy);
    });
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    requestAnimationFrame(draw);
  }

  resize();
  firePulse();
  draw();
  window.addEventListener('resize', resize);
}

/* -----------------------------------------------------------
   5. Technology Pillars Interactive Tabs
----------------------------------------------------------- */
function initTechnologyPillars() {
  const btns = document.querySelectorAll('.pillar-row');
  const titleEl = document.getElementById('pillar-detail-title');
  const subEl = document.getElementById('pillar-detail-sub');
  const descEl = document.getElementById('pillar-detail-desc');
  const listEl = document.getElementById('pillar-detail-list');
  const badgeEl = document.getElementById('pillar-detail-badge');

  if (!btns.length || !titleEl) return;

  const PILLARS = {
    '01': {
      badge: 'PILLAR 01 — NEUROTECH',
      title: 'Brain-Computer Interfaces & Neural Interaction',
      sub: 'Interpreting neural signals to establish new forms of human-computer interaction.',
      desc: 'Researching technologies that enable computers and machines to interpret neural signals safely, accurately, and naturally—bridging biological intent with digital execution.',
      focus: [
        'Brain-Computer Interfaces (BCI)',
        'Neural Signal Acquisition',
        'Neural Signal Processing',
        'Non-invasive Neural Interfaces',
        'Future Implantable Neural Technologies',
      ],
    },
    '02': {
      badge: 'PILLAR 02 — NEUROCHIP',
      title: 'Next-Generation Neural Computing (2.2mm Architecture)',
      sub: 'Specialized semiconductor architectures inspired by biological neural systems.',
      desc: 'Exploring ultra-compact 2.2mm neural processing architectures and neuromorphic silicon that mirror how biological neurons spike, adapt, and compute at ultra-low power.',
      focus: [
        'Neuromorphic Computing',
        'Neural Processing Units',
        'Artificial Neuron Architectures',
        'Low-Power AI Computing',
        'Intelligent Semiconductor Systems',
      ],
    },
    '03': {
      badge: 'PILLAR 03 — MACHINE INTELLIGENCE',
      title: 'Building Intelligence for Machines',
      sub: 'AI systems enabling machines and robots to perceive, understand, learn, and act.',
      desc: 'Developing adaptive machine intelligence that allows autonomous systems and robots to interpret real-world context and collaborate safely alongside humans.',
      focus: [
        'Robotics Intelligence',
        'Autonomous Systems',
        'Machine Perception',
        'Intelligent Decision Systems',
        'Human-Robot Collaboration',
      ],
    },
    '04': {
      badge: 'PILLAR 04 — HUMAN INTELLIGENCE',
      title: 'Creating New Ways for Humans to Interact',
      sub: 'Advanced interfaces for natural interaction with digital and physical systems.',
      desc: 'Moving beyond keyboards and screens to adaptive, assistive, and neural-augmented interfaces that amplify human creativity, communication, and capability.',
      focus: [
        'Human-Computer Interaction',
        'Neural Communication',
        'Intelligent Assistive Technologies',
        'Adaptive Interfaces',
        'Human-Machine Interaction',
      ],
    },
    '05': {
      badge: 'PILLAR 05 — CONNECTED THINGS',
      title: 'Connecting the Physical World',
      sub: 'Intelligent infrastructure connecting devices, sensors, machines, and people.',
      desc: 'Building real-time, low-latency coordination layers so smart environments, robotics, and everyday devices operate as a cohesive physical fabric.',
      focus: [
        'Internet of Things (IoT)',
        'Smart Environments',
        'Connected Robotics',
        'Intelligent Infrastructure',
        'Real-Time Device Communication',
      ],
    },
    '06': {
      badge: 'PILLAR 06 — UNIFIED INTELLIGENCE',
      title: 'One Ecosystem. Multiple Forms of Intelligence.',
      sub: 'Bringing human intelligence, AI, and connected machines into one coordinated system.',
      desc: 'Our ultimate technology direction: shared context, distributed intelligence, and unified ecosystem architecture where biological and artificial intelligence evolve together.',
      focus: [
        'Human-Machine Communication',
        'Distributed Intelligence',
        'Shared Context and Information',
        'Intelligent Coordination',
        'Unified Ecosystem Architecture',
      ],
    },
  };

  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.pillar;
      const data = PILLARS[key];
      if (!data) return;

      btns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      badgeEl.textContent = data.badge;
      titleEl.textContent = data.title;
      subEl.textContent = data.sub;
      descEl.textContent = data.desc;
      listEl.innerHTML = data.focus
        .map(
          (item) =>
            `<li class="flex items-center gap-3 text-zinc-300 text-sm border border-zinc-800 bg-zinc-900/60 px-4 py-3">
              <span class="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0"></span>
              <span>${item}</span>
            </li>`
        )
        .join('');
    });
  });
}

/* -----------------------------------------------------------
   6. NEURASYN Ecosystem 5-Node Explorer
----------------------------------------------------------- */
function initEcosystemExplorer() {
  const nodes = document.querySelectorAll('.eco-node');
  const titleEl = document.getElementById('eco-detail-title');
  const descEl = document.getElementById('eco-detail-desc');
  const roleEl = document.getElementById('eco-detail-role');
  if (!nodes.length || !titleEl) return;

  const DATA = {
    human: {
      role: 'NODE 01 · BIOLOGICAL ORIGIN',
      title: 'Human Intelligence',
      desc: 'Biological intelligence, creativity, reasoning, emotions, perception, and human experience—remaining at the center of the ecosystem.',
    },
    ai: {
      role: 'NODE 02 · COMPUTATIONAL CORE',
      title: 'Artificial Intelligence',
      desc: 'Computational intelligence, learning systems, machine reasoning, and autonomous capabilities that augment human decision-making.',
    },
    neural: {
      role: 'NODE 03 · TRANSLATION BRIDGE',
      title: 'Neural Interfaces',
      desc: 'Technology that explores bidirectional communication between biological neural systems and electronic semiconductor systems.',
    },
    machines: {
      role: 'NODE 04 · PHYSICAL ACTUATION',
      title: 'Intelligent Machines',
      desc: 'Robots, computers, autonomous systems, and connected devices capable of perceiving and interacting safely with the physical world.',
    },
    unified: {
      role: 'NODE 05 · SHARED FABRIC',
      title: 'Unified Ecosystem',
      desc: 'The interoperable infrastructure that enables humans and machines to communicate, coordinate, and collaborate seamlessly.',
    },
  };

  nodes.forEach((node) => {
    node.addEventListener('click', () => {
      const key = node.dataset.eco;
      const d = DATA[key];
      if (!d) return;

      nodes.forEach((n) => n.classList.remove('active'));
      node.classList.add('active');
      roleEl.textContent = d.role;
      titleEl.textContent = d.title;
      descEl.textContent = d.desc;
    });
  });
}

/* -----------------------------------------------------------
   7. 2.2mm Chip Interactive Layer Inspector (chip.html)
----------------------------------------------------------- */
function initChipLayerInspector() {
  const layerBtns = document.querySelectorAll('[data-chip-layer]');
  const titleEl = document.getElementById('chip-layer-title');
  const specEl = document.getElementById('chip-layer-spec');
  const descEl = document.getElementById('chip-layer-desc');
  if (!layerBtns.length || !titleEl) return;

  const LAYERS = {
    acquisition: {
      title: 'Layer 01 · Neural Signal Acquisition Array',
      spec: '2.2mm × 2.2mm Micro-Electrode Interface · Ultra-Low Noise',
      desc: 'Designed to capture delicate biological action potentials and local field potentials with high spatial fidelity while minimizing thermal and tissue footprint.',
    },
    analog: {
      title: 'Layer 02 · Analog Front-End & Conditioning',
      spec: 'Sub-µW Amplification · Real-Time Artifact Filtering',
      desc: 'Amplifies microvolt-scale neural signals and filters biological/environmental noise right at the 2.2mm silicon edge before digitization.',
    },
    neuromorphic: {
      title: 'Layer 03 · Neuromorphic Processing Core',
      spec: 'Event-Driven Spiking Architecture · On-Chip Spike Sorting',
      desc: 'Inspired by biological neurons, this layer processes sparse neural events locally—dramatically reducing power consumption and transmission bandwidth.',
    },
    telemetry: {
      title: 'Layer 04 · Secure Wireless & Ecosystem Link',
      spec: 'Encrypted Low-Energy Telemetry · Sub-3ms Target Latency',
      desc: 'Transmits decoded neural intent securely to external AI co-processors, assistive devices, or connected intelligent machines.',
    },
  };

  layerBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = LAYERS[btn.dataset.chipLayer];
      if (!d) return;
      layerBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      titleEl.textContent = d.title;
      specEl.textContent = d.spec;
      descEl.textContent = d.desc;
    });
  });
}

/* -----------------------------------------------------------
   8. Investor & Partnership Inquiry Modal
----------------------------------------------------------- */
function initInvestorModal() {
  const modal = document.getElementById('investor-modal');
  const openBtns = document.querySelectorAll('[data-open-modal]');
  const closeBtn = document.getElementById('modal-close-btn');
  const form = document.getElementById('investor-form');
  const successBox = document.getElementById('investor-form-success');
  const modalTitle = document.getElementById('modal-title');
  const modalTypeSelect = document.getElementById('inquiry-type');

  if (!modal) return;

  openBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const type = btn.dataset.openModal || 'investor';
      if (modalTitle) {
        modalTitle.textContent =
          type === 'partner'
            ? 'Strategic Partnership & Research Inquiry'
            : 'Become a NEURASYN Investor';
      }
      if (modalTypeSelect) {
        modalTypeSelect.value = type === 'partner' ? 'Strategic Partnership' : 'Venture / Angel Investment';
      }
      if (form && successBox) {
        form.classList.remove('hidden');
        successBox.classList.add('hidden');
      }
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('inq-name')?.value.trim() || '';
      const org = document.getElementById('inq-org')?.value.trim() || '';
      const email = document.getElementById('inq-email')?.value.trim() || '';
      const interest = modalTypeSelect?.value || '';
      const msg = document.getElementById('inq-msg')?.value.trim() || '';

      // Store locally in browser (no database/API)
      try {
        const existing = JSON.parse(localStorage.getItem('neurasyn_inquiries') || '[]');
        existing.push({ name, org, email, interest, msg, date: new Date().toISOString() });
        localStorage.setItem('neurasyn_inquiries', JSON.stringify(existing));
      } catch (_) {}

      // Prepare direct mailto: draft to chgroup22@gmail.com
      const subject = encodeURIComponent(`[NEURASYN] ${interest} — ${name} (${org})`);
      const body = encodeURIComponent(
        `Name: ${name}\nOrganization: ${org}\nEmail: ${email}\nInterest: ${interest}\n\nMessage:\n${msg}`
      );
      const mailtoUrl = `mailto:chgroup22@gmail.com?subject=${subject}&body=${body}`;

      const fallbackLink = document.getElementById('mailto-fallback-link');
      if (fallbackLink) fallbackLink.href = mailtoUrl;

      form.classList.add('hidden');
      successBox.classList.remove('hidden');
      window.location.href = mailtoUrl;
    });
  }

  // Terms & Conditions modal
  const termsModal = document.getElementById('terms-modal');
  const openTermsBtn = document.getElementById('open-terms-btn');
  const inlineTermsBtn = document.getElementById('inline-terms-btn');
  const closeTermsBtn = document.getElementById('terms-close-btn');

  function openTerms() {
    if (!termsModal) return;
    termsModal.classList.remove('hidden');
    termsModal.classList.add('flex');
  }
  function closeTerms() {
    if (!termsModal) return;
    termsModal.classList.add('hidden');
    termsModal.classList.remove('flex');
  }

  if (openTermsBtn) openTermsBtn.addEventListener('click', openTerms);
  if (inlineTermsBtn) inlineTermsBtn.addEventListener('click', openTerms);
  if (closeTermsBtn) closeTermsBtn.addEventListener('click', closeTerms);
  if (termsModal) {
    termsModal.addEventListener('click', (e) => {
      if (e.target === termsModal) closeTerms();
    });
  }
}

/* -----------------------------------------------------------
   9. Live Leaky Integrate-and-Fire (LIF) & IoT Simulator
----------------------------------------------------------- */
function initLifSimulator() {
  const canvas = document.getElementById('lif-sim-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const wSlider = document.getElementById('lif-w-slider');
  const kSlider = document.getElementById('lif-k-slider');
  const nSlider = document.getElementById('lif-n-slider');
  const wVal = document.getElementById('lif-w-val');
  const kVal = document.getElementById('lif-k-val');
  const nVal = document.getElementById('lif-n-val');
  const readout = document.getElementById('lif-live-readout');

  let width = 0;
  let height = 250;
  let weight = parseFloat(wSlider?.value || 1.4);
  let kNodes = parseInt(kSlider?.value || 6, 10);
  let noise = parseFloat(nSlider?.value || 0.15);

  const V_REST = -70;
  const V_TH = -55;
  const TAU = 18;
  let V = V_REST;
  const history = new Array(140).fill(V_REST);
  const spikes = new Array(140).fill(false);
  let frame = 0;
  let recentSpikes = 0;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  if (wSlider) {
    wSlider.addEventListener('input', () => {
      weight = parseFloat(wSlider.value);
      if (wVal) wVal.textContent = weight.toFixed(1);
    });
  }
  if (kSlider) {
    kSlider.addEventListener('input', () => {
      kNodes = parseInt(kSlider.value, 10);
      if (kVal) kVal.textContent = `${kNodes} nodes`;
    });
  }
  if (nSlider) {
    nSlider.addEventListener('input', () => {
      noise = parseFloat(nSlider.value);
      if (nVal) nVal.textContent = noise.toFixed(2);
    });
  }

  function step() {
    frame++;
    // Synaptic input current I_syn from K IoT nodes weighted by w + noise
    const baseInput = (0.4 + 0.16 * kNodes) * weight * 14;
    const randNoise = (Math.random() - 0.5) * noise * 45;
    const I_syn = baseInput + randNoise;

    // Euler integration of LIF: tau * dV/dt = -(V - V_rest) + I_syn
    const dV = (-(V - V_REST) + I_syn) / TAU;
    V += dV;

    let fired = false;
    if (V >= V_TH) {
      fired = true;
      V = V_REST;
      recentSpikes++;
    }

    history.push(V);
    history.shift();
    spikes.push(fired);
    spikes.shift();

    if (frame % 25 === 0 && readout) {
      const hz = Math.round((spikes.filter(Boolean).length / 140) * 60);
      const state = hz > 4 ? 'ACTIVE INFERENCE' : 'LOW-POWER IDLE';
      readout.textContent = `V(t) = ${history[history.length - 1].toFixed(1)} mV · Rate: ${hz} Hz · IoT: ${state}`;
    }

    // Draw
    ctx.clearRect(0, 0, width, height);

    const mapY = (mv) => {
      const norm = (mv - -75) / (-45 - -75); // -75mV bottom, -45mV top
      return height - 24 - norm * (height - 48);
    };

    // Threshold line V_th = -55mV
    const yTh = mapY(V_TH);
    ctx.beginPath();
    ctx.setLineDash([5, 5]);
    ctx.moveTo(16, yTh);
    ctx.lineTo(width - 16, yTh);
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.65)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#f59e0b';
    ctx.font = '500 10px "IBM Plex Mono", monospace';
    ctx.fillText('V_th = -55 mV (Spike Threshold)', 20, yTh - 6);

    // Resting line V_rest = -70mV
    const yRest = mapY(V_REST);
    ctx.fillStyle = '#71717a';
    ctx.fillText('V_rest = -70 mV', 20, yRest + 13);

    // Draw V(t) curve
    ctx.beginPath();
    history.forEach((val, idx) => {
      const x = 16 + (idx / (history.length - 1)) * (width - 32);
      const y = mapY(val);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw spike verticals
    spikes.forEach((isSpike, idx) => {
      if (!isSpike) return;
      const x = 16 + (idx / (spikes.length - 1)) * (width - 32);
      ctx.beginPath();
      ctx.moveTo(x, yTh);
      ctx.lineTo(x, 18);
      ctx.strokeStyle = '#fafafa';
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    requestAnimationFrame(step);
  }

  resize();
  step();
  window.addEventListener('resize', resize);
}
