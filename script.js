document.addEventListener('DOMContentLoaded', () => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover)').matches;

  // ------------------------------------------------------------------------
  // 1. Mobile Navigation
  // ------------------------------------------------------------------------
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navMenu = document.getElementById('navMenu');

  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const open = navMenu.classList.toggle('open');
      mobileMenuBtn.classList.toggle('active', open);
      mobileMenuBtn.setAttribute('aria-expanded', String(open));
    });
    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileMenuBtn.classList.remove('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ------------------------------------------------------------------------
  // 2. Scroll Spy & Vertical Timeline Progress
  // ------------------------------------------------------------------------
  const sections = document.querySelectorAll('main section[id]');
  const timelineWrap = document.getElementById('timelineWrap');
  const timelineProgress = document.getElementById('timelineProgress');

  function handleScroll() {
    const y = window.scrollY + 140;
    sections.forEach((sec) => {
      const id = sec.getAttribute('id');
      const link = document.querySelector(`.nav-menu a[href="#${id}"]`);
      if (!link) return;
      const inView = y >= sec.offsetTop && y < sec.offsetTop + sec.offsetHeight;
      link.classList.toggle('active', inView);
    });

    if (timelineWrap && timelineProgress) {
      const rect = timelineWrap.getBoundingClientRect();
      const viewH = window.innerHeight;
      const raw = (viewH * 0.65 - rect.top) / Math.max(rect.height, 1);
      const clamped = Math.max(0.12, Math.min(1, raw));
      timelineProgress.style.transform = `scaleY(${clamped.toFixed(3)})`;
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // ------------------------------------------------------------------------
  // 3. Scroll Reveal Observer
  // ------------------------------------------------------------------------
  const revealEls = document.querySelectorAll('.reveal');
  if (!prefersReduced && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // ------------------------------------------------------------------------
  // 4. Hero Role Rotator (Java Developer | Software Developer | Full Stack)
  // ------------------------------------------------------------------------
  const roleRotator = document.getElementById('roleRotator');
  const roles = ['Java Developer', 'Software Developer', 'Full Stack Developer'];
  if (roleRotator && !prefersReduced) {
    let rIdx = 0;
    let cIdx = roles[0].length;
    let deleting = true;

    function stepRole() {
      const word = roles[rIdx];
      if (deleting) {
        cIdx--;
        roleRotator.textContent = word.slice(0, cIdx);
        if (cIdx === 0) {
          deleting = false;
          rIdx = (rIdx + 1) % roles.length;
          setTimeout(stepRole, 320);
          return;
        }
        setTimeout(stepRole, 40);
      } else {
        cIdx++;
        roleRotator.textContent = word.slice(0, cIdx);
        if (cIdx === word.length) {
          deleting = true;
          setTimeout(stepRole, 2000);
          return;
        }
        setTimeout(stepRole, 75);
      }
    }
    setTimeout(stepRole, 1800);
  }

  // ------------------------------------------------------------------------
  // 5. Cursor Glow + 3D Hero Parallax + 3D Card Tilt
  // ------------------------------------------------------------------------
  const cursorGlow = document.getElementById('cursorGlow');
  const heroStage = document.getElementById('heroStage');
  const parallaxItems = heroStage ? heroStage.querySelectorAll('[data-parallax]') : [];

  if (canHover && !prefersReduced) {
    window.addEventListener('pointermove', (e) => {
      if (cursorGlow) {
        cursorGlow.style.transform = `translate3d(${e.clientX - 170}px, ${e.clientY - 170}px, 0)`;
      }
    }, { passive: true });

    if (heroStage) {
      heroStage.addEventListener('pointermove', (e) => {
        const rect = heroStage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        parallaxItems.forEach((el) => {
          const depth = Number(el.getAttribute('data-parallax')) || 12;
          const tx = (nx * depth).toFixed(2);
          const ty = (ny * depth).toFixed(2);
          const rx = (-ny * 8).toFixed(2);
          const ry = (nx * 8).toFixed(2);
          el.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotateX(${rx}deg) rotateY(${ry}deg)`;
        });
      });

      heroStage.addEventListener('pointerleave', () => {
        parallaxItems.forEach((el) => {
          el.style.transform = 'translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)';
        });
      });
    }

    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = ((0.5 - py) * 7).toFixed(2);
        const ry = ((px - 0.5) * 7).toFixed(2);
        card.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
        card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      });

      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  // ------------------------------------------------------------------------
  // 6. Lightweight 3D Wireframe Polyhedron + Particle Field Canvases
  // ------------------------------------------------------------------------
  const bgCanvas = document.getElementById('bgCanvas');
  const hero3dCanvas = document.getElementById('hero3dCanvas');

  if (!prefersReduced && bgCanvas) {
    const ctx = bgCanvas.getContext('2d');
    const particles = [];
    const COUNT = 44;

    function resizeBg() {
      bgCanvas.width = window.innerWidth;
      bgCanvas.height = window.innerHeight;
    }
    resizeBg();
    window.addEventListener('resize', resizeBg);

    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * bgCanvas.width,
        y: Math.random() * bgCanvas.height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.6 + 0.7
      });
    }

    function drawParticles() {
      if (document.hidden) {
        requestAnimationFrame(drawParticles);
        return;
      }
      ctx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > bgCanvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > bgCanvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(148, 163, 184, 0.35)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = dx * dx + dy * dy;
          if (dist < 14000) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(59, 130, 246, ${(1 - dist / 14000) * 0.12})`;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(drawParticles);
    }
    requestAnimationFrame(drawParticles);
  }

  if (!prefersReduced && hero3dCanvas) {
    const hCtx = hero3dCanvas.getContext('2d');
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
    ];
    const verts = rawVerts.map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return [x / len, y / len, z / len];
    });
    const edges = [
      [0,1],[0,5],[0,7],[0,10],[0,11],[1,5],[1,7],[1,8],[1,9],
      [2,3],[2,4],[2,6],[2,10],[2,11],[3,4],[3,6],[3,8],[3,9],
      [4,5],[4,9],[4,11],[5,9],[5,11],[6,7],[6,8],[6,10],[7,8],[7,10],[8,9],[10,11]
    ];

    let ax = 0.4;
    let ay = 0.6;
    let targetBoostX = 0;
    let targetBoostY = 0;

    if (heroStage && canHover) {
      heroStage.addEventListener('pointermove', (e) => {
        const rect = heroStage.getBoundingClientRect();
        targetBoostY = ((e.clientX - rect.left) / rect.width - 0.5) * 0.02;
        targetBoostX = ((e.clientY - rect.top) / rect.height - 0.5) * 0.02;
      });
      heroStage.addEventListener('pointerleave', () => {
        targetBoostX = 0;
        targetBoostY = 0;
      });
    }

    function sizeHeroCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = hero3dCanvas.clientWidth || 400;
      const h = hero3dCanvas.clientHeight || 400;
      hero3dCanvas.width = w * dpr;
      hero3dCanvas.height = h * dpr;
      hCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    sizeHeroCanvas();
    window.addEventListener('resize', sizeHeroCanvas);

    function drawIcosahedron() {
      if (document.hidden) {
        requestAnimationFrame(drawIcosahedron);
        return;
      }
      const w = hero3dCanvas.clientWidth || 400;
      const h = hero3dCanvas.clientHeight || 400;
      hCtx.clearRect(0, 0, w, h);

      ax += 0.0035 + targetBoostX;
      ay += 0.005 + targetBoostY;

      const sinX = Math.sin(ax), cosX = Math.cos(ax);
      const sinY = Math.sin(ay), cosY = Math.cos(ay);
      const radius = Math.min(w, h) * 0.42;

      const proj = verts.map(([x, y, z]) => {
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        const scale = 2.6 / (2.6 - z2);
        return [w / 2 + x1 * radius * scale, h / 2 + y2 * radius * scale, z2];
      });

      hCtx.lineWidth = 1.1;
      edges.forEach(([a, b]) => {
        const [x1, y1, z1] = proj[a];
        const [x2, y2, z2] = proj[b];
        const alpha = 0.1 + ((z1 + z2 + 2) / 4) * 0.25;
        hCtx.strokeStyle = `rgba(96, 165, 250, ${alpha.toFixed(2)})`;
        hCtx.beginPath();
        hCtx.moveTo(x1, y1);
        hCtx.lineTo(x2, y2);
        hCtx.stroke();
      });

      proj.forEach(([px, py, pz]) => {
        const alpha = 0.25 + ((pz + 1) / 2) * 0.55;
        hCtx.fillStyle = `rgba(139, 92, 246, ${alpha.toFixed(2)})`;
        hCtx.beginPath();
        hCtx.arc(px, py, 2.2, 0, Math.PI * 2);
        hCtx.fill();
      });

      requestAnimationFrame(drawIcosahedron);
    }
    requestAnimationFrame(drawIcosahedron);
  }

  // ------------------------------------------------------------------------
  // 7. Toast & Copy to Clipboard
  // ------------------------------------------------------------------------
  const toastBox = document.getElementById('toastBox');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastBox) return;
    toastBox.textContent = msg;
    toastBox.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastBox.classList.remove('show'), 2800);
  }

  document.querySelectorAll('.copy-trigger').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        const el = document.createElement('textarea');
        el.value = value;
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      showToast(`Copied ${value}`);
    });
  });

  // ------------------------------------------------------------------------
  // 8. Contact Form Validation & Submission
  // ------------------------------------------------------------------------
  const contactForm = document.getElementById('contactForm');
  const sendMsgBtn = document.getElementById('sendMsgBtn');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('cName');
      const emailInput = document.getElementById('cEmail');
      const msgInput = document.getElementById('cMessage');
      const errName = document.getElementById('errName');
      const errEmail = document.getElementById('errEmail');
      const errMessage = document.getElementById('errMessage');

      if (errName) errName.textContent = '';
      if (errEmail) errEmail.textContent = '';
      if (errMessage) errMessage.textContent = '';

      const name = nameInput?.value.trim() || '';
      const email = emailInput?.value.trim() || '';
      const message = msgInput?.value.trim() || '';
      let valid = true;

      if (!name) {
        if (errName) errName.textContent = 'Please enter your name.';
        valid = false;
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (errEmail) errEmail.textContent = 'Please enter a valid email address.';
        valid = false;
      }
      if (!message) {
        if (errMessage) errMessage.textContent = 'Please enter your message.';
        valid = false;
      }
      if (!valid) return;

      if (sendMsgBtn) sendMsgBtn.disabled = true;
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`${message}\n\n---\nFrom: ${name}\nEmail: ${email}`);
      showToast('Opening your email client to send message...');

      setTimeout(() => {
        window.location.href = `mailto:kmukilan885@gmail.com?subject=${subject}&body=${body}`;
        contactForm.reset();
        if (sendMsgBtn) sendMsgBtn.disabled = false;
      }, 500);
    });
  }

  // ------------------------------------------------------------------------
  // 9. Project Details Modal
  // ------------------------------------------------------------------------
  const PROJECTS = {
    safepaws: {
      title: 'SafePaws AI',
      subtitle: 'Street Dog Conflict Prevention & Animal Welfare App',
      desc: 'An Android-focused mobile platform built to coordinate street dog reporting, rescue tracking, vaccination management, and public safety.',
      bullets: [
        'Developed role-based workflows for Public, NGO, Vet, and Admin users.',
        'Implemented GPS-tagged incident and bite-hotspot reporting for faster response.',
        'Built real-time rescue, adoption, and vaccination tracking using Cloud Firestore, Firebase Authentication, and local persistence.'
      ],
      tags: ['React Native', 'Expo', 'TypeScript', 'Firebase', 'Cloud Firestore', 'Firebase Auth'],
      github: 'https://github.com/mugil1004'
    },
    influencer: {
      title: 'Influencer Connect',
      subtitle: 'Brand Collaboration & Influencer Marketing Platform',
      desc: 'A multi-portal web application connecting brands and influencers with structured campaign workflows and analytics.',
      bullets: [
        'Built separate Admin, Brand, and Influencer portals backed by an 11-table MySQL relational schema.',
        'Implemented password hashing, CSRF protection, and image uploads for secure account and campaign management.',
        'Created multi-filter creator marketplace discovery, Chart.js analytics, and FPDF2 reporting.'
      ],
      tags: ['Flask', 'SQLAlchemy', 'MySQL', 'Bootstrap 5', 'Chart.js', 'FPDF2'],
      github: 'https://github.com/mugil1004'
    },
    codereview: {
      title: 'AI-Powered Code Review Assistant',
      subtitle: 'Automated Pull-Request Diff & Static Security Analyzer',
      desc: 'A pull-request review tool that parses GitHub diffs and combines deterministic static checks with AI-driven code review.',
      bullets: [
        'Engineered a pull-request analyzer parsing GitHub diffs via the GitHub REST API.',
        'Combined AI-based code analysis (Gemini/OpenAI APIs) with deterministic static checks and SQLite persistence.',
        'Designed checks for bugs, security issues (SQL injection, XSS, hardcoded secrets), and coding-style violations across TypeScript/JavaScript, Go, Rust, and Java.'
      ],
      tags: ['FastAPI', 'React', 'Tailwind CSS', 'GitHub REST API', 'Gemini/OpenAI APIs', 'SQLite'],
      github: 'https://github.com/mugil1004'
    }
  };

  const projectModal = document.getElementById('projectModal');
  const pmTitle = document.getElementById('pmTitle');
  const pmSubtitle = document.getElementById('pmSubtitle');
  const pmDesc = document.getElementById('pmDesc');
  const pmBullets = document.getElementById('pmBullets');
  const pmTags = document.getElementById('pmTags');
  const pmGitHub = document.getElementById('pmGitHub');
  const closeProjectBtn = document.getElementById('closeProjectBtn');

  function openProjectModal(key) {
    const data = PROJECTS[key];
    if (!data || !projectModal) return;
    if (pmTitle) pmTitle.textContent = data.title;
    if (pmSubtitle) pmSubtitle.textContent = data.subtitle;
    if (pmDesc) pmDesc.textContent = data.desc;
    if (pmGitHub) pmGitHub.href = data.github;
    if (pmBullets) {
      pmBullets.innerHTML = '';
      data.bullets.forEach((b) => {
        const li = document.createElement('li');
        li.textContent = b;
        pmBullets.appendChild(li);
      });
    }
    if (pmTags) {
      pmTags.innerHTML = '';
      data.tags.forEach((t) => {
        const span = document.createElement('span');
        span.textContent = t;
        pmTags.appendChild(span);
      });
    }
    projectModal.classList.add('active');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove('active');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.project-detail-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectModal(btn.getAttribute('data-project'));
    });
  });
  if (closeProjectBtn) closeProjectBtn.addEventListener('click', closeProjectModal);
  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeProjectModal();
    });
  }

  // ------------------------------------------------------------------------
  // 10. Resume Preview Modal
  // ------------------------------------------------------------------------
  const resumeModal = document.getElementById('resumeModal');
  const openResumeHeroBtn = document.getElementById('openResumeHeroBtn');
  const closeResumeBtn = document.getElementById('closeResumeBtn');
  const printResumeBtn = document.getElementById('printResumeBtn');

  function openResume() {
    if (!resumeModal) return;
    resumeModal.classList.add('active');
    resumeModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeResume() {
    if (!resumeModal) return;
    resumeModal.classList.remove('active');
    resumeModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (openResumeHeroBtn) openResumeHeroBtn.addEventListener('click', openResume);
  if (closeResumeBtn) closeResumeBtn.addEventListener('click', closeResume);
  if (resumeModal) {
    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) closeResume();
    });
  }
  if (printResumeBtn) {
    printResumeBtn.addEventListener('click', () => window.print());
  }

  // ------------------------------------------------------------------------
  // 11. Certificate Viewer Modal
  // ------------------------------------------------------------------------
  const CERTS = {
    logirtha: {
      title: 'Python Development Intern — Certificate',
      sub: 'Logirtha Technologies Private Limited · Hybrid (30 Days)',
      src: 'cert-logirtha.png',
      alt: 'Logirtha Technologies Private Limited Internship Completion Certificate for Mugilarasan K',
      issuer: 'Issuer: Logirtha Technologies Private Limited',
      id: 'Cert No: LT2025IN0431',
      dates: 'Duration: 24 Jun 2026 – 23 Jul 2026',
      verifyUrl: 'https://logirtha.com/internship/verification/?id=LT2025IN0431'
    },
    pantech: {
      title: 'Python Full Stack Intern — Certificate',
      sub: 'Pantech e Learning Pvt. Ltd. · Chennai',
      src: 'cert-pantech.jpg',
      alt: 'Pantech e Learning Pvt. Ltd. Internship Certificate for Mugilarasan K',
      issuer: 'Issuer: Pantech e Learning Pvt. Ltd.',
      id: 'Cert No: PANCH26-INV00415',
      dates: 'Duration: 16 Jul 2025 – 30 Jul 2025',
      verifyUrl: ''
    }
  };

  const certModal = document.getElementById('certModal');
  const certModalTitle = document.getElementById('certModalTitle');
  const certModalSub = document.getElementById('certModalSub');
  const certModalImg = document.getElementById('certModalImg');
  const certVerifyLink = document.getElementById('certVerifyLink');
  const certMetaIssuer = document.getElementById('certMetaIssuer');
  const certMetaId = document.getElementById('certMetaId');
  const certMetaDates = document.getElementById('certMetaDates');
  const closeCertBtn = document.getElementById('closeCertBtn');
  const certTabs = document.querySelectorAll('[data-cert-tab]');

  function renderCert(key) {
    const cert = CERTS[key];
    if (!cert) return;
    if (certModalTitle) certModalTitle.textContent = cert.title;
    if (certModalSub) certModalSub.textContent = cert.sub;
    if (certModalImg) {
      certModalImg.src = cert.src;
      certModalImg.alt = cert.alt;
    }
    if (certMetaIssuer) certMetaIssuer.textContent = cert.issuer;
    if (certMetaId) certMetaId.textContent = cert.id;
    if (certMetaDates) certMetaDates.textContent = cert.dates;
    if (certVerifyLink) {
      if (cert.verifyUrl) {
        certVerifyLink.href = cert.verifyUrl;
        certVerifyLink.style.display = 'inline-flex';
      } else {
        certVerifyLink.style.display = 'none';
      }
    }
    certTabs.forEach((tab) => {
      const match = tab.getAttribute('data-cert-tab') === key;
      tab.classList.toggle('active', match);
      tab.setAttribute('aria-selected', String(match));
    });
  }

  function openCert(key) {
    if (!certModal) return;
    renderCert(key);
    certModal.classList.add('active');
    certModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCert() {
    if (!certModal) return;
    certModal.classList.remove('active');
    certModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.cert-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      openCert(btn.getAttribute('data-cert') || 'logirtha');
    });
  });

  certTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      renderCert(tab.getAttribute('data-cert-tab'));
    });
  });

  if (closeCertBtn) closeCertBtn.addEventListener('click', closeCert);
  if (certModal) {
    certModal.addEventListener('click', (e) => {
      if (e.target === certModal) closeCert();
    });
  }

  // Shared Keyboard Shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (projectModal && projectModal.classList.contains('active')) closeProjectModal();
      if (resumeModal && resumeModal.classList.contains('active')) closeResume();
      if (certModal && certModal.classList.contains('active')) closeCert();
    }
    if (certModal && certModal.classList.contains('active')) {
      if (e.key === 'ArrowRight') renderCert('pantech');
      if (e.key === 'ArrowLeft') renderCert('logirtha');
    }
  });

  // Footer Year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
