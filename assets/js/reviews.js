/* REVIEWS page JS */
window.addEventListener('preloader:done', () => {
  gsap.utils.toArray('.review-tile').forEach((tile, i) => {
    gsap.from(tile, {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: { trigger: tile, start: 'top 88%', once: true },
      delay: (i % 2) * 0.1,
    });
  });

  // Counter animation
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