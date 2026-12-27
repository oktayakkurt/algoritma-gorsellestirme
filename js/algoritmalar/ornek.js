/* =========================================================
   ŞABLON – Kendi algoritmanızı böyle yazın
   ---------------------------------------------------------
   Bu dosyayı kopyalayın (ör. js/algoritmalar/benim.js) ve
   calistir() içini kendi kodunuzla değiştirin.

   Kural: Algoritmanız normal şekilde çalışır; ekranda göstermek
   istediğiniz HER anda kay(...) çağırırsınız. Hepsi bu.
   ========================================================= */
(function () {
  'use strict';
  const { Kaydedici } = window.Motor;

  const enBuyuk = {
    ad: 'En Büyük Elemanı Bulma',
    ing: 'Find Maximum',
    aciklama: 'Diziyi bir kez gezerek (single pass) şimdiye kadar görülen en büyük değeri tutar.',
    karmasiklik: { ortalama: 'O(n)', bellek: 'O(1)' },

    // Sağ panelde görünecek sözde kod (pseudocode). Satır numaraları 0'dan başlar.
    kod: [
      'enBüyük = A[0]',                       // satır 0
      'her i = 1 … n-1 için:',                // satır 1
      '  eğer A[i] > enBüyük ise:',           // satır 2
      '    enBüyük = A[i]',                   // satır 3
      'enBüyük döndür',                       // satır 4
    ],

    calistir(girdi) {
      const k = new Kaydedici();

      // "durum": çizim fonksiyonunun ihtiyaç duyduğu her şey.
      // Motor.ciz.cubuklar şu alanları anlar: dizi, renk, sirali, aralik
      const durum = { dizi: girdi.slice(), renk: {} };
      const A = durum.dizi;

      // kay(satır, açıklama, renkler) → bir adım (fotoğraf) kaydeder
      const kay = (satir, aciklama, renk) => {
        durum.renk = renk || {};
        k.kaydet(durum, satir, aciklama);
      };

      let enb = 0; // en büyüğün konumu
      kay(0, `Başlangıçta en büyük = A[0] = ${A[0]}.`, { 0: 'pivot' });

      for (let i = 1; i < A.length; i++) {
        kay(2, `A[${i}] = ${A[i]} > ${A[enb]} mi?`, { [enb]: 'pivot', [i]: 'karsilastir' });
        if (A[i] > A[enb]) {
          enb = i;
          kay(3, `Evet! Yeni en büyük: ${A[enb]}.`, { [enb]: 'pivot' });
        }
      }

      kay(4, `Sonuç: en büyük değer ${A[enb]} (konum ${enb}).`, { [enb]: 'sirali' });
      return k.adimlar; // Oynatıcı bu listeyi oynatır
    },
  };

  // Algoritmanızı bir isim altında kaydedin
  window.Algoritmalar.ornek = { enBuyuk };
})();
