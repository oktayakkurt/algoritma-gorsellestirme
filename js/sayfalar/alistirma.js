/* Alıştırmalar sayfasının arayüz bağlantıları
   - Aynı anda tek konu gösterilir; konu adresteki #konu ile seçilir (#graf-3 doğrudan soruyu açar).
   - Arama kutusu doluyken tüm konulardaki eşleşen sorular listelenir. */
(function () {
  'use strict';
  const D = window.D;
  const ANAHTAR = 'vy-alistirma';
  const SON_KONU = 'vy-alistirma-konu';
  const ZORLUK = { 1: D('Kolay', 'Easy'), 2: D('Orta', 'Medium'), 3: D('Zor', 'Hard') };
  const kucult = (s) => s.toLocaleLowerCase(window.Dil.kod);

  // Konular yan menüde bu gruplarla ve bu sırayla görünür; listede olmayan konu "Diğer"e düşer
  const GRUPLAR = [
    [D('Temeller', 'Foundations'), ['matematik', 'ozyineleme', 'bit', 'dizi', 'metin', 'matris']],
    [D('Arama ve sıralama', 'Searching & sorting'), ['arama', 'siralama', 'ozetleme']],
    [D('Dizi teknikleri', 'Array techniques'), ['iki-isaretci', 'pencere', 'onek']],
    [D('Doğrusal yapılar', 'Linear structures'), ['bagli-liste', 'yigin', 'kuyruk', 'deque']],
    [D('Ağaçlar ve graflar', 'Trees & graphs'), ['agac', 'bst', 'heap', 'trie', 'segment', 'graf']],
    [D('Algoritma teknikleri', 'Algorithm design'), ['acgozlu', 'geri-izleme', 'dp']],
  ];

  const kap = document.getElementById('sorular');
  const listeEl = document.getElementById('konu-listesi');
  const secEl = document.getElementById('konu-sec');
  const aramaEl = document.getElementById('arama');

  let cozulen = new Set();
  try { cozulen = new Set(JSON.parse(localStorage.getItem(ANAHTAR) || '[]')); } catch (e) { /* yok say */ }
  let seciliZorluk = 0;

  // Kimlik, sorunun dosyadaki sırasından gelir; ekranda sorular zorluğa göre dizilir
  const tumu = window.ALISTIRMALAR;
  tumu.forEach((konu) => {
    konu.sorular.forEach((soru, i) => { soru.kimlik = `${konu.id}-${i + 1}`; });
    konu.sorular.sort((a, b) => a.zorluk - b.zorluk);
  });

  // Grupları gerçek konularla eşle, gezinme sırasını çıkar
  const kimlikle = new Map(tumu.map((k) => [k.id, k]));
  const gruplar = GRUPLAR.map(([ad, idler]) => ({ ad, konular: idler.map((id) => kimlikle.get(id)).filter(Boolean) }));
  const gruplu = new Set(gruplar.flatMap((g) => g.konular));
  const kalan = tumu.filter((k) => !gruplu.has(k));
  if (kalan.length) gruplar.push({ ad: D('Diğer', 'Other'), konular: kalan });
  gruplar.forEach((g) => g.konular.forEach((k) => { k.grup = g.ad; }));
  const KONULAR = gruplar.flatMap((g) => g.konular);

  /** Kısa eleman oluşturucu; metin her zaman textContent ile yazılır */
  function el(ad, sinif, metin) {
    const e = document.createElement(ad);
    if (sinif) e.className = sinif;
    if (metin !== undefined) e.textContent = metin;
    return e;
  }
  const kacCozuldu = (konu) => konu.sorular.filter((s) => cozulen.has(s.kimlik)).length;
  const gorselAdresi = (g) => g + (g.includes('?') ? '&' : '?') + 'lang=' + window.Dil.kod;

  function kaydet() {
    try { localStorage.setItem(ANAHTAR, JSON.stringify([...cozulen])); } catch (e) { /* yok say */ }
  }

  /* ---------- Tek soru ---------- */
  function soruEl(konu, soru, sira) {
    const d = el('details', 'soru');
    d.id = soru.kimlik;
    d.classList.toggle('cozuldu', cozulen.has(soru.kimlik));

    const ozet = el('summary');
    const ad = el('span', 'soru-ad');
    ad.append(el('strong', '', soru.ad), el('span', 'tip', soru.tip));
    const isaret = el('span', 'cozuldu-isaret', '✓');
    isaret.setAttribute('aria-label', D('çözüldü', 'solved'));
    ozet.append(el('span', 'soru-no', String(sira).padStart(2, '0')), ad,
      el('span', `zorluk z${soru.zorluk}`, ZORLUK[soru.zorluk]), isaret);

    const govde = el('div', 'soru-govde');
    govde.append(el('p', 'soru-metni', soru.soru));
    govde.append(el('div', 'blok-etiket', D('Örnek', 'Example')));
    govde.append(el('pre', 'ornek', soru.ornek.map(([cagri, sonuc]) => `>>> ${cagri}\n${sonuc}`).join('\n')));

    // İpucu / Çözüm panelleri, düğmeyle açılıp kapanır
    const ipucu = el('div', 'panel ipucu');
    ipucu.append(el('div', 'blok-etiket', D('İpucu', 'Hint')), el('p', '', soru.ipucu));
    const cozum = el('div', 'panel cozum');
    const kodUst = el('div', 'kod-ust');
    kodUst.append(el('span', 'blok-etiket', D('Python çözümü', 'Python solution')));
    const kopyala = el('button', 'kopyala', D('Kopyala', 'Copy'));
    kopyala.type = 'button';
    kopyala.addEventListener('click', () => {
      const metin = (konu.on ? konu.on + '\n\n\n' : '') + soru.kod;
      navigator.clipboard?.writeText(metin).then(() => {
        kopyala.textContent = D('Kopyalandı', 'Copied');
        setTimeout(() => { kopyala.textContent = D('Kopyala', 'Copy'); }, 1500);
      });
    });
    kodUst.append(kopyala);
    cozum.append(kodUst, el('pre', '', soru.kod));
    if (konu.on) {
      const y = el('details', 'yardimci');
      y.append(el('summary', '', D('Yardımcı kodu göster', 'Show helper code')), el('pre', '', konu.on));
      cozum.append(y);
    }
    const kar = el('p', 'karmasiklik');
    kar.append(el('span', '', `${D('Süre', 'Time')} ${soru.sure}`), el('span', '', `${D('Ek bellek', 'Extra space')} ${soru.bellek}`));
    cozum.append(kar);
    [ipucu, cozum].forEach((p) => { p.hidden = true; });

    function acKapa(dugme, panel, acik, kapali) {
      dugme.type = 'button';
      dugme.setAttribute('aria-expanded', 'false');
      dugme.addEventListener('click', () => {
        panel.hidden = !panel.hidden;
        dugme.setAttribute('aria-expanded', String(!panel.hidden));
        dugme.textContent = panel.hidden ? kapali : acik;
      });
    }
    const ipucuDugme = el('button', 'ikincil', D('İpucunu göster', 'Show hint'));
    acKapa(ipucuDugme, ipucu, D('İpucunu gizle', 'Hide hint'), D('İpucunu göster', 'Show hint'));
    const cozumDugme = el('button', 'ikincil', D('Çözümü göster', 'Show solution'));
    acKapa(cozumDugme, cozum, D('Çözümü gizle', 'Hide solution'), D('Çözümü göster', 'Show solution'));

    const cozdum = el('button', 'cozdum');
    cozdum.type = 'button';
    function cozdumYaz() {
      const c = cozulen.has(soru.kimlik);
      cozdum.setAttribute('aria-pressed', String(c));
      cozdum.textContent = c ? D('✓ Çözüldü', '✓ Solved') : D('Çözdüm olarak işaretle', 'Mark as solved');
      d.classList.toggle('cozuldu', c);
    }
    cozdum.addEventListener('click', () => {
      if (cozulen.has(soru.kimlik)) cozulen.delete(soru.kimlik); else cozulen.add(soru.kimlik);
      kaydet();
      cozdumYaz();
      ilerleme();
    });
    cozdumYaz();

    const eylem = el('div', 'soru-eylem');
    eylem.append(ipucuDugme, cozumDugme, el('span', 'bosluk'), cozdum);
    govde.append(eylem, ipucu, cozum);
    d.append(ozet, govde);
    return d;
  }

  /* ---------- Zorluk süzgeci ---------- */
  function zorlukSekmeleri(sorular, yeniden) {
    const kutu = el('div', 'sekmeler zorluk-sekme');
    kutu.setAttribute('role', 'group');
    kutu.setAttribute('aria-label', D('Zorluk', 'Difficulty'));
    [D('Tümü', 'All'), ZORLUK[1], ZORLUK[2], ZORLUK[3]].forEach((ad, z) => {
      const n = z ? sorular.filter((s) => s.zorluk === z).length : sorular.length;
      const b = el('button', z === seciliZorluk ? 'secili' : '', ad);
      b.append(el('span', 'sayi', String(n)));
      b.type = 'button';
      b.disabled = n === 0;
      b.setAttribute('aria-pressed', String(z === seciliZorluk));
      b.addEventListener('click', () => { seciliZorluk = z; yeniden(); });
      kutu.append(b);
    });
    return kutu;
  }
  const uygun = (s) => !seciliZorluk || s.zorluk === seciliZorluk;

  /* ---------- Konu görünümü ---------- */
  let aktif = null;

  function konuGoster(konu) {
    aktif = konu;
    try { localStorage.setItem(SON_KONU, konu.id); } catch (e) { /* yok say */ }
    kap.replaceChildren();
    const sira = KONULAR.indexOf(konu);

    const bas = el('header', 'konu-bas');
    bas.append(el('p', 'ust-etiket', `${konu.grup} · ${D('Konu', 'Topic')} ${sira + 1} / ${KONULAR.length}`));
    const baslikSatiri = el('div', 'konu-baslik-satiri');
    baslikSatiri.append(el('h2', '', konu.ad));
    if (konu.gorsel) {
      const a = el('a', 'dugme ikincil', D('Görselleştirmede izle', 'Watch it visualized'));
      a.href = gorselAdresi(konu.gorsel);
      baslikSatiri.append(a);
    }
    const ilr = el('div', 'konu-ilerleme');
    const cubuk = el('span', 'ilerleme-cubugu');
    cubuk.setAttribute('aria-hidden', 'true');
    cubuk.append(el('i'));
    ilr.append(cubuk, el('span', 'konu-ilerleme-metin'));
    bas.append(baslikSatiri, ilr, zorlukSekmeleri(konu.sorular, () => konuGoster(konu)));

    const liste = el('div', 'soru-listesi');
    konu.sorular.forEach((s, i) => { if (uygun(s)) liste.append(soruEl(konu, s, i + 1)); });

    // Önceki / sonraki konu
    const gecis = el('nav', 'konu-gecis');
    gecis.setAttribute('aria-label', D('Konular arası geçiş', 'Topic navigation'));
    [[KONULAR[sira - 1], D('Önceki konu', 'Previous topic'), 'onceki'], [KONULAR[sira + 1], D('Sonraki konu', 'Next topic'), 'sonraki']]
      .forEach(([k, etiket, sinif]) => {
        if (!k) { gecis.append(el('span')); return; }
        const a = el('a', sinif);
        a.href = '#' + k.id;
        a.append(el('small', '', etiket), el('strong', '', k.ad));
        gecis.append(a);
      });

    kap.append(bas, liste, gecis);
    menuIsaretle();
    ilerleme();
  }

  /* ---------- Arama sonuçları ---------- */
  function aramaGoster(q) {
    kap.replaceChildren();
    const eslesen = KONULAR.map((konu) => ({
      konu,
      sorular: konu.sorular.map((s, i) => ({ s, no: i + 1 }))
        .filter(({ s }) => kucult([konu.ad, s.ad, s.tip, s.soru].join(' ')).includes(q)),
    }));
    const hepsi = eslesen.flatMap((e) => e.sorular.map((x) => x.s));
    const gorunen = hepsi.filter(uygun).length;

    const bas = el('header', 'konu-bas');
    bas.append(el('p', 'ust-etiket', D('Arama', 'Search')));
    bas.append(el('h2', '', D(`${gorunen} soru bulundu`, `${gorunen} ${gorunen === 1 ? 'problem' : 'problems'} found`)));
    bas.append(zorlukSekmeleri(hepsi, () => aramaGoster(q)));
    kap.append(bas);

    eslesen.forEach(({ konu, sorular }) => {
      const g = sorular.filter(({ s }) => uygun(s));
      if (!g.length) return;
      const b = el('section', 'arama-grubu');
      const h = el('h3');
      const a = el('a', '', konu.ad);
      a.href = '#' + konu.id;
      a.addEventListener('click', () => { aramaEl.value = ''; });
      h.append(a);
      b.append(h, ...g.map(({ s, no }) => soruEl(konu, s, no)));
      kap.append(b);
    });
    if (!gorunen) kap.append(el('p', 'sonuc-yok', D('Aramanızla eşleşen soru yok. Başka bir sözcük deneyin.', 'No problems match your search. Try another word.')));
    menuIsaretle();
  }

  /* ---------- Yan menü ---------- */
  gruplar.forEach((g) => {
    const blok = el('div', 'konu-grubu');
    blok.append(el('p', 'grup-ad', g.ad));
    const og = el('optgroup');
    og.label = g.ad;
    g.konular.forEach((konu) => {
      const a = el('a', '', konu.ad);
      a.href = '#' + konu.id;
      a.dataset.konu = konu.id;
      a.addEventListener('click', () => { aramaEl.value = ''; });
      a.append(el('span', 'sayac'));
      blok.append(a);
      const o = el('option', '', konu.ad);
      o.value = konu.id;
      og.append(o);
    });
    listeEl.append(blok);
    secEl.append(og);
  });
  secEl.addEventListener('change', () => { aramaEl.value = ''; location.hash = secEl.value; });

  function menuIsaretle() {
    const aramada = aramaEl.value.trim() !== '';
    listeEl.querySelectorAll('a').forEach((a) => {
      const secili = !aramada && aktif && a.dataset.konu === aktif.id;
      a.classList.toggle('secili', secili);
      if (secili) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    if (aktif) secEl.value = aktif.id;
  }

  function ilerleme() {
    let toplam = 0, biten = 0;
    KONULAR.forEach((konu) => {
      const n = kacCozuldu(konu);
      toplam += konu.sorular.length;
      biten += n;
      const a = listeEl.querySelector(`a[data-konu="${konu.id}"]`);
      a.querySelector('.sayac').textContent = n === konu.sorular.length ? '✓' : `${n}/${konu.sorular.length}`;
      a.classList.toggle('tamam', n === konu.sorular.length);
    });
    document.getElementById('ilerleme').textContent = D(`${toplam} sorudan ${biten} tanesini çözdünüz`, `You have solved ${biten} of ${toplam}`);
    document.getElementById('genel-cubuk').style.width = (100 * biten / toplam) + '%';
    if (aktif && kap.querySelector('.konu-ilerleme')) {
      const n = kacCozuldu(aktif);
      kap.querySelector('.konu-ilerleme i').style.width = (100 * n / aktif.sorular.length) + '%';
      kap.querySelector('.konu-ilerleme-metin').textContent = D(`${aktif.sorular.length} sorudan ${n} tanesi çözüldü`, `${n} of ${aktif.sorular.length} solved`);
    }
  }

  /* ---------- Adres (#konu, #konu-3) ---------- */
  function hedefeGit(kaydir) {
    const h = decodeURIComponent(location.hash.slice(1));
    let konu = kimlikle.get(h);
    let soruKimlik = null;
    if (!konu) {
      const m = h.match(/^(.+)-(\d+)$/);
      if (m && kimlikle.has(m[1])) { konu = kimlikle.get(m[1]); soruKimlik = h; }
    }
    if (!konu) {
      let son = null;
      try { son = localStorage.getItem(SON_KONU); } catch (e) { /* yok say */ }
      konu = kimlikle.get(son) || KONULAR[0];
    }
    if (soruKimlik) seciliZorluk = 0;
    konuGoster(konu);
    const soru = soruKimlik && document.getElementById(soruKimlik);
    if (soru) { soru.open = true; soru.scrollIntoView({ block: 'start' }); }
    else if (kaydir) document.querySelector('.alistirma-duzen').scrollIntoView({ block: 'start' });
  }
  window.addEventListener('hashchange', () => { aramaEl.value = ''; seciliZorluk = 0; hedefeGit(true); });

  aramaEl.addEventListener('input', () => {
    const q = kucult(aramaEl.value.trim());
    if (q) aramaGoster(q); else konuGoster(aktif);
  });
  aramaEl.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { aramaEl.value = ''; konuGoster(aktif); }
  });

  hedefeGit(false);
})();
