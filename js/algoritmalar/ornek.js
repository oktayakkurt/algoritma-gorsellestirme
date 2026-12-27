/* =========================================================
   ŞABLON – Kendi algoritmanızı böyle yazın
   ---------------------------------------------------------
   Bu dosyayı kopyalayın (ör. js/algoritmalar/benim.js) ve
   calistir() içini kendi kodunuzla değiştirin.

   Kural: Algoritmanız normal şekilde çalışır; ekranda göstermek
   istediğiniz HER anda kay(...) çağırırsınız. Hepsi bu.

   İki dil: metinleri D('Türkçe', 'English') ile yazın. Sitede
   "English" seçilince ikinci metin görünür. İngilizce yazmak
   istemezseniz sadece Türkçe metni verin: D('Türkçe').
   ========================================================= */
(function () {
  'use strict';
  const { Kaydedici, D } = window.Motor;

  const enBuyuk = {
    ad: D('En Büyük Elemanı Bulma', 'Find the Maximum'),
    ing: D('Find Maximum', ''),
    aciklama: D(
      'Diziyi bir kez gezerek (single pass) şimdiye kadar görülen en büyük değeri tutar.',
      'Walks through the array once, keeping track of the largest value seen so far.'),
    karmasiklik: { ortalama: 'O(n)', bellek: 'O(1)' },

    // Sağ panelde görünecek sözde kod (pseudocode). Satır numaraları 0'dan başlar.
    kod: D([
      'enBüyük = A[0]',                       // satır 0
      'her i = 1 … n-1 için:',                // satır 1
      '  eğer A[i] > enBüyük ise:',           // satır 2
      '    enBüyük = A[i]',                   // satır 3
      'enBüyük döndür',                       // satır 4
    ], [
      'max = A[0]',
      'for i = 1 … n-1:',
      '  if A[i] > max:',
      '    max = A[i]',
      'return max',
    ]),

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
      kay(0, D(`Başlangıçta en büyük = A[0] = ${A[0]}.`, `Start with max = A[0] = ${A[0]}.`), { 0: 'pivot' });

      for (let i = 1; i < A.length; i++) {
        kay(2, D(`A[${i}] = ${A[i]} > ${A[enb]} mi?`, `Is A[${i}] = ${A[i]} > ${A[enb]}?`), { [enb]: 'pivot', [i]: 'karsilastir' });
        if (A[i] > A[enb]) {
          enb = i;
          kay(3, D(`Evet! Yeni en büyük: ${A[enb]}.`, `Yes! New maximum: ${A[enb]}.`), { [enb]: 'pivot' });
        }
      }

      kay(4, D(`Sonuç: en büyük değer ${A[enb]} (konum ${enb}).`, `Result: the maximum is ${A[enb]} (index ${enb}).`), { [enb]: 'sirali' });
      return k.adimlar; // Oynatıcı bu listeyi oynatır
    },
  };

  // Algoritmanızı bir isim altında kaydedin
  window.Algoritmalar.ornek = { enBuyuk };
})();
