(function () {
  const STORAGE_KEY = 'bip-path-isle-site-language';
  const supported = new Set(['en', 'ru']);

  function readStoredLanguage() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return supported.has(saved) ? saved : 'en';
    } catch {
      return 'en';
    }
  }

  function applyLanguage(language) {
    const nextLanguage = supported.has(language) ? language : 'en';

    document.documentElement.lang = nextLanguage;
    document.querySelectorAll('[data-language]').forEach((element) => {
      element.hidden = element.getAttribute('data-language') !== nextLanguage;
    });
    document.querySelectorAll('[data-set-language]').forEach((button) => {
      const isActive = button.getAttribute('data-set-language') === nextLanguage;
      button.setAttribute('aria-pressed', String(isActive));
      button.classList.toggle('is-active', isActive);
    });

    const nextTitle =
      nextLanguage === 'ru'
        ? document.body.dataset.titleRu
        : document.body.dataset.titleEn;
    if (nextTitle) {
      document.title = nextTitle;
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, nextLanguage);
    } catch {
      // The site still works when storage is disabled.
    }
  }

  document.querySelectorAll('[data-set-language]').forEach((button) => {
    button.addEventListener('click', () => {
      applyLanguage(button.getAttribute('data-set-language'));
    });
  });

  applyLanguage(readStoredLanguage());
})();
