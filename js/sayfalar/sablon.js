/* =========================================================
   ŞABLON – sayfa bağlantıları
   Algoritmayı arayüze bağlayan minimum kod budur.
   ========================================================= */
(function () {
  'use strict';
  const { Oynatici, ciz, yardim } = window.Motor;
  const algo = window.Algoritmalar.ornek.enBuyuk; // ← kendi algoritmanız

  const sahne = document.getElementById('sahne');
  const girdiEl = document.getElementById('girdi');
  const mesajEl = document.getElementById('mesaj');

  // 1) Oynatıcıyı bir çizim fonksiyonuyla oluşturun.
  //    Hazır çizimler: ciz.cubuklar (çubuk grafiği), ciz.kutular (dizi kutuları).
  //    İsterseniz kendi fonksiyonunuzu yazın: (durum) => { sahne.innerHTML = ... }
  const oynatici = new Oynatici({ ciz: (durum) => ciz.cubuklar(sahne, durum) });

  document.getElementById('baslik').textContent = (algo.ing ? `${algo.ad} (${algo.ing})` : algo.ad);
  document.getElementById('aciklama').innerHTML =
    `<p>${window.Motor.kacis(algo.aciklama)}</p>` + yardim.karmasiklikTablosu(algo.karmasiklik);

  // 2) Girdiyi okuyun, algoritmayı çalıştırın, adımları oynatıcıya verin.
  function calistir(otomatik) {
    let dizi;
    try {
      dizi = yardim.sayiListesi(girdiEl.value, { min: 1, max: 99, enAz: 1, enFazla: 20 });
    } catch (hata) {
      yardim.mesaj(mesajEl, hata.message);
      return;
    }
    yardim.mesaj(mesajEl, '');
    const adimlar = algo.calistir(dizi);
    oynatici.yukle(adimlar, algo.kod, { otomatik: otomatik !== false });
  }

  document.getElementById('calistir').addEventListener('click', () => calistir());
  document.getElementById('rastgele').addEventListener('click', () => {
    girdiEl.value = yardim.rastgeleDizi(8, 5, 99).join(', ');
    calistir();
  });

  calistir(false);
})();
