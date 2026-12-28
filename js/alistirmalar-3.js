/* Ek alıştırmalar 3: kayan pencere, önek toplamı, bağlı liste, yığın, kuyruk, deque */
(function () {
  'use strict';
  const { D } = window;
  const { s, ekle } = window.Alistirma;

  ekle('pencere', [
    s(1, D('Sabit pencere sayma', 'Counting fixed windows'), D('Yoğun dönemler', 'Busy periods'),
      D('Bir kafenin günlük müşteri sayıları veriliyor. Ortalaması en az m olan kaç tane k günlük ardışık dönem vardır?',
        'You get a café’s daily customer counts. How many periods of k consecutive days have an average of at least m?'),
      [['periods([4, 6, 2, 8, 7], 2, 6)', '1'], ['periods([5, 5, 5], 1, 5)', '3']],
      D('Ortalama yerine toplamı k · m ile karşılaştırın.', 'Compare the sum with k · m instead of computing averages.'), 'O(n)', 'O(1)', `
def periods(days, k, m):
    total, count = 0, 0
    for i, x in enumerate(days):
        total += x
        if i >= k:
            total -= days[i - k]
        if i >= k - 1 and total >= k * m:
            count += 1
    return count`),
    s(1, D('Koşul bozulunca baştan', 'Restart when it breaks'), D('Tırmanış', 'The climb'),
      D('Rota üzerindeki yükseklikler veriliyor. Her noktanın öncekinden yüksek olduğu en uzun ardışık bölümde kaç nokta vardır?',
        'You get the heights along a route. How many points are in the longest consecutive section where every point is higher than the one before?'),
      [['climb([3, 4, 6, 2, 5])', '3'], ['climb([5, 4])', '1']],
      D('Artış bozulduğunda pencerenin solunu bulunduğunuz noktaya alın.', 'When the rise breaks, move the left edge to the current point.'), 'O(n)', 'O(1)', `
def climb(h):
    left, best = 0, 0
    for i in range(len(h)):
        if i and h[i] <= h[i - 1]:
            left = i
        best = max(best, i - left + 1)
    return best`),
    s(2, D('Penceredeki çeşit', 'Distinct in a window'), D('Vitrin çeşitliliği', 'Window variety'),
      D('Raftaki ürün türleri sırayla veriliyor. Yan yana her k ürünlük bölümde kaç farklı tür olduğunu listeleyin (k ≤ n).',
        'The kinds of products along a shelf are given in order. For each stretch of k neighbouring products, list how many different kinds it has (k ≤ n).'),
      [["variety(['a', 'b', 'a', 'a', 'c'], 3)", '[2, 2, 2]'], ["variety(['x', 'y'], 1)", '[1, 1]']],
      D('Türleri sözlükte sayın; sayısı 0’a düşeni silin.', 'Count kinds in a dictionary and delete those that drop to 0.'), 'O(n)', 'O(k)', `
def variety(shelf, k):
    count, out = {}, []
    for i, x in enumerate(shelf):
        count[x] = count.get(x, 0) + 1
        if i >= k:
            old = shelf[i - k]
            count[old] -= 1
            if count[old] == 0:
                del count[old]
        if i >= k - 1:
            out.append(len(count))
    return out`),
    s(2, D('En çok k hata', 'At most k flaws'), D('Bozuk sokak lambaları', 'Broken street lamps'),
      D('Lambalar 1 (yanıyor) ya da 0 (bozuk). En fazla k lamba onarabiliyorsunuz. Elde edilebilecek en uzun kesintisiz aydınlık bölümün uzunluğunu bulun.',
        'Lamps are 1 (working) or 0 (broken), and you can repair at most k. Find the length of the longest fully lit stretch you can get.'),
      [['lit([1, 0, 1, 1, 0, 1], 1)', '4'], ['lit([0, 0], 0)', '0']],
      D('Penceredeki 0 sayısı k’yi aştığında soldan daraltın.', 'Shrink from the left when the window holds more than k zeros.'), 'O(n)', 'O(1)', `
def lit(lamps, k):
    left = broken = best = 0
    for right, x in enumerate(lamps):
        broken += x == 0
        while broken > k:
            broken -= lamps[left] == 0
            left += 1
        best = max(best, right - left + 1)
    return best`),
    s(2, D('En çok k tür', 'At most k kinds'), D('İki sepetli hasat', 'Harvest with baskets'),
      D('Ağaçlar tek sıra ve her birinden bir meyve toplanıyor. k sepetiniz var ve her sepete tek tür konuyor. Atlamadan ilerleyerek en fazla kaç meyve toplarsınız? k ≥ 1.',
        'Trees stand in a row and each gives one fruit. You have k baskets, and each holds a single kind. Moving without skipping a tree, how many fruits can you collect at most? k ≥ 1.'),
      [["harvest(['e', 'a', 'e', 'k', 'k'], 2)", '3'], ["harvest(['e'], 1)", '1']],
      D('Penceredeki farklı tür sayısı k’yi aşmasın.', 'Keep at most k different kinds in the window.'), 'O(n)', 'O(k)', `
def harvest(trees, k):
    count, left, best = {}, 0, 0
    for right, t in enumerate(trees):
        count[t] = count.get(t, 0) + 1
        while len(count) > k:
            old = trees[left]
            count[old] -= 1
            if count[old] == 0:
                del count[old]
            left += 1
        best = max(best, right - left + 1)
    return best`),
    s(3, D('Pencerede harf dengesi', 'Letter balance in a window'), D('Karışık şerit', 'Scrambled strip'),
      D('Bir harf şeridinde, verilen boş olmayan kodun harflerini herhangi bir sırada içeren kaç ardışık parça vardır? Parçalar kodla aynı uzunluktadır.',
        'In a strip of letters, how many consecutive pieces contain exactly the letters of a non-empty code in any order? The pieces have the same length as the code.'),
      [["scrambles('abcbac', 'abc')", '3'], ["scrambles('aa', 'b')", '0']],
      D('“Eksik harf” sayılarını ve sıfırlanan harf adedini tutun; her kaydırma O(1) olsun.', 'Track how many of each letter are missing and how many letters are balanced, so each slide is O(1).'), 'O(n + m)', D('O(harf çeşidi)', 'O(distinct letters)'), `
def scrambles(strip, code):
    need = {}
    for c in code:
        need[c] = need.get(c, 0) + 1
    balanced, total = 0, 0
    for i, c in enumerate(strip):
        if c in need:
            need[c] -= 1
            balanced += (need[c] == 0) - (need[c] == -1)
        if i >= len(code):
            old = strip[i - len(code)]
            if old in need:
                need[old] += 1
                balanced += (need[old] == 0) - (need[old] == 1)
        total += balanced == len(need)
    return total`),
    s(3, D('“Tam k” = fark', '“Exactly k” as a difference'), D('Tam k durak', 'Exactly k zones'),
      D('Bir otobüsün geçtiği bölgeler sırayla veriliyor. Tam olarak k farklı bölge içeren kaç ardışık yolculuk parçası vardır? k ≥ 1.',
        'The zones a bus passes are given in order. How many consecutive parts of the trip contain exactly k different zones? k ≥ 1.'),
      [["exactly(['a', 'b', 'a', 'c'], 2)", '4'], ["exactly(['a'], 2)", '0']],
      D('“En çok k” sayısından “en çok k - 1” sayısını çıkarın.', 'Subtract the count for “at most k - 1” from the count for “at most k”.'), 'O(n)', 'O(k)', `
def exactly(zones, k):
    def at_most(limit):
        count, left, total = {}, 0, 0
        for right, z in enumerate(zones):
            count[z] = count.get(z, 0) + 1
            while len(count) > limit:
                old = zones[left]
                count[old] -= 1
                if count[old] == 0:
                    del count[old]
                left += 1
            total += right - left + 1
        return total
    return at_most(k) - at_most(k - 1)`),
  ]);

  ekle('onek', [
    s(1, D('Sol ve sağ toplam', 'Left and right sums'), D('Tahterevalli', 'Seesaw'),
      D('Yan yana ağırlıkların hangisinin altına destek konursa iki yanındaki toplamlar eşit olur? İlk uygun indeksi, yoksa -1 döndürün.',
        'Weights stand in a row. Under which one should the support go so that the totals on both sides are equal? Return the first such index, or -1.'),
      [['support([3, 1, 5, 2, 2])', '2'], ['support([1, 2])', '-1']],
      D('Sağ toplam = genel toplam - sol toplam - o ağırlık.', 'Right side = overall total - left side - this weight.'), 'O(n)', 'O(1)', `
def support(w):
    total, left = sum(w), 0
    for i, x in enumerate(w):
        if left == total - left - x:
            return i
        left += x
    return -1`),
    s(1, D('Önekten geri dönme', 'Undoing a prefix sum'), D('Kilometre sayacı', 'Odometer'),
      D('Bir aracın her günün sonunda gösterdiği toplam kilometre veriliyor (başta 0). Her gün kaç kilometre gidildiğini bulun.',
        'You get the total distance a car shows at the end of each day, starting from 0. Find the distance driven each day.'),
      [['daily([3, 8, 8, 15])', '[3, 5, 0, 7]'], ['daily([])', '[]']],
      D('Art arda gelen iki okumanın farkını alın.', 'Take the difference of consecutive readings.'), 'O(n)', 'O(n)', `
def daily(readings):
    out, before = [], 0
    for r in readings:
        out.append(r - before)
        before = r
    return out`),
    s(2, D('İlk görülen önek', 'First occurrence of a prefix'), D('Hedefi tutan en uzun dönem', 'Longest period on target'),
      D('Günlük bakiye değişimleri (eksi olabilir) veriliyor. Toplamı tam k olan en uzun ardışık dönemin uzunluğunu bulun; yoksa 0.',
        'You get daily balance changes, which may be negative. Find the length of the longest consecutive period that adds up to exactly k, or 0.'),
      [['on_target([2, -1, 3, -2, 4], 4)', '4'], ['on_target([1], 5)', '0']],
      D('Her önek toplamının yalnızca ilk görüldüğü yeri saklayın.', 'Store only the first place each prefix sum appears.'), 'O(n)', 'O(n)', `
def on_target(changes, k):
    first, total, best = {0: 0}, 0, 0
    for i, x in enumerate(changes, 1):
        total += x
        if total - k in first:
            best = max(best, i - first[total - k])
        first.setdefault(total, i)
    return best`),
    s(2, D('Önek kalanları', 'Prefix remainders'), D('Eşit paylaşım', 'Sharing equally'),
      D('Kutulardaki şekerler sırayla veriliyor. Toplamı k çocuğa artmadan bölünebilen en uzun ardışık kutu dizisinin uzunluğunu bulun; yoksa 0.',
        'You get the sweets in a row of boxes. Find the length of the longest run of boxes whose total can be shared by k children with nothing left over, or 0.'),
      [['sharing([2, 7, 3, 1, 5], 5)', '2'], ['sharing([1], 2)', '0']],
      D('İki önek toplamının k’ye göre kalanı aynıysa aradaki toplam k’ye bölünür.', 'If two prefix sums leave the same remainder modulo k, the part between them is divisible by k.'), 'O(n)', 'O(min(n, k))', `
def sharing(boxes, k):
    first, rest, best = {0: 0}, 0, 0
    for i, x in enumerate(boxes, 1):
        rest = (rest + x) % k
        if rest in first:
            best = max(best, i - first[rest])
        else:
            first[rest] = i
    return best`),
    s(2, D('İki boyutlu önek', 'Two-dimensional prefix'), D('Bölge nüfusu', 'Population of a region'),
      D('Bir harita, kare kare nüfus veriyor. Her sorgu (r1, c1, r2, c2) sol üst ve sağ alt köşedir (ikisi de dahil). Her bölgenin nüfusunu O(1) sürede bulun.',
        'A map gives the population of each square. Each query (r1, c1, r2, c2) is a top-left and a bottom-right corner, both included. Find the population of each region in O(1).'),
      [['population([[1, 2], [3, 4]], [(0, 0, 1, 1), (0, 1, 1, 1)])', '[10, 6]']],
      D('Büyük dikdörtgenden üst ve sol parçayı çıkarın, iki kez çıkan köşeyi geri ekleyin.', 'Subtract the upper and left parts from the big rectangle, then add back the corner removed twice.'), 'O(n·m + q)', 'O(n·m)', `
def population(grid, queries):
    m = len(grid[0])
    P = [[0] * (m + 1)]
    for row in grid:
        line, total = [0], 0
        for j, x in enumerate(row):
            total += x
            line.append(P[-1][j + 1] + total)
        P.append(line)
    return [P[c + 1][d + 1] - P[a][d + 1] - P[c + 1][b] + P[a][b]
            for a, b, c, d in queries]`),
    s(3, D('Kesim yerlerini sayma', 'Counting cut points'), D('Üç eşit miras', 'Three equal shares'),
      D('Bir şeridin parçalarındaki değerler (eksi olabilir) veriliyor. Şerit iki yerden kesilip toplamları eşit, boş olmayan üç bölüme kaç farklı biçimde ayrılabilir?',
        'You get the values along a strip, possibly negative. In how many ways can it be cut at two places into three non-empty parts with equal totals?'),
      [['shares([0, 3, 0, 3, 3])', '2'], ['shares([1, 2])', '0']],
      D('Toplam 3p ise: önek 2p olduğunda, daha önce kaç yerde p gördüğünüzü ekleyin. Son parça boş kalmasın.', 'If the total is 3p, then whenever the prefix is 2p, add how often you saw p before. Keep the last part non-empty.'), 'O(n)', 'O(1)', `
def shares(strip):
    part, rest = divmod(sum(strip), 3)
    if rest:
        return 0
    total = ones = ways = 0
    for x in strip[:-1]:
        total += x
        if total == 2 * part:
            ways += ones
        if total == part:
            ones += 1
    return ways`),
    s(3, D('Önek XOR’u', 'Prefix XOR'), D('Kilidi açan bölüm', 'The part that opens the lock'),
      D('Bir kilit, tuş kodlarının XOR’u x olunca açılıyor. Kod dizisinin kaç ardışık parçası kilidi açar?',
        'A lock opens when the XOR of the key codes equals x. How many consecutive parts of the sequence open it?'),
      [['openings([5, 1, 4, 1], 5)', '3'], ['openings([2], 1)', '0']],
      D('Önekler için a XOR b = x ise a = b XOR x’tir.', 'For prefixes, if a XOR b = x then a = b XOR x.'), 'O(n)', 'O(n)', `
def openings(codes, x):
    seen, total, count = {0: 1}, 0, 0
    for c in codes:
        total ^= c
        count += seen.get(total ^ x, 0)
        seen[total] = seen.get(total, 0) + 1
    return count`),
  ]);

  ekle('bagli-liste', [
    s(1, D('Yavaş ve hızlı işaretçi', 'Slow and fast pointers'), D('Ortadaki vagon', 'The middle wagon'),
      D('Trenin ortasındaki vagonun yükünü tek geçişte bulun; vagon sayısı çiftse ortadaki ikisinden sonrakini alın. Tren boş değildir.',
        'Find the load of the middle wagon in one pass; if the number of wagons is even, take the second of the two in the middle. The train is not empty.'),
      [['middle(build([3, 6, 9, 12]))', '9'], ['middle(build([1, 2, 3]))', '2']],
      D('Hızlı işaretçi ikişer, yavaş işaretçi birer ilerlesin.', 'Move the fast pointer two steps for each step of the slow one.'), 'O(n)', 'O(1)', `
def middle(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    return slow.val`),
    s(1, D('Araya ekleme', 'Inserting in place'), D('Sıraya girmek', 'Joining the line'),
      D('Boy sırasındaki öğrencilere yeni biri katılıyor. Sıralı bağlı listeye x’i düzeni bozmadan ekleyin.',
        'A new student joins a line ordered by height. Insert x into the sorted linked list without breaking the order.'),
      [['to_list(join(build([2, 5, 9]), 6))', '[2, 5, 6, 9]'], ['to_list(join(None, 4))', '[4]']],
      D('Sonraki düğüm x’ten küçük olduğu sürece ilerleyin.', 'Move on while the next node is smaller than x.'), 'O(n)', 'O(1)', `
def join(head, x):
    dummy = Node(None, head)
    node = dummy
    while node.next and node.next.val < x:
        node = node.next
    node.next = Node(x, node.next)
    return dummy.next`),
    s(2, D('Ters çevirme', 'Reversal'), D('Dönüş treni', 'The return train'),
      D('Son istasyonda lokomotif diğer uca takılıyor. Vagonların bağlarını, yeni düğüm oluşturmadan ters çevirin.',
        'At the terminus the engine moves to the other end. Reverse the links between the wagons without creating new nodes.'),
      [['to_list(turn(build([1, 2, 3])))', '[3, 2, 1]'], ['to_list(turn(None))', '[]']],
      D('Bağı çevirmeden önce sonraki düğümü saklayın.', 'Save the next node before you flip the link.'), 'O(n)', 'O(1)', `
def turn(head):
    before = None
    while head:
        after = head.next
        head.next = before
        before, head = head, after
    return before`),
    s(2, D('Döngü bulma', 'Cycle detection'), D('Ring hattı', 'The loop line'),
      D('Bir tramvay hattı sonunda önceki bir durağa bağlanabilir. Döngüdeki durak sayısını, döngü yoksa 0’ı sabit ek bellekle bulun. (ring, son durağı i. durağa bağlar.)',
        'A tram line may lead back to an earlier stop at its end. Find the number of stops in the loop, or 0 if there is none, with constant extra space. (ring links the last stop to stop i.)'),
      [['loop_size(ring([1, 2, 3, 4], 1))', '3'], ['loop_size(build([1, 2]))', '0']],
      D('Hızlı ve yavaş işaretçi buluşursa döngü vardır; buluşma yerinden bir tur atıp sayın.', 'If the fast and slow pointers meet there is a loop; go around once from there and count.'), 'O(n)', 'O(1)', `
def ring(items, i):
    head = build(items)
    nodes, node = [], head
    while node:
        nodes.append(node)
        node = node.next
    nodes[-1].next = nodes[i]
    return head

def loop_size(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:
            size, slow = 1, slow.next
            while slow is not fast:
                size, slow = size + 1, slow.next
            return size
    return 0`),
    s(2, D('Yarıyı çevirip karşılaştırma', 'Reverse half and compare'), D('Simetrik kolye', 'Symmetric necklace'),
      D('Bir ipe dizili boncuk renkleri bağlı listede. Kolye iki uçtan aynı mı görünüyor? Sabit ek bellek kullanın; liste değişebilir.',
        'The colours of beads on a string form a linked list. Does it look the same from both ends? Use constant extra space; the list may change.'),
      [['symmetric(build([1, 4, 4, 1]))', 'True'], ['symmetric(build([1, 2]))', 'False']],
      D('Ortayı bulun, ikinci yarıyı ters çevirin, sonra yan yana yürüyün.', 'Find the middle, reverse the second half, then walk both halves side by side.'), 'O(n)', 'O(1)', `
def symmetric(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    back = None
    while slow:
        slow.next, back, slow = back, slow, slow.next
    while back:
        if head.val != back.val:
            return False
        head, back = head.next, back.next
    return True`),
    s(3, D('Listelerle toplama', 'Adding with lists'), D('Uzun faturalar', 'Long invoices'),
      D('İki büyük sayının rakamları, en önemli basamak başta olacak biçimde bağlı listelerde. Toplamlarını yeni bir liste olarak döndürün.',
        'The digits of two large numbers are stored in linked lists, most significant digit first. Return their sum as a new list.'),
      [['to_list(total(build([9, 9]), build([1])))', '[1, 0, 0]'], ['to_list(total(build([2]), build([3])))', '[5]']],
      D('Rakamları iki yığına alın; toplama sondan başlar, sonuç başa eklenir.', 'Push the digits onto two stacks: addition starts at the end and results go to the front.'), 'O(n + m)', 'O(n + m)', `
def total(a, b):
    x, y = to_list(a), to_list(b)
    head, carry = None, 0
    while x or y or carry:
        carry += (x.pop() if x else 0) + (y.pop() if y else 0)
        head = Node(carry % 10, head)
        carry //= 10
    return head`),
    s(3, D('Listede birleştirmeli sıralama', 'Merge sort on a list'), D('Vagonları dizmek', 'Sorting the wagons'),
      D('Vagonları yüklerine göre küçükten büyüğe dizin. Yalnızca bağları değiştirin ve O(n log n) sürede çalışın.',
        'Order the wagons by load, smallest first. Change only the links and run in O(n log n).'),
      [['to_list(arrange(build([4, 1, 3, 2])))', '[1, 2, 3, 4]'], ['to_list(arrange(None))', '[]']],
      D('Ortadan bölün, iki yarıyı ayrı sıralayın, sonra birleştirin.', 'Split in the middle, sort both halves, then merge them.'), 'O(n log n)', 'O(log n)', `
def arrange(head):
    if head is None or head.next is None:
        return head
    slow, fast = head, head.next
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    right, slow.next = slow.next, None
    a, b = arrange(head), arrange(right)
    dummy = tail = Node(None)
    while a and b:
        if a.val <= b.val:
            tail.next, a = a, a.next
        else:
            tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next`),
  ]);

  ekle('yigin', [
    s(1, D('Komşuları yok etme', 'Cancelling neighbours'), D('Patlayan balonlar', 'Popping balloons'),
      D('Yan yana gelen aynı renkli iki balon patlıyor ve kalanlar birleşiyor; bu, yeni patlamalara yol açabilir. Sonda kalan sırayı bulun.',
        'Two neighbouring balloons of the same colour pop and the rest close up, which may cause more pops. Find the row that remains.'),
      [["remain('abbac')", "'c'"], ["remain('abc')", "'abc'"]],
      D('Yeni balon yığının tepesiyle aynıysa tepeyi çıkarın.', 'If the new balloon matches the top of the stack, pop the top.'), 'O(n)', 'O(n)', `
def remain(row):
    stack = []
    for c in row:
        if stack and stack[-1] == c:
            stack.pop()
        else:
            stack.append(c)
    return ''.join(stack)`),
    s(1, D('Geri alma', 'Undo'), D('Silme tuşu', 'The backspace key'),
      D('Basılan tuşlar veriliyor; “<” bir önceki harfi siler, silinecek harf yoksa bir şey yapmaz. Ekranda kalan metni bulun.',
        'You get the keys pressed; “<” deletes the previous letter and does nothing if there is none. Find the text left on the screen.'),
      [["screen('ab<c<<d')", "'d'"], ["screen('<a')", "'a'"]],
      D('Son yazılan ilk silinir: tam bir yığın.', 'The last letter typed is the first deleted: exactly a stack.'), 'O(n)', 'O(n)', `
def screen(keys):
    stack = []
    for k in keys:
        if k != '<':
            stack.append(k)
        elif stack:
            stack.pop()
    return ''.join(stack)`),
    s(2, D('En küçüğü taşıyan yığın', 'Min stack'), D('En ucuz tabak', 'The cheapest plate'),
      D('Tabaklar üst üste konuyor: "+x" x liralık tabağı koyar, "-" üsttekini alır, "min" yığındaki en ucuz fiyatı sorar. "min" cevaplarını listeleyin; her işlem O(1) olsun. "-" ve "min" geldiğinde yığın boş değildir.',
        'Plates are stacked: "+x" puts down a plate costing x, "-" takes the top one and "min" asks for the lowest price in the stack. List the "min" answers, with every operation in O(1). The stack is never empty at "-" or "min".'),
      [["cheapest(['+5', '+3', 'min', '-', 'min'])", '[3, 5]']],
      D('Her tabakla birlikte, o ana kadarki en küçük fiyatı da saklayın.', 'Store the lowest price so far together with each plate.'), D('İşlem başına O(1)', 'O(1) per operation'), 'O(n)', `
def cheapest(ops):
    stack, out = [], []
    for op in ops:
        if op == 'min':
            out.append(stack[-1][1])
        elif op == '-':
            stack.pop()
        else:
            x = int(op[1:])
            low = min(x, stack[-1][1]) if stack else x
            stack.append((x, low))
    return out`),
    s(2, D('Sonek ifade hesabı', 'Postfix evaluation'), D('Parantezsiz hesap', 'Sums without brackets'),
      D('İşaret, iki sayıdan sonra yazılıyor: 6 2 + 3 * → (6 + 2) · 3. Verilen geçerli dizinin sonucunu bulun (+, -, *).',
        'The sign comes after its two numbers: 6 2 + 3 * → (6 + 2) · 3. Find the result of a valid sequence (+, -, *).'),
      [["tape(['6', '2', '+', '3', '*'])", '24'], ["tape(['5', '8', '-'])", '-3']],
      D('Sayıları yığına koyun; işaret gelince önce sağdaki, sonra soldaki sayı çıkar.', 'Push numbers; at a sign the right operand comes off first, then the left.'), 'O(n)', 'O(n)', `
def tape(tokens):
    stack = []
    for t in tokens:
        if t in ('+', '-', '*'):
            b, a = stack.pop(), stack.pop()
            stack.append(a + b if t == '+' else a - b if t == '-' else a * b)
        else:
            stack.append(int(t))
    return stack[0]`),
    s(2, D('İşlem önceliği', 'Operator precedence'), D('Parantezleri kaldırmak', 'Removing the brackets'),
      D('Tek harfli değişkenler, + - * / ve parantezlerden oluşan ifadeyi, işaretlerin sonda geldiği sonek biçime çevirin.',
        'Turn an expression made of one-letter variables, + - * / and brackets into postfix form, where each sign follows its operands.'),
      [["postfix('a+b*(c-d)')", "'abcd-*+'"], ["postfix('a-b-c')", "'ab-c-'"]],
      D('Yeni işaretten önce, önceliği ondan düşük olmayan işaretleri yığından çıkarın.', 'Before pushing a sign, pop every sign whose precedence is not lower.'), 'O(n)', 'O(n)', `
def postfix(text):
    level = {'+': 1, '-': 1, '*': 2, '/': 2}
    out, stack = [], []
    for c in text:
        if c == '(':
            stack.append(c)
        elif c == ')':
            while stack[-1] != '(':
                out.append(stack.pop())
            stack.pop()
        elif c in level:
            while stack and stack[-1] != '(' and level[stack[-1]] >= level[c]:
                out.append(stack.pop())
            stack.append(c)
        else:
            out.append(c)
    return ''.join(out + stack[::-1])`),
    s(3, D('İç içe açma', 'Nested expansion'), D('Kısaltılmış nakarat', 'The shortened chorus'),
      D('“2[la]” yazımı “lala” demektir ve yazımlar iç içe olabilir. Verilen metni açın.',
        '“2[la]” stands for “lala”, and such forms can be nested. Expand the given text.'),
      [["expand('2[la3[x]]')", "'laxxxlaxxx'"], ["expand('a10[b]')", "'abbbbbbbbbb'"]],
      D('“[” gelince o ana kadarki metni ve tekrar sayısını yığına koyun.', 'At “[”, push the text so far and the repeat count.'), D('O(sonuç)', 'O(output)'), D('O(sonuç)', 'O(output)'), `
def expand(text):
    stack, current, number = [], '', 0
    for c in text:
        if c.isdigit():
            number = number * 10 + int(c)
        elif c == '[':
            stack.append((current, number))
            current, number = '', 0
        elif c == ']':
            before, times = stack.pop()
            current = before + current * times
        else:
            current += c
    return current`),
    s(3, D('Monoton yığınla seçim', 'Selection with a monotonic stack'), D('En küçük plaka', 'The smallest plate number'),
      D('Rakamlardan oluşan metinden, kalanların sırasını bozmadan tam k rakam silin ve en küçük sayıyı elde edin. Baştaki sıfırları atın; hiçbir şey kalmazsa “0” döndürün.',
        'Delete exactly k digits from the text, keeping the order of the rest, to get the smallest number. Drop leading zeros, and return “0” if nothing is left.'),
      [["smallest('4205931', 3)", "'531'"], ["smallest('12', 2)", "'0'"]],
      D('Yeni rakam tepedekinden küçükse ve silme hakkınız varsa tepedekini silin.', 'If the new digit is smaller than the top and you still have deletions, remove the top.'), 'O(n)', 'O(n)', `
def smallest(digits, k):
    stack = []
    for d in digits:
        while k and stack and stack[-1] > d:
            stack.pop()
            k -= 1
        stack.append(d)
    if k:
        del stack[-k:]
    return ''.join(stack).lstrip('0') or '0'`),
  ]);

  ekle('kuyruk', [
    s(1, D('Yığınla ters çevirme', 'Reversing with a stack'), D('Öne alınan grup', 'The group sent forward'),
      D('Kuyruktaki ilk k kişi kendi arasında ters sıraya giriyor, arkadakiler yerinde kalıyor. Yeni kuyruğu yalnızca kuyruk ve yığın işlemleriyle bulun (k ≤ n).',
        'The first k people in a queue reverse their order while the rest keep theirs. Find the new queue using only queue and stack operations (k ≤ n).'),
      [['flip_front([1, 2, 3, 4, 5], 3)', '[3, 2, 1, 4, 5]'], ['flip_front([7], 0)', '[7]']],
      D('k kişiyi yığına alıp kuyruğun sonuna ekleyin, sonra kalan n - k kişiyi sona taşıyın.', 'Move k people through a stack to the back, then move the other n - k to the back.'), 'O(n)', 'O(n)', `
from collections import deque

def flip_front(people, k):
    q, stack = deque(people), []
    for _ in range(k):
        stack.append(q.popleft())
    while stack:
        q.append(stack.pop())
    for _ in range(len(people) - k):
        q.append(q.popleft())
    return list(q)`),
    s(1, D('Kuyrukla üretme', 'Generating with a queue'), D('İkili sıra fişleri', 'Binary tickets'),
      D('Fişler 1, 10, 11, 100 … diye ikili yazılıyor. İlk n fişi, sayıları ikiliye çevirmeden bir kuyrukla üretin.',
        'Tickets are written in binary: 1, 10, 11, 100 … Produce the first n tickets with a queue, without converting numbers to binary.'),
      [['tickets(5)', "['1', '10', '11', '100', '101']"], ['tickets(0)', '[]']],
      D('Çıkan her fişin sonuna 0 ve 1 eklenmiş hâllerini kuyruğa koyun.', 'For each ticket taken out, queue it again with 0 and with 1 appended.'), 'O(n log n)', 'O(n log n)', `
from collections import deque

def tickets(n):
    q, out = deque(['1']), []
    while len(out) < n:
        t = q.popleft()
        out.append(t)
        q.append(t + '0')
        q.append(t + '1')
    return out`),
    s(2, D('Zaman penceresi', 'Time window'), D('Kapıdaki yoğunluk', 'Rush at the door'),
      D('Giriş anları (saniye) artan sırada geliyor. Her girişte, o an dahil son 60 saniyede (t - 60’tan t’ye) kaç kişinin girdiğini yazın.',
        'Entry times in seconds arrive in increasing order. At each entry, write how many people came in within the last 60 seconds, from t - 60 up to and including t.'),
      [['recent([1, 30, 61, 62, 130])', '[1, 2, 3, 3, 1]'], ['recent([5])', '[1]']],
      D('Süresi geçenleri kuyruğun başından atın; kalan uzunluk cevaptır.', 'Drop expired entries from the front; the remaining length is the answer.'), 'O(n)', 'O(n)', `
from collections import deque

def recent(times):
    q, out = deque(), []
    for t in times:
        q.append(t)
        while q[0] < t - 60:
            q.popleft()
        out.append(len(q))
    return out`),
    s(2, D('Akışta ilk tekil', 'First unique in a stream'), D('Canlı yayın mesajları', 'Live chat letters'),
      D('Harfler tek tek geliyor. Her harften sonra, o ana kadar yalnızca bir kez gelmiş ilk harfi yazın; yoksa # yazın.',
        'Letters arrive one at a time. After each one, write the first letter that has come only once so far, or # if there is none.'),
      [["live('aabc')", "'a#bb'"], ["live('xx')", "'x#'"]],
      D('Aday harfleri kuyrukta tutun; başta tekrarlananları atın.', 'Keep candidate letters in a queue and drop repeated ones from the front.'), 'O(n)', D('O(harf çeşidi)', 'O(distinct letters)'), `
from collections import deque

def live(stream):
    count, q, out = {}, deque(), []
    for c in stream:
        count[c] = count.get(c, 0) + 1
        if count[c] == 1:
            q.append(c)
        while q and count[q[0]] > 1:
            q.popleft()
        out.append(q[0] if q else '#')
    return ''.join(out)`),
    s(2, D('Yarıları örme', 'Interleaving halves'), D('Fermuar', 'The zip'),
      D('Çift sayıda araç kuyrukta. Yol tek şeride inerken ilk yarı ile ikinci yarı birer birer birleşiyor (önce ilk yarı). Yeni sırayı bulun.',
        'An even number of cars are queued. Where the road narrows, the first and second halves merge one by one, starting with the first half. Find the new order.'),
      [['zipped([1, 2, 3, 4, 5, 6])', '[1, 4, 2, 5, 3, 6]'], ['zipped([])', '[]']],
      D('İlk yarıyı ayrı bir kuyruğa alın, sonra sırayla birer araç geçirin.', 'Put the first half in a separate queue, then let one car from each pass in turn.'), 'O(n)', 'O(n)', `
from collections import deque

def zipped(cars):
    second, first, out = deque(cars), deque(), []
    for _ in range(len(cars) // 2):
        first.append(second.popleft())
    while first:
        out.append(first.popleft())
        out.append(second.popleft())
    return out`),
    s(3, D('Izgarada en kısa yol', 'Shortest path on a grid'), D('Karlı kasaba', 'Snowed-in town'),
      D('S evden E okula gidilecek; # karla kapalı. Her adımda yukarı, aşağı, sağa ya da sola gidilir. En az kaç adım gerekir? Yol yoksa -1.',
        'Go from home S to school E, where # is blocked by snow. Each step goes up, down, left or right. What is the fewest steps needed, or -1 if there is no way?'),
      [["walk(['S.#', '..#', '#.E'])", '4'], ["walk(['S#E'])", '-1']],
      D('BFS hücrelere uzaklık sırasıyla ulaşır; ilk varış en kısadır.', 'BFS reaches cells in order of distance, so the first arrival is the shortest.'), 'O(n·m)', 'O(n·m)', `
from collections import deque

def walk(town):
    n, m = len(town), len(town[0])
    start = next((i, j) for i in range(n) for j in range(m) if town[i][j] == 'S')
    q, seen = deque([(start, 0)]), {start}
    while q:
        (i, j), steps = q.popleft()
        if town[i][j] == 'E':
            return steps
        for a, b in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
            if 0 <= a < n and 0 <= b < m and town[a][b] != '#' and (a, b) not in seen:
                seen.add((a, b))
                q.append(((a, b), steps + 1))
    return -1`),
    s(3, D('Durum uzayında BFS', 'BFS over states'), D('İki düğmeli sayaç', 'The two-button counter'),
      D('Bir sayacın iki düğmesi var: biri sayıyı ikiye katlıyor, diğeri 1 azaltıyor. a’dan b’ye en az kaç basışta ulaşılır? a, b ≥ 1.',
        'A counter has two buttons: one doubles the number, the other subtracts 1. How few presses take it from a to b? a, b ≥ 1.'),
      [['presses(3, 10)', '3'], ['presses(5, 3)', '2']],
      D('Her sayı bir düğüm, her basış bir kenardır. 2b’nin üstüne ve 1’in altına inmeye gerek yoktur.', 'Each number is a node and each press an edge. You never need to go above 2b or below 1.'), 'O(a + b)', 'O(a + b)', `
from collections import deque

def presses(a, b):
    q, seen = deque([(a, 0)]), {a}
    while q:
        x, steps = q.popleft()
        if x == b:
            return steps
        for y in (2 * x, x - 1):
            if 1 <= y <= max(a, 2 * b) and y not in seen:
                seen.add(y)
                q.append((y, steps + 1))`),
  ]);

  ekle('deque', [
    s(1, D('İki uçtan soyma', 'Peeling both ends'), D('Eşleşen uçlar', 'Matching ends'),
      D('Bir ipteki boncukların iki ucu aynı renkse ikisi birlikte çıkarılıyor; bu, uçlar farklı olana ya da en çok bir boncuk kalana dek sürüyor. Kalanları bulun.',
        'If both ends of a string of beads have the same colour, both beads are removed; this goes on until the ends differ or at most one bead is left. Find what remains.'),
      [['peel([1, 2, 4, 1])', '[2, 4]'], ['peel([3, 5, 3])', '[5]']],
      D('deque iki uçtan da O(1) sürede çıkarır.', 'A deque removes from both ends in O(1).'), 'O(n)', 'O(n)', `
from collections import deque

def peel(beads):
    d = deque(beads)
    while len(d) > 1 and d[0] == d[-1]:
        d.popleft()
        d.pop()
    return list(d)`),
    s(1, D('Döndürme', 'Rotation'), D('Döner tepsi', 'The turntable'),
      D('Döner tepsideki tabaklar k kez sağa dönüyor: her dönüşte sondaki tabak başa geliyor. k eksiyse sola döner. rotate() kullanmadan yeni sırayı bulun.',
        'Plates on a turntable rotate right k times, the last plate moving to the front each time. A negative k rotates left. Find the new order without using rotate().'),
      [['turn([1, 2, 3, 4], 1)', '[4, 1, 2, 3]'], ['turn([1, 2, 3], -1)', '[2, 3, 1]']],
      D('k mod n adım yeterlidir; Python’da eksi sayının kalanı da pozitiftir.', 'k mod n turns are enough, and in Python the remainder of a negative number is positive.'), 'O(n)', 'O(n)', `
from collections import deque

def turn(plates, k):
    d = deque(plates)
    for _ in range(k % len(plates) if plates else 0):
        d.appendleft(d.pop())
    return list(d)`),
    s(2, D('Pencere en büyüğü', 'Window maximum'), D('Seyir terası', 'The lookout'),
      D('Kıyıya vuran dalgaların yükseklikleri veriliyor. Art arda her k dalganın en yükseğini doğrusal sürede listeleyin (k ≤ n).',
        'You get the heights of waves reaching the shore. List the highest of every k consecutive waves in linear time (k ≤ n).'),
      [['peaks([3, 1, 4, 2, 5], 3)', '[4, 4, 5]'], ['peaks([2, 1], 1)', '[2, 1]']],
      D('Deque’te azalan sırada indeks tutun; yeni dalga kendinden küçükleri siler.', 'Keep indices in decreasing order of height; a new wave removes the smaller ones.'), 'O(n)', 'O(k)', `
from collections import deque

def peaks(waves, k):
    d, out = deque(), []
    for i, w in enumerate(waves):
        while d and waves[d[-1]] <= w:
            d.pop()
        d.append(i)
        if d[0] <= i - k:
            d.popleft()
        if i >= k - 1:
            out.append(waves[d[0]])
    return out`),
    s(2, D('Sınırlı geçmiş', 'Bounded history'), D('Kısa hafızalı geri al', 'Undo with a short memory'),
      D('Bir çizim programı yalnızca son c işlemi hatırlıyor. “<” en son hatırlanan işlemi geri alır; hatırlanan yoksa bir şey yapmaz. Geri alınan işlemleri sırayla listeleyin.',
        'A drawing app remembers only the last c actions. “<” undoes the most recent one it remembers and does nothing if there is none. List the undone actions in order.'),
      [["undone(2, ['a', 'b', 'c', '<', '<', '<'])", "['c', 'b']"], ["undone(1, ['<'])", '[]']],
      D('Yeni işlem sona eklenir, taşan en eski işlem baştan silinir.', 'New actions go to the back; when full, the oldest leaves from the front.'), 'O(n)', 'O(c)', `
from collections import deque

def undone(c, actions):
    memory, out = deque(), []
    for a in actions:
        if a != '<':
            memory.append(a)
            if len(memory) > c:
                memory.popleft()
        elif memory:
            out.append(memory.pop())
    return out`),
    s(2, D('Dairesel dizi', 'Circular array'), D('Halka vestiyer', 'The ring cloakroom'),
      D('c ≥ 1 askılı halka bir vestiyeri, hiçbir öğeyi kaydırmadan sabit bir diziyle kurun. "front" ve "back" ekler (yer yoksa False), "pop_front" ve "pop_back" çıkarır (boşsa None). Tüm işlemlerin sonuçlarını döndürün.',
        'Build a ring-shaped cloakroom with c ≥ 1 hooks on a fixed array without shifting anything. "front" and "back" add (False if full), "pop_front" and "pop_back" remove (None if empty). Return the result of every operation.'),
      [["cloakroom(2, [('back', 1), ('back', 2), ('front', 3), ('pop_front', 0)])", '[True, True, False, 1]']],
      D('Başın indeksini ve öğe sayısını tutun; indeksleri c’ye göre kalanla sarın.', 'Store the index of the front and the number of items, and wrap indices modulo c.'), D('İşlem başına O(1)', 'O(1) per operation'), 'O(c)', `
def cloakroom(c, ops):
    hooks, head, size, out = [None] * c, 0, 0, []
    for op, x in ops:
        if op in ('front', 'back'):
            if size == c:
                out.append(False)
                continue
            if op == 'front':
                head = (head - 1) % c
                hooks[head] = x
            else:
                hooks[(head + size) % c] = x
            size += 1
            out.append(True)
        elif size == 0:
            out.append(None)
        elif op == 'pop_front':
            out.append(hooks[head])
            head = (head + 1) % c
            size -= 1
        else:
            size -= 1
            out.append(hooks[(head + size) % c])
    return out`),
    s(3, D('Önek + monoton deque', 'Prefix sums + monotonic deque'), D('Hedefe en kısa sürede', 'Fastest to the goal'),
      D('Günlük kazanç ve kayıplar veriliyor. Toplamı en az k (k ≥ 1) olan en kısa ardışık dönemin uzunluğunu bulun; yoksa -1.',
        'You get daily gains and losses. Find the length of the shortest consecutive period with a total of at least k (k ≥ 1), or -1.'),
      [['fastest([4, -2, 5, 1, -3, 6], 8)', '4'], ['fastest([1, -1], 3)', '-1']],
      D('Artan önek toplamlarını tutun: hedefi tutturan baş çıkar, yeni toplamdan küçük olmayan son da çıkar.', 'Keep increasing prefix sums: remove the front once it meets the goal, and the back while it is not smaller than the new sum.'), 'O(n)', 'O(n)', `
from collections import deque

def fastest(days, k):
    prefix = [0]
    for x in days:
        prefix.append(prefix[-1] + x)
    d, best = deque(), len(days) + 1
    for i, p in enumerate(prefix):
        while d and p - prefix[d[0]] >= k:
            best = min(best, i - d.popleft())
        while d and prefix[d[-1]] >= p:
            d.pop()
        d.append(i)
    return best if best <= len(days) else -1`),
    s(3, D('0-1 BFS', '0-1 BFS'), D('Duvarları aşmak', 'Through the walls'),
      D('Labirentte # duvarları yıkarak da geçebilirsiniz. Sol üstten sağ alta gitmek için en az kaç duvar yıkılmalı? Dört yöne gidilir; iki köşe de boştur.',
        'In this maze you may also break through # walls. How few walls must be broken to get from the top-left to the bottom-right? You move in four directions, and both corners are free.'),
      [["breaks(['.#.', '##.', '...'])", '1'], ["breaks(['..'])", '0']],
      D('Bedava adımı deque’in başına, duvar yıkan adımı sonuna ekleyin; heap gerekmez.', 'Add free steps to the front of the deque and wall-breaking steps to the back; no heap is needed.'), 'O(n·m)', 'O(n·m)', `
from collections import deque

def breaks(maze):
    n, m = len(maze), len(maze[0])
    cost, d = {(0, 0): 0}, deque([(0, 0)])
    while d:
        i, j = d.popleft()
        for a, b in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
            if 0 <= a < n and 0 <= b < m:
                wall = maze[a][b] == '#'
                c = cost[i, j] + wall
                if c < cost.get((a, b), n * m):
                    cost[a, b] = c
                    if wall:
                        d.append((a, b))
                    else:
                        d.appendleft((a, b))
    return cost[n - 1, m - 1]`),
  ]);
})();
