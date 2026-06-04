/* STORE page JS */
window.addEventListener('preloader:done', () => {
  // Filter (UI only)
  const filters = document.querySelectorAll('[data-filter]');
  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
    });
  });

  // Product card image entrance
  gsap.utils.toArray('.product-card__image img').forEach(img => {
    gsap.from(img, {
      scale: 1.12,
      duration: 1.3,
      ease: 'expo.out',
      scrollTrigger: { trigger: img, start: 'top 85%', once: true },
    });
  });
});