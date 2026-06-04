/* ABOUT page JS */
window.addEventListener('preloader:done', () => {
  // Portrait parallax effect on enter
  gsap.from('.about-portrait img', {
    scale: 1.2,
    duration: 1.6,
    ease: 'expo.out',
    scrollTrigger: { trigger: '.about-portrait', start: 'top 80%', once: true },
  });

  // Stats counter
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
          onUpdate: () => { el.textContent = obj.val.toFixed(decimals); },
        });
      },
    });
  });
});