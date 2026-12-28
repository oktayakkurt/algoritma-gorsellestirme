/* Alıştırmalar sayfasının arayüz bağlantıları */
(function () {
  'use strict';
  const D = window.D;
  const KONULAR = window.ALISTIRMALAR;
  const ANAHTAR = 'vy-alistirma';
  const ZORLUK = { 1: D('Kolay', 'Easy'), 2: D('Orta', 'Medium'), 3: D('Zor', 'Hard') };
  const kucult = (s) => s.toLocaleLowerCase(window.Dil.kod);
  const kap = document.getElementById('sorular');
  const listeEl = document.getElementById('konu-listesi');
  const zorlukEl = document.getElementById('zorluk');
  const aramaEl = document.getElementById('arama');

  let cozulen = new Set();
  try { cozulen = new Set(JSON.parse(localStorage.getItem(ANAHTAR) || '[]')); } catch (e) { /* yok say */ }
  let seciliZorluk = 0;

  /** Kısa eleman oluşturucu; metin her zaman textContent ile yazılır */
  function el(ad, sinif, metin) {
    const e = document.createElement(ad);
    if (sinif) e.className = sinif;
    if (metin !== undefined) e.textContent = metin;
    return e;
  }

  function acilir(baslik, ...icerik) {
    const d = el('details');
    d.append(el('summary', '', baslik), ...icerik);
    return d;
  }

  // Kimlik, sorunun dosyadaki sırasından gelir; ekranda sorular zorluğa göre dizilir
  KONULAR.forEach((konu) => {
    konu.sorular.forEach((soru, i) => { soru.kimlik = `${konu.id}-${i + 1}`; });
    konu.sorular.sort((a, b) => a.zorluk - b.zorluk);
  });

  function soruEl(konu, soru) {
    const kimlik = soru.kimlik;
    const d = el('details', 'soru');
    d.id = kimlik;
    d.dataset.zorluk = soru.zorluk;
    d.dataset.ara = kucult([konu.ad, soru.ad, soru.tip, soru.soru].join(' '));

    const ozet = el('summary');
    ozet.append(el('span', `zorluk z${soru.zorluk}`, ZORLUK[soru.zorluk]), el('strong', '', soru.ad), el('span', 'tip', soru.tip));

    const govde = el('div', 'soru-govde');
    const cozum = [el('pre', '', soru.kod)];
    if (konu.on) cozum.push(acilir(D('Yardımcı kod', 'Helper code'), el('pre', '', konu.on)));
    cozum.push(el('p', 'karmasiklik', `${D('Süre', 'Time')}: ${soru.sure} · ${D('Ek bellek', 'Extra space')}: ${soru.bellek}`));

    const etiket = el('label');
    const kutu = el('input');
    kutu.type = 'checkbox';
    kutu.checked = cozulen.has(kimlik);
    d.classList.toggle('cozuldu', kutu.checked);
    kutu.addEventListener('change', () => {
      if (kutu.checked) cozulen.add(kimlik); else cozulen.delete(kimlik);
      d.classList.toggle('cozuldu', kutu.checked);
      try { localStorage.setItem(ANAHTAR, JSON.stringify([...cozulen])); } catch (e) { /* yok say */ }
      ilerleme();
    });
    etiket.append(kutu, D('Çözdüm', 'Solved'));

    govde.append(
      el('p', '', soru.soru),
      el('pre', '', soru.ornek.map(([cagri, sonuc]) => `>>> ${cagri}\n${sonuc}`).join('\n')),
      acilir(D('İpucu', 'Hint'), el('p', '', soru.ipucu)),
      acilir(D('Çözüm', 'Solution'), ...cozum),
      etiket,
    );
    d.append(ozet, govde);
    return d;
  }

  KONULAR.forEach((konu) => {
    const bolum = el('section', 'alistirma-konu');
    bolum.id = konu.id;
    const baslik = el('header');
    baslik.append(el('h2', '', konu.ad));
    if (konu.gorsel) {
      const a = el('a', '', D('Görselleştirmeyi aç', 'Open the visualizer'));
      a.href = konu.gorsel + (konu.gorsel.includes('?') ? '&' : '?') + 'lang=' + window.Dil.kod;
      baslik.append(a);
    }
    bolum.append(baslik, ...konu.sorular.map((soru) => soruEl(konu, soru)));
    kap.append(bolum);

    const a = el('a', '', konu.ad);
    a.href = '#' + konu.id;
    a.append(el('span'));
    listeEl.append(a);
  });

  [D('Tümü', 'All'), ZORLUK[1], ZORLUK[2], ZORLUK[3]].forEach((ad, z) => {
    const b = el('button', z === 0 ? 'secili' : '', ad);
    b.type = 'button';
    b.setAttribute('aria-pressed', String(z === 0));
    b.addEventListener('click', () => {
      seciliZorluk = z;
      [...zorlukEl.children].forEach((x) => {
        x.classList.toggle('secili', x === b);
        x.setAttribute('aria-pressed', String(x === b));
      });
      suz();
    });
    zorlukEl.append(b);
  });

  function ilerleme() {
    let toplam = 0, biten = 0;
    KONULAR.forEach((konu, i) => {
      const n = konu.sorular.filter((s) => cozulen.has(s.kimlik)).length;
      toplam += konu.sorular.length;
      biten += n;
      const a = listeEl.children[i];
      a.querySelector('span').textContent = `${n}/${konu.sorular.length}`;
      a.classList.toggle('tamam', n === konu.sorular.length);
    });
    document.getElementById('ilerleme').textContent = D(`${toplam} sorudan ${biten} tanesi çözüldü`, `${biten} of ${toplam} solved`);
  }

  function suz() {
    const q = kucult(aramaEl.value.trim());
    let gorunen = 0;
    KONULAR.forEach((konu, i) => {
      const bolum = kap.children[i];
      let n = 0;
      bolum.querySelectorAll('.soru').forEach((d) => {
        const uygun = (!seciliZorluk || +d.dataset.zorluk === seciliZorluk) && (!q || d.dataset.ara.includes(q));
        d.hidden = !uygun;
        if (uygun) n++;
      });
      bolum.hidden = n === 0;
      listeEl.children[i].hidden = n === 0;
      gorunen += n;
    });
    document.getElementById('sonuc-yok').hidden = gorunen > 0;
  }

  aramaEl.addEventListener('input', suz);
  ilerleme();

  // #graf bir konuya, #graf-3 doğrudan bir soruya gider
  function hedefeGit() {
    const hedef = document.getElementById(location.hash.slice(1));
    if (!hedef || !kap.contains(hedef)) return;
    if (hedef.tagName === 'DETAILS') hedef.open = true;
    hedef.scrollIntoView();
  }
  window.addEventListener('hashchange', hedefeGit);
  hedefeGit();
})();
