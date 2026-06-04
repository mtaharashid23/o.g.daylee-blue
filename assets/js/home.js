/* HOME page specific JS */
window.addEventListener('preloader:done', () => {
  // Hero title char animation already handled by data-split-chars
  // Animate hero meta
  gsap.from('.hero__meta', { y: -20, opacity: 0, duration: 1, ease: 'power2.out', delay: 0.1 });
  gsap.from('.hero__sub-row > *', { y: 40, opacity: 0, duration: 1, ease: 'power2.out', stagger: 0.15, delay: 0.8 });
  gsap.from('.hero__scroll', { opacity: 0, duration: 1, delay: 1.4 });

  // Featured visual subtle scroll-driven
  ScrollTrigger.create({
    trigger: '.featured',
    start: 'top 70%',
    onEnter: () => {
      gsap.from('.featured__visual img', { scale: 1.15, duration: 1.6, ease: 'expo.out' });
    },
    once: true,
  });

  // Stat counter
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseFloat(el.dataset.count);
    const decimals = (el.dataset.decimals && parseInt(el.dataset.decimals)) || 0;
    const obj = { val: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          val: target,
          duration: 2,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = obj.val.toFixed(decimals);
          },
        });
      },
    });
  });
});