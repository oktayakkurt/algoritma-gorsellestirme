/* İkili Arama Ağacı sayfasının arayüz bağlantıları */
(function () {
  'use strict';
  const { Oynatici, yardim, kacis, D } = window.Motor;
  const B = window.Algoritmalar.bst;
  const EN_FAZLA = 20;

  const sahne = document.getElementById('sahne');
  const degerEl = document.getElementById('deger');
  const girdiEl = document.getElementById('girdi');
  const mesajEl = document.getElementById('mesaj');
  const bilgiEl = document.getElementById('agac-bilgi');

  let agac = null;

  /* ---------- Çizim: in-order sırası x, derinlik y ---------- */
  function ciz(d) {
    const konumlar = new Map();
    let x = 0;
    let derinlikMax = 0;
    (function yerlestir(n, derinlik) {
      if (!n) return;
      yerlestir(n.sol, derinlik + 1);
      konumlar.set(n, { x: x++, y: derinlik });
      derinlikMax = Math.max(derinlikMax, derinlik);
      yerlestir(n.sag, derinlik + 1);
    })(d.kok, 0);

    const ARA_X = 52, ARA_Y = 72, KENAR = 34, R = 21;
    const genislik = Math.max(1, x) * ARA_X + KENAR;
    const yukseklik = (derinlikMax + 1) * ARA_Y + KENAR;
    const px = (p) => KENAR / 2 + p.x * ARA_X + ARA_X / 2;
    const py = (p) => KENAR / 2 + p.y * ARA_Y + ARA_Y / 2 - 8;

    let kenarlar = '';
    let dugumler = '';
    konumlar.forEach((p, n) => {
      [n.sol, n.sag].forEach((c) => {
        if (!c) return;
        const q = konumlar.get(c);
        kenarlar += `<line class="kenar" x1="${px(p)}" y1="${py(p)}" x2="${px(q)}" y2="${py(q)}"/>`;
      });
      const renk = (d.renk && d.renk[n.d]) || '';
      dugumler += `<g class="dugum ${renk}"><circle cx="${px(p)}" cy="${py(p)}" r="${R}"/>
        <text x="${px(p)}" y="${py(p)}">${kacis(n.d)}</text></g>`;
    });

    const cikti = d.cikti && d.cikti.length
      ? `<span>${D('Çıktı (output):', 'Output:')}</span>` + d.cikti.map((v) => `<span class="cip">${kacis(v)}</span>`).join('')
      : `<span>${D('Dolaşma (traversal) çıktısı burada görünecek.', 'Traversal output will appear here.')}</span>`;

    sahne.innerHTML = `<div class="agac-sahne">
      <div class="svg-kap">${d.kok
        ? `<svg class="svg-sahne" viewBox="0 0 ${genislik} ${yukseklik}" preserveAspectRatio="xMidYMin meet">${kenarlar}${dugumler}</svg>`
        : `<div class="bos-sahne-notu">${D('Ağaç boş. Bir değer ekleyin.', 'The tree is empty. Insert a value.')}</div>`}</div>
      <div class="cikti-seridi yapi-seridi">${cikti}</div>
    </div>`;
  }

  const oynatici = new Oynatici({ ciz });

  function agacBilgisi() {
    const n = B.boyut(agac);
    const h = B.yukseklik(agac);
    bilgiEl.innerHTML = `
      <tr><td>${D('Düğüm sayısı (size)', 'Number of nodes')}</td><td>${n}</td></tr>
      <tr><td>${D('Yükseklik (height)', 'Height')}</td><td>${h}</td></tr>
      <tr><td>${D('En iyi yükseklik', 'Best possible height')} ⌈log₂(n+1)⌉</td><td>${n ? Math.ceil(Math.log2(n + 1)) : 0}</td></tr>`;
  }

  function sonucuYukle(sonuc) {
    agac = sonuc.kok;
    oynatici.yukle(sonuc.adimlar, sonuc.kod);
    agacBilgisi();
  }

  function degerOku() {
    try {
      const v = yardim.sayi(degerEl.value, { min: 1, max: 99 });
      yardim.mesaj(mesajEl, '');
      return v;
    } catch (hata) {
      yardim.mesaj(mesajEl, hata.message);
      return null;
    }
  }

  document.querySelectorAll('[data-islem]').forEach((b) => b.addEventListener('click', () => {
    const v = degerOku();
    if (v === null) return;
    const islem = b.dataset.islem;
    if (islem === 'ekle' && B.boyut(agac) >= EN_FAZLA) {
      yardim.mesaj(mesajEl, D(`En fazla ${EN_FAZLA} düğüm ekleyebilirsiniz.`, `You can add at most ${EN_FAZLA} nodes.`));
      return;
    }
    sonucuYukle(B[islem](agac, v));
    if (islem === 'ekle') degerEl.value = yardim.rastgele(1, 99);
  }));

  document.querySelectorAll('[data-dolas]').forEach((b) => b.addEventListener('click', () => {
    yardim.mesaj(mesajEl, '');
    sonucuYukle(B.dolas(agac, b.dataset.dolas));
  }));

  function olustur() {
    try {
      const degerler = girdiEl.value.trim() === '' ? [] :
        yardim.sayiListesi(girdiEl.value, { min: 1, max: 99, enAz: 0, enFazla: EN_FAZLA });
      agac = B.olustur(degerler);
    } catch (hata) {
      yardim.mesaj(mesajEl, hata.message);
      return;
    }
    yardim.mesaj(mesajEl, '');
    oynatici.goster({ kok: agac, renk: {}, cikti: [] }, D('Ağaç oluşturuldu. Bir işlem seçin.', 'Tree built. Choose an operation.'));
    agacBilgisi();
  }

  function rastgeleGirdi() {
    girdiEl.value = yardim.rastgeleFarkli(yardim.rastgele(7, 11), 1, 99).join(', ');
  }

  document.getElementById('olustur').addEventListener('click', olustur);
  document.getElementById('rastgele').addEventListener('click', () => { rastgeleGirdi(); olustur(); });
  document.getElementById('temizle').addEventListener('click', () => { girdiEl.value = ''; olustur(); });
  degerEl.addEventListener('keydown', (e) => { if (e.key === 'Enter') document.querySelector('[data-islem="ekle"]').click(); });

  girdiEl.value = '50, 30, 70, 20, 45, 60, 85, 35';
  olustur();
})();
