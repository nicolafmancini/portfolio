/**
 * Shared portfolio behavior
 * -------------------------
 * 1. English / Italian language switch with localStorage persistence
 * 2. Scroll progress indicator
 * 3. Reveal-on-scroll animations
 * 4. Smooth scrolling for in-page anchor links
 *
 * This file is shared by every HTML page.
 */

(function () {
  const root = document.documentElement;
  const languageButtons = document.querySelectorAll('[data-lang-button]');
  const translatable = document.querySelectorAll('[data-en][data-it]');
  const titleEn = document.body.dataset.titleEn || document.title;
  const titleIt = document.body.dataset.titleIt || document.title;

  function applyLanguage(lang) {
    const safeLang = lang === 'it' ? 'it' : 'en';
    root.setAttribute('lang', safeLang);
    root.dataset.lang = safeLang;
    localStorage.setItem('portfolioLanguage', safeLang);

    translatable.forEach((el) => {
      const value = el.dataset[safeLang];
      if (value !== undefined) {
        el.textContent = value;
      }
    });

    languageButtons.forEach((button) => {
      button.classList.toggle('active', button.dataset.langButton === safeLang);
      button.setAttribute('aria-pressed', button.dataset.langButton === safeLang ? 'true' : 'false');
    });

    document.title = safeLang === 'it' ? titleIt : titleEn;
  }

  languageButtons.forEach((button) => {
    button.addEventListener('click', () => applyLanguage(button.dataset.langButton));
  });

  applyLanguage(localStorage.getItem('portfolioLanguage') || 'en');

  const progress = document.querySelector('.scroll-progress');
  function updateProgress() {
    if (!progress) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
    progress.style.width = Math.min(100, Math.max(0, ratio * 100)) + '%';
  }
  updateProgress();
  window.addEventListener('scroll', updateProgress, { passive: true });

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('revealed'));
  }

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();
