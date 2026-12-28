/* =========================================================
   Ana sayfadaki konu kartları
   Yeni bir görselleştirme eklediğinizde buraya bir nesne ekleyin.
   Metinler iki dillidir: D('Türkçe', 'English')  (D, js/dil.js'ten gelir)
     baslik     : kartın başlığı
     ing        : başlığın altındaki ikinci ad (İngilizce modda boş bırakılır)
     aciklama   : kısa açıklama
     sayfa      : görselleştirme sayfasının yolu (yoksa kart "Yakında" görünür)
     etiketler  : kartta görünen etiketler (İngilizce terimler)
     ara        : yalnızca aramada kullanılan ek kelimeler (ör. Türkçe karşılıklar)
     onizleme   : kart resmi → 'cubuk' | 'kutu' | 'liste' | 'agac' | 'graf' | 'hash' | 'heap' | 'kod' | 'soru'
   ========================================================= */
window.KONULAR = [
  {
    baslik: D('Sıralama', 'Sorting'), ing: D('Sorting', ''),
    aciklama: D('Kabarcık, seçmeli, eklemeli, birleştirmeli ve hızlı sıralamayı adım adım izleyin.',
      'Watch bubble, selection, insertion, merge and quick sort step by step.'),
    sayfa: 'gorsellestirmeler/siralama.html',
    etiketler: ['bubble sort', 'selection sort', 'insertion sort', 'merge sort', 'quick sort'],
    ara: ['sıralama', 'dizi'],
    onizleme: 'cubuk',
  },
  {
    baslik: D('Dizide Arama', 'Searching'), ing: D('Searching', ''),
    aciklama: D('Doğrusal arama (linear search) ve sıralı dizide ikili arama (binary search).',
      'Linear search, and binary search on a sorted array.'),
    sayfa: 'gorsellestirmeler/arama.html',
    etiketler: ['binary search', 'linear search'],
    ara: ['ikili arama', 'doğrusal', 'arama'],
    onizleme: 'kutu',
  },
  {
    baslik: D('Bağlı Liste, Yığın, Kuyruk', 'Linked List, Stack, Queue'), ing: D('Linked List, Stack, Queue', ''),
    aciklama: D('Düğümler (node) ve işaretçiler (pointer): ekleme, silme, arama; LIFO ve FIFO yapılar.',
      'Nodes and pointers: insert, remove and search; LIFO and FIFO structures.'),
    sayfa: 'gorsellestirmeler/liste.html',
    etiketler: ['linked list', 'stack', 'queue', 'push', 'pop', 'enqueue', 'dequeue'],
    ara: ['bağlı liste', 'yığın', 'kuyruk'],
    onizleme: 'liste',
  },
  {
    baslik: D('İkili Arama Ağacı', 'Binary Search Tree'), ing: D('Binary Search Tree', ''),
    aciklama: D('Ekleme, arama, silme ve in-order / pre-order / post-order dolaşma (traversal).',
      'Insert, search, delete, and in-order / pre-order / post-order traversal.'),
    sayfa: 'gorsellestirmeler/bst.html',
    etiketler: ['bst', 'tree', 'inorder', 'preorder', 'postorder'],
    ara: ['ağaç', 'ikili arama ağacı'],
    onizleme: 'agac',
  },
  {
    baslik: D('Graf Dolaşma ve En Kısa Yol', 'Graph Traversal & Shortest Path'), ing: D('Graph Traversal & Shortest Path', ''),
    aciklama: D('Genişlik öncelikli (BFS), derinlik öncelikli (DFS) arama ve Dijkstra algoritması.',
      'Breadth-first search (BFS), depth-first search (DFS) and Dijkstra\'s algorithm.'),
    sayfa: 'gorsellestirmeler/graf.html',
    etiketler: ['graph', 'bfs', 'dfs', 'dijkstra', 'shortest path'],
    ara: ['graf', 'en kısa yol'],
    onizleme: 'graf',
  },
  {
    baslik: D('Alıştırmalar', 'Exercises'), ing: D('Exercises', ''),
    aciklama: D('25 konuda 250 özgün soru: kolay, orta, zor. Her birinde ipucu ve Python çözümü var.',
      '250 original problems on 25 topics: easy, medium, hard. Each has a hint and a Python solution.'),
    sayfa: 'gorsellestirmeler/alistirma.html',
    etiketler: ['250 ' + D('soru', 'problems'), D('ipucu', 'hints'), 'Python'],
    ara: ['alıştırma', 'soru', 'dynamic programming', 'greedy', 'trie', 'sliding window', 'backtracking', 'recursion'],
    onizleme: 'soru',
  },
  {
    baslik: D('Kendi Algoritman', 'Your Own Algorithm'), ing: D('Template', ''),
    aciklama: D('Kendi kodunuzu eklemek için başlangıç şablonu. Örnek: en büyük elemanı bulma.',
      'A starter template for adding your own code. Example: finding the maximum.'),
    sayfa: 'gorsellestirmeler/sablon.html',
    etiketler: ['template', 'max'],
    ara: ['şablon', 'örnek'],
    onizleme: 'kod',
    kendi: true,
  },
  {
    baslik: D('Özet Tablosu', 'Hash Table'), ing: D('Hash Table', ''),
    aciklama: D('Özet fonksiyonu (hash function), çakışma (collision) çözümü: zincirleme ve açık adresleme.',
      'Hash functions and collision handling: chaining and open addressing.'),
    etiketler: ['hash', 'hashing', 'collision'],
    ara: ['özet tablosu'],
    onizleme: 'hash',
  },
  {
    baslik: D('İkili Yığın', 'Binary Heap'), ing: D('Binary Heap', ''),
    aciklama: D('Öncelik kuyruğu (priority queue), yukarı/aşağı kaydırma (sift up/down) ve yığın sıralaması (heap sort).',
      'Priority queues, sift up / sift down, and heap sort.'),
    etiketler: ['heap', 'priority queue', 'heap sort'],
    ara: ['ikili yığın'],
    onizleme: 'heap',
  },
  {
    baslik: D('En Küçük Kapsayan Ağaç', 'Minimum Spanning Tree'), ing: D('Minimum Spanning Tree', ''),
    aciklama: D('Kruskal ve Prim algoritmaları.', 'Kruskal\'s and Prim\'s algorithms.'),
    etiketler: ['mst', 'kruskal', 'prim'],
    ara: ['kapsayan ağaç'],
    onizleme: 'graf',
  },
];

