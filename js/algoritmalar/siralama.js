/* =========================================================
   Sıralama algoritmaları
   Her algoritma: { ad, ing, aciklama, karmasiklik, kod[], calistir(dizi) → adımlar }
   Durum biçimi: { dizi, renk:{indeks:sınıf}, sirali:[indeksler], aralik:[sol,sag]|null }
   ========================================================= */
(function () {
  'use strict';
  const { Kaydedici } = window.Motor;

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

  /* ---------------- Kabarcık Sıralaması ---------------- */
  const kabarcik = {
    ad: 'Kabarcık Sıralaması',
    ing: 'Bubble Sort',
    aciklama: 'Yan yana duran iki elemanı karşılaştırır; yanlış sıradaysa yerlerini değiştirir (swap). Her turun (pass) sonunda en büyük eleman, suyun yüzüne çıkan bir kabarcık gibi dizinin sonuna yerleşir.',
    karmasiklik: { enIyi: 'O(n)', ortalama: 'O(n²)', enKotu: 'O(n²)', bellek: 'O(1)' },
    kod: [
      'n-1 tur boyunca tekrarla:',
      '  takas = yanlış',
      '  her i = 0 … n-2-tur için:',
      '    eğer A[i] > A[i+1] ise:',
      '      A[i] ↔ A[i+1];  takas = doğru',
      '  A[n-1-tur] artık yerinde',
      '  eğer takas yanlış ise: dur',
      'dizi sıralandı',
    ],
    calistir(girdi) {
      const { k, A, kay, siraliEkle, hepsiSirali } = hazirla(girdi);
      const n = A.length;
      kay(-1, 'Başlangıç dizisi. Kabarcık sıralaması başlıyor.');
      for (let tur = 0; tur < n - 1; tur++) {
        let takasOldu = false;
        kay(1, `${tur + 1}. tur başlıyor.`);
        for (let i = 0; i < n - 1 - tur; i++) {
          kay(3, `A[${i}] = ${A[i]} ile A[${i + 1}] = ${A[i + 1]} karşılaştırılıyor.`,
            { [i]: 'karsilastir', [i + 1]: 'karsilastir' });
          if (A[i] > A[i + 1]) {
            takas(A, i, i + 1);
            takasOldu = true;
            kay(4, `${A[i + 1]} > ${A[i]} olduğu için yer değiştirdiler.`,
              { [i]: 'degistir', [i + 1]: 'degistir' });
          }
        }
        siraliEkle(n - 1 - tur);
        kay(5, `${A[n - 1 - tur]} kesin yerine yerleşti.`);
        if (!takasOldu) {
          kay(6, 'Bu turda hiç yer değiştirme olmadı; dizi zaten sıralı, erken bitiriliyor.');
          break;
        }
      }
      hepsiSirali();
      kay(7, 'Dizi sıralandı!');
      return k.adimlar;
    },
  };

  /* ---------------- Seçmeli Sıralama ---------------- */
  const secmeli = {
    ad: 'Seçmeli Sıralama',
    ing: 'Selection Sort',
    aciklama: 'Sıralanmamış kısımdaki en küçük elemanı (minimum) bulur ve o kısmın en başına koyar. Böylece soldan sağa doğru sıralı bölge (sorted part) her adımda bir eleman büyür.',
    karmasiklik: { enIyi: 'O(n²)', ortalama: 'O(n²)', enKotu: 'O(n²)', bellek: 'O(1)' },
    kod: [
      'her i = 0 … n-2 için:',
      '  enKüçük = i',
      '  her j = i+1 … n-1 için:',
      '    eğer A[j] < A[enKüçük] ise: enKüçük = j',
      '  A[i] ↔ A[enKüçük]',
      'dizi sıralandı',
    ],
    calistir(girdi) {
      const { k, A, kay, siraliEkle, hepsiSirali } = hazirla(girdi);
      const n = A.length;
      kay(-1, 'Başlangıç dizisi. Seçmeli sıralama başlıyor.');
      for (let i = 0; i < n - 1; i++) {
        let m = i;
        kay(1, `Şimdilik en küçük kabul edilen: ${A[i]} (konum ${i}).`, { [i]: 'pivot' });
        for (let j = i + 1; j < n; j++) {
          kay(3, `A[${j}] = ${A[j]}, şu anki en küçük ${A[m]} ile karşılaştırılıyor.`,
            { [m]: 'pivot', [j]: 'karsilastir' });
          if (A[j] < A[m]) {
            m = j;
            kay(3, `Yeni en küçük: ${A[m]} (konum ${m}).`, { [m]: 'pivot' });
          }
        }
        if (m !== i) {
          takas(A, i, m);
          kay(4, `${A[i]} ile ${A[m]} yer değiştirdi.`, { [i]: 'degistir', [m]: 'degistir' });
        } else {
          kay(4, `${A[i]} zaten doğru yerde, değişiklik yok.`, { [i]: 'pivot' });
        }
        siraliEkle(i);
      }
      hepsiSirali();
      kay(5, 'Dizi sıralandı!');
      return k.adimlar;
    },
  };

  /* ---------------- Eklemeli Sıralama ---------------- */
  const eklemeli = {
    ad: 'Eklemeli Sıralama',
    ing: 'Insertion Sort',
    aciklama: 'Elinizdeki iskambil kartlarını sıralar gibi çalışır: sıradaki elemanı (anahtar / key) alır ve soldaki sıralı kısımda olması gereken yere kadar kaydırır. Neredeyse sıralı (nearly sorted) dizilerde çok hızlıdır.',
    karmasiklik: { enIyi: 'O(n)', ortalama: 'O(n²)', enKotu: 'O(n²)', bellek: 'O(1)' },
    kod: [
      'her i = 1 … n-1 için:',
      '  anahtar = A[i];  j = i-1',
      '  j ≥ 0 ve A[j] > anahtar olduğu sürece:',
      '    A[j+1] = A[j];  j = j-1',
      '  A[j+1] = anahtar',
      'dizi sıralandı',
    ],
    calistir(girdi) {
      const { k, d, A, kay, hepsiSirali } = hazirla(girdi);
      const n = A.length;
      kay(-1, 'Başlangıç dizisi. Eklemeli sıralama başlıyor.');
      for (let i = 1; i < n; i++) {
        d.aralik = [0, i];
        let j = i;
        kay(1, `Anahtar = ${A[i]}. Soldaki sıralı kısma yerleştirilecek.`, { [i]: 'pivot' });
        while (j > 0) {
          kay(2, `${A[j - 1]} > ${A[j]} mi?`, { [j]: 'pivot', [j - 1]: 'karsilastir' });
          if (A[j - 1] > A[j]) {
            takas(A, j - 1, j);
            j--;
            kay(3, `${A[j + 1]} bir sağa kaydırıldı.`, { [j]: 'pivot', [j + 1]: 'degistir' });
          } else {
            break;
          }
        }
        kay(4, `${A[j]}, ${j}. konuma yerleşti. İlk ${i + 1} eleman kendi aralarında sıralı.`, { [j]: 'pivot' });
      }
      hepsiSirali();
      kay(5, 'Dizi sıralandı!');
      return k.adimlar;
    },
  };

  /* ---------------- Birleştirmeli Sıralama ---------------- */
  const birlestirmeli = {
    ad: 'Birleştirmeli Sıralama',
    ing: 'Merge Sort',
    aciklama: '"Böl ve yönet" (divide and conquer) yaklaşımı: diziyi tek elemanlı parçalara kadar ikiye böler, sonra bu parçaları sıralı şekilde birleştirerek (merge) geri toplar. (Görsellik için birleştirme yerinde (in-place) yapılıyor.)',
    karmasiklik: { enIyi: 'O(n log n)', ortalama: 'O(n log n)', enKotu: 'O(n log n)', bellek: 'O(n)' },
    kod: [
      'birleştirmeliSırala(sol, sağ):',
      '  eğer sol ≥ sağ ise: dön',
      '  orta = ⌊(sol + sağ) / 2⌋',
      '  birleştirmeliSırala(sol, orta)',
      '  birleştirmeliSırala(orta+1, sağ)',
      '  birleştir(sol, orta, sağ):',
      '    iki yarının baştaki elemanlarını karşılaştır',
      '    küçük olanı sıradaki konuma yerleştir',
      'dizi sıralandı',
    ],
    calistir(girdi) {
      const { k, d, A, kay, hepsiSirali } = hazirla(girdi);
      kay(-1, 'Başlangıç dizisi. Birleştirmeli sıralama başlıyor.');

      const aralikRengi = (sol, sag, sinif) => {
        const r = {};
        for (let t = sol; t <= sag; t++) r[t] = sinif;
        return r;
      };

      function sirala(sol, sag, satir) {
        d.aralik = [sol, sag];
        if (sol >= sag) {
          kay(1, `[${sol}..${sag}] tek elemanlı, zaten sıralı.`);
          return;
        }
        const orta = Math.floor((sol + sag) / 2);
        kay(satir === undefined ? 2 : satir,
          `[${sol}..${sag}] aralığı ikiye bölünüyor: [${sol}..${orta}] ve [${orta + 1}..${sag}].`);
        sirala(sol, orta, 3);
        sirala(orta + 1, sag, 4);

        d.aralik = [sol, sag];
        kay(5, `[${sol}..${orta}] ve [${orta + 1}..${sag}] birleştiriliyor.`,
          Object.assign(aralikRengi(sol, orta, 'kismi'), aralikRengi(orta + 1, sag, 'aktif')));
        let i = sol, m = orta, j = orta + 1;
        while (i <= m && j <= sag) {
          kay(6, `${A[i]} ile ${A[j]} karşılaştırılıyor.`, { [i]: 'karsilastir', [j]: 'karsilastir' });
          if (A[i] <= A[j]) {
            i++;
          } else {
            const v = A[j];
            for (let t = j; t > i; t--) A[t] = A[t - 1];
            A[i] = v;
            kay(7, `${v} daha küçük; ${i}. konuma taşındı, aradakiler bir sağa kaydı.`, { [i]: 'degistir' });
            i++; m++; j++;
          }
        }
        kay(5, `[${sol}..${sag}] aralığı artık sıralı.`, aralikRengi(sol, sag, 'kismi'));
      }

      sirala(0, A.length - 1);
      hepsiSirali();
      kay(8, 'Dizi sıralandı!');
      return k.adimlar;
    },
  };

  /* ---------------- Hızlı Sıralama ---------------- */
  const hizli = {
    ad: 'Hızlı Sıralama',
    ing: 'Quick Sort',
    aciklama: 'Bir pivot (dayanak elemanı) seçer (burada son eleman). Pivottan küçükleri sola, büyükleri sağa toplar (partition); pivot böylece kesin yerine oturur. Aynı işlem sol ve sağ parçalara tekrar uygulanır (recursion / özyineleme).',
    karmasiklik: { enIyi: 'O(n log n)', ortalama: 'O(n log n)', enKotu: 'O(n²)', bellek: 'O(log n)' },
    kod: [
      'hızlıSırala(düşük, yüksek):',
      '  eğer düşük ≥ yüksek ise: dön',
      '  pivot = A[yüksek];  i = düşük',
      '  her j = düşük … yüksek-1 için:',
      '    eğer A[j] < pivot ise: A[i] ↔ A[j];  i++',
      '  A[i] ↔ A[yüksek]   // pivot yerine oturdu',
      '  hızlıSırala(düşük, i-1);  hızlıSırala(i+1, yüksek)',
      'dizi sıralandı',
    ],
    calistir(girdi) {
      const { k, d, A, kay, siraliEkle, hepsiSirali } = hazirla(girdi);
      kay(-1, 'Başlangıç dizisi. Hızlı sıralama başlıyor.');

      function sirala(lo, hi) {
        if (lo > hi) return;
        d.aralik = [lo, hi];
        if (lo === hi) {
          siraliEkle(lo);
          kay(1, `${A[lo]} tek başına; zaten kesin yerinde.`);
          return;
        }
        const pivot = A[hi];
        let i = lo;
        kay(2, `[${lo}..${hi}] aralığında pivot = ${pivot} (son eleman).`, { [hi]: 'pivot' });
        for (let j = lo; j < hi; j++) {
          kay(4, `${A[j]} < ${pivot} mi?`, { [hi]: 'pivot', [j]: 'karsilastir' });
          if (A[j] < pivot) {
            if (i !== j) {
              takas(A, i, j);
              kay(4, `Evet. ${A[i]} sol bölgeye alındı (${A[j]} ile yer değiştirdi).`,
                { [hi]: 'pivot', [i]: 'degistir', [j]: 'degistir' });
            } else {
              kay(4, `Evet. ${A[i]} zaten sol bölgede.`, { [hi]: 'pivot', [i]: 'kismi' });
            }
            i++;
          }
        }
        takas(A, i, hi);
        siraliEkle(i);
        kay(5, `Pivot ${pivot}, ${i}. konuma yerleşti: solundakiler küçük, sağındakiler büyük.`,
          i !== hi ? { [i]: 'degistir', [hi]: 'degistir' } : { [i]: 'pivot' });
        kay(6, `Şimdi sol parça [${lo}..${i - 1}] ve sağ parça [${i + 1}..${hi}] sıralanacak.`);
        sirala(lo, i - 1);
        sirala(i + 1, hi);
      }

      sirala(0, A.length - 1);
      hepsiSirali();
      kay(7, 'Dizi sıralandı!');
      return k.adimlar;
    },
  };

  window.Algoritmalar.siralama = { kabarcik, secmeli, eklemeli, birlestirmeli, hizli };
})();
