/* ===================================================
   SCRIPT.JS - Portfolio Interactions & Animations
   =================================================== */

/* ─── EMAILJS INIT ───
   Sign up free at https://www.emailjs.com
   1. Create a Service (Gmail) → copy Service ID
   2. Create an Email Template  → copy Template ID
   3. Go to Account → copy your Public Key
   Then replace the three placeholders below:
*/
(function () {
  if (typeof emailjs !== 'undefined') {
    emailjs.init('YOUR_PUBLIC_KEY'); // ← Replace with your EmailJS Public Key
  }
})();


/* ─── CURSOR GLOW ─── */
const cursorGlow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', e => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top  = e.clientY + 'px';
});

/* ─── PARTICLE CANVAS ─── */
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let W, H;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x    = Math.random() * W;
      this.y    = Math.random() * H;
      this.r    = Math.random() * 1.5 + 0.4;
      this.vx   = (Math.random() - 0.5) * 0.3;
      this.vy   = (Math.random() - 0.5) * 0.3;
      this.alpha = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(6, 182, 212, ${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 80; i++) particles.push(new Particle());

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(6, 182, 212, ${0.06 * (1 - dist / 100)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    requestAnimationFrame(loop);
  }
  loop();
})();

/* ─── NAVBAR SCROLL ─── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

/* ─── HAMBURGER MENU ─── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ─── ACTIVE NAV LINK ─── */
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinkEls.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-link[data-section="${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => observer.observe(s));

/* ─── STAT COUNTER ANIMATION ─── */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1600;
  const start = performance.now();
  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-num').forEach(animateCounter);
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

/* ─── SKILLS DATA ─── */
const skillsData = {
  web: [
    { name: 'React',      icon: '⚛️', level: 92 },
    { name: 'Next.js',    icon: '▲', level: 90 },
    { name: 'JavaScript', icon: '🟡', level: 88 },
    { name: 'TypeScript', icon: '🔷', level: 84 },
    { name: 'HTML & CSS', icon: '🌐', level: 95 },
    { name: 'Tailwind',   icon: '💨', level: 88 },
  ],
  android: [
    { name: 'Kotlin',           icon: '🟣', level: 86 },
    { name: 'Jetpack Compose',  icon: '📱', level: 84 },
    { name: 'Material Design 3',icon: '🎨', level: 82 },
    { name: 'Android Studio',   icon: '🤖', level: 85 },
    { name: 'Capacitor',        icon: '⚡', level: 78 },
    { name: 'Ktor',             icon: '🔗', level: 74 },
  ],
  backend: [
    { name: 'Supabase',    icon: '🟢', level: 90 },
    { name: 'PostgreSQL',  icon: '🐘', level: 82 },
    { name: 'REST APIs',   icon: '🔌', level: 88 },
    { name: 'Auth / RLS',  icon: '🔐', level: 85 },
    { name: 'Prisma',      icon: '🔷', level: 76 },
    { name: 'Node.js',     icon: '💚', level: 78 },
  ],
  tools: [
    { name: 'Git & GitHub', icon: '🐙', level: 92 },
    { name: 'VS Code',      icon: '💙', level: 95 },
    { name: 'Android Studio', icon: '🤖', level: 85 },
    { name: 'Vercel',       icon: '▲', level: 88 },
    { name: 'Figma',        icon: '🎨', level: 72 },
    { name: 'Postman',      icon: '📮', level: 80 },
  ],
};

function renderSkills(tab) {
  const grid = document.getElementById('skillsGrid');
  const data = skillsData[tab] || [];
  grid.innerHTML = data.map((s, i) => `
    <div class="skill-card" style="animation-delay:${i * 60}ms">
      <div class="skill-icon">${s.icon}</div>
      <div class="skill-info">
        <div class="skill-name">${s.name}</div>
        <div class="skill-bar-bg">
          <div class="skill-bar-fill" data-level="${s.level}"></div>
        </div>
      </div>
    </div>
  `).join('');
  // Trigger bar animations
  requestAnimationFrame(() => {
    document.querySelectorAll('.skill-bar-fill').forEach(bar => {
      bar.style.width = bar.dataset.level + '%';
    });
  });
}

/* ─── SKILLS TABS ─── */
document.querySelectorAll('.skill-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.skill-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderSkills(tab.dataset.tab);
  });
});

// Initial render
renderSkills('web');

/* ─── SCROLL REVEAL ─── */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

function addReveal() {
  const targets = [
    '.section-header',
    '.about-avatar-wrap',
    '.about-content',
    '.project-card',
    '.code-screenshot-card',
    '.demo-card',
    '.pricing-card',
    '.contact-info',
    '.contact-form',
    '.skill-card',
    '.highlight-item',
    '.contact-card',
  ];
  targets.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = (i * 80) + 'ms';
      revealObserver.observe(el);
    });
  });
}
addReveal();

/* ─── TOAST NOTIFICATION SYSTEM ─── */
function showToast(message, type = 'info', duration = 4000) {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('toast-out');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
  }, duration);
}

