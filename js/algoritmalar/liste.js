/* =========================================================
   Bağlı Liste (Linked List), Yığın (Stack), Kuyruk (Queue)
   Durum biçimi:
     { mod: 'liste'|'yigin'|'kuyruk', dugumler:number[], renk:{i:sınıf},
       isaretci:{i:metin}, bekleyen:number|null, basIndeks?, sonIndeks? }
   Her işlem { adimlar, kod, sonuc } döndürür; sonuc = işlem sonrası liste.
   ========================================================= */
(function () {
  'use strict';
  const { Kaydedici } = window.Motor;

  const BAS = { liste: 'baş', yigin: 'tepe', kuyruk: 'baş' };

  function hazirla(liste, mod) {
    const k = new Kaydedici();
    const d = { mod, dugumler: liste.slice(), renk: {}, isaretci: {}, bekleyen: null };
    const kay = (satir, aciklama, renk, isaretci) => {
      d.renk = renk || {};
      d.isaretci = isaretci || {};
      k.kaydet(d, satir, aciklama);
      delete d.basIndeks;
      delete d.sonIndeks;
    };
    return { k, d, L: d.dugumler, kay, bas: BAS[mod] };
  }

  /* ---- Başa ekle  /  Yığına ekle (push) ---- */
  function basaEkle(liste, v, mod) {
    const { k, d, L, kay, bas } = hazirla(liste, mod);
    const kod = [
      `yeni = Düğüm(${v})  // node`,
      `yeni.sonraki = ${bas}  // next`,
      `${bas} = yeni`,
    ];
    d.bekleyen = v;
    kay(0, `${v} değerli yeni bir düğüm (node) oluşturuldu.`);
    d.bekleyen = null;
    L.unshift(v);
    d.basIndeks = 1;
    kay(1, `Yeni düğümün "sonraki" (next) işaretçisi (pointer) eski ${bas} düğümünü gösteriyor.`, { 0: 'yeni' }, { 0: 'yeni' });
    kay(2, `${bas} artık yeni düğümü gösteriyor. İşlem O(1) sürede bitti.`, { 0: 'yeni' });
    return { adimlar: k.adimlar, kod, sonuc: L.slice() };
  }

  /* ---- Sona ekle (liste: dolaşarak, kuyruk: son işaretçisiyle) ---- */
  function sonaEkle(liste, v, mod) {
    const { k, d, L, kay } = hazirla(liste, mod);
    if (mod === 'kuyruk') {
      const kod = [
        `yeni = Düğüm(${v})`,
        'eğer kuyruk boş ise: baş = son = yeni; dön',
        'son.sonraki = yeni',
        'son = yeni  // tail',
      ];
      d.bekleyen = v;
      kay(0, `${v} değerli yeni düğüm (node) oluşturuldu.`);
      d.bekleyen = null;
      if (!L.length) {
        L.push(v);
        kay(1, 'Kuyruk boştu; baş (head) ve son (tail) yeni düğümü gösteriyor.', { 0: 'yeni' });
      } else {
        L.push(v);
        d.sonIndeks = L.length - 2;
        kay(2, 'Eski son düğümün "sonraki" (next) işaretçisi yeni düğüme bağlandı.', { [L.length - 1]: 'yeni' }, { [L.length - 1]: 'yeni' });
        kay(3, 'son (tail) artık yeni düğümü gösteriyor. Kuyruğa ekleme (enqueue) O(1).', { [L.length - 1]: 'yeni' });
      }
      return { adimlar: k.adimlar, kod, sonuc: L.slice() };
    }

    const kod = [
      `yeni = Düğüm(${v})`,
      'eğer baş boş ise: baş = yeni; dön',
      'geçici = baş',
      'geçici.sonraki boş değilken:',
      '  geçici = geçici.sonraki',
      'geçici.sonraki = yeni',
    ];
    d.bekleyen = v;
    kay(0, `${v} değerli yeni düğüm (node) oluşturuldu.`);
    if (!L.length) {
      d.bekleyen = null;
      L.push(v);
      kay(1, 'Liste boştu; baş (head) yeni düğümü gösteriyor.', { 0: 'yeni' });
      return { adimlar: k.adimlar, kod, sonuc: L.slice() };
    }
    kay(2, 'geçici (temp) işaretçisi baştan başlıyor.', { 0: 'aktif' }, { 0: 'geçici' });
    for (let i = 0; i < L.length - 1; i++) {
      kay(4, `Sonraki düğüme geçiliyor (traverse): ${L[i + 1]}.`, { [i + 1]: 'aktif' }, { [i + 1]: 'geçici' });
    }
    d.bekleyen = null;
    L.push(v);
    kay(5, `Son düğüm bulundu; "sonraki" (next) işaretçisi yeni düğüme bağlandı. Bu işlem O(n) sürdü.`,
      { [L.length - 1]: 'yeni' });
    return { adimlar: k.adimlar, kod, sonuc: L.slice() };
  }

  /* ---- Belirli konuma ekle ---- */
  function konumaEkle(liste, i, v) {
    if (i === 0) return basaEkle(liste, v, 'liste');
    const { k, d, L, kay } = hazirla(liste, 'liste');
    const kod = [
      'eğer i == 0 ise: başa ekle',
      'önceki = baş',
      'i-1 kez: önceki = önceki.sonraki',
      `yeni = Düğüm(${v})`,
      'yeni.sonraki = önceki.sonraki',
      'önceki.sonraki = yeni',
    ];
    kay(1, 'önceki (prev) işaretçisi baştan başlıyor.', { 0: 'aktif' }, { 0: 'önceki' });
    for (let t = 1; t < i; t++) {
      kay(2, `İlerleniyor (traverse): önceki = ${L[t]}.`, { [t]: 'aktif' }, { [t]: 'önceki' });
    }
    d.bekleyen = v;
    kay(3, `${v} değerli yeni düğüm (node) oluşturuldu; ${i - 1}. düğümden sonra eklenecek.`, { [i - 1]: 'aktif' }, { [i - 1]: 'önceki' });
    d.bekleyen = null;
    L.splice(i, 0, v);
    kay(4, 'yeni.sonraki (next) = önceki.sonraki', { [i - 1]: 'aktif', [i]: 'yeni' }, { [i - 1]: 'önceki', [i]: 'yeni' });
    kay(5, `önceki.sonraki = yeni. ${v}, ${i}. konuma eklendi.`, { [i]: 'yeni' });
    return { adimlar: k.adimlar, kod, sonuc: L.slice() };
  }

  /* ---- Baştan sil / pop / dequeue ---- */
  function bastanSil(liste, mod) {
    const { k, L, kay, bas } = hazirla(liste, mod);
    const islem = { liste: 'Baştan silme', yigin: 'Çıkarma (pop)', kuyruk: 'Kuyruktan çıkarma (dequeue)' }[mod];
    const kod = [
      `eğer ${bas} boş ise: hata (boş yapı)`,
      `geçici = ${bas}`,
      `${bas} = ${bas}.sonraki`,
      'geçici.değer döndür; geçiciyi sil',
    ];
    if (!L.length) {
      kay(0, 'Yapı boş; çıkarılacak eleman yok (underflow).');
      return { adimlar: k.adimlar, kod, sonuc: [] };
    }
    const v = L[0];
    kay(1, `geçici (temp) = ${bas} → ${v}.`, { 0: 'silinecek' }, { 0: 'geçici' });
    L.shift();
    kay(2, `${bas} bir sonraki düğüme geçti; ${v} listeden ayrıldı.`, L.length ? { 0: 'aktif' } : {});
    kay(3, `${islem} tamamlandı: ${v} döndürüldü. Süre O(1).`);
    return { adimlar: k.adimlar, kod, sonuc: L.slice() };
  }

  /* ---- Sondan sil (tek yönlü listede O(n)) ---- */
  function sondanSil(liste) {
    const { k, L, kay } = hazirla(liste, 'liste');
    const kod = [
      'eğer baş boş ise: dön',
      'eğer tek düğüm varsa: baş = boş; dön',
      'önceki = baş',
      'önceki.sonraki.sonraki boş değilken:',
      '  önceki = önceki.sonraki',
      'önceki.sonraki = boş',
    ];
    if (!L.length) {
      kay(0, 'Liste boş; silinecek düğüm yok.');
      return { adimlar: k.adimlar, kod, sonuc: [] };
    }
    if (L.length === 1) {
      const v = L[0];
      kay(1, `Tek düğüm var (${v}); siliniyor.`, { 0: 'silinecek' });
      L.pop();
      kay(1, 'Liste artık boş.');
      return { adimlar: k.adimlar, kod, sonuc: [] };
    }
    kay(2, 'önceki (prev) baştan başlıyor; sondan bir önceki düğüm aranıyor.', { 0: 'aktif' }, { 0: 'önceki' });
    for (let i = 1; i < L.length - 1; i++) {
      kay(4, `İlerleniyor (traverse): önceki = ${L[i]}.`, { [i]: 'aktif' }, { [i]: 'önceki' });
    }
    const son = L.length - 1;
    kay(5, `${L[son]} silinecek.`, { [son - 1]: 'aktif', [son]: 'silinecek' }, { [son - 1]: 'önceki' });
    const v = L.pop();
    kay(5, `önceki.sonraki = boş (null). ${v} silindi. Süre O(n).`);
    return { adimlar: k.adimlar, kod, sonuc: L.slice() };
  }

  /* ---- Ara ---- */
  function ara(liste, v) {
    const { k, L, kay } = hazirla(liste, 'liste');
    const kod = [
      'geçici = baş;  i = 0',
      'geçici boş değilken:',
      `  eğer geçici.değer == ${v} ise: i döndür`,
      '  geçici = geçici.sonraki;  i++',
      'bulunamadı: -1 döndür',
    ];
    for (let i = 0; i < L.length; i++) {
      kay(2, `${L[i]} == ${v} mi?`, { [i]: 'karsilastir' }, { [i]: 'geçici' });
      if (L[i] === v) {
        kay(2, `Bulundu (found)! ${v}, ${i}. konumda.`, { [i]: 'bulundu' });
        return { adimlar: k.adimlar, kod, sonuc: L.slice() };
      }
    }
    kay(4, `${v} listede yok. Doğrusal arama (linear search) O(n).`);
    return { adimlar: k.adimlar, kod, sonuc: L.slice() };
  }

  /* ---- Tepeye / başa bak (peek) ---- */
  function bak(liste, mod) {
    const { k, L, kay, bas } = hazirla(liste, mod);
    const kod = [`eğer ${bas} boş ise: hata`, `${bas}.değer döndür   // peek`];
    if (!L.length) kay(0, 'Yapı boş; bakılacak eleman yok.');
    else kay(1, `${bas} elemanı: ${L[0]} (yapı değişmedi). Süre O(1).`, { 0: 'bulundu' });
    return { adimlar: k.adimlar, kod, sonuc: L.slice() };
  }

  window.Algoritmalar.liste = {
    basaEkle, sonaEkle, konumaEkle, bastanSil, sondanSil, ara, bak,
    modlar: {
      liste: {
        ad: 'Bağlı Liste', ing: 'Linked List',
        aciklama: 'Her düğüm (node) bir değer ve bir sonraki düğümü gösteren işaretçi (pointer) tutar. Başa ekleme O(1), ama bir konuma ulaşmak için baştan dolaşmak (traverse) gerekir: O(n).',
      },
      yigin: {
        ad: 'Yığın', ing: 'Stack',
        aciklama: 'Son giren ilk çıkar (LIFO – Last In, First Out). Üst üste konmuş tabaklar gibi: ekleme (push) ve çıkarma (pop) hep tepeden (top) yapılır. Hepsi O(1).',
      },
      kuyruk: {
        ad: 'Kuyruk', ing: 'Queue',
        aciklama: 'İlk giren ilk çıkar (FIFO – First In, First Out). Market kuyruğu gibi: ekleme (enqueue) sondan (tail), çıkarma (dequeue) baştan (head) yapılır. Hepsi O(1).',
      },
    },
  };
})();
