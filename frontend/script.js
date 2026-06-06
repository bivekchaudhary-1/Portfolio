'use strict';

/* ── EmailJS config ─────────────────────────────────
   1. Sign up at https://emailjs.com (free)
   2. Connect Gmail → copy Service ID
   3. Create template with {{from_name}} {{from_email}} {{subject}} {{message}}
   4. Copy Template ID and Public Key → paste below
──────────────────────────────────────────────────── */
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';

/* ── LOADER ──────────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('done'), 700);
});

/* ── NAVBAR ──────────────────────────────────────── */
const header = document.getElementById('header');
const burger = document.getElementById('burger');
const nav    = document.getElementById('nav');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 30);
  updateActiveNav();
});

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  nav.classList.toggle('open');
});

nav.querySelectorAll('.nav-a').forEach(a => {
  a.addEventListener('click', () => {
    burger.classList.remove('open');
    nav.classList.remove('open');
  });
});

function updateActiveNav() {
  let cur = '';
  document.querySelectorAll('section[id]').forEach(s => {
    if (window.scrollY >= s.offsetTop - 130) cur = s.id;
  });
  document.querySelectorAll('.nav-a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + cur);
  });
}

/* ── SMOOTH SCROLL ───────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
  });
});

/* ── ROLE CYCLER ─────────────────────────────────── */
const roles   = ['UI / UX Designer', 'Data Analyst', 'Video Editor', 'Web Developer'];
const roleEl  = document.getElementById('heroRole');
let   roleIdx = 0;

setInterval(() => {
  roleEl.classList.add('fade');
  setTimeout(() => {
    roleIdx = (roleIdx + 1) % roles.length;
    roleEl.textContent = roles[roleIdx];
    roleEl.classList.remove('fade');
  }, 320);
}, 2600);

/* ── SCROLL REVEAL ───────────────────────────────── */
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('in'), i * 90);
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* ── SKILL BARS ──────────────────────────────────── */
const skillObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.sk-fill').forEach(b => b.classList.add('go'));
      skillObs.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });

const skillSection = document.getElementById('skills');
if (skillSection) skillObs.observe(skillSection);

/* ── STAT COUNTERS ───────────────────────────────── */
function countUp(el, target, ms = 1400) {
  let start = null;
  function step(ts) {
    if (!start) start = ts;
    const p = Math.min((ts - start) / ms, 1);
    el.textContent = Math.floor(p * target);
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}

const statsObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.stat-num').forEach(n => {
        countUp(n, +n.dataset.target);
      });
      statsObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });

const statsRow = document.querySelector('.stats-row');
if (statsRow) statsObs.observe(statsRow);

/* ── PARALLAX ORBS ───────────────────────────────── */
window.addEventListener('mousemove', e => {
  const x = (e.clientX / innerWidth  - .5) * 22;
  const y = (e.clientY / innerHeight - .5) * 22;
  const a = document.querySelector('.orb-a');
  const b = document.querySelector('.orb-b');
  if (a) a.style.transform = `translate(${x}px,${y}px)`;
  if (b) b.style.transform = `translate(${-x}px,${-y}px)`;
});

/* ── CONTACT FORM ────────────────────────────────── */
const form      = document.getElementById('contactForm');
const msgBox    = document.getElementById('formMsg');
const submitBtn = document.getElementById('submitBtn');

if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
}

if (form) {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const name    = form.name.value.trim();
    const email   = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !subject || !message)
      return flash('Please fill in all fields.', 'err');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return flash('Please enter a valid email address.', 'err');
    if (EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY')
      return flash('⚙️ EmailJS not set up yet. See script.js to configure.', 'err');

    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        from_name:  name,
        from_email: email,
        subject,
        message,
        to_email: 'bivekchaudhary377@gmail.com',
      });
      flash("✅ Sent! I'll get back to you soon.", 'ok');
      form.reset();
    } catch (err) {
      console.error(err);
      flash('Failed to send. Email me at bivekchaudhary377@gmail.com', 'err');
    } finally {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
    }
  });
}

function flash(msg, type) {
  msgBox.textContent = msg;
  msgBox.className = `f-msg ${type}`;
  setTimeout(() => { msgBox.className = 'f-msg'; msgBox.style.display = 'none'; msgBox.textContent = ''; }, 5000);
}
