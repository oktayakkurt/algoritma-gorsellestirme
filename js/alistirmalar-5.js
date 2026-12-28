/* Ek alıştırmalar 5: açgözlü yaklaşım, geri izleme, dinamik programlama, segment ağacı */
(function () {
  'use strict';
  const { D } = window;
  const { s, ekle } = window.Alistirma;

  ekle('acgozlu', [
    s(1, D('Alt dizi denetimi', 'Subsequence check'), D('Gizli mesaj', 'Hidden message'),
      D('Bir metinden bazı harfler silinerek (sıra bozulmadan) gizli mesaj elde edilebilir mi?',
        'Can the secret message be obtained by deleting letters from the text without changing their order?'),
      [["hidden('kod', 'karpuz oda')", 'True'], ["hidden('ab', 'ba')", 'False']],
      D('Her harfi görüldüğü ilk yerde eşleştirmek hiçbir zaman kaybettirmez.', 'Matching each letter at its first chance never hurts.'), 'O(n)', 'O(1)', `
def hidden(message, text):
    i = 0
    for c in text:
        if i < len(message) and message[i] == c:
            i += 1
    return i == len(message)`),
    s(1, D('Büyükten küçüğe seçme', 'Largest first'), D('Para üstü', 'Giving change'),
      D('50, 25, 10, 5 ve 1 kuruşluklardan sınırsız var. Verilen tutarı en az madeni parayla ödeyin ve kaç para gerektiğini bulun.',
        'You have unlimited coins of 50, 25, 10, 5 and 1. Pay the given amount with the fewest coins and return how many you need.'),
      [['coins(87)', '5'], ['coins(0)', '0']],
      D('Bu para sisteminde hep en büyüğü almak doğrudur; {1, 3, 4} sisteminde 6 için neden yanlış olurdu?', 'Taking the largest works for this coin system. Why would it fail for 6 with {1, 3, 4}?'), 'O(1)', 'O(1)', `
def coins(amount):
    count = 0
    for c in (50, 25, 10, 5, 1):
        count += amount // c
        amount %= c
    return count`),
    s(2, D('En uzağa ulaşma', 'Farthest reach'), D('Taştan taşa', 'From stone to stone'),
      D('Her taşın üstündeki sayı, oradan en fazla kaç taş ileri zıplanabileceğidir. İlk taştan son taşa en az kaç zıplayışta ulaşılır? Ulaşılamıyorsa -1.',
        'The number on each stone is how many stones ahead you can jump from it at most. What is the fewest jumps from the first stone to the last, or -1 if it cannot be reached?'),
      [['jumps([3, 1, 4, 1, 1, 2])', '2'], ['jumps([0, 1])', '-1']],
      D('Şu anki zıplayışla ulaşılan aralığı bitirince, içinden görülen en uzak yere bir zıplayış daha sayın.', 'When you finish the range of the current jump, count one more jump to the farthest place seen from it.'), 'O(n)', 'O(1)', `
def jumps(stones):
    count = end = farthest = 0
    for i in range(len(stones) - 1):
        farthest = max(farthest, i + stones[i])
        if i == end:
            if farthest == i:
                return -1
            count, end = count + 1, farthest
    return count`),
    s(2, D('Kesirli sırt çantası', 'Fractional knapsack'), D('Baharat pazarı', 'The spice market'),
      D('Her çuvalın (kilo, toplam değer) bilgisi var ve çuvallardan istediğiniz kadar tartabilirsiniz. c kilo taşıyabiliyorsanız en yüksek değer nedir?',
        'Each sack has (kilos, total value), and you may weigh out any part of it. What is the highest value you can take if you can carry c kilos?'),
      [['spices([(10, 60), (20, 80)], 15)', '80.0'], ['spices([(5, 10)], 9)', '10.0']],
      D('Kilo başına değeri en yüksek olandan başlayın.', 'Start with the highest value per kilo.'), 'O(n log n)', 'O(n)', `
def spices(sacks, c):
    total = 0.0
    for kilos, value in sorted(sacks, key=lambda s: s[1] / s[0], reverse=True):
        take = min(kilos, c)
        total += value * take / kilos
        c -= take
    return total`),
    s(2, D('Başlangıç eleme', 'Ruling out starts'), D('Elektrikli tur', 'The electric tour'),
      D('Dairesel turda i. durakta gain[i] birim şarj alınıyor, sonraki durağa cost[i] birim harcanıyor. Boş bataryayla başlayıp turu tamamlayabileceğiniz en küçük numaralı durağı, yoksa -1’i bulun.',
        'On a circular tour, stop i gives gain[i] units of charge and the drive to the next stop uses cost[i]. Find the smallest-numbered stop from which you can finish the tour starting with an empty battery, or -1.'),
      [['tour_start([3, 1, 4], [2, 4, 1])', '2'], ['tour_start([1], [2])', '-1']],
      D('Batarya bir yerde biterse, o ana kadarki durakların hiçbiri başlangıç olamaz.', 'If the battery runs out somewhere, none of the stops tried so far can be the start.'), 'O(n)', 'O(1)', `
def tour_start(gain, cost):
    if sum(gain) < sum(cost):
        return -1
    start = battery = 0
    for i in range(len(gain)):
        battery += gain[i] - cost[i]
        if battery < 0:
            start, battery = i + 1, 0
    return start`),
    s(3, D('İki yönlü geçiş', 'Two passes'), D('Ödül kitapları', 'Prize books'),
      D('Yan yana oturan öğrencilerin puanları veriliyor. Herkes en az bir kitap alacak ve komşusundan yüksek puanlı olan, o komşudan fazla kitap alacak. Gereken en az kitap sayısını bulun.',
        'You get the scores of students sitting in a row. Everyone gets at least one book, and a student with a higher score than a neighbour gets more books than that neighbour. Find the fewest books needed.'),
      [['books([1, 3, 2, 2])', '5'], ['books([5, 5])', '2']],
      D('Sol komşu kuralını soldan sağa, sağ komşu kuralını sağdan sola uygulayın.', 'Apply the left-neighbour rule left to right and the right-neighbour rule right to left.'), 'O(n)', 'O(n)', `
def books(scores):
    n = len(scores)
    give = [1] * n
    for i in range(1, n):
        if scores[i] > scores[i - 1]:
            give[i] = give[i - 1] + 1
    for i in range(n - 2, -1, -1):
        if scores[i] > scores[i + 1]:
            give[i] = max(give[i], give[i + 1] + 1)
    return sum(give)`),
    s(3, D('Aralıklarla örtme', 'Covering with intervals'), D('Sahil nöbeti', 'Beach patrol'),
      D('Cankurtaranların (başlangıç, bitiş) nöbet saatleri veriliyor. 0’dan t’ye kadar kesintisiz nöbet için en az kaç kişi gerekir? Mümkün değilse -1. Uç uca gelen nöbetler kesintisizdir.',
        'You get lifeguards’ shifts as (start, end). How few of them can cover the time from 0 to t without a gap? Return -1 if impossible. Shifts that touch leave no gap.'),
      [['patrol([(0, 3), (2, 6), (5, 9), (1, 4)], 9)', '3'], ['patrol([(1, 5)], 5)', '-1']],
      D('Örtülen kısma değen nöbetlerden en geç biteni seçin.', 'Among the shifts touching the covered part, choose the one that ends last.'), 'O(n log n)', 'O(n)', `
def patrol(shifts, t):
    shifts = sorted(shifts)
    count = covered = reach = i = 0
    while covered < t:
        while i < len(shifts) and shifts[i][0] <= covered:
            reach = max(reach, shifts[i][1])
            i += 1
        if reach == covered:
            return -1
        covered, count = reach, count + 1
    return count`),
  ]);

  ekle('geri-izleme', [
    s(1, D('Tekrarlı permütasyon', 'Permutations with repeats'), D('Harf karıştırma', 'Shuffling letters'),
      D('Bir sözcüğün harfleriyle yazılabilecek tüm farklı dizilişleri alfabetik listeleyin.',
        'List alphabetically every different arrangement of the letters of a word.'),
      [["shuffles('aab')", "['aab', 'aba', 'baa']"], ["shuffles('a')", "['a']"]],
      D('Her konumda, kalan farklı harflerden birini seçin; sayıları sözlükte tutun.', 'At each position choose one of the distinct letters left, with their counts in a dictionary.'), 'O(n · n!)', 'O(n)', `
def shuffles(word):
    left, out = {}, []
    for c in sorted(word):
        left[c] = left.get(c, 0) + 1
    def go(text):
        if len(text) == len(word):
            out.append(text)
            return
        for c in left:
            if left[c]:
                left[c] -= 1
                go(text + c)
                left[c] += 1
    go('')
    return out`),
    s(1, D('Kartezyen seçim', 'One choice from each group'), D('Kombin önerileri', 'Outfit ideas'),
      D('Her çekmecede bir giysi türü var. Her çekmeceden tam bir parça alarak oluşan tüm kombinleri çekmece sırasıyla listeleyin.',
        'Each drawer holds one kind of clothing. List every outfit made by taking exactly one item from each drawer, in drawer order.'),
      [["outfits([['mavi', 'gri'], ['kot']])", "[['mavi', 'kot'], ['gri', 'kot']]"], ['outfits([])', '[[]]']],
      D('i. çekmeceden bir parça seçin, i + 1 için devam edin, sonra seçimi geri alın.', 'Pick an item from drawer i, continue with i + 1, then undo the choice.'), D('O(kombin · çekmece)', 'O(outfits · drawers)'), D('O(çekmece)', 'O(drawers)'), `
def outfits(drawers):
    out, chosen = [], []
    def go(i):
        if i == len(drawers):
            out.append(chosen[:])
            return
        for item in drawers[i]:
            chosen.append(item)
            go(i + 1)
            chosen.pop()
    go(0)
    return out`),
    s(2, D('Labirent yolları', 'Maze paths'), D('Müzeden çıkış', 'Out of the museum'),
      D('Sol üst odadan sağ alt odaya, # duvarlardan ve aynı odadan iki kez geçmeden gidilen tüm yolları listeleyin. Yönler D (aşağı), L (sol), R (sağ), U (yukarı); yollar alfabetik olsun. İki köşe de boştur.',
        'List every path from the top-left room to the bottom-right one that avoids # walls and never enters a room twice. Directions are D, L, R and U; list paths alphabetically. Both corners are free.'),
      [["exits(['...', '.#.', '...'])", "['DDRR', 'RRDD']"], ["exits(['.#.'])", '[]']],
      D('Odaya girerken işaretleyin, çıkarken işareti kaldırın.', 'Mark a room when you enter and unmark it when you leave.'), D('Üstel', 'Exponential'), 'O(n·m)', `
def exits(plan):
    n, m, out, seen = len(plan), len(plan[0]), [], set()
    def go(i, j, path):
        if not (0 <= i < n and 0 <= j < m) or plan[i][j] == '#' or (i, j) in seen:
            return
        if (i, j) == (n - 1, m - 1):
            out.append(path)
            return
        seen.add((i, j))
        go(i + 1, j, path + 'D')
        go(i, j - 1, path + 'L')
        go(i, j + 1, path + 'R')
        go(i - 1, j, path + 'U')
        seen.remove((i, j))
    go(0, 0, '')
    return out`),
    s(2, D('Tekrarlı seçim', 'Choosing with repetition'), D('Pul yapıştırma', 'Stamping a letter'),
      D('Farklı değerlerdeki pullar artan sırada veriliyor ve her birinden sınırsız var. Tutarı tam karşılayan tüm pul seçimlerini listeleyin.',
        'Stamps of different values are given in increasing order, with an unlimited supply of each. List every selection that matches the amount exactly.'),
      [['stamps([2, 3], 7)', '[[2, 2, 3]]'], ['stamps([1, 2], 3)', '[[1, 1, 1], [1, 2]]']],
      D('Aynı puldan yeniden alabilmek için i + 1 yerine i’den devam edin.', 'Continue from i instead of i + 1 so that the same stamp can be used again.'), D('Üstel', 'Exponential'), D('O(tutar / en küçük pul)', 'O(amount / smallest stamp)'), `
def stamps(values, amount):
    out, chosen = [], []
    def go(start, left):
        if left == 0:
            out.append(chosen[:])
            return
        for i in range(start, len(values)):
            if values[i] > left:
                break
            chosen.append(values[i])
            go(i, left - values[i])
            chosen.pop()
    go(0, amount)
    return out`),
    s(2, D('Geçerli dizilim üretme', 'Generating valid sequences'), D('Aç kapa kutular', 'Open and close'),
      D('n kutunun her biri açılıp “(” kapanacak “)”. Hiçbir anda açılandan fazla kutu kapanmadan yapılabilecek tüm sıraları alfabetik listeleyin.',
        'Each of n boxes is opened “(” and closed “)”. List alphabetically every order in which you never close more boxes than you have opened.'),
      [['orders(2)', "['(())', '()()']"], ['orders(1)', "['()']"]],
      D('Kalan açma ve açık kutu sayılarını taşıyın; geçersiz dala hiç girmeyin.', 'Carry how many are left to open and how many are open, and never enter an invalid branch.'), D('O(n · Catalan(n))', 'O(n · Catalan(n))'), 'O(n)', `
def orders(n):
    out = []
    def go(text, unopened, opened):
        if unopened == 0 and opened == 0:
            out.append(text)
            return
        if unopened:
            go(text + '(', unopened - 1, opened + 1)
        if opened:
            go(text + ')', unopened, opened - 1)
    go('', n, 0)
    return out`),
    s(3, D('N vezir', 'N queens'), D('Barışçı vezirler', 'Peaceful queens'),
      D('n × n tahtaya n vezir, hiçbiri aynı satır, sütun ya da çaprazda olmayacak biçimde konacak. Kaç farklı yerleşim vardır?',
        'Place n queens on an n × n board so that no two share a row, column or diagonal. How many arrangements are there?'),
      [['queens(4)', '2'], ['queens(6)', '4']],
      D('Satır satır ilerleyin; dolu sütunları ve iki yöndeki çaprazları kümelerde tutun.', 'Go row by row and keep the used columns and both kinds of diagonals in sets.'), 'O(n!)', 'O(n)', `
def queens(n):
    cols, down, up = set(), set(), set()
    def place(r):
        if r == n:
            return 1
        total = 0
        for c in range(n):
            if c in cols or r - c in down or r + c in up:
                continue
            cols.add(c); down.add(r - c); up.add(r + c)
            total += place(r + 1)
            cols.remove(c); down.remove(r - c); up.remove(r + c)
        return total
    return place(0)`),
    s(3, D('Kısıt sağlama', 'Constraint satisfaction'), D('Mini sudoku', 'Mini sudoku'),
      D('4 × 4 tabloda her satır, her sütun ve her 2 × 2 köşe bloğu 1–4 rakamlarını birer kez içermeli. Noktaları doldurun; çözüm yoksa None döndürün.',
        'In a 4 × 4 grid every row, column and 2 × 2 corner block must contain 1–4 once each. Fill in the dots, or return None if there is no solution.'),
      [["sudoku(['1...', '..3.', '.4..', '...2'])", "['1324', '4231', '2413', '3142']"]],
      D('İlk boş hücreye uygun rakamları sırayla deneyin; tıkanırsanız geri dönün.', 'Try the allowed digits in the first empty cell and go back when you get stuck.'), D('Üstel (en çok 4¹⁶)', 'Exponential (at most 4¹⁶)'), 'O(1)', `
def sudoku(rows):
    g = [list(r) for r in rows]
    def allowed(i, j, d):
        a, b = i // 2 * 2, j // 2 * 2
        return all(g[i][k] != d and g[k][j] != d
                   and g[a + k // 2][b + k % 2] != d for k in range(4))
    def solve():
        for i in range(4):
            for j in range(4):
                if g[i][j] == '.':
                    for d in '1234':
                        if allowed(i, j, d):
                            g[i][j] = d
                            if solve():
                                return True
                            g[i][j] = '.'
                    return False
        return True
    return [''.join(r) for r in g] if solve() else None`),
  ]);

  ekle('dp', [
    s(1, D('Al ya da atla', 'Take or skip'), D('Dinlenmeli antrenman', 'Training with rest'),
      D('Her günün antrenman puanı veriliyor; art arda iki gün antrenman yapılamaz. En yüksek toplam puanı bulun.',
        'Each day has a training score, and you cannot train two days in a row. Find the highest total score.'),
      [['training([4, 1, 2, 9])', '13'], ['training([])', '0']],
      D('Bugün için iki seçenek: dünün en iyisi ya da önceki günün en iyisi + bugün.', 'Two options for today: yesterday’s best, or the best of the day before plus today.'), 'O(n)', 'O(1)', `
def training(scores):
    before, best = 0, 0
    for x in scores:
        before, best = best, max(best, before + x)
    return best`),
    s(1, D('En ucuz yol', 'Cheapest path'), D('Ücretli basamaklar', 'Steps with a toll'),
      D('Her basamağa basmanın ücreti var. 0. ya da 1. basamaktan başlayıp birer veya ikişer çıkarak son basamağın ötesine en ucuza ulaşın. En az iki basamak vardır.',
        'Stepping on each stair costs money. Start on stair 0 or 1, climb one or two at a time and get past the last stair as cheaply as possible. There are at least two stairs.'),
      [['toll([5, 2, 8, 1])', '3'], ['toll([4, 7])', '4']],
      D('Bir basamağın en ucuz bedeli: kendi ücreti + önceki iki basamaktan ucuz olanı.', 'The cheapest way to use a stair is its own cost plus the cheaper of the two before it.'), 'O(n)', 'O(1)', `
def toll(costs):
    a, b = costs[0], costs[1]
    for c in costs[2:]:
        a, b = b, c + min(a, b)
    return min(a, b)`),
    s(2, D('Kadane algoritması', 'Kadane’s algorithm'), D('En iyi sezon', 'The best season'),
      D('Bir dükkânın aylık kâr ve zararları veriliyor. Toplamı en yüksek, boş olmayan ardışık dönemin toplamını bulun.',
        'You get a shop’s monthly profits and losses. Find the highest total of a non-empty consecutive period.'),
      [['season([3, -5, 4, 2, -1])', '6'], ['season([-3, -1])', '-1']],
      D('Bu ayda biten en iyi dönem ya öncekine eklenir ya da bu aydan başlar.', 'The best period ending this month either extends the previous one or starts here.'), 'O(n)', 'O(1)', `
def season(months):
    best = current = months[0]
    for x in months[1:]:
        current = max(x, current + x)
        best = max(best, current)
    return best`),
    s(2, D('En uzun artan alt dizi', 'Longest increasing subsequence'), D('Fotoğraf sırası', 'The photo line-up'),
      D('Kişiler soldan sağa duruyor. Bazılarını sıradan çıkarıp kalanların boyunun soldan sağa kesin artmasını istiyorsunuz. En çok kaç kişi kalabilir?',
        'People stand from left to right. You ask some to step out so that the heights of the rest strictly increase. How many can stay at most?'),
      [['lineup([4, 1, 3, 2, 5])', '3'], ['lineup([2, 2])', '1']],
      D('tails[k], uzunluğu k + 1 olan artan dizilerin en küçük sonu olsun; yeni boyu ikili aramayla yerleştirin.', 'Let tails[k] be the smallest end of an increasing sequence of length k + 1, and place each height by binary search.'), 'O(n log n)', 'O(n)', `
from bisect import bisect_left

def lineup(heights):
    tails = []
    for h in heights:
        i = bisect_left(tails, h)
        tails[i:i + 1] = [h]
    return len(tails)`),
    s(2, D('En uzun ortak alt dizi', 'Longest common subsequence'), D('İki gezgin', 'Two travellers'),
      D('İki gezginin uğradığı şehirler sırayla veriliyor. İkisinin de aynı sırayla (arada başka şehirler olabilir) uğradığı en uzun şehir dizisinin uzunluğunu bulun.',
        'You get the cities two travellers visited, in order. Find the length of the longest sequence of cities that both visited in the same order, possibly with others in between.'),
      [["route('abcde', 'badce')", '3'], ["route('ab', 'cd')", '0']],
      D('Son şehirler aynıysa ikisini de alın; değilse birini atıp iyi olanı seçin.', 'If the last cities match, take both; otherwise drop one and keep the better result.'), 'O(n·m)', 'O(m)', `
def route(a, b):
    row = [0] * (len(b) + 1)
    for x in a:
        diagonal = 0
        for j, y in enumerate(b, 1):
            above = row[j]
            row[j] = diagonal + 1 if x == y else max(above, row[j - 1])
            diagonal = above
    return row[-1]`),
    s(3, D('Ulaşılabilir toplamlar', 'Reachable sums'), D('Adil miras', 'A fair split'),
      D('Değerleri pozitif tam sayı olan eşyalar iki kardeşe paylaştırılacak. İki payın toplamı arasındaki fark en az kaç olabilir?',
        'Items with positive whole-number values are split between two siblings. What is the smallest possible difference between the two totals?'),
      [['split([7, 2, 5, 9])', '1'], ['split([4])', '4']],
      D('Hangi toplamların kurulabildiğini bulun; yarıya en yakın olan cevabı verir.', 'Find which totals can be made; the one closest to half gives the answer.'), 'O(n · S)', 'O(S)', `
def split(values):
    total = sum(values)
    reachable = {0}
    for v in values:
        reachable |= {r + v for r in reachable}
    return min(abs(total - 2 * r) for r in reachable)`),
    s(3, D('Aralık DP', 'Interval DP'), D('Kumaş kesimi', 'Cutting cloth'),
      D('n metrelik kumaş işaretli noktalardan kesilecek; her kesimin ücreti, o an kesilen parçanın uzunluğudur. Kesim sırasını siz seçiyorsunuz. En düşük toplam ücreti bulun.',
        'A cloth of n metres is cut at marked points, and each cut costs the length of the piece being cut at that moment. You choose the order. Find the lowest total cost.'),
      [['cutting(10, [2, 4, 7])', '20'], ['cutting(5, [])', '0']],
      D('Bir parçada ilk yapılacak kesimi seçin; geriye iki bağımsız küçük parça kalır.', 'Choose the first cut in a piece; two independent smaller pieces remain.'), 'O(k³)', 'O(k²)', `
from functools import lru_cache

def cutting(n, marks):
    p = [0] + sorted(marks) + [n]
    @lru_cache(None)
    def cost(i, j):
        if j - i < 2:
            return 0
        return p[j] - p[i] + min(cost(i, k) + cost(k, j) for k in range(i + 1, j))
    return cost(0, len(p) - 1)`),
  ]);

  ekle('segment', [
    s(1, D('Fenwick ağacı', 'Fenwick tree'), D('Yağış kaydı', 'Rainfall log'),
      D('Başta tüm günler 0. ("add", i, x) i. güne x mm yağış ekler, ("sum", i, 0) 0. günden i. güne kadar (dahil) toplam yağışı sorar. Soruların cevaplarını bir Fenwick ağacıyla bulun.',
        'All days start at 0. ("add", i, x) adds x mm of rain to day i, and ("sum", i, 0) asks for the total from day 0 to day i, both included. Answer with a Fenwick tree.'),
      [["rain(5, [('add', 0, 3), ('add', 2, 4), ('sum', 1, 0), ('sum', 2, 0)])", '[3, 7]']],
      D('i & -i, bir düğümün kaç günü kapsadığını verir; eklerken yukarı, toplarken aşağı gidin.', 'i & -i tells how many days a node covers; go up when adding and down when summing.'), D('İşlem başına O(log n)', 'O(log n) per operation'), 'O(n)', `
def rain(n, ops):
    tree, out = [0] * (n + 1), []
    for op, i, x in ops:
        i += 1
        if op == 'add':
            while i <= n:
                tree[i] += x
                i += i & -i
        else:
            total = 0
            while i > 0:
                total += tree[i]
                i -= i & -i
            out.append(total)
    return out`),
    s(1, D('Aralıkta OBEB', 'Range GCD'), D('Ortak paket boyu', 'A common pack size'),
      D('Kutulardaki ürün sayıları veriliyor. Her (l, r) sorgusu için l’den r’ye (dahil) tüm kutuların artmadan bölünebildiği en büyük paket boyunu bulun.',
        'You get the number of items in each box. For each query (l, r), find the largest pack size that divides every box from l to r, both included, with nothing left over.'),
      [['pack_size([12, 18, 24, 9], [(0, 1), (1, 3)])', '[6, 3]']],
      D('Toplam ağacındaki + yerine OBEB koyun; etkisiz eleman 0’dır.', 'Replace the + of a sum tree with GCD; the neutral value is 0.'), D('Sorgu başına O(log n · log V)', 'O(log n · log V) per query'), 'O(n)', `
from math import gcd

def pack_size(boxes, queries):
    n = len(boxes)
    tree = [0] * n + boxes
    for i in range(n - 1, 0, -1):
        tree[i] = gcd(tree[2 * i], tree[2 * i + 1])
    out = []
    for l, r in queries:
        l, r, g = l + n, r + n + 1, 0
        while l < r:
            if l % 2:
                g = gcd(g, tree[l])
                l += 1
            if r % 2:
                r -= 1
                g = gcd(g, tree[r])
            l, r = l // 2, r // 2
        out.append(g)
    return out`),
    s(2, D('Ağaçta aşağı inme', 'Descending the tree'), D('İlk uygun masa', 'The first table that fits'),
      D('Masaların kapasiteleri veriliyor. Gelen her grup, sığdığı en soldaki boş masaya oturuyor ve masa doluyor. Grupların masa numaralarını yazın; yer yoksa -1. Grup büyüklükleri en az 1’dir.',
        'You get the capacities of the tables. Each arriving group takes the leftmost free table that is big enough, which is then full. Write the table numbers, or -1 when there is no room. Groups have at least 1 person.'),
      [['seat([2, 4, 6], [3, 3, 3])', '[1, 2, -1]']],
      D('En büyük kapasiteyi tutan ağaçta, sol çocuk yetiyorsa hep sola inin.', 'In a tree of maximum capacities, always go left when the left child is large enough.'), D('Grup başına O(log n)', 'O(log n) per group'), 'O(n)', `
def seat(tables, groups):
    size = 1
    while size < len(tables):
        size *= 2
    tree = [0] * size + tables + [0] * (size - len(tables))
    for i in range(size - 1, 0, -1):
        tree[i] = max(tree[2 * i], tree[2 * i + 1])
    out = []
    for g in groups:
        if tree[1] < g:
            out.append(-1)
            continue
        i = 1
        while i < size:
            i = 2 * i if tree[2 * i] >= g else 2 * i + 1
        out.append(i - size)
        tree[i] = 0
        while i > 1:
            i //= 2
            tree[i] = max(tree[2 * i], tree[2 * i + 1])
    return out`),
    s(2, D('Koşula uyanı sayma', 'Counting matches'), D('Çift numaralı kapılar', 'Even-numbered doors'),
      D('Kapı numaraları veriliyor. ("set", i, x) i. kapının numarasını x yapar, ("ask", l, r) l’den r’ye (dahil) kaç kapının çift numaralı olduğunu sorar. Soruların cevaplarını döndürün.',
        'You get door numbers. ("set", i, x) changes the number of door i to x, and ("ask", l, r) asks how many doors from l to r, both included, have even numbers. Return the answers.'),
      [["evens([1, 2, 4], [('ask', 0, 2), ('set', 0, 8), ('ask', 0, 2)])", '[2, 3]']],
      D('Yaprağa sayının kendisini değil, çiftse 1, değilse 0 yazın.', 'Store 1 in a leaf if the number is even and 0 otherwise, not the number itself.'), D('İşlem başına O(log n)', 'O(log n) per operation'), 'O(n)', `
def evens(doors, ops):
    n = len(doors)
    tree = [0] * n + [1 - x % 2 for x in doors]
    for i in range(n - 1, 0, -1):
        tree[i] = tree[2 * i] + tree[2 * i + 1]
    out = []
    for op, a, b in ops:
        if op == 'set':
            i = a + n
            change = 1 - b % 2 - tree[i]
            while i:
                tree[i] += change
                i //= 2
        else:
            l, r, total = a + n, b + n + 1, 0
            while l < r:
                if l % 2:
                    total += tree[l]
                    l += 1
                if r % 2:
                    r -= 1
                    total += tree[r]
                l, r = l // 2, r // 2
            out.append(total)
    return out`),
    s(2, D('Koordinat sıkıştırma', 'Coordinate compression'), D('Sonradan gelen ucuzlar', 'Cheaper later on'),
      D('Bir ürünün günlük fiyatları veriliyor. Her gün için, sonraki günlerden kaçında fiyatın daha düşük olduğunu bulun.',
        'You get the daily prices of a product. For each day find on how many later days the price is lower.'),
      [['cheaper_later([3, 8, 4, 1])', '[1, 2, 1, 0]'], ['cheaper_later([2, 2])', '[0, 0]']],
      D('Sağdan sola gidin; görülen fiyatları sıra numaralarıyla bir Fenwick ağacında sayın.', 'Go from right to left and count the prices seen, by rank, in a Fenwick tree.'), 'O(n log n)', 'O(n)', `
def cheaper_later(prices):
    rank = {p: i for i, p in enumerate(sorted(set(prices)), 1)}
    tree, out = [0] * (len(rank) + 1), []
    for p in reversed(prices):
        i, count = rank[p] - 1, 0
        while i > 0:
            count += tree[i]
            i -= i & -i
        out.append(count)
        i = rank[p]
        while i < len(tree):
            tree[i] += 1
            i += i & -i
    return out[::-1]`),
    s(3, D('Zengin düğüm bilgisi', 'Richer node data'), D('Aralıktaki en iyi dönem', 'Best period in a range'),
      D('Günlük kâr ve zararlar veriliyor. Her (l, r) sorgusu için, l–r aralığının içinde kalan (uçlar dahil) boş olmayan ardışık dönemlerin en yüksek toplamını bulun.',
        'You get daily profits and losses. For each query (l, r), find the highest total of a non-empty consecutive period lying within days l to r, both included.'),
      [['best_period([2, -3, 4, 1], [(0, 3), (0, 1)])', '[5, 2]']],
      D('Her düğümde dört bilgi tutun: toplam, en iyi önek, en iyi sonek, en iyi dönem.', 'Keep four values per node: total, best prefix, best suffix and best period.'), D('Sorgu başına O(log n)', 'O(log n) per query'), 'O(n)', `
def best_period(days, queries):
    n = len(days)
    def merge(a, b):
        if a is None or b is None:
            return a or b
        return (a[0] + b[0], max(a[1], a[0] + b[1]),
                max(b[2], b[0] + a[2]), max(a[3], b[3], a[2] + b[1]))
    tree = [None] * n + [(x, x, x, x) for x in days]
    for i in range(n - 1, 0, -1):
        tree[i] = merge(tree[2 * i], tree[2 * i + 1])
    out = []
    for l, r in queries:
        l, r, left, right = l + n, r + n + 1, None, None
        while l < r:
            if l % 2:
                left = merge(left, tree[l])
                l += 1
            if r % 2:
                r -= 1
                right = merge(tree[r], right)
            l, r = l // 2, r // 2
        out.append(merge(left, right)[3])
    return out`),
    s(3, D('Eşleşmeleri birleştirme', 'Combining matches'), D('Parantez onarımı', 'Mending brackets'),
      D('Bir parantez metni ve (l, r) sorguları veriliyor. Her aralıkta (uçlar dahil), sırayı bozmadan karakter silerek elde edilebilecek en uzun geçerli parantez dizisinin uzunluğunu bulun.',
        'You get a text of brackets and queries (l, r). For each range, both ends included, find the length of the longest valid bracket sequence you can get by deleting characters without changing the order.'),
      [["mend('(()))(', [(0, 5), (1, 2), (3, 5)])", '[4, 2, 0]']],
      D('Her düğümde eşleşen çift, boşta kalan “(” ve boşta kalan “)” sayılarını tutun.', 'Store in each node the matched pairs, the unmatched “(” and the unmatched “)”.'), D('Sorgu başına O(log n)', 'O(log n) per query'), 'O(n)', `
def mend(text, queries):
    n = len(text)
    def merge(a, b):
        pairs = min(a[1], b[2])
        return a[0] + b[0] + pairs, a[1] + b[1] - pairs, a[2] + b[2] - pairs
    tree = [(0, 0, 0)] * n + [(0, 1, 0) if c == '(' else (0, 0, 1) for c in text]
    for i in range(n - 1, 0, -1):
        tree[i] = merge(tree[2 * i], tree[2 * i + 1])
    out = []
    for l, r in queries:
        l, r = l + n, r + n + 1
        left = right = (0, 0, 0)
        while l < r:
            if l % 2:
                left = merge(left, tree[l])
                l += 1
            if r % 2:
                r -= 1
                right = merge(tree[r], right)
            l, r = l // 2, r // 2
        out.append(2 * merge(left, right)[0])
    return out`),
  ]);
})();
