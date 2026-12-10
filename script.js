document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Scroll Spy
  const sections = document.querySelectorAll('main section[id]');
  window.addEventListener('scroll', () => {
    const y = window.scrollY + 130;
    sections.forEach((sec) => {
      const id = sec.getAttribute('id');
      const link = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (!link) return;
      const active = y >= sec.offsetTop && y < sec.offsetTop + sec.offsetHeight;
      link.classList.toggle('active', active);
    });
  }, { passive: true });

  // Portfolio Filter Tabs
  const filterBtns = document.querySelectorAll('.p-filter');
  const projectRows = document.querySelectorAll('.zigzag-row');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const target = btn.getAttribute('data-filter');
      projectRows.forEach((row) => {
        const show = target === 'all' || row.getAttribute('data-category') === target;
        row.style.display = show ? 'grid' : 'none';
      });
    });
  });

  // Toast
  const toastBox = document.getElementById('toastBox');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastBox) return;
    toastBox.textContent = msg;
    toastBox.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastBox.classList.remove('show'), 2600);
  }

  // Copy to Clipboard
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

  // Contact Form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cName')?.value.trim() || '';
      const email = document.getElementById('cEmail')?.value.trim() || '';
      const message = document.getElementById('cMessage')?.value.trim() || '';

      if (!name || !email || !message) {
        showToast('Please fill in Name, Email, and Message.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Please enter a valid email address.');
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`${message}\n\n---\nFrom: ${name}\nEmail: ${email}`);
      showToast('Opening your email app...');
      setTimeout(() => {
        window.location.href = `mailto:kmukilan885@gmail.com?subject=${subject}&body=${body}`;
        contactForm.reset();
      }, 450);
    });
  }

  // Resume Modal
  const resumeModal = document.getElementById('resumeModal');
  const openResumeBtns = [
    document.getElementById('openResumeBtn'),
    document.getElementById('heroResumeBtn')
  ].filter(Boolean);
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

  openResumeBtns.forEach((b) => b.addEventListener('click', openResume));
  if (closeResumeBtn) closeResumeBtn.addEventListener('click', closeResume);
  if (resumeModal) {
    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) closeResume();
    });
  }
  if (printResumeBtn) {
    printResumeBtn.addEventListener('click', () => window.print());
  }

  // Certificate Modal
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
