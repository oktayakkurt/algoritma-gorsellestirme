/* =========================================================
   Bağlı Liste (Linked List), Yığın (Stack), Kuyruk (Queue)
   Metinler iki dillidir: D('Türkçe', 'English')
   Durum biçimi:
     { mod: 'liste'|'yigin'|'kuyruk', dugumler:number[], renk:{i:sınıf},
       isaretci:{i:metin}, bekleyen:number|null, basIndeks?, sonIndeks? }
   Her işlem { adimlar, kod, sonuc } döndürür; sonuc = işlem sonrası liste.
   ========================================================= */
(function () {
  'use strict';
  const { Kaydedici, D } = window.Motor;

  // Sözde kodda ve açıklamalarda kullanılan adlar
  const BAS = { liste: D('baş', 'head'), yigin: D('tepe', 'top'), kuyruk: D('baş', 'head') };
  const YENI = D('yeni', 'new');
  const GECICI = D('geçici', 'temp');
  const ONCEKI = D('önceki', 'prev');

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
    const kod = D([
      `yeni = Düğüm(${v})  // node`,
      `yeni.sonraki = ${bas}  // next`,
      `${bas} = yeni`,
    ], [
      `new = Node(${v})`,
      `new.next = ${bas}`,
      `${bas} = new`,
    ]);
    d.bekleyen = v;
    kay(0, D(`${v} değerli yeni bir düğüm (node) oluşturuldu.`, `A new node with value ${v} is created.`));
    d.bekleyen = null;
    L.unshift(v);
    d.basIndeks = 1;
    kay(1, D(`Yeni düğümün "sonraki" (next) işaretçisi (pointer) eski ${bas} düğümünü gösteriyor.`,
      `The new node's next pointer now points to the old ${bas}.`), { 0: 'yeni' }, { 0: YENI });
    kay(2, D(`${bas} artık yeni düğümü gösteriyor. İşlem O(1) sürede bitti.`,
      `${bas} now points to the new node. Done in O(1) time.`), { 0: 'yeni' });
    return { adimlar: k.adimlar, kod, sonuc: L.slice() };
  }

  /* ---- Sona ekle (liste: dolaşarak, kuyruk: son işaretçisiyle) ---- */
  function sonaEkle(liste, v, mod) {
    const { k, d, L, kay } = hazirla(liste, mod);
    if (mod === 'kuyruk') {
      const kod = D([
        `yeni = Düğüm(${v})`,
        'eğer kuyruk boş ise: baş = son = yeni; dön',
        'son.sonraki = yeni',
        'son = yeni  // tail',
      ], [
        `new = Node(${v})`,
        'if queue is empty: head = tail = new; return',
        'tail.next = new',
        'tail = new',
      ]);
      d.bekleyen = v;
      kay(0, D(`${v} değerli yeni düğüm (node) oluşturuldu.`, `A new node with value ${v} is created.`));
      d.bekleyen = null;
      if (!L.length) {
        L.push(v);
        kay(1, D('Kuyruk boştu; baş (head) ve son (tail) yeni düğümü gösteriyor.',
          'The queue was empty; head and tail both point to the new node.'), { 0: 'yeni' });
      } else {
        L.push(v);
        d.sonIndeks = L.length - 2;
        kay(2, D('Eski son düğümün "sonraki" (next) işaretçisi yeni düğüme bağlandı.',
          'The old tail\'s next pointer is linked to the new node.'), { [L.length - 1]: 'yeni' }, { [L.length - 1]: YENI });
        kay(3, D('son (tail) artık yeni düğümü gösteriyor. Kuyruğa ekleme (enqueue) O(1).',
          'tail now points to the new node. Enqueue takes O(1) time.'), { [L.length - 1]: 'yeni' });
      }
      return { adimlar: k.adimlar, kod, sonuc: L.slice() };
    }

    const kod = D([
      `yeni = Düğüm(${v})`,
      'eğer baş boş ise: baş = yeni; dön',
      'geçici = baş',
      'geçici.sonraki boş değilken:',
      '  geçici = geçici.sonraki',
      'geçici.sonraki = yeni',
    ], [
      `new = Node(${v})`,
      'if head is null: head = new; return',
      'temp = head',
      'while temp.next is not null:',
      '  temp = temp.next',
      'temp.next = new',
    ]);
    d.bekleyen = v;
    kay(0, D(`${v} değerli yeni düğüm (node) oluşturuldu.`, `A new node with value ${v} is created.`));
    if (!L.length) {
      d.bekleyen = null;
      L.push(v);
      kay(1, D('Liste boştu; baş (head) yeni düğümü gösteriyor.', 'The list was empty; head now points to the new node.'), { 0: 'yeni' });
      return { adimlar: k.adimlar, kod, sonuc: L.slice() };
    }
    kay(2, D('geçici (temp) işaretçisi baştan başlıyor.', 'The temp pointer starts at the head.'), { 0: 'aktif' }, { 0: GECICI });
    for (let i = 0; i < L.length - 1; i++) {
      kay(4, D(`Sonraki düğüme geçiliyor (traverse): ${L[i + 1]}.`, `Moving to the next node: ${L[i + 1]}.`),
        { [i + 1]: 'aktif' }, { [i + 1]: GECICI });
    }
    d.bekleyen = null;
    L.push(v);
    kay(5, D('Son düğüm bulundu; "sonraki" (next) işaretçisi yeni düğüme bağlandı. Bu işlem O(n) sürdü.',
      'Found the last node; its next pointer is linked to the new node. This took O(n) time.'),
    { [L.length - 1]: 'yeni' });
    return { adimlar: k.adimlar, kod, sonuc: L.slice() };
  }

  /* ---- Belirli konuma ekle ---- */
  function konumaEkle(liste, i, v) {
    if (i === 0) return basaEkle(liste, v, 'liste');
    const { k, d, L, kay } = hazirla(liste, 'liste');
    const kod = D([
      'eğer i == 0 ise: başa ekle',
      'önceki = baş',
      'i-1 kez: önceki = önceki.sonraki',
      `yeni = Düğüm(${v})`,
      'yeni.sonraki = önceki.sonraki',
      'önceki.sonraki = yeni',
    ], [
      'if i == 0: insert at head',
      'prev = head',
      'repeat i-1 times: prev = prev.next',
      `new = Node(${v})`,
      'new.next = prev.next',
      'prev.next = new',
    ]);
    kay(1, D('önceki (prev) işaretçisi baştan başlıyor.', 'The prev pointer starts at the head.'), { 0: 'aktif' }, { 0: ONCEKI });
    for (let t = 1; t < i; t++) {
      kay(2, D(`İlerleniyor (traverse): önceki = ${L[t]}.`, `Moving forward: prev = ${L[t]}.`), { [t]: 'aktif' }, { [t]: ONCEKI });
    }
    d.bekleyen = v;
    kay(3, D(`${v} değerli yeni düğüm (node) oluşturuldu; ${i - 1}. düğümden sonra eklenecek.`,
      `A new node with value ${v} is created; it goes after node ${i - 1}.`), { [i - 1]: 'aktif' }, { [i - 1]: ONCEKI });
    d.bekleyen = null;
    L.splice(i, 0, v);
    kay(4, D('yeni.sonraki (next) = önceki.sonraki', 'new.next = prev.next'),
      { [i - 1]: 'aktif', [i]: 'yeni' }, { [i - 1]: ONCEKI, [i]: YENI });
    kay(5, D(`önceki.sonraki = yeni. ${v}, ${i}. konuma eklendi.`, `prev.next = new. ${v} is inserted at index ${i}.`), { [i]: 'yeni' });
    return { adimlar: k.adimlar, kod, sonuc: L.slice() };
  }

  /* ---- Baştan sil / pop / dequeue ---- */
  function bastanSil(liste, mod) {
    const { k, L, kay, bas } = hazirla(liste, mod);
    const islem = {
      liste: D('Baştan silme', 'Remove head'),
      yigin: D('Çıkarma (pop)', 'Pop'),
      kuyruk: D('Kuyruktan çıkarma (dequeue)', 'Dequeue'),
    }[mod];
    const kod = D([
      `eğer ${bas} boş ise: hata (boş yapı)`,
      `geçici = ${bas}`,
      `${bas} = ${bas}.sonraki`,
      'geçici.değer döndür; geçiciyi sil',
    ], [
      `if ${bas} is null: error (empty)`,
      `temp = ${bas}`,
      `${bas} = ${bas}.next`,
      'return temp.value; delete temp',
    ]);
    if (!L.length) {
      kay(0, D('Yapı boş; çıkarılacak eleman yok (underflow).', 'The structure is empty; there is nothing to remove (underflow).'));
      return { adimlar: k.adimlar, kod, sonuc: [] };
    }
    const v = L[0];
    kay(1, D(`geçici (temp) = ${bas} → ${v}.`, `temp = ${bas} → ${v}.`), { 0: 'silinecek' }, { 0: GECICI });
    L.shift();
    kay(2, D(`${bas} bir sonraki düğüme geçti; ${v} listeden ayrıldı.`, `${bas} moves to the next node; ${v} is unlinked.`),
      L.length ? { 0: 'aktif' } : {});
    kay(3, D(`${islem} tamamlandı: ${v} döndürüldü. Süre O(1).`, `${islem} done: returned ${v}. Time O(1).`));
    return { adimlar: k.adimlar, kod, sonuc: L.slice() };
  }

  /* ---- Sondan sil (tek yönlü listede O(n)) ---- */
  function sondanSil(liste) {
    const { k, L, kay } = hazirla(liste, 'liste');
    const kod = D([
      'eğer baş boş ise: dön',
      'eğer tek düğüm varsa: baş = boş; dön',
      'önceki = baş',
      'önceki.sonraki.sonraki boş değilken:',
      '  önceki = önceki.sonraki',
      'önceki.sonraki = boş',
    ], [
      'if head is null: return',
      'if there is one node: head = null; return',
      'prev = head',
      'while prev.next.next is not null:',
      '  prev = prev.next',
      'prev.next = null',
    ]);
    if (!L.length) {
      kay(0, D('Liste boş; silinecek düğüm yok.', 'The list is empty; there is no node to remove.'));
      return { adimlar: k.adimlar, kod, sonuc: [] };
    }
    if (L.length === 1) {
      const v = L[0];
      kay(1, D(`Tek düğüm var (${v}); siliniyor.`, `There is only one node (${v}); removing it.`), { 0: 'silinecek' });
      L.pop();
      kay(1, D('Liste artık boş.', 'The list is now empty.'));
      return { adimlar: k.adimlar, kod, sonuc: [] };
    }
    kay(2, D('önceki (prev) baştan başlıyor; sondan bir önceki düğüm aranıyor.',
      'prev starts at the head; looking for the second-to-last node.'), { 0: 'aktif' }, { 0: ONCEKI });
    for (let i = 1; i < L.length - 1; i++) {
      kay(4, D(`İlerleniyor (traverse): önceki = ${L[i]}.`, `Moving forward: prev = ${L[i]}.`), { [i]: 'aktif' }, { [i]: ONCEKI });
    }
    const son = L.length - 1;
    kay(5, D(`${L[son]} silinecek.`, `${L[son]} will be removed.`), { [son - 1]: 'aktif', [son]: 'silinecek' }, { [son - 1]: ONCEKI });
    const v = L.pop();
    kay(5, D(`önceki.sonraki = boş (null). ${v} silindi. Süre O(n).`, `prev.next = null. ${v} is removed. Time O(n).`));
    return { adimlar: k.adimlar, kod, sonuc: L.slice() };
  }

  /* ---- Ara ---- */
  function ara(liste, v) {
    const { k, L, kay } = hazirla(liste, 'liste');
    const kod = D([
      'geçici = baş;  i = 0',
      'geçici boş değilken:',
      `  eğer geçici.değer == ${v} ise: i döndür`,
      '  geçici = geçici.sonraki;  i++',
      'bulunamadı: -1 döndür',
    ], [
      'temp = head;  i = 0',
      'while temp is not null:',
      `  if temp.value == ${v}: return i`,
      '  temp = temp.next;  i++',
      'not found: return -1',
    ]);
    for (let i = 0; i < L.length; i++) {
      kay(2, D(`${L[i]} == ${v} mi?`, `Is ${L[i]} == ${v}?`), { [i]: 'karsilastir' }, { [i]: GECICI });
      if (L[i] === v) {
        kay(2, D(`Bulundu (found)! ${v}, ${i}. konumda.`, `Found! ${v} is at index ${i}.`), { [i]: 'bulundu' });
        return { adimlar: k.adimlar, kod, sonuc: L.slice() };
      }
    }
    kay(4, D(`${v} listede yok. Doğrusal arama (linear search) O(n).`, `${v} is not in the list. Linear search takes O(n) time.`));
    return { adimlar: k.adimlar, kod, sonuc: L.slice() };
  }

  /* ---- Tepeye / başa bak (peek) ---- */
  function bak(liste, mod) {
    const { k, L, kay, bas } = hazirla(liste, mod);
    const kod = D([`eğer ${bas} boş ise: hata`, `${bas}.değer döndür   // peek`],
      [`if ${bas} is null: error`, `return ${bas}.value`]);
    if (!L.length) kay(0, D('Yapı boş; bakılacak eleman yok.', 'The structure is empty; there is nothing to peek at.'));
    else kay(1, D(`${bas} elemanı: ${L[0]} (yapı değişmedi). Süre O(1).`,
      `The ${bas} element is ${L[0]} (nothing changes). Time O(1).`), { 0: 'bulundu' });
    return { adimlar: k.adimlar, kod, sonuc: L.slice() };
  }

  window.Algoritmalar.liste = {
    basaEkle, sonaEkle, konumaEkle, bastanSil, sondanSil, ara, bak,
    modlar: {
      liste: {
        ad: D('Bağlı Liste', 'Linked List'), ing: D('Linked List', ''),
        aciklama: D(
          'Her düğüm (node) bir değer ve bir sonraki düğümü gösteren işaretçi (pointer) tutar. Başa ekleme O(1), ama bir konuma ulaşmak için baştan dolaşmak (traverse) gerekir: O(n).',
          'Each node holds a value and a pointer to the next node. Inserting at the head is O(1), but reaching a given position means walking from the head: O(n).'),
      },
      yigin: {
        ad: D('Yığın', 'Stack'), ing: D('Stack', ''),
        aciklama: D(
          'Son giren ilk çıkar (LIFO – Last In, First Out). Üst üste konmuş tabaklar gibi: ekleme (push) ve çıkarma (pop) hep tepeden (top) yapılır. Hepsi O(1).',
          'Last In, First Out (LIFO). Like a pile of plates: push and pop always happen at the top. Every operation is O(1).'),
      },
      kuyruk: {
        ad: D('Kuyruk', 'Queue'), ing: D('Queue', ''),
        aciklama: D(
          'İlk giren ilk çıkar (FIFO – First In, First Out). Market kuyruğu gibi: ekleme (enqueue) sondan (tail), çıkarma (dequeue) baştan (head) yapılır. Hepsi O(1).',
          'First In, First Out (FIFO). Like a checkout line: enqueue adds at the tail and dequeue removes from the head. Every operation is O(1).'),
      },
    },
  };
})();
