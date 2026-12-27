/* =========================================================
   İkili Arama Ağacı (Binary Search Tree, BST)
   Metinler iki dillidir: D('Türkçe', 'English')
   Düğüm: { d: değer, sol: Düğüm|null, sag: Düğüm|null }
   Durum: { kok, renk:{değer:sınıf}, cikti:number[] }
   Her işlem { adimlar, kod, kok } döndürür (kok = işlem sonrası ağaç).
   ========================================================= */
(function () {
  'use strict';
  const { Kaydedici, kopya, D } = window.Motor;

  // Yön sözcükleri: "sola gidiliyor" / "going left"
  const YON = {
    sola: D('sola', 'left'), saga: D('sağa', 'right'),
    sol: D('sol', 'left'), sag: D('sağ', 'right'),
  };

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
    const kod = D([
      'eğer ağaç boş ise: kök = yeni düğüm; dön',
      'düğüm = kök',
      'döngü:',
      '  eğer değer == düğüm.değer: zaten var, dön',
      '  eğer değer < düğüm.değer: sola git (yoksa sol = yeni)',
      '  değilse: sağa git (yoksa sağ = yeni)',
    ], [
      'if tree is empty: root = new node; return',
      'node = root',
      'loop:',
      '  if value == node.value: already there, return',
      '  if value < node.value: go left (if empty, left = new)',
      '  else: go right (if empty, right = new)',
    ]);
    if (!s.kok) {
      s.kok = dugum(deger);
      kay(0, D(`Ağaç boştu; ${deger} kök (root) oldu.`, `The tree was empty; ${deger} becomes the root.`), { [deger]: 'yeni' });
      return { adimlar: k.adimlar, kod, kok: s.kok };
    }
    let n = s.kok;
    const yol = {};
    kay(1, D(`${deger} ekleniyor. Kökten (root) başlanıyor.`, `Inserting ${deger}. Starting at the root.`), { [n.d]: 'karsilastir' });
    for (;;) {
      if (deger === n.d) {
        kay(3, D(`${deger} ağaçta zaten var; BST'de aynı değer iki kez tutulmaz.`,
          `${deger} is already in the tree; a BST does not store the same value twice.`), { [n.d]: 'bulundu' });
        return { adimlar: k.adimlar, kod, kok: s.kok };
      }
      yol[n.d] = 'yol';
      const sola = deger < n.d;
      const yon = sola ? 'sol' : 'sag';
      const isaret = sola ? '<' : '>';
      if (!n[yon]) {
        kay(sola ? 4 : 5, D(`${deger} ${isaret} ${n.d} ve ${sola ? YON.sol : YON.sag} çocuk (child) boş: buraya eklenecek.`,
          `${deger} ${isaret} ${n.d} and the ${sola ? YON.sol : YON.sag} child is empty: it goes here.`),
        Object.assign({}, yol, { [n.d]: 'karsilastir' }));
        n[yon] = dugum(deger);
        kay(sola ? 4 : 5, D(`${deger}, ${n.d} düğümünün ${sola ? YON.sol : YON.sag} çocuğu oldu. Yaprak (leaf) olarak eklendi.`,
          `${deger} becomes the ${sola ? YON.sol : YON.sag} child of ${n.d}, added as a leaf.`),
        Object.assign({}, yol, { [deger]: 'yeni' }));
        return { adimlar: k.adimlar, kod, kok: s.kok };
      }
      kay(sola ? 4 : 5, D(`${deger} ${isaret} ${n.d}: ${sola ? YON.sola : YON.saga} gidiliyor.`,
        `${deger} ${isaret} ${n.d}: going ${sola ? YON.sola : YON.saga}.`),
      Object.assign({}, yol, { [n.d]: 'karsilastir' }));
      n = n[yon];
      kay(2, D(`Şu anki düğüm: ${n.d}.`, `Current node: ${n.d}.`), Object.assign({}, yol, { [n.d]: 'karsilastir' }));
    }
  }

  /* ---------------- Arama (search) ---------------- */
  function ara(kok, deger) {
    const { k, s, kay } = hazirla(kok);
    const kod = D([
      'düğüm = kök',
      'düğüm boş değilken:',
      '  eğer değer == düğüm.değer: bulundu',
      '  eğer değer < düğüm.değer: düğüm = düğüm.sol',
      '  değilse: düğüm = düğüm.sağ',
      'bulunamadı',
    ], [
      'node = root',
      'while node is not null:',
      '  if value == node.value: found',
      '  if value < node.value: node = node.left',
      '  else: node = node.right',
      'not found',
    ]);
    let n = s.kok;
    const yol = {};
    let adim = 0;
    kay(0, D(`${deger} aranıyor. Kökten (root) başlanıyor.`, `Searching for ${deger}. Starting at the root.`),
      n ? { [n.d]: 'karsilastir' } : {});
    while (n) {
      adim++;
      if (deger === n.d) {
        kay(2, D(`Bulundu (found)! ${adim} karşılaştırmada. Süre ağacın yüksekliğiyle (height) orantılı: O(h).`,
          `Found! It took ${adim} comparisons. The time grows with the height of the tree: O(h).`),
        Object.assign({}, yol, { [n.d]: 'bulundu' }));
        return { adimlar: k.adimlar, kod, kok: s.kok };
      }
      yol[n.d] = 'yol';
      const sola = deger < n.d;
      kay(sola ? 3 : 4, D(`${deger} ${sola ? '<' : '>'} ${n.d}: ${sola ? YON.sol : YON.sag} alt ağaca (subtree) gidiliyor.`,
        `${deger} ${sola ? '<' : '>'} ${n.d}: going to the ${sola ? YON.sol : YON.sag} subtree.`),
      Object.assign({}, yol, { [n.d]: 'karsilastir' }));
      n = sola ? n.sol : n.sag;
      if (n) kay(1, D(`Şu anki düğüm: ${n.d}.`, `Current node: ${n.d}.`), Object.assign({}, yol, { [n.d]: 'karsilastir' }));
    }
    kay(5, D(`Boş bir dala (null) ulaşıldı: ${deger} ağaçta yok.`, `Reached an empty branch (null): ${deger} is not in the tree.`), yol);
    return { adimlar: k.adimlar, kod, kok: s.kok };
  }

  /* ---------------- Silme (delete) ---------------- */
  function sil(kok, deger) {
    const { k, s, kay } = hazirla(kok);
    const kod = D([
      'silinecek düğümü ara',
      'durum 1 – yaprak (leaf): doğrudan kaldır',
      'durum 2 – tek çocuk: çocuğu ebeveyne (parent) bağla',
      'durum 3 – iki çocuk: ardılı (successor) bul',
      '  = sağ alt ağacın en küçüğü',
      '  değeri ardılla değiştir, ardılı sil',
    ], [
      'find the node to delete',
      'case 1 – leaf: just remove it',
      'case 2 – one child: link the child to the parent',
      'case 3 – two children: find the successor',
      '  = the smallest value in the right subtree',
      '  copy the successor\'s value, delete the successor',
    ]);
    let ebeveyn = null;
    let n = s.kok;
    const yol = {};
    while (n && n.d !== deger) {
      yol[n.d] = 'yol';
      const sola = deger < n.d;
      kay(0, D(`${deger} ${sola ? '<' : '>'} ${n.d}: ${sola ? YON.sola : YON.saga} gidiliyor.`,
        `${deger} ${sola ? '<' : '>'} ${n.d}: going ${sola ? YON.sola : YON.saga}.`),
      Object.assign({}, yol, { [n.d]: 'karsilastir' }));
      ebeveyn = n;
      n = sola ? n.sol : n.sag;
    }
    if (!n) {
      kay(0, D(`${deger} ağaçta yok; silinecek bir şey yok.`, `${deger} is not in the tree; nothing to delete.`), yol);
      return { adimlar: k.adimlar, kod, kok: s.kok };
    }
    kay(0, D(`${deger} bulundu.`, `Found ${deger}.`), { [n.d]: 'silinecek' });

    const bagla = (eski, yeni) => {
      if (!ebeveyn) s.kok = yeni;
      else if (ebeveyn.sol === eski) ebeveyn.sol = yeni;
      else ebeveyn.sag = yeni;
    };

    if (!n.sol && !n.sag) {
      kay(1, D(`${deger} bir yaprak (leaf), çocuğu yok: doğrudan kaldırılıyor.`,
        `${deger} is a leaf with no children: it is simply removed.`), { [n.d]: 'silinecek' });
      bagla(n, null);
      kay(1, D(`${deger} silindi.`, `${deger} is deleted.`));
    } else if (!n.sol || !n.sag) {
      const cocuk = n.sol || n.sag;
      kay(2, D(`${deger} düğümünün tek çocuğu (child) var: ${cocuk.d}. Çocuk, ${deger} yerine geçecek.`,
        `${deger} has one child: ${cocuk.d}. The child takes ${deger}'s place.`),
      { [n.d]: 'silinecek', [cocuk.d]: 'ardil' });
      bagla(n, cocuk);
      kay(2, D(`${deger} silindi; ${cocuk.d} yukarı bağlandı.`, `${deger} is deleted; ${cocuk.d} is linked up.`), { [cocuk.d]: 'ardil' });
    } else {
      kay(3, D(`${deger} düğümünün iki çocuğu var. Ardıl (successor) aranıyor: sağ alt ağacın en küçüğü.`,
        `${deger} has two children. Looking for its successor: the smallest value in the right subtree.`),
      { [n.d]: 'silinecek' });
      let ae = n;
      let a = n.sag;
      kay(4, D(`Sağ alt ağaca geçildi: ${a.d}. Şimdi en sola gidilecek.`,
        `Moved to the right subtree: ${a.d}. Now go as far left as possible.`), { [n.d]: 'silinecek', [a.d]: 'karsilastir' });
      while (a.sol) {
        ae = a;
        a = a.sol;
        kay(4, D(`Sola gidiliyor: ${a.d}.`, `Going left: ${a.d}.`), { [n.d]: 'silinecek', [a.d]: 'karsilastir' });
      }
      kay(4, D(`Ardıl (successor) = ${a.d}.`, `Successor = ${a.d}.`), { [n.d]: 'silinecek', [a.d]: 'ardil' });
      const ardil = a.d;
      if (ae === n) ae.sag = a.sag; else ae.sol = a.sag;
      n.d = ardil;
      kay(5, D(`${deger} yerine ${ardil} yazıldı ve eski ${ardil} düğümü kaldırıldı. BST kuralı korunuyor.`,
        `${ardil} replaces ${deger}, and the old ${ardil} node is removed. The BST rule still holds.`),
      { [ardil]: 'ardil' });
    }
    return { adimlar: k.adimlar, kod, kok: s.kok };
  }

  /* ---------------- Dolaşma (traversal) ---------------- */
  const DOLASMALAR = {
    inorder: {
      ad: D('Sıralı dolaşma (in-order)', 'In-order traversal'),
      kod: D(['inorder(düğüm):', '  eğer düğüm boş ise: dön', '  inorder(düğüm.sol)', '  düğümü yaz', '  inorder(düğüm.sağ)'],
        ['inorder(node):', '  if node is null: return', '  inorder(node.left)', '  visit node', '  inorder(node.right)']),
      sira: ['sol', 'yaz', 'sag'],
      not: D('BST\'de in-order dolaşma değerleri küçükten büyüğe verir.', 'In a BST, in-order traversal gives the values from smallest to largest.'),
    },
    preorder: {
      ad: D('Önce kök dolaşma (pre-order)', 'Pre-order traversal'),
      kod: D(['preorder(düğüm):', '  eğer düğüm boş ise: dön', '  düğümü yaz', '  preorder(düğüm.sol)', '  preorder(düğüm.sağ)'],
        ['preorder(node):', '  if node is null: return', '  visit node', '  preorder(node.left)', '  preorder(node.right)']),
      sira: ['yaz', 'sol', 'sag'],
      not: D('Pre-order, ağacı kopyalamak için kullanılır.', 'Pre-order is used to copy a tree.'),
    },
    postorder: {
      ad: D('Sonra kök dolaşma (post-order)', 'Post-order traversal'),
      kod: D(['postorder(düğüm):', '  eğer düğüm boş ise: dön', '  postorder(düğüm.sol)', '  postorder(düğüm.sağ)', '  düğümü yaz'],
        ['postorder(node):', '  if node is null: return', '  postorder(node.left)', '  postorder(node.right)', '  visit node']),
      sira: ['sol', 'sag', 'yaz'],
      not: D('Post-order, ağacı silerken (önce çocuklar) kullanılır.', 'Post-order is used to delete a tree (children first).'),
    },
  };

  function dolas(kok, tur) {
    const t = DOLASMALAR[tur];
    const { k, s, kay } = hazirla(kok);
    const bitti = {};
    const satir = (adim) => 2 + t.sira.indexOf(adim);

    function gez(n) {
      if (!n) return;
      kay(0, D(`${n.d} düğümüne gelindi.`, `Arrived at node ${n.d}.`), Object.assign({}, bitti, { [n.d]: 'karsilastir' }));
      t.sira.forEach((adim) => {
        if (adim === 'yaz') {
          s.cikti.push(n.d);
          bitti[n.d] = 'ziyaret';
          kay(satir('yaz'), D(`${n.d} yazıldı (visit).`, `Visit ${n.d}.`), Object.assign({}, bitti, { [n.d]: 'bulundu' }));
        } else {
          const cocuk = adim === 'sol' ? n.sol : n.sag;
          const ad = adim === 'sol' ? YON.sol : YON.sag;
          if (cocuk) {
            kay(satir(adim), D(`${n.d} düğümünün ${ad} alt ağacına (subtree) iniliyor.`,
              `Going down into the ${ad} subtree of ${n.d}.`), Object.assign({}, bitti, { [n.d]: 'yol' }));
            gez(cocuk);
          }
        }
      });
    }
    if (!s.kok) kay(1, D('Ağaç boş.', 'The tree is empty.'));
    else gez(s.kok);
    kay(-1, D(`Bitti: ${s.cikti.join(', ')}. ${t.not}`, `Done: ${s.cikti.join(', ')}. ${t.not}`), bitti);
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
