/* ============================================
   O. G. DAYLEE — Shared JS
   Preloader, Lenis, Cursor, Nav, Mobile Menu,
   Marquee, Footer reveal, Form submit helpers
   ============================================ */

gsap.registerPlugin(ScrollTrigger);

/* ---------- Lenis Smooth Scroll ---------- */
const lenis = new Lenis({
  duration: 1.15,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  smoothTouch: false,
  touchMultiplier: 1.4,
});

lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

window.lenis = lenis;

/* ---------- Preloader ---------- */
function runPreloader() {
  const preloader = document.querySelector('.preloader');
  const curtain = document.querySelector('.preloader__curtain');
  const bar = document.querySelector('.preloader__progress-bar');
  const counter = document.querySelector('.preloader__count-num');
  const tagline = document.querySelector('.preloader__tagline');
  const logo = document.querySelector('.preloader__logo');

  if (!preloader) return;

  document.body.classList.add('no-scroll');
  lenis.stop();

  // Split logo
  if (window.SplitType && logo) {
    new SplitType(logo, { types: 'chars,words' });
  }

  const logoChars = logo ? logo.querySelectorAll('.char') : [];

  const tl = gsap.timeline({
    onComplete: () => {
      preloader.style.display = 'none';
      document.body.classList.remove('no-scroll');
      lenis.start();
      window.dispatchEvent(new CustomEvent('preloader:done'));
    }
  });

  tl.set(logoChars, { y: '110%', opacity: 0 })
    .to(logoChars, {
      y: '0%',
      opacity: 1,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.04,
    })
    .to(bar, {
      scaleX: 1,
      duration: 1.8,
      ease: 'power2.inOut',
      onUpdate: function () {
        const p = Math.round(this.progress() * 100);
        if (counter) counter.textContent = p.toString().padStart(3, '0');
      },
    }, '-=0.3')
    .to(tagline, { opacity: 1, duration: 0.5 }, '-=0.4')
    .to(curtain, {
      yPercent: -100,
      duration: 1,
      ease: 'expo.inOut',
    }, '+=0.3')
    .to(preloader, { opacity: 0, duration: 0.3 }, '-=0.5')
    .set(curtain, { yPercent: 100 });
}

