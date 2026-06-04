/* CONTACT page JS */
window.addEventListener('preloader:done', () => {
  // Contact form
  const form = document.querySelector('[data-contact-form]');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get('name') || '').toString().trim();
      const email = (data.get('email') || '').toString().trim();
      const message = (data.get('message') || '').toString().trim();
      const msgEl = form.querySelector('[data-form-msg]');

      if (!name || !email || !message) {
        msgEl.textContent = '✕ Please complete all fields';
        msgEl.classList.remove('is-success');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        msgEl.textContent = '✕ Enter a valid email';
        msgEl.classList.remove('is-success');
        return;
      }
      msgEl.textContent = '✓ Message received — Expect a reply within 48 hours.';
      msgEl.classList.add('is-success');
      form.reset();
      setTimeout(() => { msgEl.textContent = ''; msgEl.classList.remove('is-success'); }, 6000);
    });
  }

  // FAQ accordion
  document.querySelectorAll('.faq__item').forEach(item => {
    const q = item.querySelector('.faq__q');
    const a = item.querySelector('.faq__a');
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      // Close others
      document.querySelectorAll('.faq__item.is-open').forEach(other => {
        if (other !== item) {
          other.classList.remove('is-open');
          const oa = other.querySelector('.faq__a');
          oa.style.maxHeight = '0';
        }
      });
      if (isOpen) {
        item.classList.remove('is-open');
        a.style.maxHeight = '0';
      } else {
        item.classList.add('is-open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });
});