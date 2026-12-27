/* =========================================================
   Dil (Türkçe / English) desteği
   ---------------------------------------------------------
   - Dil seçimi: adresteki ?lang=en | ?lang=tr, yoksa son seçim
     (localStorage), o da yoksa Türkçe.
   - JS içinde:   D('Türkçe metin', 'English text')
   - HTML içinde: <p data-en="English text">Türkçe metin</p>
                  data-en-placeholder, data-en-aria, data-en-href da desteklenir.
   - Dil değiştirme bağlantısı: <a data-dil-degistir></a>
   Bu dosya her sayfada motor.js'ten ÖNCE yüklenmelidir.
   ========================================================= */
(function () {
  'use strict';
  let kod = null;
  try {
    const url = new URLSearchParams(location.search).get('lang');
    if (url === 'en' || url === 'tr') {
      kod = url;
      try { localStorage.setItem('vy-dil', kod); } catch (e) { /* yok say */ }
    } else {
      try { kod = localStorage.getItem('vy-dil'); } catch (e) { /* yok say */ }
    }
  } catch (e) { /* location yoksa (ör. Node testleri) */ }
  if (kod !== 'en') kod = 'tr';

  /** Etkin dile göre metni seçer: D('Merhaba', 'Hello') */
  const D = (tr, en) => (kod === 'en' && en !== undefined ? en : tr);

  /** Göreli .html bağlantılarına ?lang=en ekler, böylece dil sayfalar arasında korunur */
  function baglantiyaDilEkle(href) {
    const [onHash, hash] = href.split('#');
    const [yol, sorgu] = onHash.split('?');
    const p = new URLSearchParams(sorgu || '');
    p.set('lang', kod);
    return `${yol}?${p}${hash !== undefined ? '#' + hash : ''}`;
  }

  function uygula() {
    if (kod === 'en') {
      document.querySelectorAll('[data-en]').forEach((el) => { el.innerHTML = el.dataset.en; });
      document.querySelectorAll('[data-en-placeholder]').forEach((el) => { el.placeholder = el.dataset.enPlaceholder; });
      document.querySelectorAll('[data-en-aria]').forEach((el) => { el.setAttribute('aria-label', el.dataset.enAria); });
      document.querySelectorAll('[data-en-href]').forEach((el) => { el.href = el.dataset.enHref; });
      document.querySelectorAll('a[href]').forEach((a) => {
        const h = a.getAttribute('href');
        if (/\.html([?#].*)?$/.test(h) && !/^https?:/.test(h)) a.setAttribute('href', baglantiyaDilEkle(h));
      });
    }
    document.querySelectorAll('[data-dil-degistir]').forEach((a) => {
      const hedef = kod === 'en' ? 'tr' : 'en';
      const p = new URLSearchParams(location.search);
      p.set('lang', hedef);
      a.href = `${location.pathname}?${p}${location.hash}`;
      a.textContent = hedef === 'en' ? 'English' : 'Türkçe';
      a.lang = hedef;
      a.hreflang = hedef;
    });
  }

  if (typeof document !== 'undefined') {
    document.documentElement.lang = kod;
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', uygula);
    else uygula();
  }

  window.Dil = { kod, D, uygula };
  window.D = D;
})();
