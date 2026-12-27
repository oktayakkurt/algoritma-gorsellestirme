/* =========================================================
   Graf (Graph) algoritmaları: BFS, DFS, Dijkstra
   Graf: { dugumler:[{x,y}], kenarlar:[[u, v, ağırlık]] }  (yönsüz / undirected)
   Durum: { dugumRenk:{id:sınıf}, kenarRenk:{"u-v":sınıf},
            yapi:{ad, icerik:[]}, mesafe:{id:sayı}|null, sira:[ziyaret sırası] }
   ========================================================= */
(function () {
  'use strict';
  const { Kaydedici } = window.Motor;

  const ORNEKLER = {
    ornek1: {
      ad: 'Örnek 1 – genel graf',
      dugumler: [
        { x: 70, y: 200 }, { x: 200, y: 80 }, { x: 200, y: 320 }, { x: 340, y: 80 },
        { x: 340, y: 320 }, { x: 460, y: 200 }, { x: 580, y: 80 }, { x: 580, y: 320 },
      ],
      kenarlar: [
        [0, 1, 4], [0, 2, 2], [1, 2, 5], [1, 3, 6], [2, 4, 8], [3, 4, 3],
        [3, 5, 2], [4, 5, 4], [5, 6, 5], [5, 7, 7], [6, 7, 1],
      ],
    },
    ornek2: {
      ad: 'Örnek 2 – ızgara (grid)',
      dugumler: [
        { x: 140, y: 70 }, { x: 320, y: 70 }, { x: 500, y: 70 },
        { x: 140, y: 200 }, { x: 320, y: 200 }, { x: 500, y: 200 },
        { x: 140, y: 330 }, { x: 320, y: 330 }, { x: 500, y: 330 },
      ],
      kenarlar: [
        [0, 1, 3], [1, 2, 1], [3, 4, 4], [4, 5, 2], [6, 7, 6], [7, 8, 1],
        [0, 3, 2], [3, 6, 5], [1, 4, 7], [4, 7, 1], [2, 5, 9], [5, 8, 3],
      ],
    },
    ornek3: {
      ad: 'Örnek 3 – ağaç (tree)',
      dugumler: [
        { x: 320, y: 50 }, { x: 170, y: 160 }, { x: 470, y: 160 }, { x: 90, y: 290 },
        { x: 250, y: 290 }, { x: 400, y: 290 }, { x: 550, y: 290 },
      ],
      kenarlar: [[0, 1, 2], [0, 2, 5], [1, 3, 1], [1, 4, 4], [2, 5, 3], [2, 6, 2]],
    },
  };

  const anahtar = (u, v) => (u < v ? `${u}-${v}` : `${v}-${u}`);

  /** Komşuluk listesi (adjacency list); komşular küçükten büyüğe sıralı */
  function komsuluk(graf) {
    const kom = graf.dugumler.map(() => []);
    graf.kenarlar.forEach(([u, v, w]) => { kom[u].push({ v, w }); kom[v].push({ v: u, w }); });
    kom.forEach((l) => l.sort((a, b) => a.v - b.v));
    return kom;
  }

  function hazirla(yapiAdi) {
    const k = new Kaydedici();
    const s = { dugumRenk: {}, kenarRenk: {}, yapi: { ad: yapiAdi, icerik: [] }, mesafe: null, sira: [] };
    const kay = (satir, aciklama, gecici) => {
      // gecici: { dugum:{id:sınıf}, kenar:{"u-v":sınıf} } yalnızca bu adım için
      const durum = {
        dugumRenk: Object.assign({}, s.dugumRenk, gecici && gecici.dugum),
        kenarRenk: Object.assign({}, s.kenarRenk, gecici && gecici.kenar),
        yapi: s.yapi, mesafe: s.mesafe, sira: s.sira,
      };
      k.kaydet(durum, satir, aciklama);
    };
    return { k, s, kay };
  }

  /* ---------------- BFS ---------------- */
  const bfs = {
    ad: 'Genişlik Öncelikli Arama',
    ing: 'Breadth-First Search (BFS)',
    aciklama: 'Başlangıç düğümünden (source) dalga gibi yayılır: önce tüm komşular (neighbors), sonra onların komşuları. Kuyruk (queue) kullanır. Ağırlıksız (unweighted) graflarda en kısa yolu (shortest path) bulur.',
    karmasiklik: { ortalama: 'O(V + E)', bellek: 'O(V)' },
    yapiAdi: 'Kuyruk (Queue)',
    kod: [
      'başlangıcı işaretle, kuyruğa ekle',
      'kuyruk boş değilken:',
      '  u = kuyruktan çıkar  // dequeue',
      '  u\'nun her komşusu v için:',
      '    eğer v işaretlenmediyse:',
      '      v\'yi işaretle, kuyruğa ekle  // enqueue',
      'bitti',
    ],
    calistir(graf, bas) {
      const kom = komsuluk(graf);
      const { k, s, kay } = hazirla(this.yapiAdi);
      const isaretli = new Set([bas]);
      s.yapi.icerik.push(bas);
      s.dugumRenk[bas] = 'sirada';
      kay(0, `${bas} işaretlendi (visited) ve kuyruğa (queue) eklendi.`);
      while (s.yapi.icerik.length) {
        const u = s.yapi.icerik.shift();
        s.sira.push(u);
        s.dugumRenk[u] = 'ziyaret';
        kay(2, `Kuyruktan ${u} çıkarıldı (dequeue). Komşuları inceleniyor.`, { dugum: { [u]: 'aktif' } });
        for (const { v } of kom[u]) {
          const e = anahtar(u, v);
          if (!isaretli.has(v)) {
            isaretli.add(v);
            s.yapi.icerik.push(v);
            s.dugumRenk[v] = 'sirada';
            s.kenarRenk[e] = 'agac';
            kay(5, `${v} ilk kez görüldü: işaretlendi ve kuyruğa eklendi (enqueue).`, { dugum: { [u]: 'aktif' } });
          } else {
            kay(4, `${v} daha önce işaretlenmiş, atlanıyor.`, { dugum: { [u]: 'aktif' }, kenar: { [e]: 'aktif' } });
          }
        }
      }
      kay(6, `BFS bitti. Ziyaret sırası: ${s.sira.join(' → ')}. Yeşil kenarlar BFS ağacını (BFS tree) oluşturur.`);
      return k.adimlar;
    },
  };

  /* ---------------- DFS ---------------- */
  const dfs = {
    ad: 'Derinlik Öncelikli Arama',
    ing: 'Depth-First Search (DFS)',
    aciklama: 'Bir yoldan gidebildiği kadar derine iner, çıkmaza girince geri döner (backtracking). Özyineleme (recursion) ya da yığın (stack) ile yazılır. Döngü (cycle) bulma, topolojik sıralama gibi işlerde kullanılır.',
    karmasiklik: { ortalama: 'O(V + E)', bellek: 'O(V)' },
    yapiAdi: 'Özyineleme yığını (Call stack)',
    kod: [
      'DFS(u):',
      '  u\'yu işaretle (visited)',
      '  u\'nun her komşusu v için:',
      '    eğer v işaretlenmediyse: DFS(v)',
      '  u bitti, geri dön (backtrack)',
    ],
    calistir(graf, bas) {
      const kom = komsuluk(graf);
      const { k, s, kay } = hazirla(this.yapiAdi);
      const isaretli = new Set();
      function gez(u) {
        isaretli.add(u);
        s.yapi.icerik.push(u);
        s.sira.push(u);
        s.dugumRenk[u] = 'sirada';
        kay(1, `DFS(${u}) çağrıldı; ${u} işaretlendi.`, { dugum: { [u]: 'aktif' } });
        for (const { v } of kom[u]) {
          const e = anahtar(u, v);
          if (!isaretli.has(v)) {
            s.kenarRenk[e] = 'agac';
            kay(3, `${v} henüz ziyaret edilmedi: DFS(${v}) çağrılıyor, derine iniliyor.`, { dugum: { [u]: 'aktif' } });
            gez(v);
            kay(2, `${u} düğümüne geri dönüldü; diğer komşulara bakılıyor.`, { dugum: { [u]: 'aktif' } });
          } else {
            kay(3, `${v} zaten ziyaret edildi, atlanıyor.`, { dugum: { [u]: 'aktif' }, kenar: { [e]: 'aktif' } });
          }
        }
        s.yapi.icerik.pop();
        s.dugumRenk[u] = 'ziyaret';
        kay(4, `${u} tamamen bitti; yığından (stack) çıkarıldı.`);
      }
      gez(bas);
      kay(-1, `DFS bitti. Ziyaret sırası: ${s.sira.join(' → ')}.`);
      return k.adimlar;
    },
  };

  /* ---------------- Dijkstra ---------------- */
  const dijkstra = {
    ad: 'Dijkstra En Kısa Yol',
    ing: "Dijkstra's Shortest Path",
    aciklama: 'Ağırlıklı (weighted) bir grafta başlangıçtan tüm düğümlere en kısa mesafeyi bulur. Her adımda mesafesi en küçük, henüz kesinleşmemiş düğümü seçer ve komşularının mesafelerini günceller (relaxation). Negatif ağırlıklarla çalışmaz.',
    karmasiklik: { ortalama: 'O(V²) – öncelik kuyruğu (priority queue) ile O((V+E) log V)', bellek: 'O(V)' },
    yapiAdi: 'Kesinleşmemiş düğümler',
    agirlikli: true,
    kod: [
      'mesafe[*] = ∞;  mesafe[s] = 0',
      'kesinleşmemiş düğüm kaldıkça:',
      '  u = mesafesi en küçük kesinleşmemiş düğüm',
      '  u\'yu kesinleştir',
      '  u\'nun her komşusu v için:',
      '    eğer mesafe[u] + w(u,v) < mesafe[v] ise:',
      '      mesafe[v] = mesafe[u] + w(u,v)  // relax',
      'bitti',
    ],
    calistir(graf, bas) {
      const kom = komsuluk(graf);
      const { k, s, kay } = hazirla(this.yapiAdi);
      const n = graf.dugumler.length;
      const kesin = new Set();
      const onceki = {};
      s.mesafe = {};
      for (let i = 0; i < n; i++) s.mesafe[i] = Infinity;
      s.mesafe[bas] = 0;
      const kalanlar = () => Array.from({ length: n }, (_, i) => i).filter((i) => !kesin.has(i));
      const yapiGuncelle = () => {
        s.yapi.icerik = kalanlar()
          .filter((i) => s.mesafe[i] !== Infinity)
          .sort((a, b) => s.mesafe[a] - s.mesafe[b])
          .map((i) => `${i}:${s.mesafe[i]}`);
      };
      yapiGuncelle();
      kay(0, `Tüm mesafeler ∞ (sonsuz), başlangıç ${bas} için 0.`, { dugum: { [bas]: 'sirada' } });

      while (kesin.size < n) {
        let u = -1;
        kalanlar().forEach((i) => { if (u === -1 || s.mesafe[i] < s.mesafe[u]) u = i; });
        if (s.mesafe[u] === Infinity) {
          kay(1, 'Kalan düğümlere ulaşılamıyor (unreachable).');
          break;
        }
        kay(2, `En küçük mesafeli düğüm: ${u} (mesafe ${s.mesafe[u]}).`, { dugum: { [u]: 'aktif' } });
        kesin.add(u);
        s.dugumRenk[u] = 'kesin';
        if (onceki[u] !== undefined) s.kenarRenk[anahtar(u, onceki[u])] = 'agac';
        s.sira.push(u);
        yapiGuncelle();
        kay(3, `${u} kesinleşti: ${s.mesafe[u]} artık en kısa mesafe.`, { dugum: { [u]: 'aktif' } });

        for (const { v, w } of kom[u]) {
          if (kesin.has(v)) continue;
          const e = anahtar(u, v);
          const yeni = s.mesafe[u] + w;
          const eski = s.mesafe[v];
          if (yeni < eski) {
            s.mesafe[v] = yeni;
            onceki[v] = u;
            s.dugumRenk[v] = 'sirada';
            yapiGuncelle();
            kay(6, `${s.mesafe[u] === 0 ? '0' : s.mesafe[u]} + ${w} = ${yeni} < ${eski === Infinity ? '∞' : eski}: mesafe[${v}] = ${yeni} (relax).`,
              { dugum: { [u]: 'aktif' }, kenar: { [e]: 'aktif' } });
          } else {
            kay(5, `${s.mesafe[u]} + ${w} = ${yeni} ≥ ${eski}: ${v} için daha iyi değil.`,
              { dugum: { [u]: 'aktif' }, kenar: { [e]: 'aktif' } });
          }
        }
      }
      kay(7, 'Dijkstra bitti. Yeşil kenarlar en kısa yollar ağacını (shortest path tree) gösterir.');
      return k.adimlar;
    },
  };

  window.Algoritmalar.graf = { bfs, dfs, dijkstra, ORNEKLER, anahtar };
})();
