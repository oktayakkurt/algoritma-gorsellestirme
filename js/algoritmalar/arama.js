/* =========================================================
   Arama algoritmaları (Searching)
   Metinler iki dillidir: D('Türkçe', 'English')
   Durum biçimi: { dizi, renk:{i:sınıf}, etiket:{i:metin}, aralik:[sol,sag]|null }
   ========================================================= */
(function () {
  'use strict';
  const { Kaydedici, D } = window.Motor;

  // Dizi üstündeki etiketler: düşük / orta / yüksek  —  low / mid / high
  const E = { dusuk: D('D', 'L'), orta: D('O', 'M'), yuksek: D('Y', 'H') };

  /** Aynı konuma düşen etiketleri birleştirir: {D:0, Y:0} → {0:'D · Y'} */
  function etiketler(isaretler) {
    const e = {};
    Object.entries(isaretler).forEach(([ad, i]) => {
      if (i === null || i === undefined || i < 0) return;
      e[i] = e[i] ? e[i] + ' · ' + ad : ad;
    });
    return e;
  }

  const dogrusal = {
    ad: D('Doğrusal Arama', 'Linear Search'),
    ing: D('Linear Search', ''),
    aciklama: D(
      'Diziyi baştan sona tek tek gezer (sequential) ve her elemanı aranan değerle karşılaştırır. Dizinin sıralı olması gerekmez.',
      'Walks through the array from start to end and compares each element with the target. The array does not need to be sorted.'),
    karmasiklik: { enIyi: 'O(1)', ortalama: 'O(n)', enKotu: 'O(n)', bellek: 'O(1)' },
    siraliGerekir: false,
    kod: D([
      'her i = 0 … n-1 için:',
      '  eğer A[i] == hedef ise: i döndür',
      'bulunamadı: -1 döndür',
    ], [
      'for i = 0 … n-1:',
      '  if A[i] == target: return i',
      'not found: return -1',
    ]),
    calistir(girdi, hedef) {
      const k = new Kaydedici();
      const d = { dizi: girdi.slice(), renk: {}, etiket: {}, aralik: null };
      const A = d.dizi;
      const kay = (s, a) => k.kaydet(d, s, a);

      kay(-1, D(`${hedef} aranıyor.`, `Searching for ${hedef}.`));
      for (let i = 0; i < A.length; i++) {
        d.renk = { [i]: 'karsilastir' };
        d.etiket = { [i]: 'i' };
        d.aralik = [i, A.length - 1];
        kay(1, D(`A[${i}] = ${A[i]}. Hedef ${hedef} ile aynı mı?`, `A[${i}] = ${A[i]}. Is it equal to the target ${hedef}?`));
        if (A[i] === hedef) {
          d.renk = { [i]: 'bulundu' };
          d.aralik = null;
          kay(1, D(`Bulundu! ${hedef}, ${i}. konumda. (${i + 1} karşılaştırma)`,
            `Found! ${hedef} is at index ${i}. (${i + 1} comparisons)`));
          return k.adimlar;
        }
      }
      d.renk = {}; d.etiket = {}; d.aralik = [A.length, A.length];
      kay(2, D(`${hedef} dizide yok. (${A.length} karşılaştırma yapıldı)`,
        `${hedef} is not in the array. (${A.length} comparisons)`));
      return k.adimlar;
    },
  };

  const ikili = {
    ad: D('İkili Arama', 'Binary Search'),
    ing: D('Binary Search', ''),
    aciklama: D(
      'Yalnızca SIRALI (sorted) dizilerde çalışır. Her adımda ortadaki elemana bakar; hedef daha küçükse sağ yarıyı, büyükse sol yarıyı tamamen eler. Arama alanı (search space) her adımda yarıya iner.',
      'Works only on SORTED arrays. At each step it looks at the middle element; if the target is smaller it discards the right half, if larger the left half. The search space is halved at every step.'),
    karmasiklik: { enIyi: 'O(1)', ortalama: 'O(log n)', enKotu: 'O(log n)', bellek: 'O(1)' },
    siraliGerekir: true,
    kod: D([
      'düşük = 0;  yüksek = n-1',
      'düşük ≤ yüksek olduğu sürece:',
      '  orta = ⌊(düşük + yüksek) / 2⌋',
      '  eğer A[orta] == hedef ise: orta döndür',
      '  eğer A[orta] < hedef ise: düşük = orta + 1',
      '  değilse: yüksek = orta - 1',
      'bulunamadı: -1 döndür',
    ], [
      'low = 0;  high = n-1',
      'while low ≤ high:',
      '  mid = ⌊(low + high) / 2⌋',
      '  if A[mid] == target: return mid',
      '  if A[mid] < target: low = mid + 1',
      '  else: high = mid - 1',
      'not found: return -1',
    ]),
    calistir(girdi, hedef) {
      const k = new Kaydedici();
      const d = { dizi: girdi.slice().sort((a, b) => a - b), renk: {}, etiket: {}, aralik: null };
      const A = d.dizi;
      const kay = (s, a) => k.kaydet(d, s, a);
      let lo = 0, hi = A.length - 1, adim = 0;

      d.aralik = [lo, hi];
      d.etiket = etiketler({ [E.dusuk]: lo, [E.yuksek]: hi });
      kay(0, D(`${hedef} aranıyor. Arama alanı tüm dizi: [${lo}..${hi}].`,
        `Searching for ${hedef}. The search space is the whole array: [${lo}..${hi}].`));
      while (lo <= hi) {
        adim++;
        const orta = Math.floor((lo + hi) / 2);
        d.renk = { [orta]: 'karsilastir' };
        d.etiket = etiketler({ [E.dusuk]: lo, [E.orta]: orta, [E.yuksek]: hi });
        kay(2, D(`orta = ⌊(${lo} + ${hi}) / 2⌋ = ${orta}. A[${orta}] = ${A[orta]}.`,
          `mid = ⌊(${lo} + ${hi}) / 2⌋ = ${orta}. A[${orta}] = ${A[orta]}.`));
        if (A[orta] === hedef) {
          d.renk = { [orta]: 'bulundu' };
          d.aralik = null;
          kay(3, D(`Bulundu! ${hedef}, ${orta}. konumda. (${adim} adımda)`,
            `Found! ${hedef} is at index ${orta}. (in ${adim} steps)`));
          return k.adimlar;
        }
        if (A[orta] < hedef) {
          kay(4, D(`${A[orta]} < ${hedef}: hedef sağ tarafta olmalı, sol yarı eleniyor.`,
            `${A[orta]} < ${hedef}: the target must be on the right, so the left half is discarded.`));
          lo = orta + 1;
        } else {
          kay(5, D(`${A[orta]} > ${hedef}: hedef sol tarafta olmalı, sağ yarı eleniyor.`,
            `${A[orta]} > ${hedef}: the target must be on the left, so the right half is discarded.`));
          hi = orta - 1;
        }
        d.renk = {};
        d.aralik = [lo, hi];
        d.etiket = etiketler({ [E.dusuk]: lo, [E.yuksek]: hi });
        if (lo <= hi) kay(1, D(`Yeni arama alanı: [${lo}..${hi}].`, `New search space: [${lo}..${hi}].`));
      }
      d.etiket = {};
      kay(6, D(`düşük > yüksek oldu; ${hedef} dizide yok. (${adim} adım)`,
        `low > high, so ${hedef} is not in the array. (${adim} steps)`));
      return k.adimlar;
    },
  };

  window.Algoritmalar.arama = { dogrusal, ikili };
})();
