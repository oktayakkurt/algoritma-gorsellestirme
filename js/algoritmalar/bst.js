/* =========================================================
   İkili Arama Ağacı (Binary Search Tree, BST)
   Düğüm: { d: değer, sol: Düğüm|null, sag: Düğüm|null }
   Durum: { kok, renk:{değer:sınıf}, cikti:number[] }
   Her işlem { adimlar, kod, kok } döndürür (kok = işlem sonrası ağaç).
   ========================================================= */
(function () {
  'use strict';
  const { Kaydedici, kopya } = window.Motor;

  function hazirla(kok) {
    const k = new Kaydedici();
    const s = { kok: kopya(kok), renk: {}, cikti: [] };
    const kay = (satir, aciklama, renk) => {
      s.renk = renk || {};
      k.kaydet({ kok: s.kok, renk: s.renk, cikti: s.cikti }, satir, aciklama);
    };
    return { k, s, kay };
  }

  const dugum = (d) => ({ d, sol: null, sag: null });

  /* ---------------- Ekleme (insert) ---------------- */
  function ekle(kok, deger) {
    const { k, s, kay } = hazirla(kok);
    const kod = [
      'eğer ağaç boş ise: kök = yeni düğüm; dön',
      'düğüm = kök',
      'döngü:',
      '  eğer değer == düğüm.değer: zaten var, dön',
      '  eğer değer < düğüm.değer: sola git (yoksa sol = yeni)',
      '  değilse: sağa git (yoksa sağ = yeni)',
    ];
    if (!s.kok) {
      s.kok = dugum(deger);
      kay(0, `Ağaç boştu; ${deger} kök (root) oldu.`, { [deger]: 'yeni' });
      return { adimlar: k.adimlar, kod, kok: s.kok };
    }
    let n = s.kok;
    const yol = {};
    kay(1, `${deger} ekleniyor. Kökten (root) başlanıyor.`, { [n.d]: 'karsilastir' });
    for (;;) {
      if (deger === n.d) {
        kay(3, `${deger} ağaçta zaten var; BST'de aynı değer iki kez tutulmaz.`, { [n.d]: 'bulundu' });
        return { adimlar: k.adimlar, kod, kok: s.kok };
      }
      yol[n.d] = 'yol';
      const sola = deger < n.d;
      const yon = sola ? 'sol' : 'sag';
      if (!n[yon]) {
        kay(sola ? 4 : 5, `${deger} ${sola ? '<' : '>'} ${n.d} ve ${sola ? 'sol' : 'sağ'} çocuk (child) boş: buraya eklenecek.`,
          Object.assign({}, yol, { [n.d]: 'karsilastir' }));
        n[yon] = dugum(deger);
        kay(sola ? 4 : 5, `${deger}, ${n.d} düğümünün ${sola ? 'sol' : 'sağ'} çocuğu oldu. Yaprak (leaf) olarak eklendi.`,
          Object.assign({}, yol, { [deger]: 'yeni' }));
        return { adimlar: k.adimlar, kod, kok: s.kok };
      }
      kay(sola ? 4 : 5, `${deger} ${sola ? '<' : '>'} ${n.d}: ${sola ? 'sola' : 'sağa'} gidiliyor.`,
        Object.assign({}, yol, { [n.d]: 'karsilastir' }));
      n = n[yon];
      kay(2, `Şu anki düğüm: ${n.d}.`, Object.assign({}, yol, { [n.d]: 'karsilastir' }));
    }
  }

  /* ---------------- Arama (search) ---------------- */
  function ara(kok, deger) {
    const { k, s, kay } = hazirla(kok);
    const kod = [
      'düğüm = kök',
      'düğüm boş değilken:',
      '  eğer değer == düğüm.değer: bulundu',
      '  eğer değer < düğüm.değer: düğüm = düğüm.sol',
      '  değilse: düğüm = düğüm.sağ',
      'bulunamadı',
    ];
    let n = s.kok;
    const yol = {};
    let adim = 0;
    kay(0, `${deger} aranıyor. Kökten (root) başlanıyor.`, n ? { [n.d]: 'karsilastir' } : {});
    while (n) {
      adim++;
      if (deger === n.d) {
        kay(2, `Bulundu (found)! ${adim} karşılaştırmada. Süre ağacın yüksekliğiyle (height) orantılı: O(h).`,
          Object.assign({}, yol, { [n.d]: 'bulundu' }));
        return { adimlar: k.adimlar, kod, kok: s.kok };
      }
      yol[n.d] = 'yol';
      const sola = deger < n.d;
      kay(sola ? 3 : 4, `${deger} ${sola ? '<' : '>'} ${n.d}: ${sola ? 'sol' : 'sağ'} alt ağaca (subtree) gidiliyor.`,
        Object.assign({}, yol, { [n.d]: 'karsilastir' }));
      n = sola ? n.sol : n.sag;
      if (n) kay(1, `Şu anki düğüm: ${n.d}.`, Object.assign({}, yol, { [n.d]: 'karsilastir' }));
    }
    kay(5, `Boş bir dala (null) ulaşıldı: ${deger} ağaçta yok.`, yol);
    return { adimlar: k.adimlar, kod, kok: s.kok };
  }

  /* ---------------- Silme (delete) ---------------- */
  function sil(kok, deger) {
    const { k, s, kay } = hazirla(kok);
    const kod = [
      'silinecek düğümü ara',
      'durum 1 – yaprak (leaf): doğrudan kaldır',
      'durum 2 – tek çocuk: çocuğu ebeveyne (parent) bağla',
      'durum 3 – iki çocuk: ardılı (successor) bul',
      '  = sağ alt ağacın en küçüğü',
      '  değeri ardılla değiştir, ardılı sil',
    ];
    let ebeveyn = null;
    let n = s.kok;
    const yol = {};
    while (n && n.d !== deger) {
      yol[n.d] = 'yol';
      const sola = deger < n.d;
      kay(0, `${deger} ${sola ? '<' : '>'} ${n.d}: ${sola ? 'sola' : 'sağa'} gidiliyor.`,
        Object.assign({}, yol, { [n.d]: 'karsilastir' }));
      ebeveyn = n;
      n = sola ? n.sol : n.sag;
    }
    if (!n) {
      kay(0, `${deger} ağaçta yok; silinecek bir şey yok.`, yol);
      return { adimlar: k.adimlar, kod, kok: s.kok };
    }
    kay(0, `${deger} bulundu.`, { [n.d]: 'silinecek' });

    const bagla = (eski, yeni) => {
      if (!ebeveyn) s.kok = yeni;
      else if (ebeveyn.sol === eski) ebeveyn.sol = yeni;
      else ebeveyn.sag = yeni;
    };

    if (!n.sol && !n.sag) {
      kay(1, `${deger} bir yaprak (leaf), çocuğu yok: doğrudan kaldırılıyor.`, { [n.d]: 'silinecek' });
      bagla(n, null);
      kay(1, `${deger} silindi.`);
    } else if (!n.sol || !n.sag) {
      const cocuk = n.sol || n.sag;
      kay(2, `${deger} düğümünün tek çocuğu (child) var: ${cocuk.d}. Çocuk, ${deger} yerine geçecek.`,
        { [n.d]: 'silinecek', [cocuk.d]: 'ardil' });
      bagla(n, cocuk);
      kay(2, `${deger} silindi; ${cocuk.d} yukarı bağlandı.`, { [cocuk.d]: 'ardil' });
    } else {
      kay(3, `${deger} düğümünün iki çocuğu var. Ardıl (successor) aranıyor: sağ alt ağacın en küçüğü.`,
        { [n.d]: 'silinecek' });
      let ae = n;
      let a = n.sag;
      kay(4, `Sağ alt ağaca geçildi: ${a.d}. Şimdi en sola gidilecek.`, { [n.d]: 'silinecek', [a.d]: 'karsilastir' });
      while (a.sol) {
        ae = a;
        a = a.sol;
        kay(4, `Sola gidiliyor: ${a.d}.`, { [n.d]: 'silinecek', [a.d]: 'karsilastir' });
      }
      kay(4, `Ardıl (successor) = ${a.d}.`, { [n.d]: 'silinecek', [a.d]: 'ardil' });
      const ardil = a.d;
      if (ae === n) ae.sag = a.sag; else ae.sol = a.sag;
      n.d = ardil;
      kay(5, `${deger} yerine ${ardil} yazıldı ve eski ${ardil} düğümü kaldırıldı. BST kuralı korunuyor.`,
        { [ardil]: 'ardil' });
    }
    return { adimlar: k.adimlar, kod, kok: s.kok };
  }

  /* ---------------- Dolaşma (traversal) ---------------- */
  const DOLASMALAR = {
    inorder: {
      ad: 'Sıralı dolaşma (in-order)',
      kod: ['inorder(düğüm):', '  eğer düğüm boş ise: dön', '  inorder(düğüm.sol)', '  düğümü yaz', '  inorder(düğüm.sağ)'],
      sira: ['sol', 'yaz', 'sag'],
      not: 'BST\'de in-order dolaşma değerleri küçükten büyüğe verir.',
    },
    preorder: {
      ad: 'Önce kök dolaşma (pre-order)',
      kod: ['preorder(düğüm):', '  eğer düğüm boş ise: dön', '  düğümü yaz', '  preorder(düğüm.sol)', '  preorder(düğüm.sağ)'],
      sira: ['yaz', 'sol', 'sag'],
      not: 'Pre-order, ağacı kopyalamak için kullanılır.',
    },
    postorder: {
      ad: 'Sonra kök dolaşma (post-order)',
      kod: ['postorder(düğüm):', '  eğer düğüm boş ise: dön', '  postorder(düğüm.sol)', '  postorder(düğüm.sağ)', '  düğümü yaz'],
      sira: ['sol', 'sag', 'yaz'],
      not: 'Post-order, ağacı silerken (önce çocuklar) kullanılır.',
    },
  };

  function dolas(kok, tur) {
    const t = DOLASMALAR[tur];
    const { k, s, kay } = hazirla(kok);
    const bitti = {};
    const satir = (adim) => 2 + t.sira.indexOf(adim);

    function gez(n) {
      if (!n) return;
      kay(0, `${n.d} düğümüne gelindi.`, Object.assign({}, bitti, { [n.d]: 'karsilastir' }));
      t.sira.forEach((adim) => {
        if (adim === 'yaz') {
          s.cikti.push(n.d);
          bitti[n.d] = 'ziyaret';
          kay(satir('yaz'), `${n.d} yazıldı (visit).`, Object.assign({}, bitti, { [n.d]: 'bulundu' }));
        } else {
          const cocuk = adim === 'sol' ? n.sol : n.sag;
          const ad = adim === 'sol' ? 'sol' : 'sağ';
          if (cocuk) {
            kay(satir(adim), `${n.d} düğümünün ${ad} alt ağacına (subtree) iniliyor.`, Object.assign({}, bitti, { [n.d]: 'yol' }));
            gez(cocuk);
          }
        }
      });
    }
    if (!s.kok) kay(1, 'Ağaç boş.');
    else gez(s.kok);
    kay(-1, `Bitti: ${s.cikti.join(', ')}. ${t.not}`, bitti);
    return { adimlar: k.adimlar, kod: t.kod, kok: s.kok };
  }

  /** Değer listesinden animasyonsuz BST oluşturur */
  function olustur(degerler) {
    let kok = null;
    degerler.forEach((v) => {
      if (!kok) { kok = dugum(v); return; }
      let n = kok;
      for (;;) {
        if (v === n.d) return;
        const yon = v < n.d ? 'sol' : 'sag';
        if (!n[yon]) { n[yon] = dugum(v); return; }
        n = n[yon];
      }
    });
    return kok;
  }

  function boyut(n) { return n ? 1 + boyut(n.sol) + boyut(n.sag) : 0; }
  function yukseklik(n) { return n ? 1 + Math.max(yukseklik(n.sol), yukseklik(n.sag)) : 0; }

  window.Algoritmalar.bst = { ekle, ara, sil, dolas, olustur, boyut, yukseklik, DOLASMALAR };
})();
