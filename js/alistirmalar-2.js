/* Ek alıştırmalar 2: matris, arama, sıralama, özetleme, iki işaretçi */
(function () {
  'use strict';
  const { D } = window;
  const { s, ekle } = window.Alistirma;

  ekle('matris', [
    s(1, D('Köşegenler', 'Diagonals'), D('Çapraz ışıklar', 'Crossed lights'),
      D('Kare bir panoda iki köşegendeki ampullerin güçlerini toplayın. Ortak ampul varsa bir kez sayılsın.',
        'On a square panel, add up the power of the bulbs on both diagonals. If they share a bulb, count it once.'),
      [['cross([[1, 2, 3], [4, 5, 6], [7, 8, 9]])', '25'], ['cross([[4]])', '4']],
      D('i. satırda i ve n - 1 - i sütunlarına bakmak yeterli.', 'In row i only columns i and n - 1 - i matter.'), 'O(n)', 'O(1)', `
def cross(panel):
    n, total = len(panel), 0
    for i in range(n):
        total += panel[i][i]
        if i != n - 1 - i:
            total += panel[i][n - 1 - i]
    return total`),
    s(1, D('Yılan gezinti', 'Snake traversal'), D('Tarla sulama', 'Watering a field'),
      D('Sulama robotu ilk sırayı soldan sağa, ikinciyi sağdan sola geçerek ilerliyor. Uğradığı hücreleri sırayla listeleyin.',
        'A watering robot crosses the first row left to right, the second right to left, and so on. List the cells in the order it visits them.'),
      [['water([[1, 2], [3, 4], [5, 6]])', '[1, 2, 4, 3, 5, 6]'], ['water([[7, 8]])', '[7, 8]']],
      D('Tek numaralı satırları ters çevirin.', 'Reverse the odd-numbered rows.'), 'O(n·m)', 'O(n·m)', `
def water(field):
    out = []
    for i, row in enumerate(field):
        out.extend(row if i % 2 == 0 else reversed(row))
    return out`),
    s(2, D('Sarmal gezinti', 'Spiral traversal'), D('Salyangoz yolu', 'The snail’s path'),
      D('Bir salyangoz sol üst köşeden başlayıp saat yönünde içe doğru kıvrılıyor. Geçtiği hücreleri sırayla yazın.',
        'A snail starts in the top-left corner and curls inwards clockwise. Write the cells in the order it passes them.'),
      [['snail([[1, 2, 3], [4, 5, 6], [7, 8, 9]])', '[1, 2, 3, 6, 9, 8, 7, 4, 5]'], ['snail([[1], [2]])', '[1, 2]']],
      D('Dört sınır tutun ve her kenardan sonra ilgili sınırı daraltın.', 'Keep four borders and tighten one after each side.'), 'O(n·m)', 'O(1)', `
def snail(grid):
    top, bottom, left, right = 0, len(grid) - 1, 0, len(grid[0]) - 1
    out = []
    while top <= bottom and left <= right:
        out += [grid[top][j] for j in range(left, right + 1)]
        top += 1
        out += [grid[i][right] for i in range(top, bottom + 1)]
        right -= 1
        if top <= bottom:
            out += [grid[bottom][j] for j in range(right, left - 1, -1)]
            bottom -= 1
        if left <= right:
            out += [grid[i][left] for i in range(bottom, top - 1, -1)]
            left += 1
    return out`),
    s(2, D('Satır ve sütun işaretleme', 'Marking rows and columns'), D('Bozuk sigorta', 'Blown fuse'),
      D('0 bozuk sigortadır; bulunduğu satır ve sütundaki her şeyi 0 yapar. Son durumu, baştaki 0’lara göre bulun.',
        '0 is a blown fuse that turns its whole row and column to 0. Find the final state, based on the original zeros only.'),
      [['blackout([[1, 0], [1, 1]])', '[[0, 0], [1, 0]]'], ['blackout([[5]])', '[[5]]']],
      D('Önce etkilenen satır ve sütunları toplayın, sonra değiştirin.', 'Collect the affected rows and columns first, then change the cells.'), 'O(n·m)', 'O(n + m)', `
def blackout(panel):
    rows = {i for i, row in enumerate(panel) if 0 in row}
    cols = {j for row in panel for j, x in enumerate(row) if x == 0}
    return [[0 if i in rows or j in cols else x for j, x in enumerate(row)]
            for i, row in enumerate(panel)]`),
    s(2, D('Köşeden daraltma', 'Narrowing from a corner'), D('En erken açan dükkân', 'The earliest shop'),
      D('Her satır bir dükkânın saatleridir: önce 0’lar (kapalı), sonra 1’ler (açık). En erken açan dükkânın numarasını bulun; eşitlikte küçük numara, hiç açılan yoksa -1.',
        'Each row holds the hours of a shop: first 0s (closed), then 1s (open). Find the shop that opens earliest; on a tie take the smaller index, and return -1 if none opens.'),
      [['earliest([[0, 0, 1], [0, 1, 1], [0, 0, 0]])', '1'], ['earliest([[0]])', '-1']],
      D('Sağ üstten başlayın: 1 görürseniz sola, 0 görürseniz aşağı gidin.', 'Start at the top-right: go left on a 1 and down on a 0.'), 'O(n + m)', 'O(1)', `
def earliest(shops):
    best, j = -1, len(shops[0]) - 1
    for i, row in enumerate(shops):
        while j >= 0 and row[j] == 1:
            best = i
            j -= 1
    return best`),
    s(3, D('Matriste DP', 'DP on a grid'), D('Kare bahçe', 'Square garden'),
      D('1’ler uygun, 0’lar taşlık arazi. Yalnızca uygun hücrelerden oluşan en büyük karenin kenar uzunluğunu bulun.',
        '1 is usable land and 0 is rocky. Find the side of the largest square made only of usable cells.'),
      [['garden([[1, 1, 0], [1, 1, 1], [0, 1, 1]])', '2'], ['garden([[0]])', '0']],
      D('Sağ alt köşesi bir hücrede biten kare, sol, üst ve sol üst komşuların en küçüğünden bir fazladır.', 'The square ending at a cell is one more than the smallest of its left, upper and upper-left neighbours.'), 'O(n·m)', 'O(m)', `
def garden(land):
    prev, best = [0] * (len(land[0]) + 1), 0
    for row in land:
        cur = [0]
        for j, x in enumerate(row, 1):
            cur.append(1 + min(prev[j], cur[-1], prev[j - 1]) if x else 0)
        best = max(best, max(cur))
        prev = cur
    return best`),
    s(3, D('Değer üzerinde ikili arama', 'Binary search on values'), D('Okulun ortanca notu', 'The school’s median mark'),
      D('Her satır bir sınıfın küçükten büyüğe notlarıdır; toplam not sayısı tektir. Tüm notların ortancasını, hepsini birleştirip sıralamadan bulun. Notlar tam sayıdır.',
        'Each row holds the marks of one class in increasing order, and the total number of marks is odd. Find the median of all marks without merging and sorting them. Marks are integers.'),
      [['median([[1, 3, 5], [2, 6, 9], [3, 6, 9]])', '5'], ['median([[4]])', '4']],
      D('Bir değeri aşmayan not sayısını satır satır ikili aramayla sayın; yarıyı geçen ilk değer ortancadır.', 'Count marks not above a value with binary search per row; the first value that passes half is the median.'), 'O(n log m · log V)', 'O(1)', `
from bisect import bisect_right

def median(classes):
    lo = min(row[0] for row in classes)
    hi = max(row[-1] for row in classes)
    need = len(classes) * len(classes[0]) // 2 + 1
    while lo < hi:
        mid = (lo + hi) // 2
        if sum(bisect_right(row, mid) for row in classes) >= need:
            hi = mid
        else:
            lo = mid + 1
    return lo`),
  ]);

  ekle('arama', [
    s(1, D('İlk ve son konum', 'First and last position'), D('Aynı puanlılar', 'Equal scores'),
      D('Sıralı puan listesinde x puanını kaç kişinin aldığını logaritmik sürede bulun.',
        'In a sorted list of scores, find in logarithmic time how many people scored x.'),
      [['times([1, 2, 2, 2, 5], 2)', '3'], ['times([1, 3], 2)', '0']],
      D('x’in ve x + 1’in alt sınırlarının farkını alın (puanlar tam sayı).', 'Subtract the lower bound of x from that of x + 1 (scores are integers).'), 'O(log n)', 'O(1)', `
def times(scores, x):
    def lower(v):
        lo, hi = 0, len(scores)
        while lo < hi:
            mid = (lo + hi) // 2
            if scores[mid] < v:
                lo = mid + 1
            else:
                hi = mid
        return lo
    return lower(x + 1) - lower(x)`),
    s(1, D('Sayı aralığında arama', 'Searching a number range'), D('Karo döşeme', 'Tiling a square'),
      D('n karoyla döşenebilecek en büyük kare zeminin kenarını bulun. Karekök fonksiyonu kullanmayın.',
        'Find the side of the largest square floor you can cover with n tiles. Do not use a square-root function.'),
      [['side(20)', '4'], ['side(0)', '0']],
      D('k · k ≤ n koşulu bir yere kadar doğru, sonrasında hep yanlıştır.', 'The condition k · k ≤ n is true up to a point and false from then on.'), 'O(log n)', 'O(1)', `
def side(n):
    lo, hi = 0, n
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if mid * mid <= n:
            lo = mid
        else:
            hi = mid - 1
    return lo`),
    s(2, D('Döndürülmüş dizide arama', 'Rotated array search'), D('Kaymış çizelge', 'Shifted timetable'),
      D('Artan ve tekrarsız bir listenin baştaki bölümü kesilip sona eklenmiş. x’in indeksini logaritmik sürede bulun; yoksa -1.',
        'The front part of an increasing list without repeats was cut off and put at the end. Find the index of x in logarithmic time, or -1.'),
      [['locate([15, 18, 2, 6, 9], 6)', '3'], ['locate([2, 1], 5)', '-1']],
      D('Ortadan bölünce iki yarıdan en az biri düzgün sıralıdır.', 'When you split in the middle, at least one half is properly sorted.'), 'O(log n)', 'O(1)', `
def locate(a, x):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == x:
            return mid
        if a[lo] <= a[mid]:
            if a[lo] <= x < a[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        elif a[mid] < x <= a[hi]:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`),
    s(2, D('Çift/tek indeks bozulması', 'Parity break'), D('Eşi olmayan fiş', 'The unmatched receipt'),
      D('Sıralı fiş numaralarının hepsi ikişer kez, biri ise yalnızca bir kez geçiyor. Onu logaritmik sürede bulun.',
        'Sorted receipt numbers all appear twice except one that appears once. Find it in logarithmic time.'),
      [['unmatched([1, 1, 4, 4, 7, 9, 9])', '7'], ['unmatched([3])', '3']],
      D('Tek fişten önce çiftler çift indekste, sonra tek indekste başlar.', 'Before the single receipt pairs start at even indices, after it at odd ones.'), 'O(log n)', 'O(1)', `
def unmatched(a):
    lo, hi = 0, len(a) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        mid -= mid % 2
        if a[mid] == a[mid + 1]:
            lo = mid + 2
        else:
            hi = mid
    return a[lo]`),
    s(2, D('Satır-sütun sıralı arama', 'Row-column sorted search'), D('Otopark numarası', 'Parking bay number'),
      D('Numaralar satırlarda sağa, sütunlarda aşağı doğru artıyor ve hepsi farklı. x’in (satır, sütun) yerini bulun; yoksa None.',
        'Numbers increase to the right along rows and downwards along columns, and all are different. Find the (row, column) of x, or None.'),
      [['bay([[1, 4, 7], [2, 5, 8], [3, 6, 9]], 6)', '(2, 1)'], ['bay([[1]], 2)', 'None']],
      D('Sağ üstten başlayın; her karşılaştırma bir satırı ya da sütunu eler.', 'Start at the top-right; each comparison rules out a row or a column.'), 'O(n + m)', 'O(1)', `
def bay(lot, x):
    i, j = 0, len(lot[0]) - 1
    while i < len(lot) and j >= 0:
        if lot[i][j] == x:
            return i, j
        if lot[i][j] > x:
            j -= 1
        else:
            i += 1
    return None`),
    s(3, D('İki dizide k. eleman', 'k-th of two arrays'), D('İki şubenin sırası', 'Two branches, one ranking'),
      D('İki şubenin satışları ayrı ayrı sıralı. Birleşik listede k. en küçük satışı (k 1’den başlar) listeleri birleştirmeden bulun.',
        'The sales of two branches are each sorted. Find the k-th smallest sale overall (k starts at 1) without merging the lists.'),
      [['kth([2, 5, 8], [1, 3, 9], 4)', '5'], ['kth([], [4], 1)', '4']],
      D('İlk listeden i, ikinciden k - i eleman alın; i’yi ikili aramayla bulun.', 'Take i items from the first list and k - i from the second; find i by binary search.'), 'O(log min(n, m))', 'O(1)', `
def kth(a, b, k):
    if len(a) > len(b):
        a, b = b, a
    INF = float('inf')
    lo, hi = max(0, k - len(b)), min(k, len(a))
    while True:
        i = (lo + hi) // 2
        j = k - i
        a_left = a[i - 1] if i else -INF
        b_left = b[j - 1] if j else -INF
        a_right = a[i] if i < len(a) else INF
        b_right = b[j] if j < len(b) else INF
        if a_left > b_right:
            hi = i - 1
        elif b_left > a_right:
            lo = i + 1
        else:
            return max(a_left, b_left)`),
    s(3, D('En küçüğü büyütme', 'Maximising the minimum'), D('Fidan aralığı', 'Spacing saplings'),
      D('Yol boyunca dikime uygun noktalar veriliyor. k ≥ 2 fidan, en yakın ikisi arasındaki mesafe olabildiğince büyük olacak biçimde dikilecek. Bu mesafeyi bulun; k, nokta sayısını aşmaz.',
        'You get the points along a road where trees may be planted. Plant k ≥ 2 saplings so that the smallest gap is as large as possible, and return that gap; k is at most the number of points.'),
      [['spacing([1, 2, 8, 4, 9], 3)', '3'], ['spacing([0, 10], 2)', '10']],
      D('Bir aralık mümkünse daha küçüğü de mümkündür. Aralığı arayın, fidanları soldan açgözlü yerleştirin.', 'If a gap works, so does any smaller one. Search the gap and place saplings greedily from the left.'), 'O(n log n + n log L)', 'O(n)', `
def spacing(points, k):
    p = sorted(points)
    def fits(gap):
        planted, last = 1, p[0]
        for x in p[1:]:
            if x - last >= gap:
                planted, last = planted + 1, x
        return planted >= k
    lo, hi = 0, p[-1] - p[0]
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if fits(mid):
            lo = mid
        else:
            hi = mid - 1
    return lo`),
  ]);

  ekle('siralama', [
    s(1, D('Eklemeli sıralama', 'Insertion sort'), D('Eldeki kartlar', 'Cards in hand'),
      D('Kartlar eklemeli sıralamayla diziliyor. p tur sonra (her turda sıradaki kart yerine sokulur) dizinin hâlini döndürün.',
        'Cards are being ordered with insertion sort. Return the list after p rounds, where each round inserts the next card into place.'),
      [['after([4, 3, 1, 2], 2)', '[1, 3, 4, 2]'], ['after([2, 1], 0)', '[2, 1]']],
      D('p tur sonunda yalnızca ilk p + 1 kart kendi içinde sıralıdır.', 'After p rounds only the first p + 1 cards are in order.'), 'O(p²)', 'O(1)', `
def after(a, p):
    for i in range(1, min(p + 1, len(a))):
        card, j = a[i], i
        while j > 0 and a[j - 1] > card:
            a[j] = a[j - 1]
            j -= 1
        a[j] = card
    return a`),
    s(1, D('Sıralayıp pencere bakma', 'Sort, then slide'), D('Adil takım', 'A fair team'),
      D('Oyuncuların güçleri veriliyor. Seçilen m oyuncunun en güçlüsüyle en zayıfı arasındaki farkın alabileceği en küçük değeri bulun.',
        'You get the strengths of the players. Choose m of them so that the gap between the strongest and the weakest is as small as possible, and return that gap.'),
      [['fair([7, 3, 9, 4, 8], 3)', '2'], ['fair([5], 1)', '0']],
      D('Sıralayınca en iyi takım mutlaka yan yana duran m kişidir.', 'After sorting, the best team is always m neighbours.'), 'O(n log n)', 'O(n)', `
def fair(power, m):
    p = sorted(power)
    return min(p[i + m - 1] - p[i] for i in range(len(p) - m + 1))`),
    s(2, D('Hızlı seçim', 'Quickselect'), D('k. en hızlı koşucu', 'The k-th fastest runner'),
      D('Koşu süreleri karışık veriliyor. k. en kısa süreyi (k 1’den başlar) tümünü sıralamadan bulun.',
        'Running times come in random order. Find the k-th shortest time (k starts at 1) without sorting everything.'),
      [['nth([7, 2, 9, 4], 2)', '4'], ['nth([5, 5], 2)', '5']],
      D('Bir pivota göre küçük, eşit ve büyük diye ayırın; yalnızca gereken gruba devam edin.', 'Split into smaller, equal and larger around a pivot, and continue only in the group you need.'), D('O(n) ortalama', 'O(n) average'), 'O(n)', `
import random

def nth(times, k):
    pivot = random.choice(times)
    small = [t for t in times if t < pivot]
    equal = times.count(pivot)
    if k <= len(small):
        return nth(small, k)
    if k <= len(small) + equal:
        return pivot
    return nth([t for t in times if t > pivot], k - len(small) - equal)`),
    s(2, D('Zikzak düzen', 'Zigzag order'), D('Uzun kısa uzun', 'Tall, short, tall'),
      D('Fotoğrafta kişiler dönüşümlü duracak: 0., 2., 4. sıradakiler komşularından kısa olmayacak. Boyları küçükten büyüğe sıralayıp ikişer ikişer yer değiştirerek elde edilen düzeni döndürün.',
        'For a photo, people at positions 0, 2, 4 … must not be shorter than their neighbours. Return the arrangement you get by sorting the heights and swapping them two by two.'),
      [['photo([3, 1, 4, 2])', '[2, 1, 4, 3]'], ['photo([1, 2, 3])', '[2, 1, 3]']],
      D('Sıralı dizide her ikilinin büyüğü öne geçince, sonraki ikilinin küçüğünü de aşmayan bir sıra oluşur.', 'When the larger of each sorted pair goes first, the smaller one stays below both of its neighbours.'), 'O(n log n)', 'O(n)', `
def photo(heights):
    h = sorted(heights)
    for i in range(1, len(h), 2):
        h[i - 1], h[i] = h[i], h[i - 1]
    return h`),
    s(2, D('Aralık birleştirme', 'Merging intervals'), D('Dolu saatler', 'Busy hours'),
      D('Takvimdeki toplantılar (başlangıç, bitiş) olarak veriliyor. Çakışan ya da uç uca gelenleri birleştirip dolu aralıkları sırayla listeleyin.',
        'Meetings are given as (start, end). Merge those that overlap or touch, and list the busy intervals in order.'),
      [['busy([(9, 11), (14, 15), (10, 12)])', '[(9, 12), (14, 15)]'], ['busy([(1, 2), (2, 3)])', '[(1, 3)]']],
      D('Başlangıca göre sıralayın; yeni toplantı yalnızca son aralıkla birleşebilir.', 'Sort by start; a new meeting can only merge with the last interval.'), 'O(n log n)', 'O(n)', `
def busy(meetings):
    out = []
    for start, end in sorted(meetings):
        if out and start <= out[-1][1]:
            out[-1] = (out[-1][0], max(out[-1][1], end))
        else:
            out.append((start, end))
    return out`),
    s(3, D('Sıralayıp iki işaretçi', 'Sort plus two pointers'), D('Üçgen çubuklar', 'Triangle sticks'),
      D('Çubuk boyları veriliyor. Kaç farklı üç çubuk seçimiyle (alanı sıfır olmayan) üçgen kurulabilir?',
        'You get the lengths of some sticks. How many choices of three sticks form a triangle with non-zero area?'),
      [['triangles([3, 4, 5, 8])', '2'], ['triangles([1, 2, 3])', '0']],
      D('En uzunu sabitleyin; kısa ikisinin toplamı onu aşıyorsa aradaki tüm çubuklar da olur.', 'Fix the longest; if the two shorter ones add up to more, every stick between them works too.'), 'O(n²)', 'O(n)', `
def triangles(sticks):
    a, count = sorted(sticks), 0
    for k in range(2, len(a)):
        i, j = 0, k - 1
        while i < j:
            if a[i] + a[j] > a[k]:
                count += j - i
                j -= 1
            else:
                i += 1
    return count`),
    s(3, D('Özel karşılaştırma', 'Custom comparison'), D('En büyük tabela', 'The largest sign'),
      D('Üzerinde doğal sayılar yazan kartlar yan yana konup tek bir sayı oluşturulacak. Oluşabilecek en büyük sayıyı metin olarak döndürün.',
        'Cards with natural numbers are placed side by side to form one number. Return the largest possible number as text.'),
      [['sign([4, 42, 9])', "'9442'"], ['sign([0, 0])', "'0'"]],
      D('x kartı, x + y birleşimi y + x’ten büyükse öne geçer.', 'Card x goes first when x + y, joined as text, beats y + x.'), 'O(n log n)', 'O(n)', `
from functools import cmp_to_key

def sign(cards):
    def order(x, y):
        return -1 if x + y > y + x else 1 if x + y < y + x else 0
    text = ''.join(sorted(map(str, cards), key=cmp_to_key(order)))
    return '0' if text[0] == '0' else text`),
  ]);

  ekle('ozetleme', [
    s(1, D('Tekrarsız ilk öğe', 'First unique item'), D('Tek harf', 'The only one'),
      D('Metinde yalnızca bir kez geçen ilk harfi bulun; yoksa None döndürün.',
        'Find the first letter that occurs exactly once in the text, or None if there is none.'),
      [["first_single('kabak')", "'b'"], ["first_single('aa')", 'None']],
      D('İlk geçişte sayın, ikinci geçişte sayısı 1 olan ilk harfe bakın.', 'Count in one pass, then look for the first letter with count 1.'), 'O(n)', D('O(harf çeşidi)', 'O(distinct letters)'), `
def first_single(text):
    count = {}
    for c in text:
        count[c] = count.get(c, 0) + 1
    for c in text:
        if count[c] == 1:
            return c
    return None`),
    s(1, D('Birebir eşleme', 'One-to-one mapping'), D('Gizli alfabe', 'Secret alphabet'),
      D('Bir sözcüğün her harfi hep aynı harfe, farklı harfler farklı harflere çevrilerek diğer sözcük elde edilebilir mi?',
        'Can one word be turned into the other if each letter always maps to the same letter and different letters map to different letters?'),
      [["same_shape('kitap', 'dolma')", 'True'], ["same_shape('kase', 'masa')", 'False']],
      D('Eşlemeyi iki yönde de tutun.', 'Keep the mapping in both directions.'), 'O(n)', D('O(harf çeşidi)', 'O(distinct letters)'), `
def same_shape(a, b):
    if len(a) != len(b):
        return False
    there, back = {}, {}
    for x, y in zip(a, b):
        if there.setdefault(x, y) != y or back.setdefault(y, x) != x:
            return False
    return True`),
    s(2, D('Anahtara göre gruplama', 'Grouping by key'), D('Harf aileleri', 'Letter families'),
      D('Aynı harflerin farklı dizilişi olan sözcükleri gruplayın. Gruplar ve içleri, listede ilk görülme sırasında olsun.',
        'Group the words that are rearrangements of the same letters. Keep the groups and their members in order of first appearance.'),
      [["families(['kale', 'elma', 'leka', 'lake'])", "[['kale', 'leka', 'lake'], ['elma']]"]],
      D('Harfleri sıralanmış sözcük, bütün aile için ortak bir anahtardır.', 'The word with its letters sorted is a key shared by the whole family.'), 'O(n · L log L)', 'O(n · L)', `
def families(words):
    groups = {}
    for w in words:
        groups.setdefault(''.join(sorted(w)), []).append(w)
    return list(groups.values())`),
    s(2, D('Önek toplamı sözlüğü', 'Prefix-sum dictionary'), D('Tam isabet günleri', 'Spot-on periods'),
      D('Günlük kâr ve zararlar veriliyor. Toplamı tam olarak k olan kaç ardışık dönem vardır?',
        'You get daily profits and losses. How many consecutive periods add up to exactly k?'),
      [['spans([2, -1, 1, 3, -3], 2)', '3'], ['spans([1], 0)', '0']],
      D('Şu anki toplamdan k eksik olan önceki toplamların sayısını ekleyin.', 'Add how many earlier totals are exactly k below the current one.'), 'O(n)', 'O(n)', `
def spans(days, k):
    seen, total, count = {0: 1}, 0, 0
    for x in days:
        total += x
        count += seen.get(total - k, 0)
        seen[total] = seen.get(total, 0) + 1
    return count`),
    s(2, D('Kalan sayma', 'Counting remainders'), D('Koli eşleştirme', 'Matching parcels'),
      D('Koliler ikişer ikişer eşleşecek ve her çiftin toplam ağırlığı k’nin katı olacak. Tüm koliler eşleştirilebilir mi?',
        'Parcels are paired so that the total weight of each pair is a multiple of k. Can every parcel be paired?'),
      [['can_pair([3, 7, 6, 4], 10)', 'True'], ['can_pair([1, 2], 5)', 'False']],
      D('Kalanı r olan koli, kalanı k - r olanla eşleşir; 0 ve k / 2 kendi içinde eşleşir.', 'A remainder r pairs with k - r; remainders 0 and k / 2 pair among themselves.'), 'O(n + k)', 'O(k)', `
def can_pair(parcels, k):
    count = [0] * k
    for w in parcels:
        count[w % k] += 1
    for r in range(k):
        if r == (k - r) % k:
            if count[r] % 2:
                return False
        elif count[r] != count[k - r]:
            return False
    return True`),
    s(3, D('LRU önbellek', 'LRU cache'), D('Son bakılan sayfalar', 'Recently viewed pages'),
      D('Tarayıcı en son bakılan en fazla c sayfayı saklıyor; yer kalmazsa en uzun süredir bakılmayanı siliyor. Ziyaret sırası verildiğinde kaç sayfa bellekten açılır?',
        'A browser keeps at most c recently viewed pages and drops the one not viewed for the longest time. Given the visits, how many pages open from the cache?'),
      [["hits(2, ['a', 'b', 'a', 'c', 'b'])", '1'], ["hits(1, ['a', 'a'])", '1']],
      D('Sıralı sözlükte bakılan sayfayı sona taşıyın; baştaki en eskidir.', 'In an ordered dictionary move each viewed page to the end; the oldest is at the front.'), 'O(n)', 'O(c)', `
from collections import OrderedDict

def hits(c, visits):
    cache, count = OrderedDict(), 0
    for page in visits:
        if page in cache:
            count += 1
            cache.move_to_end(page)
        else:
            cache[page] = True
            if len(cache) > c:
                cache.popitem(last=False)
    return count`),
    s(3, D('Ortada buluşma', 'Meet in the middle'), D('Dört reyon', 'Four aisles'),
      D('Dört reyonun her birinden bir ürün alınacak ve toplam tam olarak x olacak. Kaç farklı seçim vardır?',
        'You take one product from each of four aisles, and the total must be exactly x. How many different selections are there?'),
      [['baskets([1, 3], [2, 4], [0, 1], [5, 6], 10)', '3'], ['baskets([1], [1], [1], [1], 5)', '0']],
      D('İlk iki reyonun toplamlarını sözlükte sayın, son ikisinin toplamlarının tamamlayanını arayın.', 'Count the sums of the first two aisles in a dictionary, then look up the complement of the last two.'), 'O(n²)', 'O(n²)', `
def baskets(a, b, c, d, x):
    sums = {}
    for p in a:
        for q in b:
            sums[p + q] = sums.get(p + q, 0) + 1
    return sum(sums.get(x - r - t, 0) for r in c for t in d)`),
  ]);

  ekle('iki-isaretci', [
    s(1, D('Okuma ve yazma işaretçisi', 'Read and write pointers'), D('Tekrarlı kayıtlar', 'Duplicate records'),
      D('Sıralı kayıt numaralarındaki tekrarları aynı liste üzerinde temizleyin ve listeyi döndürün.',
        'Clear the repeats from a sorted list of record numbers within the same list, and return it.'),
      [['clean([1, 1, 2, 3, 3])', '[1, 2, 3]'], ['clean([])', '[]']],
      D('Biri okur, diğeri son yazılan farklı kaydın sonrasını gösterir.', 'One pointer reads; the other marks the spot after the last distinct record.'), 'O(n)', 'O(1)', `
def clean(a):
    write = 0
    for x in a:
        if write == 0 or a[write - 1] != x:
            a[write] = x
            write += 1
    del a[write:]
    return a`),
    s(1, D('Uçlardan karşılaştırma', 'Comparing from the ends'), D('Ayna cümle', 'Mirror sentence'),
      D('Harf dışındaki karakterleri ve büyük/küçük harf farkını yok sayınca cümle tersten de aynı mı okunuyor?',
        'Ignoring everything but letters, and ignoring case, does the sentence read the same backwards?'),
      [["mirrors('Ey Edip, Adana\\'da pide ye')", 'True'], ["mirrors('Merhaba')", 'False']],
      D('Her uçta harf olmayanları atlayın.', 'Skip non-letters at both ends.'), 'O(n)', 'O(1)', `
def mirrors(text):
    i, j = 0, len(text) - 1
    while i < j:
        if not text[i].isalpha():
            i += 1
        elif not text[j].isalpha():
            j -= 1
        elif text[i].lower() != text[j].lower():
            return False
        else:
            i, j = i + 1, j - 1
    return True`),
    s(2, D('Hedefe en yakın çift', 'Pair closest to a target'), D('Kuponu tüketmek', 'Using up a voucher'),
      D('Sıralı fiyatlardan, toplamı kupon tutarına en yakın iki ürünü bulun (aşabilir). En yakın sonucun tek olduğu varsayılır. Çifti küçük fiyat önce olacak biçimde döndürün.',
        'From sorted prices, find the two products whose total is closest to the voucher value; it may go over. Assume the best answer is unique. Return the pair with the lower price first.'),
      [['nearest([3, 8, 12, 20], 22)', '(3, 20)'], ['nearest([1, 2], 9)', '(1, 2)']],
      D('Toplam küçükse sol, büyükse sağ işaretçiyi oynatın.', 'Move the left pointer if the total is too small, the right one if it is too large.'), 'O(n)', 'O(1)', `
def nearest(prices, value):
    i, j = 0, len(prices) - 1
    best = (prices[i], prices[j])
    while i < j:
        total = prices[i] + prices[j]
        if abs(total - value) < abs(sum(best) - value):
            best = (prices[i], prices[j])
        if total < value:
            i += 1
        else:
            j -= 1
    return best`),
    s(2, D('Sondan birleştirme', 'Merging from the back'), D('Raftaki boşluk', 'Room on the shelf'),
      D('Birinci raf sıralı kitaplardan ve sonunda tam ikinci raftaki kitap sayısı kadar boşluktan (None) oluşuyor. İkinci sıralı rafı, ek liste kullanmadan birinciye yerleştirin.',
        'The first shelf holds sorted books followed by exactly as many gaps (None) as the second shelf has books. Merge the second sorted shelf into the first without an extra list.'),
      [['fill([2, 5, 9, None, None], [3, 10])', '[2, 3, 5, 9, 10]'], ['fill([None], [1])', '[1]']],
      D('En büyüğü en sona yazarak geriye doğru ilerleyin; hiçbir kitabı ezmezsiniz.', 'Work backwards, writing the largest at the end, and nothing gets overwritten.'), 'O(n + m)', 'O(1)', `
def fill(a, b):
    i, j = len(a) - len(b) - 1, len(b) - 1
    for k in range(len(a) - 1, -1, -1):
        if j < 0 or (i >= 0 and a[i] > b[j]):
            a[k] = a[i]
            i -= 1
        else:
            a[k] = b[j]
            j -= 1
    return a`),
    s(2, D('Kısa kenarı ilerletme', 'Moving the shorter side'), D('Pankart direkleri', 'Banner poles'),
      D('Birer metre arayla dikili direklerin boyları veriliyor. İki direk arasına yerden gerilen dikdörtgen pankartın yüksekliği kısa direk kadardır. En büyük alanı bulun.',
        'You get the heights of poles standing one metre apart. A rectangular banner stretched from the ground between two poles is as high as the shorter one. Find the largest area.'),
      [['stretch([3, 1, 6, 4, 5])', '12'], ['stretch([2, 2])', '2']],
      D('Uçlardan başlayın; kısa direği tutmak daha iyi bir sonuç veremez.', 'Start at the ends; keeping the shorter pole can never give a better result.'), 'O(n)', 'O(1)', `
def stretch(poles):
    i, j, best = 0, len(poles) - 1, 0
    while i < j:
        best = max(best, (j - i) * min(poles[i], poles[j]))
        if poles[i] < poles[j]:
            i += 1
        else:
            j -= 1
    return best`),
    s(3, D('İki yönlü en büyük', 'Two-sided maximum'), D('Taş duvardaki su', 'Water on the wall'),
      D('Birer metre genişliğindeki sütunların yükseklikleri veriliyor. Yağmurdan sonra sütunlar arasında kaç birim su kalır?',
        'You get the heights of columns, each one metre wide. How many units of water stay between them after rain?'),
      [['water([4, 1, 3, 0, 5])', '8'], ['water([1, 2, 3])', '0']],
      D('Bir noktadaki su, soldaki ve sağdaki en yükseklerin küçüğüne bağlıdır; küçük olan taraftan ilerleyin.', 'The water at a point depends on the lower of the two side maxima, so advance on the lower side.'), 'O(n)', 'O(1)', `
def water(h):
    i, j, left, right, total = 0, len(h) - 1, 0, 0, 0
    while i <= j:
        if left <= right:
            left = max(left, h[i])
            total += left - h[i]
            i += 1
        else:
            right = max(right, h[j])
            total += right - h[j]
            j -= 1
    return total`),
    s(3, D('Tekrarsız üçlüler', 'Unique triplets'), D('Sıfırlanan hesap', 'Balanced to zero'),
      D('Hesap hareketlerinden toplamı 0 olan üçlüleri bulun. Aynı değerlerden oluşan üçlü yalnızca bir kez yazılsın; üçlüler ve liste küçükten büyüğe olsun.',
        'Among account movements, find the triplets that add up to 0. Write triplets with the same values only once; sort each triplet and the list in increasing order.'),
      [['balance([-3, 1, 2, 0, -1, 1])', '[[-3, 1, 2], [-1, 0, 1]]'], ['balance([1, 2])', '[]']],
      D('Sıralayın, birini sabitleyin, kalanlarda iki işaretçi kullanın; eşit değerleri atlayın.', 'Sort, fix one value, use two pointers on the rest and skip equal values.'), 'O(n²)', 'O(n)', `
def balance(moves):
    a, out = sorted(moves), []
    for i in range(len(a) - 2):
        if i and a[i] == a[i - 1]:
            continue
        j, k = i + 1, len(a) - 1
        while j < k:
            total = a[i] + a[j] + a[k]
            if total == 0:
                out.append([a[i], a[j], a[k]])
                j += 1
                while j < k and a[j] == a[j - 1]:
                    j += 1
            elif total < 0:
                j += 1
            else:
                k -= 1
    return out`),
  ]);
})();
