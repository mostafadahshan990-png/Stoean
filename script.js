/* ===================================================== */
/* Cabinet de Avocat Stoean Carmen Doina - Main Script   */
/* WhatsApp: 40744185792  (= 0744 185 792, România)      */
/* ===================================================== */
const WHATSAPP_NUMBER = '40744185792';
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Dynamic year
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Image fallback (if local photo fails to load) ---------- */
const portraitImg = document.querySelector('.portrait-card img');
if (portraitImg) {
  const FALLBACK_IMG = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&q=80&auto=format&fit=crop';
  const fixImg = () => { if (portraitImg.naturalWidth === 0) portraitImg.src = FALLBACK_IMG; };
  portraitImg.addEventListener('error', () => { portraitImg.src = FALLBACK_IMG; }, { once: true });
  fixImg();
}

/* ---------- Mobile menu ---------- */
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const menuIcon = menuToggle ? menuToggle.querySelector('i') : null;

function setMenu(open) {
  if (!mobileMenu || !menuToggle) return;
  mobileMenu.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  if (menuIcon) menuIcon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
}

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    setMenu(!mobileMenu.classList.contains('open'));
  });
}

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setMenu(false));
});

// Close mobile menu on Escape / when resizing to desktop
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') setMenu(false);
});
window.addEventListener('resize', () => {
  if (window.innerWidth > 992) setMenu(false);
});

/* ---------- Header shadow + scroll progress + back-to-top ---------- */
const header = document.getElementById('header');
const progressBar = document.getElementById('scrollProgress');
const toTopBtn = document.getElementById('toTop');
let scrollTicking = false;

function onScroll() {
  if (scrollTicking) return;
  scrollTicking = true;

  requestAnimationFrame(() => {
    const doc = document.documentElement;
    const scrollTop = doc.scrollTop || document.body.scrollTop;

    if (header) header.classList.toggle('scrolled', scrollTop > 20);

    const max = doc.scrollHeight - doc.clientHeight;
    if (progressBar) {
      progressBar.style.transform = `scaleX(${max > 0 ? scrollTop / max : 0})`;
    }

    if (toTopBtn) toTopBtn.classList.toggle('show', scrollTop > 600);
    scrollTicking = false;
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

if (toTopBtn) {
  toTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
}

/* ---------- Scroll spy ---------- */
const navLinks = document.querySelectorAll('.nav-link');
const spyObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

['home', 'about', 'services', 'process', 'reviews', 'faq'].forEach(id => {
  const el = document.getElementById(id);
  if (el) spyObserver.observe(el);
});

/* ---------- Practice area buttons -> pre-select in form ---------- */
const serviceSelect = document.getElementById('cfService');

document.querySelectorAll('.service-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (serviceSelect) serviceSelect.value = btn.dataset.service;
    document.getElementById('contact').scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });

    if (window.gsap && !prefersReducedMotion) {
      gsap.fromTo('#contactForm', { scale: 0.985 }, { scale: 1, duration: 0.5, ease: 'power2.out', delay: 0.55 });
    }
  });
});

/* ---------- Date input: min = today ---------- */
const dateInput = document.getElementById('cfDate');
if (dateInput) {
  const today = new Date();
  const pad = n => String(n).padStart(2, '0');
  dateInput.min = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
}

function formatDateRO(value) {
  if (!value) return '';
  const d = new Date(value + 'T00:00:00');
  return isNaN(d) ? value : d.toLocaleDateString('ro-RO', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });
}

/* ---------- FAQ accordion ---------- */
document.querySelectorAll('.faq-item').forEach(item => {
  const btn = item.querySelector('.faq-q');
  const answer = item.querySelector('.faq-a');
  btn.setAttribute('aria-expanded', 'false');

  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');

    document.querySelectorAll('.faq-item.open').forEach(other => {
      other.classList.remove('open');
      other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      other.querySelector('.faq-a').style.maxHeight = null;
    });

    if (!isOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});

/* ---------- Testimonials Swiper ---------- */
if (window.Swiper) {
  new Swiper('.testimonialSwiper', {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    autoplay: { delay: 4500, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true }
  });
}

/* ---------- Booking form -> WhatsApp ---------- */
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();

  const name = document.getElementById('cfName').value.trim();
  const contact = document.getElementById('cfContact').value.trim();
  const service = serviceSelect.value;
  const dateVal = dateInput.value;
  const timeVal = document.getElementById('cfTime').value;
  const mode = document.getElementById('cfMode').value;
  const message = document.getElementById('cfMessage').value.trim();
  const success = document.getElementById('formSuccess');

  if (!name || !contact) {
    success.hidden = false;
    success.classList.add('error');
    success.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Vă rugăm completați numele și telefonul/e-mailul.';
    return;
  }

  success.hidden = false;
  success.classList.remove('error');
  success.innerHTML = '<i class="fa-solid fa-circle-check"></i> Mulțumim! Se deschide WhatsApp pentru a confirma programarea.';

  let text = `Bună ziua, sunt ${name}.\n` +
    `Doresc o consultație: ${service}\n` +
    `Contact: ${contact}\n` +
    `Modalitate: ${mode}`;

  if (dateVal) text += `\nData preferată: ${formatDateRO(dateVal)}`;
  if (timeVal) text += `\nOra preferată: ${timeVal}`;
  if (message) text += `\nDetalii caz: ${message}`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  e.target.reset();
});

/* ---------- GSAP: staggered reveals + hero parallax ---------- */
if (window.gsap && window.ScrollTrigger && !prefersReducedMotion) {
  gsap.registerPlugin(ScrollTrigger);

  // Elements start hidden ONLY when GSAP is available (no-JS safe)
  gsap.set('.reveal', { opacity: 0, y: 45 });

  ScrollTrigger.batch('.reveal', {
    start: 'top 88%',
    once: true,
    onEnter: batch => {
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 0.85,
        ease: 'power3.out',
        stagger: 0.12,
        overwrite: true
      });
    }
  });

  // Gentle mouse parallax on hero (fine pointers only)
  const hero = document.querySelector('.hero');
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  if (hero && finePointer) {
    hero.addEventListener('mousemove', e => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;

      gsap.to('.shape-1', { x: x * 26, y: y * 18, duration: 0.9, ease: 'power2.out' });
      gsap.to('.shape-2', { x: x * -20, y: y * -14, duration: 0.9, ease: 'power2.out' });
      gsap.to('.portrait-card', { x: x * 8, duration: 0.9, ease: 'power2.out' });
    });
  }
}