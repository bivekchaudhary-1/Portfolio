/* =============================================
   BIVEK CHAUDHARY — PORTFOLIO SCRIPT v2
   ============================================= */
'use strict';

/* ── LOADER ──────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('done'), 900);
});

/* ── CURSOR ──────────────────────────────────── */
const cur = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cur.style.left = mx + 'px'; cur.style.top = my + 'px';
});
(function trackRing() {
  rx += (mx - rx) * .13;
  ry += (my - ry) * .13;
  ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
  requestAnimationFrame(trackRing);
})();

document.querySelectorAll('a,button,.proj-card,.soft-pill,.stat-box').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cur.style.transform  = 'translate(-50%,-50%) scale(2.5)';
    ring.style.transform = 'translate(-50%,-50%) scale(1.6)';
    ring.style.borderColor = 'rgba(99,102,241,.7)';
  });
  el.addEventListener('mouseleave', () => {
    cur.style.transform  = 'translate(-50%,-50%) scale(1)';
    ring.style.transform = 'translate(-50%,-50%) scale(1)';
    ring.style.borderColor = 'rgba(99,102,241,.5)';
  });
});

/* ── HEADER SCROLL ───────────────────────────── */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('stuck', window.scrollY > 30);
  highlightNav();
});

/* ── MOBILE NAV ──────────────────────────────── */
const burger = document.getElementById('burger');
const nav    = document.getElementById('nav');
burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  nav.classList.toggle('open');
});
nav.querySelectorAll('.nav-a').forEach(a => a.addEventListener('click', () => {
  burger.classList.remove('open');
  nav.classList.remove('open');
}));

/* ── ACTIVE NAV ──────────────────────────────── */
function highlightNav() {
  const secs = document.querySelectorAll('section[id]');
  let cur = '';
  secs.forEach(s => { if (window.scrollY >= s.offsetTop - 120) cur = s.id; });
  document.querySelectorAll('.nav-a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + cur);
  });
}

/* ── SCROLL REVEAL ───────────────────────────── */
const ro = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('in'), i * 90);
      ro.unobserve(e.target);
    }
  });
}, { threshold: .1, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => ro.observe(el));

/* ── SKILL BARS ──────────────────────────────── */
const so = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.sk-fill').forEach(b => b.classList.add('go'));
      so.unobserve(e.target);
    }
  });
}, { threshold: .3 });
const sl = document.querySelector('.skill-list');
if (sl) so.observe(sl);

/* ── STAT COUNTERS ───────────────────────────── */
function countUp(el, target, ms = 1400) {
  let s = null;
  function step(ts) {
    if (!s) s = ts;
    const p = Math.min((ts - s) / ms, 1);
    el.textContent = Math.floor(p * target);
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}
const co = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.s-num').forEach(n => {
        const t = +n.dataset.target;
        if (!isNaN(t)) countUp(n, t);
      });
      co.unobserve(e.target);
    }
  });
}, { threshold: .5 });
const sr = document.querySelector('.stats-row');
if (sr) co.observe(sr);

/* ── ROLE CYCLER ─────────────────────────────── */
const roles = document.querySelectorAll('.role-item');
let roleIdx = 0;
setInterval(() => {
  roles[roleIdx].classList.remove('active');
  roleIdx = (roleIdx + 1) % roles.length;
  roles[roleIdx].classList.add('active');
}, 2400);

/* ── PARALLAX ORBS ───────────────────────────── */
window.addEventListener('mousemove', e => {
  const x = (e.clientX / innerWidth  - .5) * 25;
  const y = (e.clientY / innerHeight - .5) * 25;
  const a = document.querySelector('.orb-a');
  const b = document.querySelector('.orb-b');
  if (a) a.style.transform = `translate(${x}px,${y}px)`;
  if (b) b.style.transform = `translate(${-x}px,${-y}px)`;
});

/* ── EMAILJS SETUP ───────────────────────────────────────────────────────
   Steps to activate (free, takes 2 minutes):
   1. Go to https://www.emailjs.com and sign up (free)
   2. Add a Service: Gmail → connect your bivekchaudhary377@gmail.com
      → copy the Service ID  → paste below as EMAILJS_SERVICE_ID
   3. Create a Template with these variables:
        From Name:    {{from_name}}
        From Email:   {{from_email}}
        Subject:      {{subject}}
        Message:      {{message}}
      → copy the Template ID → paste below as EMAILJS_TEMPLATE_ID
   4. Go to Account → copy your Public Key → paste as EMAILJS_PUBLIC_KEY
   ─────────────────────────────────────────────────────────────────────── */
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';   // ← replace
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // ← replace
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';   // ← replace

// Initialise EmailJS
if (typeof emailjs !== 'undefined') {
  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
}

/* ── CONTACT FORM ────────────────────────────── */
const form      = document.getElementById('contactForm');
const msgBox    = document.getElementById('formMsg');
const submitBtn = document.getElementById('submitBtn');

if (form) {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    msgBox.className = 'f-msg';
    msgBox.textContent = '';

    const name    = form.name.value.trim();
    const email   = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    // Validation
    if (!name || !email || !subject || !message) {
      return flash('Please fill in all fields.', 'err');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return flash('Please enter a valid email.', 'err');
    }

    // Check if EmailJS is configured
    if (EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
      return flash('⚙️ EmailJS not configured yet. See script.js for setup steps.', 'err');
    }

    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        from_name:  name,
        from_email: email,
        subject:    subject,
        message:    message,
        to_email:   'bivekchaudhary377@gmail.com',
      });
      flash("✅ Message sent! I'll get back to you soon.", 'ok');
      form.reset();
    } catch (err) {
      console.error('EmailJS error:', err);
      flash('Failed to send. Please email me directly at bivekchaudhary377@gmail.com', 'err');
    } finally {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
    }
  });
}

function flash(msg, type) {
  msgBox.textContent = msg;
  msgBox.className = `f-msg ${type}`;
  setTimeout(() => { msgBox.className = 'f-msg'; msgBox.textContent = ''; }, 5000);
}

/* ── SMOOTH ANCHOR SCROLL ────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
  });
});
