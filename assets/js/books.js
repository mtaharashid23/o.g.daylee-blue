/* BOOKS page JS */
window.addEventListener('preloader:done', () => {
  gsap.utils.toArray('.book-feature__cover').forEach(cover => {
    gsap.from(cover.querySelector('img'), {
      scale: 1.15,
      duration: 1.4,
      ease: 'expo.out',
      scrollTrigger: { trigger: cover, start: 'top 80%', once: true },
    });
  });
});