/* Kart önizleme çizimleri (viewBox 0 0 200 100) */
window.ONIZLEMELER = {
  cubuk: () => [40, 70, 28, 86, 55, 18, 64].map((h, i) =>
    `<rect x="${14 + i * 25}" y="${94 - h}" width="19" height="${h}" rx="3" class="${i === 3 ? 'v' : i === 1 ? 'k' : ''}"/>`).join(''),
  kutu: () => [3, 8, 15, 21, 34, 42].map((_, i) =>
    `<rect x="${10 + i * 31}" y="40" width="26" height="26" rx="5" class="bos ${i === 3 ? 'v' : ''}" style="${i === 3 ? '' : 'fill:none'}"/>`).join('') +
    '<path d="M100 12 L100 30" class="cizgi"/><path d="M94 24 L100 32 L106 24" class="cizgi"/>',
  liste: () => [0, 1, 2, 3].map((i) =>
    `<rect x="${8 + i * 48}" y="36" width="30" height="28" rx="6" class="${i === 0 ? 'v' : ''}"/>` +
    (i < 3 ? `<path d="M${40 + i * 48} 50 L${54 + i * 48} 50" class="cizgi"/>` : '')).join(''),
  agac: () => {
    const n = [[100, 18], [56, 52], [144, 52], [32, 86], [80, 86], [168, 86]];
    const e = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]];
    return e.map(([a, b]) => `<path d="M${n[a][0]} ${n[a][1]} L${n[b][0]} ${n[b][1]}" class="cizgi"/>`).join('') +
      n.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="10" class="${i === 4 ? 'v' : i === 1 ? 'k' : ''}"/>`).join('');
  },
  graf: () => {
    const n = [[24, 50], [72, 18], [72, 82], [128, 18], [128, 82], [176, 50]];
    const e = [[0, 1], [0, 2], [1, 3], [2, 4], [1, 2], [3, 4], [3, 5], [4, 5]];
    return e.map(([a, b]) => `<path d="M${n[a][0]} ${n[a][1]} L${n[b][0]} ${n[b][1]}" class="cizgi"/>`).join('') +
      n.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="10" class="${i < 2 ? 's' : i === 2 ? 'v' : ''}"/>`).join('');
  },
  hash: () => [0, 1, 2, 3].map((i) =>
    `<rect x="20" y="${8 + i * 22}" width="26" height="18" rx="3"/>` +
    (i % 2 === 0 ? `<path d="M46 ${17 + i * 22} L70 ${17 + i * 22}" class="cizgi"/><rect x="70" y="${8 + i * 22}" width="40" height="18" rx="3" class="${i === 2 ? 'v' : ''}"/>` : '')).join(''),
  heap: () => window.ONIZLEMELER.agac(),
  soru: () => [0, 1, 2].map((i) =>
    `<rect x="34" y="${12 + i * 28}" width="20" height="20" rx="5" class="${i === 0 ? 's' : i === 1 ? 'v' : ''}"/>` +
    `<rect x="66" y="${18 + i * 28}" width="${[100, 74, 88][i]}" height="8" rx="4"/>`).join(''),
  kod: () => '<path d="M70 26 L44 50 L70 74" class="cizgi" style="stroke:var(--vurgu);stroke-width:8"/>' +
    '<path d="M130 26 L156 50 L130 74" class="cizgi" style="stroke:var(--vurgu);stroke-width:8"/>' +
    '<path d="M112 20 L88 80" class="cizgi" style="stroke-width:8"/>',
};