/* ─── CONTACT FORM (EmailJS) ─── */
const form = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const btnText = document.getElementById('btn-text');
const btnIcon = document.getElementById('btn-icon');
const submitBtn = document.getElementById('contact-submit-btn');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  // Basic validation
  const nameVal    = form.querySelector('#contact-name').value.trim();
  const emailVal   = form.querySelector('#contact-email').value.trim();
  const subjectVal = form.querySelector('#contact-subject').value.trim();
  const msgVal     = form.querySelector('#contact-message').value.trim();
  if (!nameVal || !emailVal || !subjectVal || !msgVal) {
    showToast('Please fill in all fields before sending.', 'error');
    return;
  }

  submitBtn.disabled = true;
  btnText.textContent = 'Sending…';
  btnIcon.style.opacity = '0.4';

  if (typeof emailjs === 'undefined' || emailjs._userID === 'YOUR_PUBLIC_KEY') {
    /* ── EmailJS not configured yet — fallback to mailto ── */
    const mailtoUrl = `mailto:pankajku7011@gmail.com` +
      `?subject=${encodeURIComponent(subjectVal)}` +
      `&body=${encodeURIComponent(`Name: ${nameVal}\nEmail: ${emailVal}\n\n${msgVal}`)}`;
    window.location.href = mailtoUrl;
    showToast('📧 Opening your email client…', 'info');
    submitBtn.disabled = false;
    btnText.textContent = 'Send Message';
    btnIcon.style.opacity = '1';
    form.reset();
    return;
  }

  // EmailJS send
  // Replace 'YOUR_SERVICE_ID' and 'YOUR_TEMPLATE_ID' with your real IDs
  emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form)
    .then(() => {
      formSuccess.classList.add('show');
      btnText.textContent = 'Message Sent!';
      btnIcon.style.opacity = '1';
      form.reset();
      showToast('✅ Message delivered! I’ll reply soon.', 'success');
      setTimeout(() => {
        submitBtn.disabled = false;
        btnText.textContent = 'Send Message';
        formSuccess.classList.remove('show');
      }, 5000);
    })
    .catch((error) => {
      console.error('EmailJS error:', error);
      showToast('❌ Failed to send. Please email me directly.', 'error');
      submitBtn.disabled = false;
      btnText.textContent = 'Send Message';
      btnIcon.style.opacity = '1';
    });
});

/* ─── PRICING PLAN CTA HANDLER ─── */
document.querySelectorAll('[data-plan]').forEach(btn => {
  btn.addEventListener('click', function () {
    const planName = this.dataset.plan;
    const subjectInput = document.getElementById('contact-subject');
    if (subjectInput && planName) {
      subjectInput.value = `Order Inquiry: ${planName}`;
      showToast(`✨ Pre-selected plan: ${planName}`, 'info');
    }
  });
});

/* ─── SMOOTH SCROLL FOR ANCHOR LINKS ─── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ─── HERO VISUAL TILT ─── */
const codeCard = document.getElementById('codeCard');
if (codeCard) {
  const heroVisual = document.querySelector('.hero-visual');
  if (heroVisual) {
    heroVisual.addEventListener('mousemove', e => {
      const rect = heroVisual.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top  + rect.height / 2;
      const dx = (e.clientX - cx) / rect.width;
      const dy = (e.clientY - cy) / rect.height;
      codeCard.style.transform = `
        perspective(800px)
        rotateY(${dx * 10}deg)
        rotateX(${-dy * 8}deg)
        translateY(var(--float-y, 0px))
      `;
    });
    heroVisual.addEventListener('mouseleave', () => {
      codeCard.style.transform = '';
    });
  }
}

/* ─── SKILLS AUTO-ANIMATE BARS ON SCROLL ─── */
const skillsSection = document.getElementById('skills');
const skillsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.skill-bar-fill').forEach(bar => {
        bar.style.width = bar.dataset.level + '%';
      });
    }
  });
}, { threshold: 0.2 });
if (skillsSection) skillsObserver.observe(skillsSection);

/* ─── LIGHTBOX MODAL HANDLER ─── */
const imageModal = document.getElementById('imageModal');
const imageModalClose = document.getElementById('imageModalClose');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalDesc  = document.getElementById('modalDesc');

document.querySelectorAll('[data-lightbox]').forEach(item => {
  item.addEventListener('click', () => {
    const src   = item.dataset.lightbox;
    const title = item.dataset.title || 'Screenshot Preview';
    const desc  = item.dataset.desc  || '';
    if (imageModal && modalImage) {
      modalImage.src = src;
      if (modalTitle) modalTitle.textContent = title;
      if (modalDesc)  modalDesc.textContent  = desc;
      imageModal.classList.add('active');
      imageModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  });
});

function closeModal() {
  if (imageModal) {
    imageModal.classList.remove('active');
    imageModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}

if (imageModalClose) imageModalClose.addEventListener('click', closeModal);
if (imageModal) {
  imageModal.addEventListener('click', e => {
    if (e.target === imageModal) closeModal();
  });
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && imageModal && imageModal.classList.contains('active')) {
    closeModal();
  }
});

console.log('%c Pankaj Kushwah Portfolio 🚀', 'color: #06b6d4; font-size: 16px; font-weight: bold;');
console.log('%c Built with pure HTML/CSS/JS — zero frameworks!', 'color: #8fa8c8;');
