// Ссылки на WhatsApp с готовым сообщением. Без JS работают обычные ссылки из HTML.
(() => {
  const PHONE = '992717177711';
  const wa = (text) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
  const open = (a, text) => { a.href = wa(text); a.target = '_blank'; a.rel = 'noopener'; };

  document.querySelectorAll('[data-ask]').forEach((a) => open(a, a.dataset.ask));
  document.querySelectorAll('[data-topic]').forEach((a) =>
    open(a, `Привет! Интересуют ${a.dataset.topic}. Что есть в наличии и сколько стоит?`)
  );
})();