/* ---------- Nav scroll state ---------- */
function initNav() {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  const update = () => {
    if (window.scrollY > 50) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* ---------- Mobile Menu ---------- */
function initMobileMenu() {
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.querySelector('.mobile-menu');
  const links = document.querySelectorAll('.mobile-menu__link');
  if (!toggle || !menu) return;

  const menuTl = gsap.timeline({ paused: true });

  menuTl
    .to(menu, { y: 0, duration: 0.7, ease: 'expo.inOut' })
    .to(links, {
      y: '0%',
      duration: 0.8,
      stagger: 0.08,
      ease: 'expo.out',
    }, '-=0.3');

  let isOpen = false;
  const open = () => {
    isOpen = true;
    document.body.classList.add('menu-open');
    gsap.set(menu, { y: '-100%' });
    gsap.set(links, { y: '110%' });
    menuTl.restart();
    lenis.stop();
  };
  const close = () => {
    isOpen = false;
    gsap.to(menu, { y: '-100%', duration: 0.6, ease: 'expo.inOut' });
    document.body.classList.remove('menu-open');
    lenis.start();
  };

  toggle.addEventListener('click', () => (isOpen ? close() : open()));
  links.forEach(link => link.addEventListener('click', () => setTimeout(close, 100)));
}

/* ---------- Custom Cursor ---------- */
function initCursor() {
  if (window.matchMedia('(max-width: 1024px)').matches) return;
  const cursor = document.querySelector('.cursor');
  if (!cursor) return;

  const pos = { x: 0, y: 0 };
  const mouse = { x: 0, y: 0 };
  const speed = 0.18;

  window.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  gsap.ticker.add(() => {
    pos.x += (mouse.x - pos.x) * speed;
    pos.y += (mouse.y - pos.y) * speed;
    cursor.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`;
  });

  document.querySelectorAll('a, button, .hover-target, .btn, .nav__link, input, textarea, select')
    .forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('is-hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('is-hover'));
    });
}

/* ---------- Marquee infinite scroll ---------- */
function initMarquee() {
  document.querySelectorAll('.marquee__track').forEach(track => {
    const speed = parseFloat(track.dataset.speed || '50');
    // Duplicate content to enable seamless loop
    const content = track.innerHTML;
    track.innerHTML = content + content;
    const totalWidth = track.scrollWidth / 2;
    gsap.to(track, {
      x: -totalWidth,
      duration: speed,
      ease: 'none',
      repeat: -1,
    });
  });
}

/* ---------- Reveal animations ---------- */
function initReveals() {
  // Generic up reveal
  gsap.utils.toArray('.reveal-up').forEach(el => {
    gsap.fromTo(el,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      }
    );
  });

  gsap.utils.toArray('.fade-in').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1.2,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      }
    );
  });

  // SplitType headings
  gsap.utils.toArray('[data-split-lines]').forEach(el => {
    if (!window.SplitType) return;
    const split = new SplitType(el, { types: 'lines,words', tagName: 'span' });
    gsap.set(split.words, { y: '110%' });
    gsap.to(split.words, {
      y: '0%',
      duration: 1.1,
      stagger: 0.04,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });

  // SplitType chars (for hero/big titles)
  gsap.utils.toArray('[data-split-chars]').forEach(el => {
    if (!window.SplitType) return;
    const split = new SplitType(el, { types: 'chars,words' });
    gsap.set(split.chars, { y: '110%', opacity: 0 });
    gsap.to(split.chars, {
      y: '0%',
      opacity: 1,
      duration: 1.1,
      stagger: 0.025,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });

  // Parallax images
  gsap.utils.toArray('[data-parallax]').forEach(img => {
    const speed = parseFloat(img.dataset.parallax) || 0.15;
    gsap.fromTo(img,
      { yPercent: -speed * 100 },
      {
        yPercent: speed * 100,
        ease: 'none',
        scrollTrigger: {
          trigger: img,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      }
    );
  });
}

/* ---------- Footer big text reveal ---------- */
function initFooterBig() {
  const big = document.querySelector('.footer__big-row');
  if (!big || !window.SplitType) return;
  const split = new SplitType(big, { types: 'chars,words' });
  gsap.set(split.chars, { y: '110%', opacity: 0 });
  gsap.to(split.chars, {
    y: '0%',
    opacity: 1,
    duration: 1.2,
    stagger: 0.03,
    ease: 'expo.out',
    scrollTrigger: { trigger: big, start: 'top 90%', once: true },
  });
}

/* ---------- Newsletter form ---------- */
function initNewsletter() {
  const form = document.querySelector('[data-newsletter-form]');
  if (!form) return;
  const input = form.querySelector('input[type=email]');
  const msg = form.querySelector('[data-newsletter-msg]');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = (input.value || '').trim();
    if (!value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      msg.textContent = '✕ Enter a valid email';
      msg.style.color = '#c8102e';
      return;
    }
    msg.textContent = '✓ Subscribed — Welcome to the shadows';
    msg.style.color = '#f1e7d0';
    input.value = '';
    setTimeout(() => { msg.textContent = ''; }, 4000);
  });
}

/* ---------- Year ---------- */
function initYear() {
  const el = document.querySelector('[data-year]');
  if (el) el.textContent = new Date().getFullYear();
}

/* ---------- Boot ---------- */
window.addEventListener('DOMContentLoaded', () => {
  runPreloader();
  initNav();
  initMobileMenu();
  initCursor();
  initYear();

  // Wait for preloader to call reveals (start sooner for smoothness)
  setTimeout(() => {
    initReveals();
    initMarquee();
    initFooterBig();
    initNewsletter();
    ScrollTrigger.refresh();
  }, 50);
});

/* Christmas and New Year layer (20 Dec to 1 Jan, then it switches itself off).
   Settings for every site live in the festive-layer repo, src/sites.js. To remove it, delete this block. */
(function () {
  var s = document.createElement('script');
  s.src = 'https://festive-layer.vercel.app/festive.js';
  s.async = true;
  document.head.appendChild(s);
})();
