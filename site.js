(() => {
  function switchTo(language) {
    document.documentElement.lang = language;
    document.querySelectorAll('[data-lang]').forEach(el => {
      el.textContent = language === 'en' ? 'RU' : 'EN';
      el.setAttribute('aria-label', language === 'en' ? 'Переключить на русский' : 'Switch to English');
    });
    if (document.body.dataset[language]) document.title = document.body.dataset[language];
  }
  let initial = new URLSearchParams(location.search).get('lang');
  if (!initial) {
    try { initial = localStorage.getItem('daocacao.language'); } catch {}
  }
  switchTo((initial || navigator.language || 'en').toLowerCase().startsWith('ru') ? 'ru' : 'en');
  document.querySelectorAll('[data-lang]').forEach(el => el.addEventListener('click', () => {
    const language = document.documentElement.lang === 'ru' ? 'en' : 'ru';
    switchTo(language);
    try { localStorage.setItem('daocacao.language',language); } catch {}
    const address = new URL(location.href);
    if (address.searchParams.has('lang')) {
      address.searchParams.set('lang', language);
      history.replaceState(null, '', address);
    }
  }));
  document.querySelectorAll('.choices button').forEach(el => {
    el.addEventListener('click', () => {
      document.querySelectorAll('.choices button').forEach(btn => {
        btn.setAttribute('aria-pressed', String(btn === el));
        document.getElementById(btn.getAttribute('aria-controls')).hidden = btn !== el;
      });
    });
  });
})();
