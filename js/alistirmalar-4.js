/* Ek alıştırmalar 4: ağaç, ikili arama ağacı, heap, graf, trie */
(function () {
  'use strict';
  const { D } = window;
  const { s, ekle } = window.Alistirma;

  ekle('agac', [
    s(1, D('Yükseklik', 'Height'), D('Emir zinciri', 'Chain of command'),
      D('Bir şirketin şeması ikili ağaç. En üstten en alttaki çalışana kadar en uzun zincirde kaç kişi olduğunu bulun.',
        'A company chart is a binary tree. Find how many people are in the longest chain from the top to the lowest employee.'),
      [['levels(T(1, T(2, T(4)), T(3)))', '3'], ['levels(None)', '0']],
      D('Ağacın yüksekliği, yüksek olan alt ağacın yüksekliğinden bir fazladır.', 'A tree is one level taller than its taller subtree.'), 'O(n)', D('O(yükseklik)', 'O(height)'), `
def levels(root):
    if root is None:
        return 0
    return 1 + max(levels(root.left), levels(root.right))`),
    s(1, D('Eş zamanlı dolaşma', 'Walking two trees'), D('İkiz ağaçlar', 'Twin trees'),
      D('İki ağacın hem biçimi hem değerleri aynı mı?', 'Do two trees have both the same shape and the same values?'),
      [['twins(T(1, T(2)), T(1, None, T(2)))', 'False'], ['twins(T(1, T(2)), T(1, T(2)))', 'True']],
      D('İkisi de boşsa aynıdır; yalnızca biri boşsa farklıdır.', 'If both are empty they match; if only one is, they differ.'), 'O(n)', D('O(yükseklik)', 'O(height)'), `
def twins(a, b):
    if a is None or b is None:
        return a is b
    return a.val == b.val and twins(a.left, b.left) and twins(a.right, b.right)`),
    s(2, D('Yön değiştiren seviyeler', 'Alternating levels'), D('Zikzak tur', 'Zigzag tour'),
      D('Bir rehber ağacı seviye seviye geziyor: ilk seviyeyi soldan sağa, ikinciyi sağdan sola, sonra yine soldan sağa. Seviyeleri bu sırayla listeleyin.',
        'A guide tours a tree level by level: the first from left to right, the second from right to left, and so on. List the levels in that order.'),
      [['zigzag(T(1, T(2, T(4)), T(3)))', '[[1], [3, 2], [4]]'], ['zigzag(None)', '[]']],
      D('Seviyeleri hep soldan sağa kurun, yalnızca yazarken ters çevirin.', 'Always build levels left to right and reverse only when writing them out.'), 'O(n)', 'O(n)', `
def zigzag(root):
    level, out = [root] if root else [], []
    while level:
        row = [node.val for node in level]
        out.append(row if len(out) % 2 == 0 else row[::-1])
        level = [c for node in level for c in (node.left, node.right) if c]
    return out`),
    s(2, D('En yakın ortak ata', 'Lowest common ancestor'), D('Ortak yönetici', 'The shared manager'),
      D('Şemada bulunan a ve b çalışanlarının ikisinden de sorumlu, en alttaki kişiyi bulun. Bir kişi kendisinden de sorumlu sayılır; tüm değerler farklıdır.',
        'Find the lowest person responsible for both a and b, who are in the chart. People count as responsible for themselves, and all values are different.'),
      [['manager(T(1, T(2, T(4), T(5)), T(3)), 4, 5)', '2'], ['manager(T(1, T(2)), 1, 2)', '1']],
      D('a ile b farklı alt ağaçlardan geliyorsa cevap bulunduğunuz düğümdür.', 'If a and b come from different subtrees, the answer is the current node.'), 'O(n)', D('O(yükseklik)', 'O(height)'), `
def manager(root, a, b):
    def find(node):
        if node is None or node.val in (a, b):
            return node
        left, right = find(node.left), find(node.right)
        return node if left and right else left or right
    return find(root).val`),
    s(2, D('Alttan yukarı bilgi', 'Information from below'), D('Dengeli avize', 'A balanced chandelier'),
      D('Avizenin her bağlantı noktasında iki yanın yükseklik farkı en fazla 1 olmalı. Avize dengeli mi? Ağacı yalnızca bir kez gezin.',
        'At every joint of a chandelier the heights of the two sides may differ by at most 1. Is it balanced? Visit the tree only once.'),
      [['steady(T(1, T(2, T(3))))', 'False'], ['steady(T(1, T(2), T(3)))', 'True']],
      D('Fonksiyon yüksekliği döndürsün; dengesizlikte özel bir değer (-1) taşısın.', 'Return the height, and carry a special value (-1) once something is unbalanced.'), 'O(n)', D('O(yükseklik)', 'O(height)'), `
def steady(root):
    def height(node):
        if node is None:
            return 0
        left, right = height(node.left), height(node.right)
        if left < 0 or right < 0 or abs(left - right) > 1:
            return -1
        return 1 + max(left, right)
    return height(root) >= 0`),
    s(3, D('Yatay uzaklık', 'Horizontal distance'), D('Kuşbakışı', 'Bird’s-eye view'),
      D('Kök 0 hizasında; sola inmek hizayı 1 azaltır, sağa inmek 1 artırır. Tepeden bakınca her hizada görünen (en üstteki) değeri soldan sağa listeleyin. Aynı yükseklikte soldaki görünür.',
        'The root is in column 0; going left lowers the column by 1 and going right raises it by 1. List the value visible from above (the highest) in each column, left to right. At equal height the left one is seen.'),
      [['from_above(T(1, T(2, None, T(4)), T(3)))', '[2, 1, 3]'], ['from_above(None)', '[]']],
      D('Seviye seviye gezerseniz bir hizada ilk gördüğünüz düğüm en üsttekidir.', 'With a level-order walk the first node you meet in a column is the highest.'), 'O(n)', 'O(n)', `
from collections import deque

def from_above(root):
    seen, q = {}, deque([(root, 0)] if root else [])
    while q:
        node, col = q.popleft()
        seen.setdefault(col, node.val)
        if node.left:
            q.append((node.left, col - 1))
        if node.right:
            q.append((node.right, col + 1))
    return [seen[c] for c in sorted(seen)]`),
    s(3, D('Dolaşmalardan ağaç kurma', 'Rebuilding from traversals'), D('Kayıp soyağacı', 'The lost family tree'),
      D('Bir soyağacının yalnızca pre-order ve in-order listeleri kalmış; adlar farklı. Ağacı yeniden kurup post-order listesini döndürün.',
        'Only the pre-order and in-order lists of a family tree survive, and all names are different. Rebuild the tree and return its post-order list.'),
      [['rebuild([1, 2, 4, 3], [4, 2, 1, 3])', '[4, 2, 3, 1]'], ['rebuild([], [])', '[]']],
      D('Pre-order’ın ilk elemanı köktür; in-order’daki yeri sol ve sağ alt ağacı ayırır.', 'The first pre-order item is the root; its place in the in-order list separates the subtrees.'), 'O(n)', 'O(n)', `
def rebuild(pre, inorder):
    place = {x: i for i, x in enumerate(inorder)}
    values, out = iter(pre), []
    def grow(lo, hi):
        if lo > hi:
            return None
        x = next(values)
        node = T(x)
        node.left = grow(lo, place[x] - 1)
        node.right = grow(place[x] + 1, hi)
        out.append(x)
        return node
    grow(0, len(inorder) - 1)
    return out`),
  ]);

  ekle('bst', [
    s(1, D('Uç değerler', 'Extreme values'), D('En ucuz ve en pahalı', 'Cheapest and dearest'),
      D('Fiyatları tutan, boş olmayan ikili arama ağacında en düşük ve en yüksek fiyatı bulun.',
        'Find the lowest and highest price in a non-empty binary search tree of prices.'),
      [['extremes(build([5, 3, 9, 7]))', '(3, 9)'], ['extremes(build([4]))', '(4, 4)']],
      D('En küçük hep solda, en büyük hep sağdadır.', 'The smallest is always furthest left and the largest furthest right.'), D('O(yükseklik)', 'O(height)'), 'O(1)', `
def extremes(root):
    low = high = root
    while low.left:
        low = low.left
    while high.right:
        high = high.right
    return low.val, high.val`),
    s(1, D('Taban değeri (floor)', 'Floor value'), D('Bütçeye en yakın', 'Closest within budget'),
      D('Ağaçtaki fiyatlardan bütçeyi aşmayan en yükseğini bulun; yoksa None döndürün.',
        'Find the highest price in the tree that does not exceed the budget, or None.'),
      [['within(build([50, 30, 70]), 60)', '50'], ['within(build([50]), 10)', 'None']],
      D('Uygun bir fiyat bulunca onu saklayıp daha iyisi için sağa gidin.', 'When a price fits, remember it and go right for a better one.'), D('O(yükseklik)', 'O(height)'), 'O(1)', `
def within(root, budget):
    best = None
    while root:
        if root.val <= budget:
            best, root = root.val, root.right
        else:
            root = root.left
    return best`),
    s(2, D('Sınır taşıma', 'Passing bounds down'), D('Dizin denetimi', 'Index inspection'),
      D('Verilen ikili ağaç geçerli bir ikili arama ağacı mı? Soldaki tüm değerler kesin küçük, sağdakiler kesin büyük olmalı.',
        'Is the given binary tree a valid binary search tree? Every value on the left must be strictly smaller and on the right strictly larger.'),
      [['valid(T(5, T(3, None, T(6)), T(8)))', 'False'], ['valid(T(5, T(3), T(8)))', 'True']],
      D('Yalnızca çocuklara bakmak yetmez; her düğüme izin verilen aralığı aktarın.', 'Checking only the children is not enough; pass each node the range it may lie in.'), 'O(n)', D('O(yükseklik)', 'O(height)'), `
def valid(root, low=float('-inf'), high=float('inf')):
    if root is None:
        return True
    return (low < root.val < high
            and valid(root.left, low, root.val)
            and valid(root.right, root.val, high))`),
    s(2, D('Sıralı dolaşmada durma', 'Stopping an in-order walk'), D('k. en ucuz ürün', 'The k-th cheapest'),
      D('Fiyat ağacındaki k. en düşük fiyatı bulun (k 1’den başlar ve geçerlidir). Gerekenden fazla düğüm gezmeyin.',
        'Find the k-th lowest price in the tree (k starts at 1 and is valid). Do not visit more nodes than needed.'),
      [['kth(build([50, 30, 70, 60]), 3)', '60'], ['kth(build([2, 1]), 1)', '1']],
      D('In-order dolaşma fiyatları artan sırada verir; yığınla yapıp k. adımda durun.', 'An in-order walk gives increasing prices; do it with a stack and stop at step k.'), D('O(yükseklik + k)', 'O(height + k)'), D('O(yükseklik)', 'O(height)'), `
def kth(root, k):
    stack = []
    while True:
        while root:
            stack.append(root)
            root = root.left
        root = stack.pop()
        k -= 1
        if k == 0:
            return root.val
        root = root.right`),
    s(2, D('Yolların ayrılması', 'Where paths split'), D('Yol ayrımı', 'The fork'),
      D('Kökten a’ya ve b’ye giden aramalar bir yerde ayrılıyor. Ortak yürüdükleri son düğümün değerini bulun; a ve b ağaçtadır.',
        'The searches from the root to a and to b part at some point. Find the value of the last node they share; a and b are in the tree.'),
      [['fork(build([50, 30, 70, 60, 80]), 60, 80)', '70'], ['fork(build([5, 3]), 5, 3)', '5']],
      D('İkisi de küçükse sola, ikisi de büyükse sağa; değilse ayrım oradadır.', 'Go left if both are smaller, right if both are larger; otherwise this is the fork.'), D('O(yükseklik)', 'O(height)'), 'O(1)', `
def fork(root, a, b):
    while True:
        if a < root.val and b < root.val:
            root = root.left
        elif a > root.val and b > root.val:
            root = root.right
        else:
            return root.val`),
    s(3, D('Düğüm silme', 'Deleting a node'), D('Raftan kaldırmak', 'Taking it off the shelf'),
      D('Ağaçtan x’i, arama düzenini bozmadan silin ve yeni kökü döndürün. Değerler farklıdır; x ağaçta olmayabilir.',
        'Delete x from the tree without breaking the search order and return the new root. Values are distinct, and x may be missing.'),
      [['inorder(remove(build([50, 30, 70, 60]), 50))', '[30, 60, 70]'], ['inorder(remove(build([5]), 5))', '[]']],
      D('İki çocuğu olan düğüme sağ alt ağacın en küçüğünü yazın, sonra onu sağdan silin.', 'For a node with two children, copy in the smallest value of its right subtree, then delete that value there.'), D('O(yükseklik)', 'O(height)'), D('O(yükseklik)', 'O(height)'), `
def remove(root, x):
    if root is None:
        return None
    if x < root.val:
        root.left = remove(root.left, x)
    elif x > root.val:
        root.right = remove(root.right, x)
    elif root.left is None:
        return root.right
    elif root.right is None:
        return root.left
    else:
        node = root.right
        while node.left:
            node = node.left
        root.val = node.val
        root.right = remove(root.right, node.val)
    return root

def inorder(root):
    return inorder(root.left) + [root.val] + inorder(root.right) if root else []`),
    s(3, D('İki uçtan gezinme', 'Walking from both ends'), D('İki ürün, tek kupon', 'Two products, one voucher'),
      D('Fiyat ağacında, toplamı kupon tutarına eşit iki farklı düğüm var mı? O(yükseklik) ek bellek kullanın.',
        'Are there two different nodes in the price tree that add up to the voucher value? Use O(height) extra space.'),
      [['two_items(build([50, 30, 70, 60]), 90)', 'True'], ['two_items(build([5, 3]), 10)', 'False']],
      D('Biri artan, biri azalan sırada ilerleyen iki yığın, sıralı dizideki iki işaretçi gibi davranır.', 'Two stacks, one going up and one going down, act like two pointers on a sorted array.'), 'O(n)', D('O(yükseklik)', 'O(height)'), `
def two_items(root, value):
    def walk(node, near, far):
        stack = []
        while stack or node:
            while node:
                stack.append(node)
                node = getattr(node, near)
            node = stack.pop()
            yield node
            node = getattr(node, far)
    if root is None:
        return False
    up, down = walk(root, 'left', 'right'), walk(root, 'right', 'left')
    a, b = next(up), next(down)
    while a is not b:
        total = a.val + b.val
        if total == value:
            return True
        if total < value:
            a = next(up)
        else:
            b = next(down)
    return False`),
  ]);

  ekle('heap', [
    s(1, D('Heap özelliği', 'The heap property'), D('Düzenli piramit', 'An orderly pyramid'),
      D('Bir dizi, ikili max-heap olarak okunuyor: i’nin çocukları 2i + 1 ve 2i + 2. Hiçbir çocuk ebeveyninden büyük değilse True döndürün.',
        'An array is read as a binary max-heap, where the children of i are 2i + 1 and 2i + 2. Return True if no child is larger than its parent.'),
      [['orderly([9, 5, 8, 2, 4])', 'True'], ['orderly([3, 7])', 'False']],
      D('Her elemanı ebeveyniyle, yani (i - 1) // 2 ile karşılaştırmak yeterlidir.', 'It is enough to compare each item with its parent at (i - 1) // 2.'), 'O(n)', 'O(1)', `
def orderly(a):
    return all(a[(i - 1) // 2] >= a[i] for i in range(1, len(a)))`),
    s(1, D('En büyüğü tekrar tekrar alma', 'Repeatedly taking the largest'), D('Buz blokları', 'Ice blocks'),
      D('Her turda en ağır iki buz bloğu çarpışıyor: hafif olan yok oluyor, ağırdan onun ağırlığı kadar eksiliyor. Son kalan ağırlığı bulun; hiçbir şey kalmazsa 0.',
        'Each round the two heaviest ice blocks collide: the lighter one is destroyed and the heavier loses that much weight. Find the weight left at the end, or 0 if nothing remains.'),
      [['last_block([5, 9, 3])', '1'], ['last_block([4, 4])', '0']],
      D('Python’da max-heap için sayıları eksi işaretiyle saklayın.', 'For a max-heap in Python, store the numbers negated.'), 'O(n log n)', 'O(n)', `
import heapq

def last_block(blocks):
    heap = [-b for b in blocks]
    heapq.heapify(heap)
    while len(heap) > 1:
        a, b = -heapq.heappop(heap), -heapq.heappop(heap)
        if a > b:
            heapq.heappush(heap, b - a)
    return -heap[0] if heap else 0`),
    s(2, D('En küçük ikiliyi birleştirme', 'Merging the smallest two'), D('Hat birleştirme', 'Joining cables'),
      D('İki kablo parçasını birleştirmenin maliyeti uzunluklarının toplamıdır. Tüm parçaları tek kabloya en düşük toplam maliyetle dönüştürün ve bu maliyeti bulun.',
        'Joining two pieces of cable costs the sum of their lengths. Turn all pieces into one cable at the lowest total cost, and return that cost.'),
      [['join_all([5, 2, 8, 3])', '33'], ['join_all([4])', '0']],
      D('Erken birleşen parçaların uzunluğu tekrar tekrar ödenir; o yüzden kısaları önce birleştirin.', 'The length of early pieces is paid again and again, so join the short ones first.'), 'O(n log n)', 'O(n)', `
import heapq

def join_all(cables):
    heap, cost = cables[:], 0
    heapq.heapify(heap)
    while len(heap) > 1:
        piece = heapq.heappop(heap) + heapq.heappop(heap)
        cost += piece
        heapq.heappush(heap, piece)
    return cost`),
    s(2, D('Akışta k. en büyük', 'k-th largest in a stream'), D('Baraj puanı', 'The cut-off score'),
      D('Bir yarışmada ilk k kişi finale çıkıyor. Her yeni puandan sonra finale girmek için gereken k. en yüksek puanı yazın; henüz k puan yoksa None.',
        'The top k contestants reach the final. After each new score, write the k-th highest score so far, or None while there are fewer than k scores.'),
      [['cutoff(2, [5, 8, 3, 9])', '[None, 5, 5, 8]']],
      D('En iyi k puanı min-heap’te tutun; baraj heap’in tepesidir.', 'Keep the best k scores in a min-heap; the cut-off is its top.'), 'O(n log k)', 'O(k)', `
import heapq

def cutoff(k, scores):
    heap, out = [], []
    for x in scores:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)
        out.append(heap[0] if len(heap) == k else None)
    return out`),
    s(2, D('Yığın sıralaması', 'Heap sort'), D('Kütüphanesiz sıralama', 'Sorting without a library'),
      D('Diziyi heapq kullanmadan, yerinde yığın sıralamasıyla küçükten büyüğe dizin. Aşağı kaydırma (sift down) işlemini kendiniz yazın.',
        'Sort the array in increasing order in place with heap sort, without heapq. Write the sift-down step yourself.'),
      [['heap_sort([4, 1, 3, 9, 7])', '[1, 3, 4, 7, 9]'], ['heap_sort([])', '[]']],
      D('Önce max-heap kurun; sonra tepedekini sona atıp kalanı onarın.', 'Build a max-heap, then swap the top to the end and repair the rest.'), 'O(n log n)', 'O(1)', `
def heap_sort(a):
    def sift(i, size):
        while 2 * i + 1 < size:
            child = 2 * i + 1
            if child + 1 < size and a[child + 1] > a[child]:
                child += 1
            if a[i] >= a[child]:
                return
            a[i], a[child] = a[child], a[i]
            i = child
    for i in range(len(a) // 2 - 1, -1, -1):
        sift(i, len(a))
    for end in range(len(a) - 1, 0, -1):
        a[0], a[end] = a[end], a[0]
        sift(0, end)
    return a`),
    s(3, D('En erken boşalan kaynak', 'Earliest free resource'), D('Prova odaları', 'Rehearsal rooms'),
      D('Provaların (başlangıç, bitiş) saatleri veriliyor. Her provaya, boş odalardan en küçük numaralısı ayrılıyor; bitiş anında oda boşalıyor. Provaları başlangıç sırasıyla ele alıp verilen oda numaralarını (0’dan başlayarak) listeleyin.',
        'You get the (start, end) times of rehearsals. Each one takes the free room with the smallest number, and a room is free again at the end time. Handle rehearsals by start time and list the room numbers given, starting from 0.'),
      [['rooms([(9, 11), (10, 12), (11, 13), (11, 14)])', '[0, 1, 0, 2]'], ['rooms([])', '[]']],
      D('İki heap tutun: boş oda numaraları ve (bitiş, oda) ikilileri.', 'Keep two heaps: the free room numbers and (end, room) pairs.'), 'O(n log n)', 'O(n)', `
import heapq

def rooms(sessions):
    free, busy, out, opened = [], [], [], 0
    for start, end in sorted(sessions):
        while busy and busy[0][0] <= start:
            heapq.heappush(free, heapq.heappop(busy)[1])
        if free:
            room = heapq.heappop(free)
        else:
            room, opened = opened, opened + 1
        out.append(room)
        heapq.heappush(busy, (end, room))
    return out`),
    s(3, D('En iyi k toplam', 'Best k sums'), D('En iyi menüler', 'The best menus'),
      D('Bir ana yemek ve bir tatlı seçiliyor; menünün puanı ikisinin toplamı. Tüm menüleri hesaplamadan en yüksek k puanı büyükten küçüğe listeleyin (k ≤ n · m).',
        'A menu is one main dish and one dessert, and its score is their sum. List the k highest scores, largest first, without computing every menu (k ≤ n · m).'),
      [['best_menus([4, 7, 1], [3, 6], 3)', '[13, 10, 10]']],
      D('İki listeyi azalan sıralayın; (i, j) alınınca yalnızca (i + 1, j) ve (i, j + 1) aday olur.', 'Sort both lists in decreasing order; taking (i, j) only opens (i + 1, j) and (i, j + 1).'), D('O(n log n + m log m + k log k)', 'O(n log n + m log m + k log k)'), 'O(n + m + k)', `
import heapq

def best_menus(mains, desserts, k):
    a, b = sorted(mains, reverse=True), sorted(desserts, reverse=True)
    heap, seen, out = [(-(a[0] + b[0]), 0, 0)], {(0, 0)}, []
    while len(out) < k:
        score, i, j = heapq.heappop(heap)
        out.append(-score)
        for x, y in ((i + 1, j), (i, j + 1)):
            if x < len(a) and y < len(b) and (x, y) not in seen:
                seen.add((x, y))
                heapq.heappush(heap, (-(a[x] + b[y]), x, y))
    return out`),
  ]);

  ekle('graf', [
    s(1, D('Derece hesabı', 'Node degrees'), D('Aktarma merkezi', 'The transfer hub'),
      D('n durak ve aralarındaki çift yönlü hatlar veriliyor. En çok hattın geçtiği durağı bulun; eşitlikte küçük numaralı olanı seçin.',
        'You get n stops and the two-way lines between them. Find the stop with the most lines; on a tie choose the smaller number.'),
      [['hub(4, [(0, 1), (0, 2), (3, 0)])', '0'], ['hub(3, [(1, 2)])', '1']],
      D('Her hat iki durağın derecesini birer artırır.', 'Each line adds one to the degree of two stops.'), 'O(V + E)', 'O(V)', `
def hub(n, lines):
    degree = [0] * n
    for a, b in lines:
        degree[a] += 1
        degree[b] += 1
    return degree.index(max(degree))`),
    s(1, D('Ağırlıksız en kısa yol', 'Unweighted shortest path'), D('Kaç tanıdık uzakta?', 'How many friends away?'),
      D('n kişi ve tanışıklıklar veriliyor. a’nın b’ye ulaşması için en az kaç tanışıklık bağı gerekir? Ulaşamıyorsa -1.',
        'You get n people and who knows whom. What is the fewest links needed for a to reach b, or -1 if impossible?'),
      [['links(5, [(0, 1), (1, 2), (2, 3), (0, 2)], 0, 3)', '2'], ['links(2, [], 0, 1)', '-1']],
      D('BFS kişileri uzaklık sırasıyla bulur.', 'BFS finds people in order of distance.'), 'O(V + E)', 'O(V + E)', `
from collections import deque

def links(n, pairs, a, b):
    graph = [[] for _ in range(n)]
    for x, y in pairs:
        graph[x].append(y)
        graph[y].append(x)
    dist, q = {a: 0}, deque([a])
    while q:
        x = q.popleft()
        for y in graph[x]:
            if y not in dist:
                dist[y] = dist[x] + 1
                q.append(y)
    return dist.get(b, -1)`),
    s(2, D('Izgarada bileşen', 'Components on a grid'), D('Orman yangını lekeleri', 'Burnt patches'),
      D('Uydu görüntüsünde # yanmış, . sağlam alandır. Yanmış hücreler dört yönde bitişikse aynı lekedir. En büyük lekenin hücre sayısını bulun.',
        'On a satellite image # is burnt and . is unharmed. Burnt cells that touch in four directions form one patch. Find the size of the largest patch.'),
      [["patch(['##.', '..#', '#.#'])", '2'], ["patch(['.'])", '0']],
      D('Her yeni # hücresinden bir dolaşma başlatıp gezilen hücreleri sayın.', 'Start a traversal at each new # cell and count the cells you visit.'), 'O(n·m)', 'O(n·m)', `
def patch(image):
    burnt = {(i, j) for i, row in enumerate(image) for j, c in enumerate(row) if c == '#'}
    best = 0
    while burnt:
        stack, size = [burnt.pop()], 0
        while stack:
            i, j = stack.pop()
            size += 1
            for cell in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
                if cell in burnt:
                    burnt.remove(cell)
                    stack.append(cell)
        best = max(best, size)
    return best`),
    s(2, D('İki renkle boyama', 'Two-colouring'), D('Rakip takımlar', 'Rival teams'),
      D('n oyuncu iki takıma ayrılacak; verilen çiftler aynı takımda olmak istemiyor. Bu mümkün mü?',
        'n players are to be split into two teams, and the given pairs refuse to be on the same team. Is it possible?'),
      [['two_teams(3, [(0, 1), (1, 2), (2, 0)])', 'False'], ['two_teams(4, [(0, 1), (1, 2), (2, 3)])', 'True']],
      D('Bir oyuncunun takımı belli olunca istemedikleri karşı takıma gider; çelişki varsa mümkün değildir.', 'Once a player has a team, everyone they refuse goes to the other; a contradiction means it is impossible.'), 'O(V + E)', 'O(V + E)', `
def two_teams(n, rivals):
    graph = [[] for _ in range(n)]
    for a, b in rivals:
        graph[a].append(b)
        graph[b].append(a)
    team = [None] * n
    for start in range(n):
        if team[start] is not None:
            continue
        team[start], stack = 0, [start]
        while stack:
            x = stack.pop()
            for y in graph[x]:
                if team[y] is None:
                    team[y] = 1 - team[x]
                    stack.append(y)
                elif team[y] == team[x]:
                    return False
    return True`),
    s(2, D('Birleşim-bul (union-find)', 'Union-find'), D('Fazladan kablo', 'The spare cable'),
      D('Bilgisayarlar sırayla kablolanıyor. Zaten (dolaylı da olsa) bağlı iki bilgisayarı birleştiren ilk kabloyu bulun; yoksa None.',
        'Computers are cabled one by one. Find the first cable that joins two computers already connected, even indirectly, or None.'),
      [['spare(3, [(0, 1), (1, 2), (2, 0)])', '(2, 0)'], ['spare(3, [(0, 1)])', 'None']],
      D('Her grubun bir temsilcisi olsun; iki ucun temsilcisi aynıysa kablo fazladır.', 'Give each group a representative; if both ends share one, the cable is spare.'), D('O(E α(V)) ≈ O(E)', 'O(E α(V)) ≈ O(E)'), 'O(V)', `
def spare(n, cables):
    parent, size = list(range(n)), [1] * n
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    for a, b in cables:
        x, y = find(a), find(b)
        if x == y:
            return a, b
        if size[x] < size[y]:
            x, y = y, x
        parent[y] = x
        size[x] += size[y]
    return None`),
    s(3, D('En küçük kapsayan ağaç', 'Minimum spanning tree'), D('Köylere fiber', 'Fibre for the villages'),
      D('n köy ve köyler arasına çekilebilecek hatların maliyetleri veriliyor. Tüm köyleri birbirine bağlamanın en düşük toplam maliyetini bulun; mümkün değilse -1.',
        'You get n villages and the cost of each possible line between them. Find the lowest total cost to connect them all, or -1 if impossible.'),
      [['fibre(4, [(0, 1, 4), (1, 2, 3), (0, 2, 5), (2, 3, 7)])', '14'], ['fibre(2, [])', '-1']],
      D('Prim: bağlı köylerden dışarı çıkan en ucuz hattı tekrar tekrar ekleyin.', 'Prim: keep adding the cheapest line that leaves the connected villages.'), 'O(E log E)', 'O(V + E)', `
import heapq

def fibre(n, lines):
    graph = [[] for _ in range(n)]
    for a, b, cost in lines:
        graph[a].append((cost, b))
        graph[b].append((cost, a))
    done, heap, total = set(), [(0, 0)], 0
    while heap:
        cost, x = heapq.heappop(heap)
        if x in done:
            continue
        done.add(x)
        total += cost
        for edge in graph[x]:
            heapq.heappush(heap, edge)
    return total if len(done) == n else -1`),
    s(3, D('Köprüler', 'Bridges'), D('Kapanırsa ayıran yol', 'The road that splits'),
      D('n mahalle ve çift yönlü yollar veriliyor; aynı iki mahalle arasında en fazla bir yol var. Kapanınca bazı mahallelerin bağını koparan yolları (küçük, büyük) biçiminde sıralı listeleyin.',
        'You get n districts and two-way roads, with at most one road between any two. List, in order and as (smaller, larger), the roads whose closure would cut some districts off from each other.'),
      [['critical(4, [(0, 1), (1, 2), (2, 0), (2, 3)])', '[(2, 3)]'], ['critical(2, [(1, 0)])', '[(0, 1)]']],
      D('DFS’te bir alt ağaç, geri kenarla yukarıya ulaşamıyorsa onu bağlayan yol köprüdür.', 'In a DFS, if a subtree cannot reach above itself by a back edge, the road joining it is a bridge.'), 'O(V + E)', 'O(V + E)', `
def critical(n, roads):
    graph = [[] for _ in range(n)]
    for a, b in roads:
        graph[a].append(b)
        graph[b].append(a)
    order, low, out = {}, {}, []
    def visit(x, parent):
        order[x] = low[x] = len(order)
        for y in graph[x]:
            if y == parent:
                continue
            if y in order:
                low[x] = min(low[x], order[y])
            else:
                visit(y, x)
                low[x] = min(low[x], low[y])
                if low[y] > order[x]:
                    out.append((min(x, y), max(x, y)))
    for x in range(n):
        if x not in order:
            visit(x, None)
    return sorted(out)`),
  ]);

  ekle('trie', [
    s(1, D('Ekleme ve arama', 'Insert and search'), D('Küçük sözlük', 'A small dictionary'),
      D('Sözlükteki sözcükleri bir trie’ye ekleyin ve sorulan her sözcüğün tam olarak sözlükte olup olmadığını söyleyin.',
        'Insert the dictionary words into a trie and say for each query whether that exact word is in the dictionary.'),
      [["known(['kal', 'kale'], ['kal', 'ka'])", '[True, False]']],
      D('Önek ile tam sözcüğü ayırmak için sözcük sonunu işaretleyin.', 'Mark the end of a word to tell a prefix from a full word.'), D('O(toplam harf)', 'O(total letters)'), D('O(toplam harf)', 'O(total letters)'), `
def known(words, queries):
    root = {}
    for w in words:
        node = root
        for c in w:
            node = node.setdefault(c, {})
        node['end'] = True
    def has(q):
        node = root
        for c in q:
            if c not in node:
                return False
            node = node[c]
        return 'end' in node
    return [has(q) for q in queries]`),
    s(1, D('Farklı satırlar', 'Distinct rows'), D('Örgü desenleri', 'Knitting patterns'),
      D('Bir atkının her sırası 0 ve 1’lerden oluşan bir desen. Kaç farklı sıra deseni olduğunu bir trie ile sayın.',
        'Every row of a scarf is a pattern of 0s and 1s. Count the number of different row patterns with a trie.'),
      [['patterns([[0, 1], [1, 1], [0, 1]])', '2'], ['patterns([])', '0']],
      D('Eklerken yeni bir düğüm açılıyorsa sıra daha önce görülmemiştir (sıralar eşit uzunlukta).', 'If inserting opens a new node, the row is new (all rows have the same length).'), 'O(n·m)', 'O(n·m)', `
def patterns(rows):
    root, count = {}, 0
    for row in rows:
        node, new = root, False
        for x in row:
            if x not in node:
                node[x] = {}
                new = True
            node = node[x]
        count += new
    return count`),
    s(2, D('Her öneki sözcük olan', 'Every prefix a word'), D('Harf harf büyüyen', 'Growing letter by letter'),
      D('Bir sözcük, tüm önekleri de listedeyse “büyüyen” sözcüktür. En uzun büyüyen sözcüğü bulun; eşitlikte alfabetik olarak ilkini, yoksa boş metin döndürün.',
        'A word is “growing” if all of its prefixes are in the list too. Find the longest growing word; on a tie take the first alphabetically, and return an empty text if there is none.'),
      [["growing(['a', 'at', 'ata', 'kal'])", "'ata'"], ["growing(['ab'])", "''"]],
      D('Trie’de yalnızca sözcük sonu olan düğümlerden geçerek ilerleyin.', 'Move through the trie only along nodes that end a word.'), D('O(toplam harf)', 'O(total letters)'), D('O(toplam harf)', 'O(total letters)'), `
def growing(words):
    root = {}
    for w in words:
        node = root
        for c in w:
            node = node.setdefault(c, {})
        node['end'] = True
    best, stack = '', [('', root)]
    while stack:
        text, node = stack.pop()
        if len(text) > len(best) or (len(text) == len(best) and text < best):
            best = text
        for c, child in node.items():
            if c != 'end' and 'end' in child:
                stack.append((text + c, child))
    return best`),
    s(2, D('Joker karakter', 'Wildcards'), D('Bulmaca yardımcısı', 'Crossword helper'),
      D('Bulmacada bazı harfler biliniyor, bilinmeyenler nokta ile gösteriliyor. Sözlükteki kaç farklı sözcük kalıba uyar?',
        'In a crossword some letters are known and the others are shown as dots. How many different dictionary words fit the pattern?'),
      [["fits(['kale', 'kare', 'masa'], 'ka.e')", '2'], ["fits(['ev'], '...')", '0']],
      D('Noktada bütün dallara, harfte tek dala inin.', 'At a dot follow every branch, at a letter just one.'), D('O(gezilen düğüm)', 'O(nodes visited)'), D('O(toplam harf)', 'O(total letters)'), `
def fits(words, pattern):
    root = {}
    for w in words:
        node = root
        for c in w:
            node = node.setdefault(c, {})
        node['end'] = {}
    level = [root]
    for p in pattern:
        level = [child for node in level for c, child in node.items()
                 if c != 'end' and p in ('.', c)]
    return sum('end' in node for node in level)`),
    s(2, D('Sonek trie’si', 'Suffix trie'), D('Farklı parçalar', 'Different pieces'),
      D('Bir metnin, boş olmayan kaç farklı ardışık parçası vardır?', 'How many different non-empty consecutive pieces does a text have?'),
      [["pieces('aba')", '5'], ["pieces('aa')", '2']],
      D('Tüm sonekleri trie’ye ekleyin; her düğüm farklı bir parçadır.', 'Insert every suffix into a trie; each node is a different piece.'), 'O(n²)', 'O(n²)', `
def pieces(text):
    root, count = {}, 0
    for i in range(len(text)):
        node = root
        for c in text[i:]:
            if c not in node:
                node[c] = {}
                count += 1
            node = node[c]
    return count`),
    s(3, D('Trie + DP', 'Trie + DP'), D('Boşluksuz mesaj', 'A message without spaces'),
      D('Boşlukları silinmiş bir mesaj, sözlükteki sözcüklere kaç farklı biçimde ayrılabilir? Sözcükler farklıdır ve tekrar kullanılabilir.',
        'A message has lost its spaces. In how many ways can it be split into dictionary words? The words are distinct and may be reused.'),
      [["splits('aaa', ['a', 'aa'])", '3'], ["splits('evde', ['ev', 'e'])", '0']],
      D('ways[i], i. konumdan sonrasının ayrılma sayısı olsun; trie’de ilerlerken sözcük sonlarını toplayın.', 'Let ways[i] count the splits from position i on; walk the trie and add up at each word end.'), 'O(n · L)', D('O(toplam harf + n)', 'O(total letters + n)'), `
def splits(text, words):
    root = {}
    for w in words:
        node = root
        for c in w:
            node = node.setdefault(c, {})
        node['end'] = True
    n = len(text)
    ways = [0] * n + [1]
    for i in range(n - 1, -1, -1):
        node = root
        for j in range(i, n):
            if text[j] not in node:
                break
            node = node[text[j]]
            if 'end' in node:
                ways[i] += ways[j + 1]
    return ways[0]`),
    s(3, D('Trie ile budama', 'Pruning with a trie'), D('Harf tahtası', 'The letter board'),
      D('Harf tahtasında komşu hücrelerden (çaprazlar dahil) geçerek, her hücreyi en fazla bir kez kullanarak yazılabilen sözcükleri alfabetik listeleyin.',
        'List alphabetically the words that can be spelled by moving between neighbouring cells of a letter board, diagonals included, using each cell at most once.'),
      [["board_words(['ka', 'le'], ['kale', 'elek', 'al'])", "['al', 'kale']"]],
      D('Tüm sözcükleri aynı anda arayın; trie’de karşılığı olmayan yoldan hemen dönün.', 'Search for all words at once and turn back as soon as the path leaves the trie.'), D('O(n·m · 8ᴸ) en kötü', 'O(n·m · 8ᴸ) worst case'), D('O(toplam harf)', 'O(total letters)'), `
def board_words(board, words):
    root = {}
    for w in words:
        node = root
        for c in w:
            node = node.setdefault(c, {})
        node['end'] = w
    found, n, m = set(), len(board), len(board[0])
    def go(i, j, node, used):
        if not (0 <= i < n and 0 <= j < m) or (i, j) in used:
            return
        node = node.get(board[i][j])
        if node is None:
            return
        if 'end' in node:
            found.add(node['end'])
        for a in (i - 1, i, i + 1):
            for b in (j - 1, j, j + 1):
                go(a, b, node, used | {(i, j)})
    for i in range(n):
        for j in range(m):
            go(i, j, root, frozenset())
    return sorted(found)`),
  ]);
})();
