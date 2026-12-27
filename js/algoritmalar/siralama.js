/* =========================================================
   Sıralama algoritmaları (Sorting)
   Her algoritma: { ad, ing, aciklama, karmasiklik, kod[], calistir(dizi) → adımlar }
   Metinler iki dillidir: D('Türkçe', 'English')
   Durum biçimi: { dizi, renk:{indeks:sınıf}, sirali:[indeksler], aralik:[sol,sag]|null }
   ========================================================= */
(function () {
  'use strict';
  const { Kaydedici, D } = window.Motor;

  /** Her algoritmanın ortak başlangıcı */
  function hazirla(girdi) {
    const k = new Kaydedici();
    const d = { dizi: girdi.slice(), renk: {}, sirali: [], aralik: null };
    return {
      k,
      d,
      A: d.dizi,
      kay(satir, aciklama, renk) {
        d.renk = renk || {};
        k.kaydet(d, satir, aciklama);
      },
      siraliEkle(i) {
        if (!d.sirali.includes(i)) d.sirali.push(i);
      },
      hepsiSirali() {
        d.sirali = d.dizi.map((_, i) => i);
        d.aralik = null;
      },
    };
  }

  const takas = (A, i, j) => { const t = A[i]; A[i] = A[j]; A[j] = t; };
  const BITTI = () => D('Dizi sıralandı!', 'The array is sorted!');

  /* ---------------- Kabarcık Sıralaması ---------------- */
  const kabarcik = {
    ad: D('Kabarcık Sıralaması', 'Bubble Sort'),
    ing: D('Bubble Sort', ''),
    aciklama: D(
      'Yan yana duran iki elemanı karşılaştırır; yanlış sıradaysa yerlerini değiştirir (swap). Her turun (pass) sonunda en büyük eleman, suyun yüzüne çıkan bir kabarcık gibi dizinin sonuna yerleşir.',
      'Compares two neighbouring elements and swaps them if they are in the wrong order. After each pass the largest remaining element rises to the end of the array, like a bubble rising to the surface.'),
    karmasiklik: { enIyi: 'O(n)', ortalama: 'O(n²)', enKotu: 'O(n²)', bellek: 'O(1)' },
    kod: D([
      'n-1 tur boyunca tekrarla:',
      '  takas = yanlış',
      '  her i = 0 … n-2-tur için:',
      '    eğer A[i] > A[i+1] ise:',
      '      A[i] ↔ A[i+1];  takas = doğru',
      '  A[n-1-tur] artık yerinde',
      '  eğer takas yanlış ise: dur',
      'dizi sıralandı',
    ], [
      'repeat for n-1 passes:',
      '  swapped = false',
      '  for i = 0 … n-2-pass:',
      '    if A[i] > A[i+1]:',
      '      A[i] ↔ A[i+1];  swapped = true',
      '  A[n-1-pass] is now in place',
      '  if not swapped: stop',
      'array is sorted',
    ]),
    calistir(girdi) {
      const { k, A, kay, siraliEkle, hepsiSirali } = hazirla(girdi);
      const n = A.length;
      kay(-1, D('Başlangıç dizisi. Kabarcık sıralaması başlıyor.', 'Initial array. Bubble sort begins.'));
      for (let tur = 0; tur < n - 1; tur++) {
        let takasOldu = false;
        kay(1, D(`${tur + 1}. tur başlıyor.`, `Pass ${tur + 1} begins.`));
        for (let i = 0; i < n - 1 - tur; i++) {
          kay(3, D(`A[${i}] = ${A[i]} ile A[${i + 1}] = ${A[i + 1]} karşılaştırılıyor.`,
            `Comparing A[${i}] = ${A[i]} with A[${i + 1}] = ${A[i + 1]}.`),
          { [i]: 'karsilastir', [i + 1]: 'karsilastir' });
          if (A[i] > A[i + 1]) {
            takas(A, i, i + 1);
            takasOldu = true;
            kay(4, D(`${A[i + 1]} > ${A[i]} olduğu için yer değiştirdiler.`,
              `${A[i + 1]} > ${A[i]}, so they are swapped.`),
            { [i]: 'degistir', [i + 1]: 'degistir' });
          }
        }
        siraliEkle(n - 1 - tur);
        kay(5, D(`${A[n - 1 - tur]} kesin yerine yerleşti.`, `${A[n - 1 - tur]} is now in its final place.`));
        if (!takasOldu) {
          kay(6, D('Bu turda hiç yer değiştirme olmadı; dizi zaten sıralı, erken bitiriliyor.',
            'No swaps in this pass, so the array is already sorted. Stopping early.'));
          break;
        }
      }
      hepsiSirali();
      kay(7, BITTI());
      return k.adimlar;
    },
  };

  /* ---------------- Seçmeli Sıralama ---------------- */
  const secmeli = {
    ad: D('Seçmeli Sıralama', 'Selection Sort'),
    ing: D('Selection Sort', ''),
    aciklama: D(
      'Sıralanmamış kısımdaki en küçük elemanı (minimum) bulur ve o kısmın en başına koyar. Böylece soldan sağa doğru sıralı bölge (sorted part) her adımda bir eleman büyür.',
      'Finds the smallest element (the minimum) in the unsorted part and moves it to the front of that part. The sorted part on the left grows by one element each round.'),
    karmasiklik: { enIyi: 'O(n²)', ortalama: 'O(n²)', enKotu: 'O(n²)', bellek: 'O(1)' },
    kod: D([
      'her i = 0 … n-2 için:',
      '  enKüçük = i',
      '  her j = i+1 … n-1 için:',
      '    eğer A[j] < A[enKüçük] ise: enKüçük = j',
      '  A[i] ↔ A[enKüçük]',
      'dizi sıralandı',
    ], [
      'for i = 0 … n-2:',
      '  min = i',
      '  for j = i+1 … n-1:',
      '    if A[j] < A[min]: min = j',
      '  A[i] ↔ A[min]',
      'array is sorted',
    ]),
    calistir(girdi) {
      const { k, A, kay, siraliEkle, hepsiSirali } = hazirla(girdi);
      const n = A.length;
      kay(-1, D('Başlangıç dizisi. Seçmeli sıralama başlıyor.', 'Initial array. Selection sort begins.'));
      for (let i = 0; i < n - 1; i++) {
        let m = i;
        kay(1, D(`Şimdilik en küçük kabul edilen: ${A[i]} (konum ${i}).`,
          `Current minimum: ${A[i]} (index ${i}).`), { [i]: 'pivot' });
        for (let j = i + 1; j < n; j++) {
          kay(3, D(`A[${j}] = ${A[j]}, şu anki en küçük ${A[m]} ile karşılaştırılıyor.`,
            `Comparing A[${j}] = ${A[j]} with the current minimum ${A[m]}.`),
          { [m]: 'pivot', [j]: 'karsilastir' });
          if (A[j] < A[m]) {
            m = j;
            kay(3, D(`Yeni en küçük: ${A[m]} (konum ${m}).`, `New minimum: ${A[m]} (index ${m}).`), { [m]: 'pivot' });
          }
        }
        if (m !== i) {
          takas(A, i, m);
          kay(4, D(`${A[i]} ile ${A[m]} yer değiştirdi.`, `${A[i]} and ${A[m]} are swapped.`),
            { [i]: 'degistir', [m]: 'degistir' });
        } else {
          kay(4, D(`${A[i]} zaten doğru yerde, değişiklik yok.`, `${A[i]} is already in the right place.`), { [i]: 'pivot' });
        }
        siraliEkle(i);
      }
      hepsiSirali();
      kay(5, BITTI());
      return k.adimlar;
    },
  };

  /* ---------------- Eklemeli Sıralama ---------------- */
  const eklemeli = {
    ad: D('Eklemeli Sıralama', 'Insertion Sort'),
    ing: D('Insertion Sort', ''),
    aciklama: D(
      'Elinizdeki iskambil kartlarını sıralar gibi çalışır: sıradaki elemanı (anahtar / key) alır ve soldaki sıralı kısımda olması gereken yere kadar kaydırır. Neredeyse sıralı (nearly sorted) dizilerde çok hızlıdır.',
      'Works the way you sort playing cards in your hand: it takes the next element (the key) and shifts it left until it reaches its place in the sorted part. Very fast on nearly sorted arrays.'),
    karmasiklik: { enIyi: 'O(n)', ortalama: 'O(n²)', enKotu: 'O(n²)', bellek: 'O(1)' },
    kod: D([
      'her i = 1 … n-1 için:',
      '  anahtar = A[i];  j = i-1',
      '  j ≥ 0 ve A[j] > anahtar olduğu sürece:',
      '    A[j+1] = A[j];  j = j-1',
      '  A[j+1] = anahtar',
      'dizi sıralandı',
    ], [
      'for i = 1 … n-1:',
      '  key = A[i];  j = i-1',
      '  while j ≥ 0 and A[j] > key:',
      '    A[j+1] = A[j];  j = j-1',
      '  A[j+1] = key',
      'array is sorted',
    ]),
    calistir(girdi) {
      const { k, d, A, kay, hepsiSirali } = hazirla(girdi);
      const n = A.length;
      kay(-1, D('Başlangıç dizisi. Eklemeli sıralama başlıyor.', 'Initial array. Insertion sort begins.'));
      for (let i = 1; i < n; i++) {
        d.aralik = [0, i];
        let j = i;
        kay(1, D(`Anahtar = ${A[i]}. Soldaki sıralı kısma yerleştirilecek.`,
          `Key = ${A[i]}. It will be inserted into the sorted part on the left.`), { [i]: 'pivot' });
        while (j > 0) {
          kay(2, D(`${A[j - 1]} > ${A[j]} mi?`, `Is ${A[j - 1]} > ${A[j]}?`), { [j]: 'pivot', [j - 1]: 'karsilastir' });
          if (A[j - 1] > A[j]) {
            takas(A, j - 1, j);
            j--;
            kay(3, D(`${A[j + 1]} bir sağa kaydırıldı.`, `${A[j + 1]} is shifted one place to the right.`),
              { [j]: 'pivot', [j + 1]: 'degistir' });
          } else {
            break;
          }
        }
        kay(4, D(`${A[j]}, ${j}. konuma yerleşti. İlk ${i + 1} eleman kendi aralarında sıralı.`,
          `${A[j]} is placed at index ${j}. The first ${i + 1} elements are now sorted among themselves.`), { [j]: 'pivot' });
      }
      hepsiSirali();
      kay(5, BITTI());
      return k.adimlar;
    },
  };

  /* ---------------- Birleştirmeli Sıralama ---------------- */
  const birlestirmeli = {
    ad: D('Birleştirmeli Sıralama', 'Merge Sort'),
    ing: D('Merge Sort', ''),
    aciklama: D(
      '"Böl ve yönet" (divide and conquer) yaklaşımı: diziyi tek elemanlı parçalara kadar ikiye böler, sonra bu parçaları sıralı şekilde birleştirerek (merge) geri toplar. (Görsellik için birleştirme yerinde (in-place) yapılıyor.)',
      'A divide-and-conquer approach: it keeps splitting the array in half until each piece has one element, then merges the pieces back together in sorted order. (For the animation, merging is done in place.)'),
    karmasiklik: { enIyi: 'O(n log n)', ortalama: 'O(n log n)', enKotu: 'O(n log n)', bellek: 'O(n)' },
    kod: D([
      'birleştirmeliSırala(sol, sağ):',
      '  eğer sol ≥ sağ ise: dön',
      '  orta = ⌊(sol + sağ) / 2⌋',
      '  birleştirmeliSırala(sol, orta)',
      '  birleştirmeliSırala(orta+1, sağ)',
      '  birleştir(sol, orta, sağ):',
      '    iki yarının baştaki elemanlarını karşılaştır',
      '    küçük olanı sıradaki konuma yerleştir',
      'dizi sıralandı',
    ], [
      'mergeSort(left, right):',
      '  if left ≥ right: return',
      '  mid = ⌊(left + right) / 2⌋',
      '  mergeSort(left, mid)',
      '  mergeSort(mid+1, right)',
      '  merge(left, mid, right):',
      '    compare the front elements of both halves',
      '    put the smaller one in the next position',
      'array is sorted',
    ]),
    calistir(girdi) {
      const { k, d, A, kay, hepsiSirali } = hazirla(girdi);
      kay(-1, D('Başlangıç dizisi. Birleştirmeli sıralama başlıyor.', 'Initial array. Merge sort begins.'));

      const aralikRengi = (sol, sag, sinif) => {
        const r = {};
        for (let t = sol; t <= sag; t++) r[t] = sinif;
        return r;
      };

      function sirala(sol, sag, satir) {
        d.aralik = [sol, sag];
        if (sol >= sag) {
          kay(1, D(`[${sol}..${sag}] tek elemanlı, zaten sıralı.`, `[${sol}..${sag}] has one element, so it is already sorted.`));
          return;
        }
        const orta = Math.floor((sol + sag) / 2);
        kay(satir === undefined ? 2 : satir,
          D(`[${sol}..${sag}] aralığı ikiye bölünüyor: [${sol}..${orta}] ve [${orta + 1}..${sag}].`,
            `Splitting [${sol}..${sag}] into [${sol}..${orta}] and [${orta + 1}..${sag}].`));
        sirala(sol, orta, 3);
        sirala(orta + 1, sag, 4);

        d.aralik = [sol, sag];
        kay(5, D(`[${sol}..${orta}] ve [${orta + 1}..${sag}] birleştiriliyor.`,
          `Merging [${sol}..${orta}] and [${orta + 1}..${sag}].`),
        Object.assign(aralikRengi(sol, orta, 'kismi'), aralikRengi(orta + 1, sag, 'aktif')));
        let i = sol, m = orta, j = orta + 1;
        while (i <= m && j <= sag) {
          kay(6, D(`${A[i]} ile ${A[j]} karşılaştırılıyor.`, `Comparing ${A[i]} with ${A[j]}.`),
            { [i]: 'karsilastir', [j]: 'karsilastir' });
          if (A[i] <= A[j]) {
            i++;
          } else {
            const v = A[j];
            for (let t = j; t > i; t--) A[t] = A[t - 1];
            A[i] = v;
            kay(7, D(`${v} daha küçük; ${i}. konuma taşındı, aradakiler bir sağa kaydı.`,
              `${v} is smaller, so it moves to index ${i}; the elements in between shift right.`), { [i]: 'degistir' });
            i++; m++; j++;
          }
        }
        kay(5, D(`[${sol}..${sag}] aralığı artık sıralı.`, `[${sol}..${sag}] is now sorted.`), aralikRengi(sol, sag, 'kismi'));
      }

      sirala(0, A.length - 1);
      hepsiSirali();
      kay(8, BITTI());
      return k.adimlar;
    },
  };

  /* ---------------- Hızlı Sıralama ---------------- */
  const hizli = {
    ad: D('Hızlı Sıralama', 'Quick Sort'),
    ing: D('Quick Sort', ''),
    aciklama: D(
      'Bir pivot (dayanak elemanı) seçer (burada son eleman). Pivottan küçükleri sola, büyükleri sağa toplar (partition); pivot böylece kesin yerine oturur. Aynı işlem sol ve sağ parçalara tekrar uygulanır (recursion / özyineleme).',
      'Picks a pivot (here, the last element). Smaller elements go to its left and larger ones to its right (partitioning), so the pivot lands in its final place. The same steps are then applied recursively to the left and right parts.'),
    karmasiklik: { enIyi: 'O(n log n)', ortalama: 'O(n log n)', enKotu: 'O(n²)', bellek: 'O(log n)' },
    kod: D([
      'hızlıSırala(düşük, yüksek):',
      '  eğer düşük ≥ yüksek ise: dön',
      '  pivot = A[yüksek];  i = düşük',
      '  her j = düşük … yüksek-1 için:',
      '    eğer A[j] < pivot ise: A[i] ↔ A[j];  i++',
      '  A[i] ↔ A[yüksek]   // pivot yerine oturdu',
      '  hızlıSırala(düşük, i-1);  hızlıSırala(i+1, yüksek)',
      'dizi sıralandı',
    ], [
      'quickSort(low, high):',
      '  if low ≥ high: return',
      '  pivot = A[high];  i = low',
      '  for j = low … high-1:',
      '    if A[j] < pivot: A[i] ↔ A[j];  i++',
      '  A[i] ↔ A[high]   // pivot is in place',
      '  quickSort(low, i-1);  quickSort(i+1, high)',
      'array is sorted',
    ]),
    calistir(girdi) {
      const { k, d, A, kay, siraliEkle, hepsiSirali } = hazirla(girdi);
      kay(-1, D('Başlangıç dizisi. Hızlı sıralama başlıyor.', 'Initial array. Quick sort begins.'));

      function sirala(lo, hi) {
        if (lo > hi) return;
        d.aralik = [lo, hi];
        if (lo === hi) {
          siraliEkle(lo);
          kay(1, D(`${A[lo]} tek başına; zaten kesin yerinde.`, `${A[lo]} is alone, so it is already in its final place.`));
          return;
        }
        const pivot = A[hi];
        let i = lo;
        kay(2, D(`[${lo}..${hi}] aralığında pivot = ${pivot} (son eleman).`,
          `Pivot for [${lo}..${hi}] = ${pivot} (the last element).`), { [hi]: 'pivot' });
        for (let j = lo; j < hi; j++) {
          kay(4, D(`${A[j]} < ${pivot} mi?`, `Is ${A[j]} < ${pivot}?`), { [hi]: 'pivot', [j]: 'karsilastir' });
          if (A[j] < pivot) {
            if (i !== j) {
              takas(A, i, j);
              kay(4, D(`Evet. ${A[i]} sol bölgeye alındı (${A[j]} ile yer değiştirdi).`,
                `Yes. ${A[i]} moves to the left part (swapped with ${A[j]}).`),
              { [hi]: 'pivot', [i]: 'degistir', [j]: 'degistir' });
            } else {
              kay(4, D(`Evet. ${A[i]} zaten sol bölgede.`, `Yes. ${A[i]} is already in the left part.`),
                { [hi]: 'pivot', [i]: 'kismi' });
            }
            i++;
          }
        }
        takas(A, i, hi);
        siraliEkle(i);
        kay(5, D(`Pivot ${pivot}, ${i}. konuma yerleşti: solundakiler küçük, sağındakiler büyük.`,
          `Pivot ${pivot} is placed at index ${i}: everything to its left is smaller, everything to its right is larger.`),
        i !== hi ? { [i]: 'degistir', [hi]: 'degistir' } : { [i]: 'pivot' });
        kay(6, D(`Şimdi sol parça [${lo}..${i - 1}] ve sağ parça [${i + 1}..${hi}] sıralanacak.`,
          `Next, the left part [${lo}..${i - 1}] and the right part [${i + 1}..${hi}] are sorted.`));
        sirala(lo, i - 1);
        sirala(i + 1, hi);
      }

      sirala(0, A.length - 1);
      hepsiSirali();
      kay(7, BITTI());
      return k.adimlar;
    },
  };

  window.Algoritmalar.siralama = { kabarcik, secmeli, eklemeli, birlestirmeli, hizli };
})();
