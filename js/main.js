/* ==========================================================================
   THUSHAR PORTFOLIO — INTERACTIVE ANIMATIONS, GITHUB LIVE SYNC & UI ENGINE
   ========================================================================== */

(() => {
  'use strict';

  const GITHUB_USERNAME = 'Thushar410';
  const EMAIL_ADDRESS = 'thushar410@gmail.com';

  // Complete Software Catalog (GitHub Repos + Local Non-GitHub Works, auto-enriched via GitHub API)
  const VERIFIED_PROJECTS = [
    {
      name: 'c-visualizer',
      title: 'C-Viz — Interactive C Memory & Pointer Visualizer',
      category: 'web',
      source: 'github',
      categoryLabel: 'WEB & SYSTEMS VISUALIZER',
      language: 'JavaScript',
      langColor: '#f7df1e',
      repoUrl: 'https://github.com/Thushar410/c-visualizer',
      liveUrl: 'https://thushar410.github.io/c-visualizer/',
      description:
        'A 100% client-side interactive C RAM & pointer visualizer designed for CS lab exams. Renders hexadecimal Stack vs Heap frames, animated SVG pointer arrows, time-travel debugging, and a live custom C sandbox.',
      stack: ['HTML5', 'CSS3', 'JavaScript ES6+', 'SVG Vector Engine', 'GitHub Pages'],
      highlights: [
        'Live hexadecimal memory grid (0x1000+) with animated SVG pointer links',
        'Time-travel step execution, timeline slider, and click-to-jump code lines',
        'Covers 12 university C lab experiments (malloc/free, recursion stack, structs, bitwise) + custom sandbox',
        'Zero dependencies — runs natively in any browser'
      ]
    },
    {
      name: 'college-chatbot',
      title: 'College AI Assistant (Dual-Mode RAG)',
      category: 'ai',
      source: 'github',
      categoryLabel: 'AI & RAG SYSTEM',
      language: 'Python',
      langColor: '#3572A5',
      repoUrl: 'https://github.com/Thushar410/college-chatbot',
      liveUrl: null,
      description:
        'A dual-mode AI campus & study assistant powered by Retrieval-Augmented Generation. Combines FAISS vector indexing and SentenceTransformers embeddings with Groq LLM inference for accurate institutional answers.',
      stack: ['Python', 'Streamlit', 'Groq LLM', 'FAISS', 'SentenceTransformers', 'NumPy'],
      highlights: [
        'Dual modes: College Info (RAG over campus documents) and dedicated Study Help mode',
        'Local semantic vector index built with SentenceTransformers and faiss-cpu',
        'Cached index loading via Streamlit @st.cache_resource for fast responses'
      ]
    },
    {
      name: 'hr-chatbot',
      title: 'HR & Onboarding AI Assistant',
      category: 'ai',
      source: 'github',
      categoryLabel: 'ENTERPRISE AI & GUARDRAILS',
      language: 'Python',
      langColor: '#3572A5',
      repoUrl: 'https://github.com/Thushar410/hr-chatbot',
      liveUrl: null,
      description:
        'A production-minded RAG HR policy assistant grounding employee answers in company handbooks. Integrates Chroma vector persistence, local all-MiniLM-L6-v2 embeddings, OpenAI GPT-4o, and sensitive-topic escalation.',
      stack: ['Python', 'Streamlit', 'OpenAI GPT-4o', 'LangChain', 'Chroma DB', 'all-MiniLM-L6-v2'],
      highlights: [
        'Chunks PDF/TXT handbooks into ~800-char overlapping embeddings stored in Chroma DB',
        'Zero-cost local embeddings via HuggingFace all-MiniLM-L6-v2',
        'Built-in AI safety guardrails that escalate sensitive HR topics to human teams'
      ]
    },
    {
      name: 'studymate',
      title: 'StudyMate — Native Android Student Companion',
      category: 'mobile',
      source: 'github',
      categoryLabel: 'ANDROID / KOTLIN',
      language: 'Kotlin',
      langColor: '#A97BFF',
      repoUrl: 'https://github.com/Thushar410/studymate',
      liveUrl: null,
      description:
        'A full-featured native Android study ecosystem built with Kotlin & Jetpack Compose. Features subject tracking, rich notes, an interactive quiz engine with attempt analytics, study timer, and offline Room persistence.',
      stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Room DB (KSP)', 'Coroutines', 'DataStore'],
      highlights: [
        'Clean MVVM architecture with ViewModels, Repositories, DAOs, and Navigation Compose',
        'Local Room Database entities for Subjects, Notes, QuizQuestions, QuizAttempts & StudySessions',
        'Persistent DataStore dark/light preferences and real-time study progress analytics'
      ]
    },
    {
      name: 'RDX_Assistant',
      title: 'RDX — JARVIS-Class Offline Tactical AI Assistant',
      category: 'ai',
      source: 'local',
      categoryLabel: 'OFFLINE AI & VOICE OS',
      language: 'Python',
      langColor: '#3572A5',
      repoUrl: null,
      liveUrl: null,
      description:
        'A private, offline-first personal AI assistant featuring always-on local wake-word detection, holographic 3-ring Arc Reactor HUD, multilingual voice support (English, Malayalam & Kannada), SQLite memory bank, and offline document RAG.',
      stack: ['Python', 'Speech Recognition', 'SQLite Memory', 'Offline RAG', 'Ollama Bridge', 'Web HUD'],
      highlights: [
        'Always-on local wake-word listener ("RDX" / "Hey RDX") with zero paid API dependency',
        'Multilingual voice & text engine supporting English, Malayalam, and Kannada',
        'Core modules for knowledge vault, reminders, vision, TTS engine, and system automation'
      ]
    },
    {
      name: 'claude-assistant',
      title: 'Claude-Style AI Assistant (FastAPI + Gemini + Artifacts)',
      category: 'ai',
      source: 'local',
      categoryLabel: 'AI STREAMING & ARTIFACTS',
      language: 'Python / JS',
      langColor: '#22d3ee',
      repoUrl: null,
      liveUrl: null,
      description:
        'A locally runnable AI chat workstation built on FastAPI SSE streaming and the Google Gemini SDK. Includes X-API-Key protection, theme switching, and a live Artifacts panel executing interactive HTML/JS/CSS and SVG previews.',
      stack: ['Python', 'FastAPI', 'SSE Streaming', 'Google GenAI SDK', 'JavaScript', 'Sandboxed Iframe'],
      highlights: [
        'Real-time Server-Sent Events (/v1/chat) streaming with stop-generation control',
        'Automatic Artifact extraction with Live Preview iframe & Code Inspector download',
        'Multi-conversation localStorage persistence and browser-configurable API settings'
      ]
    },
    {
      name: 'NetPulseApp',
      title: 'NetPulse SNR — Signal & Speed Optimizer',
      category: 'mobile',
      source: 'github',
      categoryLabel: 'ANDROID TELEMETRY & NETWORKING',
      language: 'Kotlin',
      langColor: '#A97BFF',
      repoUrl: 'https://github.com/Thushar410/NetPulseApp',
      liveUrl: null,
      apkUrl: 'downloads/Net_Pulse_1.apk',
      apkName: 'Net_Pulse_1.apk',
      apkSize: '15.6 MB',
      description:
        'A native Android network diagnostics & optimization utility measuring true 4G LTE RSNR, 5G NR SINR, and Wi-Fi SNR in dB with a walking sweet-spot radar, Geiger-counter audio feedback, and Crowd Turbo Shield congestion tools. Available as a direct Android APK download (Net_Pulse_1.apk · 15.6 MB).',
      stack: ['Kotlin 2.0', 'Jetpack Compose', 'Material 3', 'OkHttp 4.12', 'Android APK'],
      highlights: [
        'Real-time 1 Hz SNR Walking Radar with haptic & Geiger-counter audio alerts',
        'Multi-stream throughput & Ping/Jitter speed test with Data Saver Lite mode',
        'Wi-Fi 2.4/5 GHz band advisor and 1-tap DNS preset diagnostics',
        'Direct Android APK installer included (Net_Pulse_1.apk · 15.6 MB) — 1-click download'
      ]
    },
    {
      name: 'DinoRunner',
      title: 'Dino Runner 2D — 60 FPS Android Endless Runner',
      category: 'mobile',
      source: 'github',
      categoryLabel: 'ANDROID 2D GAME',
      language: 'Kotlin',
      langColor: '#A97BFF',
      repoUrl: 'https://github.com/Thushar410/DinoRunner',
      liveUrl: null,
      description:
        'A 60 FPS Chrome-Dino-inspired 2D endless runner game engineered in Kotlin for Android, complete with custom runner sprite and jump sound customization pipelines.',
      stack: ['Kotlin', 'Android Studio', '2D Game Loop', 'Custom Drawables & SFX', 'Gradle KTS'],
      highlights: [
        'Smooth 60 FPS obstacle spawning, collision physics, and responsive touch jumping',
        'Supports custom character sprite sheets and custom WAV/MP3 jump sound effects',
        'Modular Kotlin & Gradle KTS Android project architecture'
      ]
    },
    {
      name: 'UltraLudo',
      title: 'UltraLudo — Native Compose Android Board Game',
      category: 'mobile',
      source: 'github',
      categoryLabel: 'ANDROID GAME & AI',
      language: 'Kotlin',
      langColor: '#A97BFF',
      repoUrl: 'https://github.com/Thushar410/UltraLudo',
      liveUrl: null,
      apkUrl: 'downloads/ultra_ludo.apk',
      apkName: 'ultra_ludo.apk',
      apkSize: '16.6 MB',
      description:
        'A native Jetpack Compose Ludo board game built in Kotlin with an autonomous LudoBotAI opponent, smooth token path animations, haptic feedback controller, and Python-generated custom sound effects. Available as a direct Android APK download (ultra_ludo.apk · 16.6 MB).',
      stack: ['Kotlin', 'Jetpack Compose', 'LudoBotAI', 'Custom Canvas Board', 'Android APK'],
      highlights: [
        'Dedicated LudoGameEngine, BoardPath, LudoRules, and TokenAnimator architecture',
        'Smart AI bot decision logic alongside multi-player selection modal',
        'Custom synthesized audio assets built via generate_sfx.py',
        'Direct Android APK installer included (ultra_ludo.apk · 16.6 MB) — 1-click download'
      ]
    },
    {
      name: 'VoiceStickerMaker',
      title: 'Voice Sticker Maker — WhatsApp Sound Sticker Studio',
      category: 'mobile',
      source: 'local',
      isPrivateRepo: true,
      categoryLabel: 'ANDROID MEDIA3 & WHATSAPP STUDIO',
      language: 'Kotlin',
      langColor: '#A97BFF',
      repoUrl: null,
      liveUrl: null,
      apkUrl: 'downloads/voice_sticker_maker.apk',
      apkName: 'voice_sticker_maker.apk',
      apkSize: '18.5 MB',
      description:
        'A 100% offline Android studio built with Kotlin, Jetpack Compose, and Jetpack Media3 Transformer to create WhatsApp Sound & Voice Stickers. Combine images with MP3 audio, trim videos while preserving their original sound, or replace video audio with custom MP3 clips — auto-saved to Gallery and available as a direct Android APK download (voice_sticker_maker.apk · 18.5 MB).',
      stack: ['Kotlin 2.0', 'Jetpack Compose', 'Material 3', 'Jetpack Media3', 'Android APK'],
      highlights: [
        'Image + MP3 mode: pairs photos or stickers with trimmed 5s MP3 voice clips in 720x720 MP4 format',
        'Video Sound mode: trims MP4/MOV/MKV/WebM videos up to 5s while preserving original video audio',
        'Video + MP3 mode: mutes original video audio, mixes custom MP3 voice, and loops short clips automatically',
        'Direct Android APK installer included (voice_sticker_maker.apk · 18.5 MB) — 1-click download'
      ]
    },
    {
      name: 'indian-constitution-digital-notes',
      title: 'Indian Constitution Digital Notes & Multilingual Builder',
      category: 'web',
      source: 'local',
      categoryLabel: 'AUTOMATION & DIGITAL NOTES',
      language: 'Python / HTML',
      langColor: '#10b981',
      repoUrl: null,
      liveUrl: null,
      description:
        'A Python-powered digital study publishing toolkit converting structured Markdown Constitutional Law & Polity answers (5-mark, 10-mark, and Kannada editions) into clean, printable HTML study guides.',
      stack: ['Python', 'markdown-it-py', 'Markdown', 'HTML5', 'CSS3', 'Multilingual Publishing'],
      highlights: [
        'Automated Python build scripts for 5-mark, 10-mark, and high-priority exam banks',
        'Dedicated Kannada language HTML note compiler (build_kannada_html.py)',
        'Produces clean offline-readable HTML and Markdown study portals'
      ]
    }
  ];

  // Domain Skill Tracks
  const DOMAIN_DATA = {
    ai: {
      title: 'Artificial Intelligence & RAG Engineering',
      summary:
        'Architecting grounded AI assistants using Retrieval-Augmented Generation, semantic vector search, prompt engineering, and safety guardrails — turning raw documents into reliable conversational intelligence.',
      chips: ['Groq', 'OpenAI API', 'LangChain', 'FAISS', 'Chroma DB', 'SentenceTransformers'],
      bars: [
        { name: 'RAG Pipelines & Vector Search', pct: 88 },
        { name: 'Python AI Prototyping (Streamlit)', pct: 90 },
        { name: 'Prompt Engineering & Guardrails', pct: 86 }
      ]
    },
    data: {
      title: 'Big Data Analysis & Vector Indexing',
      summary:
        'Studying Big Data Analysis at Shree Devi College while building hands-on familiarity with document chunking, dense vector representations, structured relational storage (Room/SQLite), and fast similarity retrieval.',
      chips: ['Big Data Concepts', 'NumPy', 'FAISS Indexing', 'Chroma DB', 'SQLite / Room', 'Data Modeling'],
      bars: [
        { name: 'Vector Embeddings & Similarity Search', pct: 84 },
        { name: 'Structured Data & Schema Design', pct: 85 },
        { name: 'Algorithmic & Quantitative Thinking (84.5% PCMB)', pct: 88 }
      ]
    },
    cyber: {
      title: 'Cyber Security & Defensive Systems',
      summary:
        'Pursuing Cyber Security alongside AI & Big Data in BCA — focused on application-level security, AI guardrail routing, secret hygiene (.env isolation), and understanding low-level C memory risks like dangling pointers & stack overflows.',
      chips: ['C Memory Safety', 'AI Guardrails', 'Secret Hygiene', 'Zero-Trust Mindset', 'Web Security Basics'],
      bars: [
        { name: 'Memory Model & Pointer Risk Analysis', pct: 86 },
        { name: 'AI Input Guardrails & Policy Grounding', pct: 85 },
        { name: 'Secure App Architecture & Config Hygiene', pct: 84 }
      ]
    },
    software: {
      title: 'Interactive Web & Native Android Software',
      summary:
        'Zero hardware — 100% pure software craft. Shipping high-frame-rate interactive web apps in modern JavaScript/CSS/SVG and native Material 3 Android experiences in Kotlin & Jetpack Compose.',
      chips: ['JavaScript ES6+', 'HTML5 / CSS3 / SVG', 'Kotlin', 'Jetpack Compose', 'Git & GitHub Pages'],
      bars: [
        { name: 'Interactive Frontend & Animations', pct: 92 },
        { name: 'Kotlin & Jetpack Compose (MVVM)', pct: 83 },
        { name: 'Systems & C Programming Fundamentals', pct: 87 }
      ]
    }
  };

  /* ------------------------------------------------------------------------
     1. KINETIC SHUTTER PRELOADER (00% -> 100%)
     ------------------------------------------------------------------------ */
  const preloader = document.getElementById('preloader');
  const preloaderCount = document.getElementById('preloader-count');
  let bootPct = 0;
  const bootTimer = setInterval(() => {
    bootPct = Math.min(100, bootPct + 14);
    if (preloaderCount) preloaderCount.textContent = `${String(bootPct).padStart(2, '0')}%`;
    if (bootPct >= 100) {
      clearInterval(bootTimer);
      setTimeout(() => preloader?.classList.add('done'), 140);
    }
  }, 45);
  setTimeout(() => {
    clearInterval(bootTimer);
    if (preloaderCount) preloaderCount.textContent = '100%';
    preloader?.classList.add('done');
  }, 900);

  // Mangalore IST Live Clock
  const istClock = document.getElementById('ist-clock');
  function updateClock() {
    if (!istClock) return;
    const now = new Date();
    const formatted = now.toLocaleTimeString('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    istClock.textContent = `MLR ${formatted}`;
  }
  updateClock();
  setInterval(updateClock, 15000);

  /* ------------------------------------------------------------------------
     2. MAGNETIC COMPASS VECTOR-FIELD CANVAS (ICONIC CARBON & VOLT)
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('vector-canvas');
  const ctx = canvas?.getContext('2d');
  let vectors = [];
  let ripples = [];
  let pointer = { x: -9999, y: -9999 };
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.addEventListener('click', (e) => {
    if (prefersReducedMotion) return;
    ripples.push({ x: e.clientX, y: e.clientY, r: 6, alpha: 0.75 });
  });

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const spacing = canvas.width < 700 ? 64 : 56;
    vectors = [];
    for (let x = spacing / 2; x < canvas.width; x += spacing) {
      for (let y = spacing / 2; y < canvas.height; y += spacing) {
        vectors.push({ x, y, angle: 0 });
      }
    }
  }

  function renderCanvas(time = 0) {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const baseColor = isLight ? 'rgba(18, 18, 18, 0.14)' : 'rgba(245, 242, 235, 0.12)';
    const activeColor = isLight ? '#e63b1f' : '#d4ff00';

    for (let i = 0; i < vectors.length; i++) {
      const v = vectors[i];
      const dx = pointer.x - v.x;
      const dy = pointer.y - v.y;
      const dist = Math.hypot(dx, dy);
      const targetAngle =
        dist < 240 ? Math.atan2(dy, dx) : Math.sin(time * 0.0006 + v.x * 0.005 + v.y * 0.005) * 0.45;
      v.angle += (targetAngle - v.angle) * 0.12;

      const near = dist < 170;
      const len = near ? 10 : 6;
      const cos = Math.cos(v.angle) * len;
      const sin = Math.sin(v.angle) * len;

      ctx.beginPath();
      ctx.moveTo(v.x - cos, v.y - sin);
      ctx.lineTo(v.x + cos, v.y + sin);
      ctx.strokeStyle = near ? activeColor : baseColor;
      ctx.globalAlpha = near ? Math.max(0.25, 1 - dist / 180) : 1;
      ctx.lineWidth = near ? 1.6 : 1;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Expanding Signal Vermilion & Volt click shockwaves
    for (let k = ripples.length - 1; k >= 0; k--) {
      const rp = ripples[k];
      rp.r += 5.5;
      rp.alpha *= 0.93;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.strokeStyle = isLight
        ? `rgba(230, 59, 31, ${rp.alpha.toFixed(3)})`
        : `rgba(212, 255, 0, ${rp.alpha.toFixed(3)})`;
      ctx.lineWidth = 1.8;
      ctx.stroke();
      if (rp.alpha < 0.03) ripples.splice(k, 1);
    }

    if (!prefersReducedMotion) {
      requestAnimationFrame(renderCanvas);
    }
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  if (!prefersReducedMotion) {
    requestAnimationFrame(renderCanvas);
  } else {
    renderCanvas();
  }

  /* ------------------------------------------------------------------------
     2B. LIVE TKH SIGNAL OSCILLOSCOPE & SCROLL-VELOCITY ELASTIC SKEW
     ------------------------------------------------------------------------ */
  const waveCanvas = document.getElementById('tkh-wave');
  const waveCtx = waveCanvas?.getContext('2d');
  let pointerEnergy = 0;
  let lastPointer = { x: 0, y: 0 };

  window.addEventListener('mousemove', (e) => {
    const speed = Math.hypot(e.clientX - lastPointer.x, e.clientY - lastPointer.y);
    pointerEnergy = Math.min(1.6, pointerEnergy + speed * 0.015);
    lastPointer = { x: e.clientX, y: e.clientY };
  });

  function renderWave(t = 0) {
    if (!waveCanvas || !waveCtx) return;
    const w = (waveCanvas.width = waveCanvas.clientWidth || 320);
    const h = (waveCanvas.height = waveCanvas.clientHeight || 28);
    waveCtx.clearRect(0, 0, w, h);

    pointerEnergy *= 0.94;
    const amp = 4.5 + pointerEnergy * 5.2;
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';

    const drawLine = (color, freq, phase, factor) => {
      waveCtx.beginPath();
      for (let x = 0; x <= w; x += 3) {
        const env = Math.sin((x / w) * Math.PI);
        const y = h / 2 + Math.sin(x * freq + t * 0.0045 + phase) * amp * factor * env;
        if (x === 0) waveCtx.moveTo(x, y);
        else waveCtx.lineTo(x, y);
      }
      waveCtx.strokeStyle = color;
      waveCtx.lineWidth = 1.5;
      waveCtx.stroke();
    };

    drawLine(isLight ? '#121212' : '#d4ff00', 0.045, 0, 1);
    drawLine(isLight ? '#e63b1f' : '#ff4d2e', 0.072, 1.8, 0.72);

    if (!prefersReducedMotion) requestAnimationFrame(renderWave);
  }
  if (!prefersReducedMotion) requestAnimationFrame(renderWave);
  else renderWave();

  let lastScrollY = window.scrollY;
  let currentSkew = 0;
  const ribbonEl = document.querySelector('.volt-ribbon');
  function updateElasticScroll() {
    const dy = window.scrollY - lastScrollY;
    lastScrollY = window.scrollY;
    const targetSkew = Math.max(-1.1, Math.min(1.1, dy * 0.045));
    currentSkew += (targetSkew - currentSkew) * 0.16;

    if (Math.abs(currentSkew) > 0.01) {
      if (ribbonEl) ribbonEl.style.transform = `skewY(${currentSkew.toFixed(2)}deg)`;
      if (projectsGrid) projectsGrid.style.transform = `skewY(${(currentSkew * 0.45).toFixed(2)}deg)`;
    } else {
      if (ribbonEl) ribbonEl.style.transform = '';
      if (projectsGrid) projectsGrid.style.transform = '';
    }
    if (!prefersReducedMotion) requestAnimationFrame(updateElasticScroll);
  }
  if (!prefersReducedMotion) requestAnimationFrame(updateElasticScroll);

  /* ------------------------------------------------------------------------
     3. MORPHING LABEL CURSOR, SPOTLIGHT TRACKING & 3D TILT
     ------------------------------------------------------------------------ */
  const cursorPill = document.getElementById('cursor-pill');
  const cursorDot = document.getElementById('cursor-dot');
  let pillX = 0;
  let pillY = 0;

  if (window.matchMedia('(pointer: fine)').matches && !prefersReducedMotion) {
    window.addEventListener('mousemove', (e) => {
      document.body.classList.add('has-pointer');
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (cursorDot) {
        cursorDot.style.left = `${e.clientX}px`;
        cursorDot.style.top = `${e.clientY}px`;
      }
    });

    (function animateCursor() {
      pillX += (pointer.x - pillX) * 0.2;
      pillY += (pointer.y - pillY) * 0.2;
      if (cursorPill) {
        cursorPill.style.left = `${pillX}px`;
        cursorPill.style.top = `${pillY}px`;
      }
      requestAnimationFrame(animateCursor);
    })();

    document.addEventListener('mouseover', (e) => {
      const target = e.target.closest('[data-cursor]');
      if (target && cursorPill) {
        cursorPill.textContent = target.dataset.cursor;
        document.body.classList.add('cursor-labeled');
      } else {
        document.body.classList.remove('cursor-labeled');
      }
    });
  }

  // Card Radial Spotlight
  document.addEventListener('mousemove', (e) => {
    const card = e.target.closest('.spotlight-card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  });

  // 3D Tilt on Portrait & Project Cards
  function bindTiltCards() {
    if (prefersReducedMotion) return;
    document.querySelectorAll('.tilt-card').forEach((card) => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = 'true';
      const max = Number(card.dataset.tiltMax || 7);

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) translateY(-4px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }
  bindTiltCards();

  // Magnetic Button Physics
  if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
        btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. ROLE SCRAMBLE TEXT ANIMATION
     ------------------------------------------------------------------------ */
  const roles = [
    'AI & RAG Architectures',
    'Big Data Analytics Pipelines',
    'Cyber Security & Guardrails',
    'Interactive Software Systems',
    'Pure Software · Zero Hardware'
  ];
  const roleEl = document.getElementById('role-scramble');
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*';
  let roleIndex = 0;

  function scrambleTo(target) {
    if (!roleEl) return;
    let iter = 0;
    const interval = setInterval(() => {
      roleEl.textContent = target
        .split('')
        .map((ch, idx) => {
          if (ch === ' ') return ' ';
          if (idx < iter) return target[idx];
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join('');
      iter += 0.65;
      if (iter >= target.length) {
        roleEl.textContent = target;
        clearInterval(interval);
      }
    }, 28);
  }

  if (!prefersReducedMotion) {
    setInterval(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      scrambleTo(roles[roleIndex]);
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     5. SCROLL PROGRESS, TIMELINE BEAM, NAV INDICATOR & REVEALS
     ------------------------------------------------------------------------ */
  const scrollProgress = document.getElementById('scroll-progress');
  const timelineBeam = document.getElementById('timeline-beam');
  const timelineEl = document.querySelector('.academic-ledger');
  const watermarkEl = document.querySelector('.hero-watermark');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const navIndicator = document.getElementById('nav-indicator');

  function moveNavIndicator(link) {
    if (!navIndicator || !link) return;
    navIndicator.style.opacity = '1';
    navIndicator.style.width = `${link.offsetWidth}px`;
    navIndicator.style.transform = `translateX(${link.offsetLeft}px)`;
  }

  function onScroll() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    if (scrollProgress) scrollProgress.style.width = `${progress}%`;

    // Timeline scroll beam
    if (timelineEl && timelineBeam) {
      const rect = timelineEl.getBoundingClientRect();
      const viewMid = window.innerHeight * 0.65;
      const pct = Math.min(100, Math.max(0, ((viewMid - rect.top) / rect.height) * 100));
      timelineBeam.style.height = `${pct}%`;
    }

    if (watermarkEl) {
      watermarkEl.style.transform = `translate(-50%, calc(-50% + ${(window.scrollY * 0.18).toFixed(1)}px))`;
    }

    // Safety scroll-reveal check for fast scrolling
    document.querySelectorAll('.reveal-up:not(.revealed), .reveal-scale:not(.revealed)').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.94 && r.bottom > 0) {
        el.classList.add('revealed');
        el.querySelectorAll('[data-count]').forEach(animateCounter);
      }
    });

    // Active section highlight
    let current = '';
    document.querySelectorAll('main section[id]').forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 220) {
        current = sec.id;
      }
    });
    navLinks.forEach((lnk) => {
      const active = lnk.dataset.section === current;
      lnk.classList.toggle('active', active);
      if (active) moveNavIndicator(lnk);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  // IntersectionObserver for smooth scroll reveals + numeric counters
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('revealed');
        entry.target.querySelectorAll('[data-count]').forEach(animateCounter);
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.06 }
  );

  // Immediately reveal all hero items on load so stacked/tablet viewports never hide the portrait
  document.querySelectorAll('#hero .reveal-up, #hero .reveal-scale').forEach((el) => {
    el.classList.add('revealed');
    el.querySelectorAll('[data-count]').forEach(animateCounter);
  });

  document.querySelectorAll('.reveal-up, .reveal-scale').forEach((el) => {
    if (!el.classList.contains('revealed')) revealObserver.observe(el);
  });

  function animateCounter(el) {
    if (el.dataset.counted) return;
    el.dataset.counted = 'true';
    const target = parseFloat(el.dataset.count);
    const decimals = Number(el.dataset.decimals || 0);
    const suffix = el.dataset.suffix || '';
    const start = performance.now();
    const duration = 1100;

    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = `${(target * eased).toFixed(decimals)}${suffix}`;
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = `${target.toFixed(decimals)}${suffix}`;
    }
    requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     6. THEME TOGGLE, MOBILE DRAWER & PHOTO PREVIEWER
     ------------------------------------------------------------------------ */
  const savedTheme = localStorage.getItem('thushar-theme');
  if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);

  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('thushar-theme', next);
    showToast(`Theme switched to ${next === 'dark' ? 'CARBON NOIR' : 'ALABASTER INK'}`);
  });

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  mobileMenuBtn?.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('.mobile-link').forEach((lnk) =>
    lnk.addEventListener('click', () => mobileDrawer?.classList.remove('open'))
  );

  // Local photo previewer so user can test their photo instantly
  const photoInput = document.getElementById('photo-input');
  const profilePhoto = document.getElementById('profile-photo');
  photoInput?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file || !profilePhoto) return;
    const reader = new FileReader();
    reader.onload = () => {
      profilePhoto.src = reader.result;
      showToast('Photo preview loaded! Save as assets/profile.jpg to commit.');
    };
    reader.readAsDataURL(file);
  });

  /* ------------------------------------------------------------------------
     7. INTERACTIVE TERMINAL
     ------------------------------------------------------------------------ */
  const termOut = document.getElementById('terminal-output');
  const termForm = document.getElementById('terminal-form');
  const termInput = document.getElementById('terminal-input');

  const TERM_COMMANDS = {
    help: 'Available commands: whoami, education, projects, stack, why-software, contact, clear',
    whoami: 'Thushar K H — 1st Year BCA (AI, Big Data Analysis & Cyber Security) at Shree Devi College of Information Science, Mangalore.',
    education:
      '• Now: BCA (AI, Big Data, Cyber Security) @ Shree Devi College, Mangalore | • 11-12: MSCHSS Neerchal (84.5% PCMB) | • 1-10: GHS Soormabail (All Subjects A+ in SSLC)',
    projects:
      'GitHub: c-visualizer, college-chatbot, hr-chatbot, studymate, NetPulseApp, DinoRunner, UltraLudo | Private & Local: VoiceStickerMaker, RDX_Assistant, claude-assistant, indian-constitution-digital-notes',
    stack:
      'AI/RAG: Python, LangChain, FAISS, Chroma, Groq, OpenAI | Web: JS ES6+, HTML5, CSS3, SVG | Mobile: Kotlin, Jetpack Compose, Room DB | Focus: Cyber Security & Big Data',
    'why-software':
      '100% obsessed with software, intelligent models, data pipelines & security — zero hardware.',
    contact: `Email: ${EMAIL_ADDRESS} | GitHub: https://github.com/${GITHUB_USERNAME}`
  };

  function runTermCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd || !termOut) return;
    if (cmd === 'clear') {
      termOut.innerHTML = '';
      return;
    }
    const line = document.createElement('div');
    line.className = 't-line';
    line.innerHTML = `<span class="t-prompt">$</span> ${escapeHtml(cmd)}`;

    const out = document.createElement('div');
    out.className = 't-out accent-cyan';
    out.textContent = TERM_COMMANDS[cmd] || `Command not found: "${cmd}". Try "help".`;

    termOut.append(line, out);
    termOut.scrollTop = termOut.scrollHeight;
  }

  termForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    runTermCommand(termInput.value);
    termInput.value = '';
  });

  document.querySelectorAll('.t-chip').forEach((btn) =>
    btn.addEventListener('click', () => runTermCommand(btn.dataset.cmd))
  );

  /* ------------------------------------------------------------------------
     8. INTERACTIVE DOMAIN TRACKS
     ------------------------------------------------------------------------ */
  const domainPanel = document.getElementById('domain-panel');
  const domainTabs = document.querySelectorAll('.domain-tab');

  function renderDomain(key) {
    const d = DOMAIN_DATA[key];
    if (!d || !domainPanel) return;
    domainPanel.style.animation = 'none';
    void domainPanel.offsetWidth;
    domainPanel.style.animation = '';

    domainPanel.innerHTML = `
      <div>
        <h4 style="font-size:1.28rem; margin-bottom:10px;">${escapeHtml(d.title)}</h4>
        <p style="color:var(--text-muted); margin-bottom:16px;">${escapeHtml(d.summary)}</p>
        <div class="pill-row">
          ${d.chips.map((c) => `<span class="tech-pill">${escapeHtml(c)}</span>`).join('')}
        </div>
      </div>
      <div class="skill-bars">
        ${d.bars
          .map(
            (b) => `
          <div class="skill-bar-row">
            <div class="skill-bar-label">
              <span>${escapeHtml(b.name)}</span>
              <span class="font-mono volt-text">${b.pct}%</span>
            </div>
            <div class="skill-track">
              <div class="skill-fill" style="width:${b.pct}%"></div>
            </div>
          </div>`
          )
          .join('')}
      </div>
    `;
  }

  domainTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      domainTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderDomain(tab.dataset.domain);
    });
  });
  renderDomain('ai');

  /* ------------------------------------------------------------------------
     9. GITHUB PROJECTS RENDERING + LIVE GITHUB API SYNC
     ------------------------------------------------------------------------ */
  const projectsGrid = document.getElementById('projects-grid');
  let allProjects = [...VERIFIED_PROJECTS];
  let activeFilter = 'all';

  function buildProjectCardHtml(proj, isNew, index) {
    const titleEl = proj.repoUrl
      ? `<a href="${proj.repoUrl}" target="_blank" rel="noopener noreferrer" class="project-title-link">
           <span>${escapeHtml(proj.title)}</span>
           <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
         </a>`
      : `<button type="button" class="project-title-link proj-inspect-title" data-project="${escapeHtml(proj.name)}" style="background:none;border:none;color:inherit;text-align:left;cursor:pointer;">
           <span>${escapeHtml(proj.title)}</span>
           <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
         </button>`;

    const primaryAction = proj.repoUrl
      ? `<a href="${proj.repoUrl}" target="_blank" rel="noopener noreferrer" class="proj-link">
           <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
           <span>GitHub Repo ↗</span>
         </a>`
      : `<span class="proj-badge-local font-mono">${proj.isPrivateRepo ? 'PRIVATE GITHUB REPO' : 'LOCAL WORKSTATION BUILD'}</span>`;

    return `
      <article class="project-card surface spotlight-card tilt-card ${isNew ? 'entering' : ''}" data-name="${escapeHtml(proj.name)}" data-tilt-max="5" data-cursor="${proj.repoUrl ? 'OPEN ↗' : 'INSPECT'}" style="animation-delay:${isNew ? index * 0.05 : 0}s">
        <div>
          <div class="project-top">
            <span class="project-lang font-mono">
              <span class="lang-dot" style="background:${proj.langColor}"></span>
              ${escapeHtml(proj.language)}
            </span>
            <span class="source-pill ${proj.source === 'github' ? 'github' : 'local'} font-mono">
              ${proj.source === 'github' ? 'GITHUB REPO' : proj.isPrivateRepo ? 'PRIVATE REPO' : 'LOCAL BUILD'}
            </span>
          </div>

          ${titleEl}

          <p class="project-desc">${escapeHtml(proj.description)}</p>

          <div class="pill-row">
            ${proj.stack.map((s) => `<span class="tech-pill">${escapeHtml(s)}</span>`).join('')}
          </div>
        </div>

        <div class="project-actions">
          <div class="project-links">
            ${primaryAction}
            ${
              proj.apkUrl
                ? `<a href="${proj.apkUrl}" download="${escapeHtml(proj.apkName)}" class="proj-link apk-download" data-apk="${escapeHtml(proj.apkName)}">
                     <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                     <span>Download APK (${escapeHtml(proj.apkSize)})</span>
                   </a>`
                : ''
            }
            ${
              proj.liveUrl
                ? `<a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer" class="proj-link live">Live Demo ↗</a>`
                : ''
            }
          </div>
          <button type="button" class="proj-inspect-btn font-mono" data-project="${escapeHtml(proj.name)}">
            Inspect ↗
          </button>
        </div>
      </article>`;
  }

  function renderProjects(filter = 'all') {
    if (!projectsGrid) return;
    activeFilter = filter;
    const filtered = allProjects.filter((p) => {
      if (filter === 'all') return true;
      if (filter === 'github' || filter === 'local') return p.source === filter;
      return p.category === filter;
    });

    // FLIP Step 1: Capture First bounding rects of currently rendered cards
    const firstRects = new Map();
    projectsGrid.querySelectorAll('.project-card[data-name]').forEach((el) => {
      firstRects.set(el.dataset.name, el.getBoundingClientRect());
    });

    projectsGrid.innerHTML = filtered
      .map((proj, i) => buildProjectCardHtml(proj, !firstRects.has(proj.name), i))
      .join('');

    // FLIP Step 2-4: Invert & Play smooth spatial glide for cards that stayed across filters
    if (!prefersReducedMotion && firstRects.size > 0) {
      projectsGrid.querySelectorAll('.project-card[data-name]').forEach((el) => {
        const prev = firstRects.get(el.dataset.name);
        if (!prev) return;
        const next = el.getBoundingClientRect();
        const dx = prev.left - next.left;
        const dy = prev.top - next.top;
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
          el.style.transition = 'none';
          el.style.transform = `translate(${dx}px, ${dy}px)`;
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              el.style.transition = 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)';
              el.style.transform = '';
            });
          });
        }
      });
    }

    bindTiltCards();
    document.querySelectorAll('.proj-inspect-btn, .proj-inspect-title').forEach((btn) =>
      btn.addEventListener('click', () => openProjectModal(btn.dataset.project, btn.closest('.project-card')))
    );
    document.querySelectorAll('.apk-download[data-apk]').forEach((lnk) =>
      lnk.addEventListener('click', () => showToast(`Downloading ${lnk.dataset.apk}...`))
    );
  }

  // Bind Magnetic Button Physics once on initial page controls
  if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
        btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.filter);
    });
  });

  renderProjects('all');

  // Project Inspector Modal
  const projectModal = document.getElementById('project-modal');
  const modalContent = document.getElementById('modal-content');

  function openProjectModal(repoName, sourceCard = null) {
    const proj = allProjects.find((p) => p.name === repoName);
    if (!proj || !projectModal || !modalContent) return;

    const panel = projectModal.querySelector('.modal-panel');
    if (panel) {
      if (sourceCard) {
        const rect = sourceCard.getBoundingClientRect();
        const dx = rect.left + rect.width / 2 - window.innerWidth / 2;
        const dy = rect.top + rect.height / 2 - window.innerHeight / 2;
        panel.style.setProperty('--origin-x', `${dx.toFixed(1)}px`);
        panel.style.setProperty('--origin-y', `${dy.toFixed(1)}px`);
        panel.style.setProperty('--origin-scale', '0.52');
      } else {
        panel.style.setProperty('--origin-x', '0px');
        panel.style.setProperty('--origin-y', '24px');
        panel.style.setProperty('--origin-scale', '0.88');
      }
    }

    modalContent.innerHTML = `
      <span class="section-kicker font-mono">${escapeHtml(proj.categoryLabel)}</span>
      <h2 style="font-size:1.65rem; margin-bottom:10px;">${escapeHtml(proj.title)}</h2>
      <p style="color:var(--text-muted); margin-bottom:18px;">${escapeHtml(proj.description)}</p>
      <h4 class="font-mono" style="font-size:0.82rem; color:var(--coral); margin-bottom:10px;">ARCHITECTURE HIGHLIGHTS</h4>
      <ul style="padding-left:20px; color:var(--text-muted); display:flex; flex-direction:column; gap:8px; margin-bottom:20px;">
        ${proj.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
      </ul>
      <div class="pill-row" style="margin-bottom:22px;">
        ${proj.stack.map((s) => `<span class="tech-pill">${escapeHtml(s)}</span>`).join('')}
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:12px;">
        ${
          proj.apkUrl
            ? `<a href="${proj.apkUrl}" download="${escapeHtml(proj.apkName)}" class="btn btn-volt apk-download" data-apk="${escapeHtml(proj.apkName)}">
                 <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                 <span>Download APK (${escapeHtml(proj.apkName)} · ${escapeHtml(proj.apkSize)})</span>
               </a>`
            : ''
        }
        ${
          proj.repoUrl
            ? `<a href="${proj.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-volt">Open GitHub Repository ↗</a>`
            : !proj.apkUrl
              ? `<span class="proj-badge-local font-mono">Local Workstation Build (Ready for GitHub Upload)</span>`
              : ''
        }
        ${
          proj.liveUrl
            ? `<a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-coral">Launch Live Web App ↗</a>`
            : ''
        }
      </div>
    `;
    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');
    modalContent.querySelectorAll('.apk-download[data-apk]').forEach((lnk) =>
      lnk.addEventListener('click', () => showToast(`Downloading ${lnk.dataset.apk}...`))
    );
  }

  document.getElementById('modal-close')?.addEventListener('click', () => closeModals());
  projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal) closeModals();
  });

  // Live GitHub API Sync (Repositories + Public Events)
  async function syncGitHubLive() {
    const syncBadge = document.getElementById('github-sync-status');
    const feedEl = document.getElementById('github-activity-feed');

    try {
      const [reposRes, eventsRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=20`),
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=8`)
      ]);

      if (reposRes.ok) {
        const repos = await reposRes.json();
        const existingMap = new Map(allProjects.map((p) => [p.name.toLowerCase(), p]));

        // Enrich local works if uploaded to GitHub later, or append new public repos
        repos.forEach((r) => {
          const lname = r.name.toLowerCase();
          if (lname === 'portfolio') return;
          const match = existingMap.get(lname);
          if (match) {
            match.source = 'github';
            match.repoUrl = r.html_url;
            if (r.homepage) match.liveUrl = r.homepage;
          } else {
            allProjects.push({
              name: r.name,
              title: r.name,
              category: r.language === 'Kotlin' ? 'mobile' : r.language === 'Python' ? 'ai' : 'web',
              source: 'github',
              categoryLabel: 'LIVE GITHUB REPO',
              language: r.language || 'Software',
              langColor: '#22d3ee',
              repoUrl: r.html_url,
              liveUrl: r.homepage || null,
              description: r.description || 'Live repository synced directly from GitHub.',
              stack: [r.language || 'Code', 'GitHub'],
              highlights: [`Synced automatically from github.com/${GITHUB_USERNAME}/${r.name}`]
            });
          }
        });
        renderProjects(activeFilter);
        if (syncBadge) {
          syncBadge.innerHTML = `<span class="live-dot"></span><span>GitHub Live · ${repos.length} Public Repos</span>`;
        }
      }

      if (eventsRes.ok && feedEl) {
        const events = await eventsRes.json();
        if (Array.isArray(events) && events.length > 0) {
          feedEl.innerHTML = events
            .slice(0, 5)
            .map((ev) => {
              const date = new Date(ev.created_at).toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              });
              const action = ev.type.replace('Event', '');
              return `
              <a href="https://github.com/${escapeHtml(ev.repo?.name || GITHUB_USERNAME)}" target="_blank" rel="noopener noreferrer" class="activity-item">
                <div><strong>${escapeHtml(action)}</strong> → <span class="activity-repo">${escapeHtml(ev.repo?.name || '')}</span></div>
                <div class="activity-time">${escapeHtml(date)}</div>
              </a>`;
            })
            .join('');
          return;
        }
      }
      renderFallbackActivity(feedEl);
    } catch {
      if (syncBadge) {
        syncBadge.innerHTML = `<span class="live-dot"></span><span>GitHub Catalog · 4 Featured Repos</span>`;
      }
      renderFallbackActivity(feedEl);
    }
  }

  function renderFallbackActivity(feedEl) {
    if (!feedEl) return;
    feedEl.innerHTML = VERIFIED_PROJECTS.filter((p) => p.repoUrl)
      .map(
        (p) => `
      <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="activity-item">
        <div><strong>Repository</strong> → <span class="activity-repo">${GITHUB_USERNAME}/${escapeHtml(p.name)}</span></div>
        <div class="activity-time">${escapeHtml(p.language)} · Click to inspect on GitHub ↗</div>
      </a>`
      )
      .join('');
  }

  syncGitHubLive();

  /* ------------------------------------------------------------------------
     10. COMMAND PALETTE (CTRL+K / CMD+K)
     ------------------------------------------------------------------------ */
  const cmdPalette = document.getElementById('cmd-palette');
  const cmdInput = document.getElementById('cmd-input');
  const cmdResults = document.getElementById('cmd-results');

  const COMMANDS = [
    { label: 'Jump to About & Terminal', meta: '#about', run: () => location.hash = '#about' },
    { label: 'Jump to Education (SSLC · PCMB · BCA)', meta: '#education', run: () => location.hash = '#education' },
    { label: 'Jump to GitHub Projects', meta: '#projects', run: () => location.hash = '#projects' },
    { label: 'Jump to Latest Tech Radar', meta: '#updates', run: () => location.hash = '#updates' },
    { label: 'Open GitHub: c-visualizer', meta: 'REPO ↗', run: () => window.open('https://github.com/Thushar410/c-visualizer', '_blank') },
    { label: 'Open Live Demo: C-Viz Web', meta: 'LIVE ↗', run: () => window.open('https://thushar410.github.io/c-visualizer/', '_blank') },
    { label: 'Open GitHub: college-chatbot', meta: 'REPO ↗', run: () => window.open('https://github.com/Thushar410/college-chatbot', '_blank') },
    { label: 'Open GitHub: hr-chatbot', meta: 'REPO ↗', run: () => window.open('https://github.com/Thushar410/hr-chatbot', '_blank') },
    { label: 'Open GitHub: studymate', meta: 'REPO ↗', run: () => window.open('https://github.com/Thushar410/studymate', '_blank') },
    { label: 'Inspect: RDX_Assistant (Offline AI)', meta: 'LOCAL', run: () => { location.hash = '#projects'; openProjectModal('RDX_Assistant'); } },
    { label: 'Inspect: claude-assistant (FastAPI + Gemini)', meta: 'LOCAL', run: () => { location.hash = '#projects'; openProjectModal('claude-assistant'); } },
    { label: 'Inspect: NetPulseApp (SNR Radar)', meta: 'LOCAL', run: () => { location.hash = '#projects'; openProjectModal('NetPulseApp'); } },
    { label: 'Download APK: NetPulse SNR (15.6 MB)', meta: 'APK ⬇', run: () => { const a = document.createElement('a'); a.href = 'downloads/Net_Pulse_1.apk'; a.download = 'Net_Pulse_1.apk'; a.click(); showToast('Downloading Net_Pulse_1.apk...'); } },
    { label: 'Download APK: UltraLudo (16.6 MB)', meta: 'APK ⬇', run: () => { const a = document.createElement('a'); a.href = 'downloads/ultra_ludo.apk'; a.download = 'ultra_ludo.apk'; a.click(); showToast('Downloading ultra_ludo.apk...'); } },
    { label: 'Inspect: Voice Sticker Maker (WhatsApp Studio)', meta: 'PRIVATE', run: () => { location.hash = '#projects'; openProjectModal('VoiceStickerMaker'); } },
    { label: 'Download APK: Voice Sticker Maker (18.5 MB)', meta: 'APK ⬇', run: () => { const a = document.createElement('a'); a.href = 'downloads/voice_sticker_maker.apk'; a.download = 'voice_sticker_maker.apk'; a.click(); showToast('Downloading voice_sticker_maker.apk...'); } },
    { label: 'Inspect: DinoRunner & UltraLudo', meta: 'LOCAL', run: () => { location.hash = '#projects'; openProjectModal('DinoRunner'); } },
    { label: `Copy Email (${EMAIL_ADDRESS})`, meta: 'ACTION', run: () => copyEmail() },
    { label: 'Toggle Dark / Light Theme', meta: 'THEME', run: () => document.getElementById('theme-toggle')?.click() }
  ];

  function renderCmdList(query = '') {
    if (!cmdResults) return;
    const q = query.toLowerCase();
    const list = COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.meta.toLowerCase().includes(q));
    cmdResults.innerHTML = list
      .map(
        (c, idx) => `
      <button type="button" class="cmd-item ${idx === 0 ? 'selected' : ''}" data-idx="${idx}">
        <span>${escapeHtml(c.label)}</span>
        <span class="cmd-meta">${escapeHtml(c.meta)}</span>
      </button>`
      )
      .join('');

    cmdResults.querySelectorAll('.cmd-item').forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        list[idx].run();
        closeModals();
      });
    });
  }

  function openCmdPalette() {
    if (!cmdPalette) return;
    cmdPalette.classList.add('open');
    cmdPalette.setAttribute('aria-hidden', 'false');
    renderCmdList('');
    setTimeout(() => cmdInput?.focus(), 60);
  }

  function closeModals() {
    projectModal?.classList.remove('open');
    projectModal?.setAttribute('aria-hidden', 'true');
    cmdPalette?.classList.remove('open');
    cmdPalette?.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('cmd-trigger')?.addEventListener('click', openCmdPalette);
  cmdPalette?.addEventListener('click', (e) => {
    if (e.target === cmdPalette) closeModals();
  });
  cmdInput?.addEventListener('input', (e) => renderCmdList(e.target.value));

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdPalette?.classList.contains('open')) closeModals();
      else openCmdPalette();
    } else if (e.key === 'Escape') {
      closeModals();
    }
  });

  /* ------------------------------------------------------------------------
     11. CONTACT COPY & FORM HANDLER
     ------------------------------------------------------------------------ */
  function copyEmail() {
    navigator.clipboard?.writeText(EMAIL_ADDRESS).then(
      () => showToast(`Copied ${EMAIL_ADDRESS}`),
      () => showToast(EMAIL_ADDRESS)
    );
  }

  document.getElementById('copy-email-btn')?.addEventListener('click', copyEmail);

  document.getElementById('contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('sender-name').value.trim();
    const email = document.getElementById('sender-email').value.trim();
    const msg = document.getElementById('sender-msg').value.trim();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${msg}`);
    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;
    showToast('Opening mail client to send your message...');
  });

  /* ------------------------------------------------------------------------
     12. UNIQUE VISITOR COUNTER (1 COUNT PER BROWSER / DEVICE)
     ------------------------------------------------------------------------ */
  const visitorBadge = document.getElementById('visitor-badge');
  const visitorCountEl = document.getElementById('visitor-count');
  const VISITOR_STORAGE_KEY = 'tkh_unique_visitor_v1';
  const VISITOR_COOKIE_NAME = 'tkh_visited_v1';
  const VISITOR_CACHE_KEY = 'tkh_last_visitor_count_v1';

  function hasVisitorCookie() {
    return document.cookie.split(';').some((c) => c.trim().startsWith(`${VISITOR_COOKIE_NAME}=1`));
  }

  function markVisitorCounted() {
    try {
      localStorage.setItem(VISITOR_STORAGE_KEY, '1');
    } catch {
      // Ignore storage quota errors
    }
    const secure = location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${VISITOR_COOKIE_NAME}=1; max-age=31536000; path=/; SameSite=Lax${secure}`;
  }

  function renderVisitorCount(val) {
    if (!visitorCountEl || typeof val !== 'number' || Number.isNaN(val)) return;
    const formatted = new Intl.NumberFormat().format(val);
    visitorCountEl.textContent = formatted;
    visitorBadge?.classList.remove('pop');
    void visitorBadge?.offsetWidth;
    visitorBadge?.classList.add('pop');
    try {
      localStorage.setItem(VISITOR_CACHE_KEY, String(val));
    } catch {
      // Ignore storage errors
    }
  }

  async function initUniqueVisitorCounter() {
    if (!visitorCountEl) return;

    const isProdHost = location.hostname === 'thushar410.github.io';
    const counterKey = isProdHost ? 'unique-visitors' : 'preview-visitors';
    const baseApi = `https://abacus.jasoncameron.dev`;

    let alreadyCounted = false;
    try {
      alreadyCounted = localStorage.getItem(VISITOR_STORAGE_KEY) === '1' || hasVisitorCookie();
    } catch {
      alreadyCounted = hasVisitorCookie();
    }

    // Show cached value instantly while network completes
    try {
      const cached = Number(localStorage.getItem(VISITOR_CACHE_KEY));
      if (cached > 0) visitorCountEl.textContent = new Intl.NumberFormat().format(cached);
    } catch {
      // Ignore
    }

    if (alreadyCounted) {
      // Re-sync both storage mechanisms so repeat visits never increment
      markVisitorCounted();
      try {
        const res = await fetch(`${baseApi}/get/thushar410-portfolio/${counterKey}`);
        if (res.ok) {
          const data = await res.json();
          if (typeof data.value === 'number') renderVisitorCount(data.value);
        }
      } catch {
        if (visitorCountEl.textContent === '--') visitorCountEl.textContent = '1';
      }
      return;
    }

    // First-time visit on this browser: mark before awaiting to prevent rapid-refresh double-counting
    markVisitorCounted();
    try {
      const res = await fetch(`${baseApi}/hit/thushar410-portfolio/${counterKey}`);
      if (res.ok) {
        const data = await res.json();
        if (typeof data.value === 'number') {
          renderVisitorCount(data.value);
          return;
        }
      }
      throw new Error('Counter response not ok');
    } catch {
      // Allow retry on next load if network failed
      try {
        localStorage.removeItem(VISITOR_STORAGE_KEY);
      } catch {
        // Ignore
      }
      document.cookie = `${VISITOR_COOKIE_NAME}=; max-age=0; path=/`;
      if (visitorCountEl.textContent === '--') visitorCountEl.textContent = '1';
    }
  }

  visitorBadge?.addEventListener('click', () => {
    const val = visitorCountEl?.textContent || '--';
    showToast(`Unique portfolio visitors: ${val} (1 count per browser)`);
  });

  initUniqueVisitorCounter();

  /* ------------------------------------------------------------------------
     HELPERS
     ------------------------------------------------------------------------ */
  let toastTimer;
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
})();
