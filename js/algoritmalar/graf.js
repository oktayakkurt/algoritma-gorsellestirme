/* =========================================================
   Graf (Graph) algoritmaları: BFS, DFS, Dijkstra
   Metinler iki dillidir: D('Türkçe', 'English')
   Graf: { dugumler:[{x,y}], kenarlar:[[u, v, ağırlık]] }  (yönsüz / undirected)
   Durum: { dugumRenk:{id:sınıf}, kenarRenk:{"u-v":sınıf},
            yapi:{ad, icerik:[]}, mesafe:{id:sayı}|null, sira:[ziyaret sırası] }
   ========================================================= */
(function () {
  'use strict';
  const { Kaydedici, D } = window.Motor;

  const ORNEKLER = {
    ornek1: {
      ad: D('Örnek 1 – genel graf', 'Example 1 – general graph'),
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
      ad: D('Örnek 2 – ızgara (grid)', 'Example 2 – grid'),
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
      ad: D('Örnek 3 – ağaç (tree)', 'Example 3 – tree'),
      dugumler: [
        { x: 320, y: 50 }, { x: 170, y: 160 }, { x: 470, y: 160 }, { x: 90, y: 290 },
        { x: 250, y: 290 }, { x: 400, y: 290 }, { x: 550, y: 290 },
      ],
      kenarlar: [[0, 1, 2], [0, 2, 5], [1, 3, 1], [1, 4, 4], [2, 5, 3], [2, 6, 2]],
    },
  };

  const anahtar = (u, v) => (u < v ? `${u}-${v}` : `${v}-${u}`);
  const sayi = (m) => (m === Infinity ? '∞' : m);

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
    ad: D('Genişlik Öncelikli Arama', 'Breadth-First Search'),
    ing: D('Breadth-First Search (BFS)', 'BFS'),
    aciklama: D(
      'Başlangıç düğümünden (source) dalga gibi yayılır: önce tüm komşular (neighbors), sonra onların komşuları. Kuyruk (queue) kullanır. Ağırlıksız (unweighted) graflarda en kısa yolu (shortest path) bulur.',
      'Spreads out from the source like a wave: first all neighbours, then their neighbours. It uses a queue. On unweighted graphs it finds the shortest path.'),
    karmasiklik: { ortalama: 'O(V + E)', bellek: 'O(V)' },
    yapiAdi: D('Kuyruk (Queue)', 'Queue'),
    kod: D([
      'başlangıcı işaretle, kuyruğa ekle',
      'kuyruk boş değilken:',
      '  u = kuyruktan çıkar  // dequeue',
      '  u\'nun her komşusu v için:',
      '    eğer v işaretlenmediyse:',
      '      v\'yi işaretle, kuyruğa ekle  // enqueue',
      'bitti',
    ], [
      'mark the source, enqueue it',
      'while the queue is not empty:',
      '  u = dequeue',
      '  for each neighbour v of u:',
      '    if v is not marked:',
      '      mark v, enqueue v',
      'done',
    ]),
    calistir(graf, bas) {
      const kom = komsuluk(graf);
      const { k, s, kay } = hazirla(this.yapiAdi);
      const isaretli = new Set([bas]);
      s.yapi.icerik.push(bas);
      s.dugumRenk[bas] = 'sirada';
      kay(0, D(`${bas} işaretlendi (visited) ve kuyruğa (queue) eklendi.`, `${bas} is marked as visited and added to the queue.`));
      while (s.yapi.icerik.length) {
        const u = s.yapi.icerik.shift();
        s.sira.push(u);
        s.dugumRenk[u] = 'ziyaret';
        kay(2, D(`Kuyruktan ${u} çıkarıldı (dequeue). Komşuları inceleniyor.`,
          `${u} is taken out of the queue. Checking its neighbours.`), { dugum: { [u]: 'aktif' } });
        for (const { v } of kom[u]) {
          const e = anahtar(u, v);
          if (!isaretli.has(v)) {
            isaretli.add(v);
            s.yapi.icerik.push(v);
            s.dugumRenk[v] = 'sirada';
            s.kenarRenk[e] = 'agac';
            kay(5, D(`${v} ilk kez görüldü: işaretlendi ve kuyruğa eklendi (enqueue).`,
              `${v} is seen for the first time: marked and added to the queue.`), { dugum: { [u]: 'aktif' } });
          } else {
            kay(4, D(`${v} daha önce işaretlenmiş, atlanıyor.`, `${v} is already marked, so it is skipped.`),
              { dugum: { [u]: 'aktif' }, kenar: { [e]: 'aktif' } });
          }
        }
      }
      kay(6, D(`BFS bitti. Ziyaret sırası: ${s.sira.join(' → ')}. Yeşil kenarlar BFS ağacını (BFS tree) oluşturur.`,
        `BFS is done. Visit order: ${s.sira.join(' → ')}. The green edges form the BFS tree.`));
      return k.adimlar;
    },
  };

  /* ---------------- DFS ---------------- */
  const dfs = {
    ad: D('Derinlik Öncelikli Arama', 'Depth-First Search'),
    ing: D('Depth-First Search (DFS)', 'DFS'),
    aciklama: D(
      'Bir yoldan gidebildiği kadar derine iner, çıkmaza girince geri döner (backtracking). Özyineleme (recursion) ya da yığın (stack) ile yazılır. Döngü (cycle) bulma, topolojik sıralama gibi işlerde kullanılır.',
      'Goes as deep as it can along one path, then backtracks when it hits a dead end. It is written with recursion or a stack. Used for tasks such as finding cycles and topological sorting.'),
    karmasiklik: { ortalama: 'O(V + E)', bellek: 'O(V)' },
    yapiAdi: D('Özyineleme yığını (Call stack)', 'Call stack'),
    kod: D([
      'DFS(u):',
      '  u\'yu işaretle (visited)',
      '  u\'nun her komşusu v için:',
      '    eğer v işaretlenmediyse: DFS(v)',
      '  u bitti, geri dön (backtrack)',
    ], [
      'DFS(u):',
      '  mark u as visited',
      '  for each neighbour v of u:',
      '    if v is not marked: DFS(v)',
      '  u is finished, backtrack',
    ]),
    calistir(graf, bas) {
      const kom = komsuluk(graf);
      const { k, s, kay } = hazirla(this.yapiAdi);
      const isaretli = new Set();
      function gez(u) {
        isaretli.add(u);
        s.yapi.icerik.push(u);
        s.sira.push(u);
        s.dugumRenk[u] = 'sirada';
        kay(1, D(`DFS(${u}) çağrıldı; ${u} işaretlendi.`, `DFS(${u}) is called; ${u} is marked.`), { dugum: { [u]: 'aktif' } });
        for (const { v } of kom[u]) {
          const e = anahtar(u, v);
          if (!isaretli.has(v)) {
            s.kenarRenk[e] = 'agac';
            kay(3, D(`${v} henüz ziyaret edilmedi: DFS(${v}) çağrılıyor, derine iniliyor.`,
              `${v} has not been visited: calling DFS(${v}) and going deeper.`), { dugum: { [u]: 'aktif' } });
            gez(v);
            kay(2, D(`${u} düğümüne geri dönüldü; diğer komşulara bakılıyor.`,
              `Back at ${u}; checking its other neighbours.`), { dugum: { [u]: 'aktif' } });
          } else {
            kay(3, D(`${v} zaten ziyaret edildi, atlanıyor.`, `${v} was already visited, so it is skipped.`),
              { dugum: { [u]: 'aktif' }, kenar: { [e]: 'aktif' } });
          }
        }
        s.yapi.icerik.pop();
        s.dugumRenk[u] = 'ziyaret';
        kay(4, D(`${u} tamamen bitti; yığından (stack) çıkarıldı.`, `${u} is finished and popped off the stack.`));
      }
      gez(bas);
      kay(-1, D(`DFS bitti. Ziyaret sırası: ${s.sira.join(' → ')}.`, `DFS is done. Visit order: ${s.sira.join(' → ')}.`));
      return k.adimlar;
    },
  };

  /* ---------------- Dijkstra ---------------- */
  const dijkstra = {
    ad: D('Dijkstra En Kısa Yol', "Dijkstra's Shortest Path"),
    ing: D("Dijkstra's Shortest Path", ''),
    aciklama: D(
      'Ağırlıklı (weighted) bir grafta başlangıçtan tüm düğümlere en kısa mesafeyi bulur. Her adımda mesafesi en küçük, henüz kesinleşmemiş düğümü seçer ve komşularının mesafelerini günceller (relaxation). Negatif ağırlıklarla çalışmaz.',
      'Finds the shortest distance from the source to every node in a weighted graph. At each step it picks the unsettled node with the smallest distance and updates its neighbours\' distances (relaxation). It does not work with negative weights.'),
    karmasiklik: {
      ortalama: D('O(V²) – öncelik kuyruğu (priority queue) ile O((V+E) log V)', 'O(V²); O((V+E) log V) with a priority queue'),
      bellek: 'O(V)',
    },
    yapiAdi: D('Kesinleşmemiş düğümler', 'Unsettled nodes'),
    agirlikli: true,
    kod: D([
      'mesafe[*] = ∞;  mesafe[s] = 0',
      'kesinleşmemiş düğüm kaldıkça:',
      '  u = mesafesi en küçük kesinleşmemiş düğüm',
      '  u\'yu kesinleştir',
      '  u\'nun her komşusu v için:',
      '    eğer mesafe[u] + w(u,v) < mesafe[v] ise:',
      '      mesafe[v] = mesafe[u] + w(u,v)  // relax',
      'bitti',
    ], [
      'dist[*] = ∞;  dist[s] = 0',
      'while unsettled nodes remain:',
      '  u = unsettled node with the smallest dist',
      '  settle u',
      '  for each neighbour v of u:',
      '    if dist[u] + w(u,v) < dist[v]:',
      '      dist[v] = dist[u] + w(u,v)  // relax',
      'done',
    ]),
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
      kay(0, D(`Tüm mesafeler ∞ (sonsuz), başlangıç ${bas} için 0.`,
        `All distances start at ∞ (infinity), except 0 for the source ${bas}.`), { dugum: { [bas]: 'sirada' } });

      while (kesin.size < n) {
        let u = -1;
        kalanlar().forEach((i) => { if (u === -1 || s.mesafe[i] < s.mesafe[u]) u = i; });
        if (s.mesafe[u] === Infinity) {
          kay(1, D('Kalan düğümlere ulaşılamıyor (unreachable).', 'The remaining nodes are unreachable.'));
          break;
        }
        kay(2, D(`En küçük mesafeli düğüm: ${u} (mesafe ${s.mesafe[u]}).`,
          `Node with the smallest distance: ${u} (distance ${s.mesafe[u]}).`), { dugum: { [u]: 'aktif' } });
        kesin.add(u);
        s.dugumRenk[u] = 'kesin';
        if (onceki[u] !== undefined) s.kenarRenk[anahtar(u, onceki[u])] = 'agac';
        s.sira.push(u);
        yapiGuncelle();
        kay(3, D(`${u} kesinleşti: ${s.mesafe[u]} artık en kısa mesafe.`,
          `${u} is settled: ${s.mesafe[u]} is now its shortest distance.`), { dugum: { [u]: 'aktif' } });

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
            kay(6, D(`${s.mesafe[u]} + ${w} = ${yeni} < ${sayi(eski)}: mesafe[${v}] = ${yeni} (relax).`,
              `${s.mesafe[u]} + ${w} = ${yeni} < ${sayi(eski)}: dist[${v}] = ${yeni} (relax).`),
            { dugum: { [u]: 'aktif' }, kenar: { [e]: 'aktif' } });
          } else {
            kay(5, D(`${s.mesafe[u]} + ${w} = ${yeni} ≥ ${eski}: ${v} için daha iyi değil.`,
              `${s.mesafe[u]} + ${w} = ${yeni} ≥ ${eski}: not better for ${v}.`),
            { dugum: { [u]: 'aktif' }, kenar: { [e]: 'aktif' } });
          }
        }
      }
      kay(7, D('Dijkstra bitti. Yeşil kenarlar en kısa yollar ağacını (shortest path tree) gösterir.',
        'Dijkstra is done. The green edges show the shortest-path tree.'));
      return k.adimlar;
    },
  };

  window.Algoritmalar.graf = { bfs, dfs, dijkstra, ORNEKLER, anahtar };
})();
