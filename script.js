/* Shared script for multi-page portfolio */

/* Elements that appear on every page */
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.getElementById('hamburger');
const navList = document.getElementById('navList');
const header = document.getElementById('siteHeader');

/* Set footer year on all pages */
document.addEventListener('DOMContentLoaded', () => {
  const yEls = [document.getElementById('yearHome'), document.getElementById('yearAbout'), document.getElementById('yearContact')];
  yEls.forEach(el => { if (el) el.textContent = new Date().getFullYear(); });

  initHamburger();
  initActiveLink();
  initReveal();
  initForms();
});

/* Hamburger toggle for small screens */
function initHamburger(){
  if (!hamburger) return;
  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', open);
    // simple show/hide menu
    if (!navList) return;
    if (navList.style.display === 'flex') {
      navList.style.display = '';
    } else {
      navList.style.display = 'flex';
      navList.style.flexDirection = 'column';
      navList.style.position = 'absolute';
      navList.style.right = '18px';
      navList.style.top = '60px';
      navList.style.background = '#fff';
      navList.style.padding = '12px';
      navList.style.borderRadius = '10px';
      navList.style.boxShadow = '0 12px 40px rgba(12,20,40,0.12)';
    }
  });

  // close menu on link click (mobile)
  document.querySelectorAll('.nav-list a').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 700 && navList) {
        navList.style.display = '';
        hamburger.classList.remove('open');
      }
    });
  });
}

/* Active nav link based on page pathname */
function initActiveLink(){
  const current = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(a => {
    const href = a.getAttribute('href');
    if (!href) return;
    const target = href.split('/').pop();
    if (target === current) a.classList.add('active'); else a.classList.remove('active');
  });
}

/* Reveal on scroll */
function initReveal(){
  const revealEls = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    // fallback: show all
    revealEls.forEach(el => el.classList.add('visible'));
    return;
  }
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => io.observe(el));
}

/* Form validation and simulated send */
function initForms(){
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const feedback = document.getElementById('formFeedback');
    if (feedback) feedback.textContent = '';

    const name = (form.querySelector('#name')||{}).value?.trim();
    const email = (form.querySelector('#email')||{}).value?.trim();
    const message = (form.querySelector('#message')||{}).value?.trim();

    if (!name) return showFormMsg('Please enter your name', 'error', feedback);
    if (!validateEmail(email)) return showFormMsg('Please enter a valid email', 'error', feedback);
    if (!message) return showFormMsg('Please write a message', 'error', feedback);

    const submitBtn = form.querySelector('button[type="submit"], #submitBtn');
    if (submitBtn) submitBtn.disabled = true;
    const old = submitBtn ? submitBtn.textContent : 'Sending...';
    if (submitBtn) submitBtn.textContent = 'Sending...';

    // simulate send
    setTimeout(() => {
      if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = old; }
      form.reset();
      showFormMsg('Message sent — thanks! I will reply soon.', 'success', feedback);
    }, 900);
  });
}

function showFormMsg(msg, type, el) {
  if (!el) {
    el = document.getElementById('formFeedback');
  }
  if (!el) return;
  el.textContent = msg;
  el.style.color = (type === 'success') ? 'green' : '#d00';
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email||'').toLowerCase());
}
