/* Sıralama sayfasının arayüz bağlantıları */
(function () {
  'use strict';
  const { Oynatici, ciz, yardim, D } = window.Motor;
  const algoritmalar = window.Algoritmalar.siralama;

  const sahne = document.getElementById('sahne');
  const girdiEl = document.getElementById('girdi');
  const mesajEl = document.getElementById('mesaj');
  const secimEl = document.getElementById('algoritma-secimi');
  const baslikEl = document.getElementById('algoritma-basligi');
  const aciklamaEl = document.getElementById('algoritma-aciklama');

  const oynatici = new Oynatici({ ciz: (durum) => ciz.cubuklar(sahne, durum) });

  // URL'de ?algo=hizli varsa onu seç
  const urlAlgo = new URLSearchParams(location.search).get('algo');
  let secili = algoritmalar[urlAlgo] ? urlAlgo : 'kabarcik';

  Object.entries(algoritmalar).forEach(([anahtar, algo]) => {
    const etiket = document.createElement('label');
    etiket.className = 'secenek';
    etiket.innerHTML = '<input type="radio" name="algo"><span><strong></strong><small></small></span>';
    const radyo = etiket.querySelector('input');
    radyo.value = anahtar;
    radyo.checked = anahtar === secili;
    etiket.querySelector('strong').textContent = algo.ad;
    etiket.querySelector('small').textContent = [algo.ing, algo.karmasiklik.ortalama].filter(Boolean).join(' · ');
    radyo.addEventListener('change', () => { secili = anahtar; algoritmaBilgisi(); calistir(); });
    secimEl.appendChild(etiket);
  });

  function algoritmaBilgisi() {
    const a = algoritmalar[secili];
    baslikEl.textContent = (a.ing ? `${a.ad} (${a.ing})` : a.ad);
    aciklamaEl.innerHTML = '';
    const p = document.createElement('p');
    p.textContent = a.aciklama;
    aciklamaEl.appendChild(p);
    aciklamaEl.insertAdjacentHTML('beforeend', yardim.karmasiklikTablosu(a.karmasiklik));
  }

  function calistir() {
    let dizi;
    try {
      dizi = yardim.sayiListesi(girdiEl.value, { min: 1, max: 99, enAz: 2, enFazla: 20 });
    } catch (hata) {
      yardim.mesaj(mesajEl, hata.message);
      return;
    }
    yardim.mesaj(mesajEl, '');
    const algo = algoritmalar[secili];
    oynatici.yukle(algo.calistir(dizi), algo.kod);
  }

  function rastgeleGirdi() {
    girdiEl.value = yardim.rastgeleDizi(yardim.rastgele(8, 12), 5, 99).join(', ');
  }

  document.getElementById('calistir').addEventListener('click', calistir);
  document.getElementById('rastgele').addEventListener('click', () => { rastgeleGirdi(); calistir(); });
  girdiEl.addEventListener('keydown', (e) => { if (e.key === 'Enter') calistir(); });

  // İlk açılış
  rastgeleGirdi();
  algoritmaBilgisi();
  // Adımları hazırla ama otomatik oynatma; kullanıcı Boşluk / ▶ ile başlatsın
  const dizi = yardim.sayiListesi(girdiEl.value, { enFazla: 20 });
  oynatici.yukle(algoritmalar[secili].calistir(dizi), algoritmalar[secili].kod, { otomatik: false });
})();
