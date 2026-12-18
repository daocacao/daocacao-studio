(() => {
  const email = document.querySelector('[data-subject-en][data-subject-ru]');
  const copyEmail = document.querySelector('[data-copy-email]');
  const copyStatus = document.querySelector('[data-copy-status]');
  const emailAddress = email?.textContent.trim();

  function switchTo(language) {
    document.documentElement.lang = language;
    document.querySelectorAll('[data-lang]').forEach(el => {
      el.textContent = language === 'en' ? 'RU' : 'EN';
      el.setAttribute('aria-label', language === 'en' ? 'Переключить на русский' : 'Switch to English');
    });
    if (document.body.dataset[language]) document.title = document.body.dataset[language];
    document.querySelectorAll('[data-local-link]').forEach(el => {
      const url = new URL(el.href);
      url.searchParams.set('lang', language);
      el.href = url.pathname + url.search + url.hash;
    });
    if (email) {
      const subject = language === 'ru' ? email.dataset.subjectRu : email.dataset.subjectEn;
      email.href = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}`;
    }
    if (copyStatus) copyStatus.textContent = '';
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
  if (copyEmail && copyStatus && emailAddress) {
    copyEmail.hidden = false;
    copyEmail.addEventListener('click', async () => {
      copyStatus.textContent = '';
      let copied = false;
      try {
        await navigator.clipboard.writeText(emailAddress);
        copied = true;
      } catch {}
      const isRussian = document.documentElement.lang === 'ru';
      copyStatus.textContent = copied
        ? (isRussian ? 'Адрес скопирован.' : 'Email address copied.')
        : (isRussian ? 'Не удалось скопировать. Выделите и скопируйте адрес вручную.' : 'Couldn’t copy the address. Select and copy it manually.');
    });
  }
  document.querySelectorAll('.choices button').forEach(el => {
    el.addEventListener('click', () => {
      document.querySelectorAll('.choices button').forEach(btn => {
        btn.setAttribute('aria-pressed', String(btn === el));
        document.getElementById(btn.getAttribute('aria-controls')).hidden = btn !== el;
      });
    });
  });
})();
