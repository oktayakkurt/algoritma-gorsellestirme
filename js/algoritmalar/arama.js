/* =========================================================
   Arama algoritmaları
   Durum biçimi: { dizi, renk:{i:sınıf}, etiket:{i:metin}, aralik:[sol,sag]|null }
   ========================================================= */
(function () {
  'use strict';
  const { Kaydedici } = window.Motor;

  /** Aynı konuma düşen etiketleri birleştirir: {D:0, Y:0} → {0:'D Y'} */
  function etiketler(isaretler) {
    const e = {};
    Object.entries(isaretler).forEach(([ad, i]) => {
      if (i === null || i === undefined || i < 0) return;
      e[i] = e[i] ? e[i] + ' · ' + ad : ad;
    });
    return e;
  }

  const dogrusal = {
    ad: 'Doğrusal Arama',
    ing: 'Linear Search',
    aciklama: 'Diziyi baştan sona tek tek gezer (sequential) ve her elemanı aranan değerle karşılaştırır. Dizinin sıralı olması gerekmez.',
    karmasiklik: { enIyi: 'O(1)', ortalama: 'O(n)', enKotu: 'O(n)', bellek: 'O(1)' },
    siraliGerekir: false,
    kod: [
      'her i = 0 … n-1 için:',
      '  eğer A[i] == hedef ise: i döndür',
      'bulunamadı: -1 döndür',
    ],
    calistir(girdi, hedef) {
      const k = new Kaydedici();
      const d = { dizi: girdi.slice(), renk: {}, etiket: {}, aralik: null };
      const A = d.dizi;
      const kay = (s, a) => k.kaydet(d, s, a);

      kay(-1, `${hedef} aranıyor.`);
      for (let i = 0; i < A.length; i++) {
        d.renk = { [i]: 'karsilastir' };
        d.etiket = { [i]: 'i' };
        d.aralik = [i, A.length - 1];
        kay(1, `A[${i}] = ${A[i]}. Hedef ${hedef} ile aynı mı?`);
        if (A[i] === hedef) {
          d.renk = { [i]: 'bulundu' };
          d.aralik = null;
          kay(1, `Bulundu! ${hedef}, ${i}. konumda. (${i + 1} karşılaştırma)`);
          return k.adimlar;
        }
      }
      d.renk = {}; d.etiket = {}; d.aralik = [A.length, A.length];
      kay(2, `${hedef} dizide yok. (${A.length} karşılaştırma yapıldı)`);
      return k.adimlar;
    },
  };

  const ikili = {
    ad: 'İkili Arama',
    ing: 'Binary Search',
    aciklama: 'Yalnızca SIRALI (sorted) dizilerde çalışır. Her adımda ortadaki elemana bakar; hedef daha küçükse sağ yarıyı, büyükse sol yarıyı tamamen eler. Arama alanı (search space) her adımda yarıya iner.',
    karmasiklik: { enIyi: 'O(1)', ortalama: 'O(log n)', enKotu: 'O(log n)', bellek: 'O(1)' },
    siraliGerekir: true,
    kod: [
      'düşük = 0;  yüksek = n-1',
      'düşük ≤ yüksek olduğu sürece:',
      '  orta = ⌊(düşük + yüksek) / 2⌋',
      '  eğer A[orta] == hedef ise: orta döndür',
      '  eğer A[orta] < hedef ise: düşük = orta + 1',
      '  değilse: yüksek = orta - 1',
      'bulunamadı: -1 döndür',
    ],
    calistir(girdi, hedef) {
      const k = new Kaydedici();
      const d = { dizi: girdi.slice().sort((a, b) => a - b), renk: {}, etiket: {}, aralik: null };
      const A = d.dizi;
      const kay = (s, a) => k.kaydet(d, s, a);
      let lo = 0, hi = A.length - 1, adim = 0;

      d.aralik = [lo, hi];
      d.etiket = etiketler({ D: lo, Y: hi });
      kay(0, `${hedef} aranıyor. Arama alanı tüm dizi: [${lo}..${hi}].`);
      while (lo <= hi) {
        adim++;
        const orta = Math.floor((lo + hi) / 2);
        d.renk = { [orta]: 'karsilastir' };
        d.etiket = etiketler({ D: lo, O: orta, Y: hi });
        kay(2, `orta = ⌊(${lo} + ${hi}) / 2⌋ = ${orta}. A[${orta}] = ${A[orta]}.`);
        if (A[orta] === hedef) {
          d.renk = { [orta]: 'bulundu' };
          d.aralik = null;
          kay(3, `Bulundu! ${hedef}, ${orta}. konumda. (${adim} adımda)`);
          return k.adimlar;
        }
        if (A[orta] < hedef) {
          kay(4, `${A[orta]} < ${hedef}: hedef sağ tarafta olmalı, sol yarı eleniyor.`);
          lo = orta + 1;
        } else {
          kay(5, `${A[orta]} > ${hedef}: hedef sol tarafta olmalı, sağ yarı eleniyor.`);
          hi = orta - 1;
        }
        d.renk = {};
        d.aralik = [lo, hi];
        d.etiket = etiketler({ D: lo, Y: hi });
        if (lo <= hi) kay(1, `Yeni arama alanı: [${lo}..${hi}].`);
      }
      d.etiket = {};
      kay(6, `düşük > yüksek oldu; ${hedef} dizide yok. (${adim} adım)`);
      return k.adimlar;
    },
  };

  window.Algoritmalar.arama = { dogrusal, ikili };
})();
