/* =========================================================
   Ana sayfadaki konu kartları
   Yeni bir görselleştirme eklediğinizde buraya bir nesne ekleyin.
     baslik     : Türkçe ad
     ing        : İngilizce ad
     aciklama   : kısa açıklama
     sayfa      : görselleştirme sayfasının yolu (yoksa kart "Yakında" görünür)
     etiketler  : arama kutusunda eşleşecek anahtar kelimeler
     onizleme   : kart resmi → 'cubuk' | 'kutu' | 'liste' | 'agac' | 'graf' | 'hash' | 'heap' | 'kod'
   ========================================================= */
window.KONULAR = [
  {
    baslik: 'Sıralama', ing: 'Sorting',
    aciklama: 'Kabarcık, seçmeli, eklemeli, birleştirmeli ve hızlı sıralamayı adım adım izleyin.',
    sayfa: 'gorsellestirmeler/siralama.html',
    etiketler: ['bubble sort', 'selection sort', 'insertion sort', 'merge sort', 'quick sort', 'dizi'],
    onizleme: 'cubuk',
  },
  {
    baslik: 'Dizide Arama', ing: 'Searching',
    aciklama: 'Doğrusal arama (linear search) ve sıralı dizide ikili arama (binary search).',
    sayfa: 'gorsellestirmeler/arama.html',
    etiketler: ['binary search', 'linear search', 'ikili arama', 'doğrusal', 'dizi'],
    onizleme: 'kutu',
  },
  {
    baslik: 'Bağlı Liste, Yığın, Kuyruk', ing: 'Linked List, Stack, Queue',
    aciklama: 'Düğümler (node) ve işaretçiler (pointer): ekleme, silme, arama; LIFO ve FIFO yapılar.',
    sayfa: 'gorsellestirmeler/liste.html',
    etiketler: ['linked list', 'stack', 'queue', 'push', 'pop', 'enqueue', 'dequeue', 'lifo', 'fifo'],
    onizleme: 'liste',
  },
  {
    baslik: 'İkili Arama Ağacı', ing: 'Binary Search Tree',
    aciklama: 'Ekleme, arama, silme ve in-order / pre-order / post-order dolaşma (traversal).',
    sayfa: 'gorsellestirmeler/bst.html',
    etiketler: ['bst', 'tree', 'ağaç', 'inorder', 'preorder', 'postorder', 'successor'],
    onizleme: 'agac',
  },
  {
    baslik: 'Graf Dolaşma ve En Kısa Yol', ing: 'Graph Traversal & Shortest Path',
    aciklama: 'Genişlik öncelikli (BFS), derinlik öncelikli (DFS) arama ve Dijkstra algoritması.',
    sayfa: 'gorsellestirmeler/graf.html',
    etiketler: ['graph', 'bfs', 'dfs', 'dijkstra', 'shortest path', 'en kısa yol'],
    onizleme: 'graf',
  },
  {
    baslik: 'Kendi Algoritman', ing: 'Template',
    aciklama: 'Kendi kodunuzu eklemek için başlangıç şablonu. Örnek: en büyük elemanı bulma.',
    sayfa: 'gorsellestirmeler/sablon.html',
    etiketler: ['şablon', 'template', 'örnek', 'max'],
    onizleme: 'kod',
    kendi: true,
  },
  {
    baslik: 'Özet Tablosu', ing: 'Hash Table',
    aciklama: 'Özet fonksiyonu (hash function), çakışma (collision) çözümü: zincirleme ve açık adresleme.',
    etiketler: ['hash', 'hashing', 'collision'],
    onizleme: 'hash',
  },
  {
    baslik: 'İkili Yığın', ing: 'Binary Heap',
    aciklama: 'Öncelik kuyruğu (priority queue), yukarı/aşağı kaydırma (sift up/down) ve yığın sıralaması (heap sort).',
    etiketler: ['heap', 'priority queue', 'heap sort'],
    onizleme: 'heap',
  },
  {
    baslik: 'En Küçük Kapsayan Ağaç', ing: 'Minimum Spanning Tree',
    aciklama: 'Kruskal ve Prim algoritmaları.',
    etiketler: ['mst', 'kruskal', 'prim'],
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
  kod: () => '<path d="M70 26 L44 50 L70 74" class="cizgi" style="stroke:var(--vurgu);stroke-width:8"/>' +
    '<path d="M130 26 L156 50 L130 74" class="cizgi" style="stroke:var(--vurgu);stroke-width:8"/>' +
    '<path d="M112 20 L88 80" class="cizgi" style="stroke-width:8"/>',
};
