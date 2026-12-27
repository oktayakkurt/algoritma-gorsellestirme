/* Arama sayfasının arayüz bağlantıları */
(function () {
  'use strict';
  const { Oynatici, ciz, yardim, D } = window.Motor;
  const algoritmalar = window.Algoritmalar.arama;

  const sahne = document.getElementById('sahne');
  const girdiEl = document.getElementById('girdi');
  const hedefEl = document.getElementById('hedef');
  const mesajEl = document.getElementById('mesaj');
  const secimEl = document.getElementById('algoritma-secimi');
  const baslikEl = document.getElementById('algoritma-basligi');
  const aciklamaEl = document.getElementById('algoritma-aciklama');

  const oynatici = new Oynatici({ ciz: (durum) => ciz.kutular(sahne, durum) });
  const urlAlgo = new URLSearchParams(location.search).get('algo');
  let secili = algoritmalar[urlAlgo] ? urlAlgo : 'ikili';

  Object.entries(algoritmalar).forEach(([anahtar, algo]) => {
    const etiket = document.createElement('label');
    etiket.className = 'secenek';
    etiket.innerHTML = '<input type="radio" name="algo"><span><strong></strong><small></small></span>';
    const radyo = etiket.querySelector('input');
    radyo.value = anahtar;
    radyo.checked = anahtar === secili;
    etiket.querySelector('strong').textContent = algo.ad;
    etiket.querySelector('small').textContent = [algo.ing, algo.karmasiklik.ortalama].filter(Boolean).join(' · ');
    radyo.addEventListener('change', () => { secili = anahtar; bilgi(); calistir(); });
    secimEl.appendChild(etiket);
  });

  function bilgi() {
    const a = algoritmalar[secili];
    baslikEl.textContent = (a.ing ? `${a.ad} (${a.ing})` : a.ad);
    aciklamaEl.innerHTML = '';
    const p = document.createElement('p');
    p.textContent = a.aciklama + (a.siraliGerekir ? D(' Girdiğiniz dizi otomatik olarak sıralanır.', ' The array you enter is sorted automatically.') : '');
    aciklamaEl.appendChild(p);
    aciklamaEl.insertAdjacentHTML('beforeend', yardim.karmasiklikTablosu(a.karmasiklik));
  }

  function calistir(otomatik) {
    let dizi, hedef;
    try {
      dizi = yardim.sayiListesi(girdiEl.value, { min: 0, max: 99, enAz: 1, enFazla: 16 });
      hedef = yardim.sayi(hedefEl.value, { min: 0, max: 99 });
    } catch (hata) {
      yardim.mesaj(mesajEl, hata.message);
      return;
    }
    yardim.mesaj(mesajEl, '');
    const algo = algoritmalar[secili];
    oynatici.yukle(algo.calistir(dizi, hedef), algo.kod, { otomatik: otomatik !== false });
  }

  function rastgele() {
    const dizi = yardim.rastgeleFarkli(yardim.rastgele(10, 14), 1, 99).sort((a, b) => a - b);
    girdiEl.value = dizi.join(', ');
    // Çoğunlukla dizide olan, bazen olmayan bir hedef seç
    hedefEl.value = Math.random() < 0.75 ? dizi[yardim.rastgele(0, dizi.length - 1)] : yardim.rastgele(1, 99);
  }

  document.getElementById('calistir').addEventListener('click', () => calistir());
  document.getElementById('rastgele').addEventListener('click', () => { rastgele(); calistir(); });
  [girdiEl, hedefEl].forEach((el) => el.addEventListener('keydown', (e) => { if (e.key === 'Enter') calistir(); }));

  rastgele();
  bilgi();
  calistir(false);
})();
