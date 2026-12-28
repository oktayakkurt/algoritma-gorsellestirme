/* =========================================================
   Alıştırmalar: 25 konu × 10 soru (3 kolay, 4 orta, 3 zor)
   Bu dosyada her konunun ilk 3 sorusu, alistirmalar-1 … -5.js dosyalarında kalan 7’si vardır.
   Yeni soruları listenin SONUNA ekleyin: “Çözdüm” işaretleri soru sırasına göre saklanır.
   Metinler iki dillidir: D('Türkçe', 'English')
   Yeni soru eklemek için ilgili konunun listesine bir s(...) satırı ekleyin:
     s(zorluk 1-3, soru tipi, başlık, soru, [[çağrı, sonuç], ...], ipucu, süre, bellek, `Python çözümü`)
   Konudaki "on" alanı, çözümlerin kullandığı ortak yardımcı koddur.
   ========================================================= */
(function () {
  'use strict';
  const D = window.D;
  const s = (zorluk, tip, ad, soru, ornek, ipucu, sure, bellek, kod) =>
    ({ zorluk, tip, ad, soru, ornek, ipucu, sure, bellek, kod: kod.trim() });

  const DUGUM = `class Node:
    def __init__(self, val, next=None):
        self.val, self.next = val, next

def build(items):
    head = None
    for x in reversed(items):
        head = Node(x, head)
    return head

def to_list(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out`;

  const AGAC = `class T:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right`;

  const BST = AGAC + `

def insert(root, val):
    if root is None:
        return T(val)
    if val < root.val:
        root.left = insert(root.left, val)
    else:
        root.right = insert(root.right, val)
    return root

def build(items):
    root = None
    for x in items:
        root = insert(root, x)
    return root`;

  window.ALISTIRMALAR = [
    { id: 'matematik', ad: D('Matematik', 'Mathematics'), sorular: [
      s(1, D('Basamak işlemleri', 'Digit processing'), D('Kapı kodu', 'Door code'),
        D('Bir kapı kodu, rakamlarının toplamı basamak sayısına tam bölünüyorsa geçerlidir. Verilen pozitif kodun geçerli olup olmadığını bulun.',
          'A door code is valid when the sum of its digits is divisible by the number of digits. Decide whether a given positive code is valid.'),
        [['valid(372)', 'True'], ['valid(4821)', 'False']],
        D('n % 10 son rakamı verir, n // 10 onu atar.', 'n % 10 gives the last digit and n // 10 drops it.'),
        'O(log n)', 'O(1)', `
def valid(n):
    total = count = 0
    while n > 0:
        total += n % 10
        count += 1
        n //= 10
    return total % count == 0`),
      s(2, D('OBEB / OKEK', 'GCD / LCM'), D('Işık gösterisi', 'Light show'),
        D('Her lamba kendi süresinde bir (saniye) yanıp sönüyor ve hepsi 0. saniyede birlikte yanıyor. Tekrar birlikte yanacakları ilk saniyeyi bulun.',
          'Each lamp flashes at its own interval in seconds, and all of them flash together at second 0. Find the next second at which they all flash together.'),
        [['together([4, 6, 10])', '60'], ['together([3, 5])', '15']],
        D('Aranan sayı OKEK’tir: okek(a, b) = a // obeb(a, b) * b. Listeyi ikişer ikişer indirgeyin.', 'You need the LCM: lcm(a, b) = a // gcd(a, b) * b. Reduce the list pair by pair.'),
        'O(n log M)', 'O(1)', `
def gcd(a, b):
    while b:
        a, b = b, a % b
    return a

def together(periods):
    result = 1
    for p in periods:
        result = result // gcd(result, p) * p
    return result`),
      s(3, D('Hızlı üs alma', 'Fast exponentiation'), D('Dönen kadran', 'Spinning dial'),
        D('m konumlu bir kadran 1’den başlıyor. Her çevirişte konum a ile çarpılıp m’ye göre kalanı alınıyor. n çeviriş sonraki konumu, n çok büyükken de (ör. 10¹⁸) hızlıca bulun.',
          'A dial with m positions starts at 1. Each spin multiplies the position by a and takes the remainder modulo m. Find the position after n spins, fast enough for a huge n such as 10¹⁸.'),
        [['spin(3, 13, 100)', '23'], ['spin(7, 0, 5)', '1']],
        D('aⁿ değerini n’nin ikili yazılımından kurun: her adımda tabanın karesini alın, n’yi yarıya indirin.', 'Build aⁿ from the binary form of n: square the base and halve n at every step.'),
        'O(log n)', 'O(1)', `
def spin(a, n, m):
    result, a = 1 % m, a % m
    while n > 0:
        if n % 2 == 1:
            result = result * a % m
        a = a * a % m
        n //= 2
    return result`),
    ] },

    { id: 'ozyineleme', ad: D('Özyineleme', 'Recursion'), sorular: [
      s(1, D('İç içe yapı', 'Nested structure'), D('Kutu içinde kutu', 'Box in a box'),
        D('Bir kutu, liste olarak veriliyor; içinde eşyalar (sayılar) ve başka kutular (listeler) olabilir. En fazla kaç kutunun iç içe geçtiğini bulun.',
          'A box is given as a list that can hold items (numbers) and other boxes (lists). Find how many boxes deep the nesting goes.'),
        [['depth([1, [2, [3]], [4]])', '3'], ['depth([])', '1']],
        D('Bir kutunun derinliği, içindeki en derin kutununkinden bir fazladır.', 'The depth of a box is one more than that of its deepest inner box.'),
        D('O(n), n: toplam öğe', 'O(n), n: all items'), D('O(derinlik)', 'O(depth)'), `
def depth(box):
    deepest = 0
    for item in box:
        if isinstance(item, list):
            deepest = max(deepest, depth(item))
    return deepest + 1`),
      s(2, D('Al / alma dallanması', 'Take / skip branching'), D('Pizza malzemeleri', 'Pizza toppings'),
        D('Her malzemenin pozitif bir fiyatı var. En az bir malzeme içeren ve toplamı bütçeyi aşmayan kaç farklı seçim yapılabilir?',
          'Every topping has a positive price. How many different selections contain at least one topping and stay within the budget?'),
        [['choices([3, 5, 4], 8)', '5'], ['choices([9], 5)', '0']],
        D('Her malzeme için iki dal vardır: almak ve almamak. Boş seçimi sonda çıkarın.', 'Each topping gives two branches, take it or skip it. Subtract the empty selection at the end.'),
        'O(2ⁿ)', 'O(n)', `
def choices(prices, budget):
    def go(i, left):
        if i == len(prices):
            return 1
        ways = go(i + 1, left)
        if prices[i] <= left:
            ways += go(i + 1, left - prices[i])
        return ways
    return go(0, budget) - 1`),
      s(3, D('Kendine benzer yapı', 'Self-similar structure'), D('Kâğıt katlama', 'Paper folding'),
        D('Bir şerit kâğıt hep aynı yöne doğru n kez ikiye katlanıp açılıyor. Soldan sağa kat izlerini yazın: aşağı iz D, yukarı iz U. Tek katlamada iz D’dir.',
          'A paper strip is folded in half n times, always in the same direction, and then opened. Write the creases from left to right: D for down, U for up. A single fold gives D.'),
        [['creases(2)', "'DDU'"], ['creases(3)', "'DDUDDUU'"]],
        D('Orta iz D’dir. Sol yarı bir önceki şerittir; sağ yarı ise onun ters çevrilip D ve U’ları değiştirilmiş hâlidir.', 'The middle crease is D. The left half is the previous strip; the right half is that strip reversed with D and U swapped.'),
        'O(2ⁿ)', 'O(2ⁿ)', `
def creases(n):
    if n == 0:
        return ''
    left = creases(n - 1)
    right = ''.join('U' if c == 'D' else 'D' for c in reversed(left))
    return left + 'D' + right`),
    ] },

    { id: 'bit', ad: D('Bit İşlemleri', 'Bit Manipulation'), sorular: [
      s(1, D('Bit sayma', 'Counting bits'), D('Yoklama maskesi', 'Attendance mask'),
        D('Bir sınıfın yoklaması tek sayıda saklanıyor: i. bit 1 ise i numaralı öğrenci derste. Derste kaç öğrenci var?',
          'The attendance of a class is stored in one number: when bit i is 1, student i is present. How many students are present?'),
        [['present(45)', '4'], ['present(0)', '0']],
        D('n & (n - 1), en sağdaki 1 bitini siler.', 'n & (n - 1) clears the rightmost 1 bit.'),
        D('O(1 bit sayısı)', 'O(number of 1 bits)'), 'O(1)', `
def present(mask):
    count = 0
    while mask:
        mask &= mask - 1
        count += 1
    return count`),
      s(2, 'XOR', D('Karışık anahtarlar', 'Mixed-up switches'),
        D('Her düğme, maskesinde 1 olan lambaların durumunu tersine çeviriyor. Başta tüm lambalar kapalı. Basılan düğmelerin maskeleri verildiğinde sonda yanan lamba sayısını bulun.',
          'Each button flips the lamps whose bits are 1 in its mask. All lamps start off. Given the masks of the pressed buttons, find how many lamps are on at the end.'),
        [['lamps([3, 6, 3])', '2'], ['lamps([5, 5])', '0']],
        D('Tersine çevirme XOR’dur ve aynı düğmeye iki kez basmak etkisizdir.', 'Flipping is XOR, so pressing the same button twice has no effect.'),
        'O(n)', 'O(1)', `
def lamps(presses):
    state = 0
    for mask in presses:
        state ^= mask
    return bin(state).count('1')`),
      s(3, D('Bit maskesiyle alt küme', 'Subsets with bitmasks'), D('Kurtarma ekibi', 'Rescue team'),
        D('Her gönüllünün becerileri bir bit maskesi. Hedef maskedeki tüm becerileri kapsayan en küçük ekip kaç kişidir? Mümkün değilse -1 döndürün.',
          'The skills of each volunteer form a bitmask. What is the size of the smallest team that covers every skill in the goal mask? Return -1 if it is impossible.'),
        [['team([1, 6, 3, 4], 7)', '2'], ['team([1, 2], 4)', '-1']],
        D('Şimdiye dek kapsanan becerileri durum olarak tutun: best[maske] = en az kişi.', 'Use the skills covered so far as the state: best[mask] = fewest people.'),
        D('O(n · 2ᵇ), b: beceri', 'O(n · 2ᵇ), b: skills'), 'O(2ᵇ)', `
def team(people, goal):
    best = {0: 0}
    for skills in people:
        for covered, size in list(best.items()):
            new = covered | (skills & goal)
            if size + 1 < best.get(new, len(people) + 1):
                best[new] = size + 1
    return best.get(goal, -1)`),
    ] },

    { id: 'dizi', ad: D('Diziler', 'Arrays'), sorular: [
      s(1, D('Tek geçiş', 'Single pass'), D('Sıcak günler serisi', 'Warm streak'),
        D('Günlük sıcaklıklar veriliyor. Eşiğin üstünde kalan en uzun ardışık gün serisinin uzunluğunu bulun.',
          'Given daily temperatures, find the length of the longest run of consecutive days above the threshold.'),
        [['streak([21, 25, 27, 19, 26], 20)', '3'], ['streak([5, 6], 10)', '0']],
        D('Süren serinin uzunluğunu bir sayaçta tutun; koşul bozulunca sıfırlayın.', 'Keep the length of the current run in a counter and reset it when the condition breaks.'),
        'O(n)', 'O(1)', `
def streak(temps, limit):
    best = run = 0
    for t in temps:
        run = run + 1 if t > limit else 0
        best = max(best, run)
    return best`),
      s(2, D('Yerinde döndürme', 'In-place rotation'), D('Nöbet çizelgesi', 'Duty roster'),
        D('Nöbet listesini k sıra sağa kaydırın; sondan taşanlar başa gelsin. Ek liste kullanmayın.',
          'Shift the duty list k places to the right, with names that fall off the end returning to the front. Do not use an extra list.'),
        [["shift(['Ali', 'Ece', 'Can', 'Su'], 1)", "['Su', 'Ali', 'Ece', 'Can']"], ['shift([1, 2, 3], 5)', '[2, 3, 1]']],
        D('Önce tümünü, sonra ilk k elemanı, sonra kalanı ters çevirin.', 'Reverse everything, then the first k elements, then the rest.'),
        'O(n)', 'O(1)', `
def shift(a, k):
    def flip(i, j):
        while i < j:
            a[i], a[j] = a[j], a[i]
            i, j = i + 1, j - 1
    n = len(a)
    if n:
        k %= n
        flip(0, n - 1)
        flip(0, k - 1)
        flip(k, n - 1)
    return a`),
      s(3, D('Soldan en iyiyi taşıma', 'Carrying the best so far'), D('İki vardiya', 'Two shifts'),
        D('Saatlik satışlar veriliyor. Her biri tam k saat süren, çakışmayan iki vardiya seçerek toplam satışı en büyük yapın. En az 2k saat vardır.',
          'Given hourly sales, choose two non-overlapping shifts of exactly k hours each so that total sales are as large as possible. There are at least 2k hours.'),
        [['two_shifts([4, 1, 7, 2, 6, 3], 2)', '18'], ['two_shifts([5, 5], 1)', '10']],
        D('İkinci vardiyayı kaydırırken ondan önce biten en iyi vardiyayı aklınızda tutun.', 'As the second shift slides, remember the best shift that ended before it.'),
        'O(n)', 'O(1)', `
def two_shifts(sales, k):
    first = sum(sales[:k])
    second = sum(sales[k:2 * k])
    best_first, best = first, first + second
    for end in range(2 * k, len(sales)):
        first += sales[end - k] - sales[end - 2 * k]
        second += sales[end] - sales[end - k]
        best_first = max(best_first, first)
        best = max(best, best_first + second)
    return best`),
    ] },

    { id: 'metin', ad: D('Metinler', 'Strings'), sorular: [
      s(1, D('Metin temizleme', 'Text cleaning'), D('Bağlantı adı', 'Link name'),
        D('Bir başlığı bağlantı adına çevirin: harfleri küçültün, sözcükleri tek tire ile birleştirin, fazla boşlukları atın.',
          'Turn a title into a link name: lowercase it, join the words with single hyphens and drop extra spaces.'),
        [["slug('  Algoritma   Dersi 1 ')", "'algoritma-dersi-1'"], ["slug('Graf')", "'graf'"]],
        D('Karakterleri gezerken sözcük biriktirin; boşluk gelince biten sözcüğü listeye ekleyin.', 'Collect a word while scanning and store it when you reach a space.'),
        'O(n)', 'O(n)', `
def slug(title):
    words, word = [], ''
    for c in title + ' ':
        if c != ' ':
            word += c.lower()
        elif word:
            words.append(word)
            word = ''
    return '-'.join(words)`),
      s(2, D('Ardışık gruplar', 'Consecutive groups'), D('Sensör günlüğü', 'Sensor log'),
        D('Bir sensör her saniye tek harflik bir durum yazıyor. Günlüğü, her ardışık grubu “adet + harf” biçiminde yazarak kısaltın.',
          'A sensor writes a one-letter status every second. Shorten the log by writing each consecutive group as “count + letter”.'),
        [["shorten('AAABCC')", "'3A1B2C'"], ["shorten('')", "''"]],
        D('Grubun başını tutun; harf değişince uzunluğu yazın.', 'Remember where the group starts and write its length when the letter changes.'),
        'O(n)', 'O(n)', `
def shorten(log):
    out, start = [], 0
    for i in range(1, len(log) + 1):
        if i == len(log) or log[i] != log[start]:
            out.append(str(i - start) + log[start])
            start = i
    return ''.join(out)`),
      s(3, D('Desen eşleme (KMP)', 'Pattern matching (KMP)'), D('Duvar kâğıdı deseni', 'Wallpaper pattern'),
        D('Bir duvar kâğıdı şeridi harflerle veriliyor. Şeridin tamamını tekrar ederek oluşturan en kısa desenin uzunluğunu bulun. Tekrar yoksa cevap şeridin kendi uzunluğudur.',
          'A wallpaper strip is given as letters. Find the length of the shortest pattern that builds the whole strip by repetition. If nothing repeats, the answer is the length of the strip.'),
        [["period('abcabcabc')", '3'], ["period('abcab')", '5']],
        D('KMP önek tablosunun son değeri L ise aday uzunluk n - L’dir; n’yi tam bölmesi gerekir.', 'If the last value of the KMP prefix table is L, the candidate is n - L, and it must divide n.'),
        'O(n)', 'O(n)', `
def period(s):
    n = len(s)
    fail, k = [0] * n, 0
    for i in range(1, n):
        while k and s[i] != s[k]:
            k = fail[k - 1]
        if s[i] == s[k]:
            k += 1
        fail[i] = k
    p = n - fail[-1]
    return p if n % p == 0 else n`),
    ] },

    { id: 'matris', ad: D('Matris', 'Matrix'), sorular: [
      s(1, D('Satır tarama', 'Row scan'), D('Sinema salonu', 'Cinema hall'),
        D('Salon planında 0 boş, 1 dolu koltuktur. En çok boş koltuğu olan satırın numarasını bulun; eşitlikte öndeki satırı seçin.',
          'In a seating plan 0 is a free seat and 1 is taken. Find the index of the row with the most free seats; on a tie choose the row nearer the front.'),
        [['best_row([[1, 0, 0], [0, 0, 0], [1, 1, 0]])', '1'], ['best_row([[1], [1]])', '0']],
        D('Her satırın boş koltuklarını sayın; yalnızca daha büyükse güncelleyin.', 'Count the free seats per row and update only when the count is strictly larger.'),
        'O(n·m)', 'O(1)', `
def best_row(plan):
    best, best_count = 0, -1
    for i, row in enumerate(plan):
        free = row.count(0)
        if free > best_count:
            best, best_count = i, free
    return best`),
      s(2, D('Koordinat dönüşümü', 'Coordinate mapping'), D('Yan duran fotoğraf', 'Sideways photo'),
        D('Bir fotoğraf n × m piksel tablosu olarak veriliyor. Onu saat yönünün tersine 90° döndürün; tablo kare olmayabilir.',
          'A photo is given as an n × m table of pixels. Rotate it 90° counter-clockwise; the table may not be square.'),
        [['turn_left([[1, 2, 3], [4, 5, 6]])', '[[3, 6], [2, 5], [1, 4]]'], ['turn_left([[7]])', '[[7]]']],
        D('Yeni ilk satır, eski son sütundur.', 'The new first row is the old last column.'),
        'O(n·m)', 'O(n·m)', `
def turn_left(photo):
    n, m = len(photo), len(photo[0])
    return [[photo[i][j] for i in range(n)]
            for j in range(m - 1, -1, -1)]`),
      s(3, D('Merdiven araması', 'Staircase search'), D('Fiyat tablosu', 'Price table'),
        D('Fiyatlar her satırda soldan sağa, her sütunda yukarıdan aşağıya artıyor. Bütçeyi aşmayan kaç hücre olduğunu, tüm tabloyu gezmeden bulun.',
          'Prices increase from left to right in every row and from top to bottom in every column. Count the cells within the budget without visiting the whole table.'),
        [['affordable([[10, 20, 35], [15, 30, 50], [25, 40, 60]], 30)', '5'], ['affordable([[5]], 4)', '0']],
        D('Sol alt köşeden başlayın: uygunsa o sütunda yukarıdakiler de uygundur, sağa geçin; değilse yukarı çıkın.', 'Start at the bottom-left: if the cell fits, so does everything above it, so move right; otherwise move up.'),
        'O(n + m)', 'O(1)', `
def affordable(table, budget):
    i, j, count = len(table) - 1, 0, 0
    while i >= 0 and j < len(table[0]):
        if table[i][j] <= budget:
            count += i + 1
            j += 1
        else:
            i -= 1
    return count`),
    ] },

    { id: 'arama', ad: D('Arama', 'Searching'), gorsel: 'arama.html', sorular: [
      s(1, D('Alt sınır', 'Lower bound'), D('Sıradaki otobüs', 'Next bus'),
        D('Kalkış saatleri (dakika) sıralı veriliyor. t anında durağa gelen birinin bineceği ilk otobüsün saatini bulun; kalmadıysa -1 döndürün.',
          'Departure times in minutes are given in sorted order. Find the first bus that someone arriving at time t can take, or -1 if none is left.'),
        [['next_bus([420, 450, 495, 540], 460)', '495'], ['next_bus([420], 500)', '-1']],
        D('İkili aramada uygun bir saat bulunca durmayın, sola doğru daraltmayı sürdürün.', 'When binary search finds a suitable time, do not stop; keep narrowing to the left.'),
        'O(log n)', 'O(1)', `
def next_bus(times, t):
    lo, hi = 0, len(times)
    while lo < hi:
        mid = (lo + hi) // 2
        if times[mid] >= t:
            hi = mid
        else:
            lo = mid + 1
    return times[lo] if lo < len(times) else -1`),
      s(2, D('Tepe noktası', 'Peak finding'), D('Yürüyüş rotası', 'Hiking route'),
        D('Bir rotanın yükseklikleri önce kesin artıyor, sonra kesin azalıyor. Zirvenin indeksini logaritmik sürede bulun.',
          'The heights along a route first strictly increase and then strictly decrease. Find the index of the summit in logarithmic time.'),
        [['summit([3, 8, 12, 9, 4])', '2'], ['summit([1, 5, 2])', '1']],
        D('Ortadaki nokta sağındakinden alçaksa hâlâ çıkıyorsunuz demektir.', 'If the middle point is lower than its right neighbour, you are still climbing.'),
        'O(log n)', 'O(1)', `
def summit(h):
    lo, hi = 0, len(h) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if h[mid] < h[mid + 1]:
            lo = mid + 1
        else:
            hi = mid
    return lo`),
      s(3, D('Cevap üzerinde ikili arama', 'Binary search on the answer'), D('Çeviri takvimi', 'Translation schedule'),
        D('Bölümler sırayla çevrilecek ve bir bölüm iki güne bölünemez. İşin en fazla d günde bitmesi için gereken en küçük günlük sayfa sınırını bulun.',
          'Chapters are translated in order and a chapter cannot be split across days. Find the smallest daily page limit that finishes the job in at most d days.'),
        [['daily_limit([30, 10, 40, 20, 20], 3)', '40'], ['daily_limit([10, 10], 1)', '20']],
        D('Sınır büyüdükçe gereken gün azalır. Sınırı ikili arayın, her aday için günleri sayın.', 'A larger limit never needs more days. Binary search the limit and count the days for each candidate.'),
        'O(n log S)', 'O(1)', `
def daily_limit(chapters, d):
    def days(limit):
        used, today = 1, 0
        for pages in chapters:
            if today + pages > limit:
                used, today = used + 1, 0
            today += pages
        return used
    lo, hi = max(chapters), sum(chapters)
    while lo < hi:
        mid = (lo + hi) // 2
        if days(mid) <= d:
            hi = mid
        else:
            lo = mid + 1
    return lo`),
    ] },

    { id: 'siralama', ad: D('Sıralama', 'Sorting'), gorsel: 'siralama.html', sorular: [
      s(1, D('Çok ölçütlü sıralama', 'Multi-key sorting'), D('Yarışma sonucu', 'Contest ranking'),
        D('Her yarışmacının adı, puanı ve süresi var. Yüksek puan öne geçer; puan eşitse kısa süre öne geçer. Adları sıralı döndürün.',
          'Each contestant has a name, a score and a time. The higher score comes first; on equal scores the shorter time comes first. Return the names in order.'),
        [["ranking([('Ece', 90, 31), ('Can', 95, 40), ('Su', 90, 28)])", "['Can', 'Su', 'Ece']"]],
        D('Sıralama anahtarı olarak (-puan, süre) ikilisini kullanın.', 'Use the pair (-score, time) as the sort key.'),
        'O(n log n)', 'O(n)', `
def ranking(rows):
    ordered = sorted(rows, key=lambda r: (-r[1], r[2]))
    return [name for name, score, time in ordered]`),
      s(2, D('Üç yollu bölme', 'Three-way partition'), D('Geri dönüşüm bandı', 'Recycling belt'),
        D('Banttaki atıklar p (kâğıt), g (cam) ve m (metal) harfleriyle veriliyor. Tek geçişte ve sayma yapmadan önce p, sonra g, sonra m gelecek biçimde dizin.',
          'Items on a belt are p (paper), g (glass) or m (metal). In a single pass and without counting, arrange them as all p, then all g, then all m.'),
        [["arrange('gpmpg')", "'ppggm'"], ["arrange('mp')", "'pm'"]],
        D('Üç işaretçi tutun: p bölgesinin sonu, bakılan eleman, m bölgesinin başı.', 'Keep three pointers: the end of the p zone, the current item and the start of the m zone.'),
        'O(n)', D('O(n), metni listeye çevirmek için', 'O(n), to turn the text into a list'), `
def arrange(belt):
    a = list(belt)
    low, i, high = 0, 0, len(a) - 1
    while i <= high:
        if a[i] == 'p':
            a[low], a[i] = a[i], a[low]
            low, i = low + 1, i + 1
        elif a[i] == 'm':
            a[i], a[high] = a[high], a[i]
            high -= 1
        else:
            i += 1
    return ''.join(a)`),
      s(3, D('Ters çift sayma', 'Counting inversions'), D('Kitaplık düzeni', 'Bookshelf order'),
        D('Raftaki kitaplar numaralı. Her hamlede yalnızca yan yana iki kitabın yeri değişebiliyor. Rafı küçükten büyüğe dizmek için gereken en az hamleyi bulun.',
          'The books on a shelf are numbered, and one move swaps two neighbouring books. Find the fewest moves needed to sort the shelf in increasing order.'),
        [['moves([3, 1, 4, 2])', '3'], ['moves([1, 2, 3])', '0']],
        D('Cevap, yanlış sıradaki çift sayısıdır. Birleştirmeli sıralamada sağdan eleman alınınca solda kalanları sayın.', 'The answer is the number of pairs in the wrong order. In merge sort, count what remains on the left whenever you take from the right.'),
        'O(n log n)', 'O(n)', `
def moves(shelf):
    def sort(a):
        if len(a) < 2:
            return a, 0
        mid = len(a) // 2
        left, x = sort(a[:mid])
        right, y = sort(a[mid:])
        out, i, j, count = [], 0, 0, x + y
        while i < len(left) and j < len(right):
            if left[i] <= right[j]:
                out.append(left[i])
                i += 1
            else:
                out.append(right[j])
                j += 1
                count += len(left) - i
        return out + left[i:] + right[j:], count
    return sort(shelf)[1]`),
    ] },

    { id: 'ozetleme', ad: D('Özetleme', 'Hashing'), sorular: [
      s(1, D('Sıklık sayma', 'Frequency counting'), D('Kantin anketi', 'Canteen poll'),
        D('Oylar sırayla veriliyor. En çok oyu alan içeceği bulun; eşitlikte listede ilk görülen kazansın.',
          'Votes are given in order. Find the drink with the most votes; on a tie, the one that appeared first wins.'),
        [["winner(['çay', 'kahve', 'çay'])", "'çay'"], ["winner(['su', 'ayran'])", "'su'"]],
        D('Sözlükte sayın; Python sözlüğü ekleme sırasını korur.', 'Count in a dictionary; a Python dictionary keeps insertion order.'),
        'O(n)', 'O(n)', `
def winner(votes):
    count = {}
    for v in votes:
        count[v] = count.get(v, 0) + 1
    return max(count, key=count.get)`),
      s(2, D('Tamamlayanı arama', 'Complement lookup'), D('Hediye kartı', 'Gift card'),
        D('Kartı tam bitirmek için fiyatları toplamı kart tutarına eşit iki ürün alınacak. Kaç farklı ürün çifti vardır? Aynı fiyatlı ürünler ayrı sayılır.',
          'To use up a gift card exactly, you buy two products whose prices add up to its value. How many product pairs are there? Products with equal prices count separately.'),
        [['pairs([5, 15, 10, 10, 5], 20)', '3'], ['pairs([4], 8)', '0']],
        D('Her ürün için, daha önce gördüğünüz “kart - fiyat” değerlerinin sayısını ekleyin.', 'For each product, add how many times you have already seen “card - price”.'),
        'O(n)', 'O(n)', `
def pairs(prices, card):
    seen, total = {}, 0
    for p in prices:
        total += seen.get(card - p, 0)
        seen[p] = seen.get(p, 0) + 1
    return total`),
      s(3, D('Kümeyle ardışıklık', 'Runs with a set'), D('Koleksiyon kartları', 'Collector cards'),
        D('Elinizdeki kart numaraları karışık. Sıralama yapmadan, elinizde eksiksiz bulunan en uzun ardışık numara aralığının uzunluğunu bulun.',
          'Your card numbers are in random order. Without sorting, find the length of the longest range of consecutive numbers that you own completely.'),
        [['longest_run([8, 3, 5, 4, 11, 6])', '4'], ['longest_run([])', '0']],
        D('Saymaya yalnızca bir eksiği kümede olmayan sayılardan başlayın.', 'Start counting only from numbers whose predecessor is not in the set.'),
        D('O(n) ortalama', 'O(n) average'), 'O(n)', `
def longest_run(cards):
    have, best = set(cards), 0
    for x in have:
        if x - 1 not in have:
            end = x
            while end in have:
                end += 1
            best = max(best, end - x)
    return best`),
    ] },

    { id: 'iki-isaretci', ad: D('İki İşaretçi', 'Two Pointers'), sorular: [
      s(1, D('Sıralı listeleri birlikte gezme', 'Walking sorted lists together'), D('Ortak boş saatler', 'Shared free hours'),
        D('İki kişinin boş saatleri sıralı ve tekrarsız veriliyor. İkisinin de boş olduğu saatleri bulun.',
          'The free hours of two people are given sorted and without repeats. Find the hours when both are free.'),
        [['shared([9, 11, 14, 16], [11, 12, 16, 18])', '[11, 16]'], ['shared([8], [9])', '[]']],
        D('Küçük olan saatin işaretçisini ilerletin; eşitse kaydedip ikisini de ilerletin.', 'Advance the pointer at the smaller hour; if they match, record it and advance both.'),
        'O(n + m)', 'O(1)', `
def shared(a, b):
    i = j = 0
    out = []
    while i < len(a) and j < len(b):
        if a[i] == b[j]:
            out.append(a[i])
            i, j = i + 1, j + 1
        elif a[i] < b[j]:
            i += 1
        else:
            j += 1
    return out`),
      s(2, D('İki uçtan yaklaşma', 'Closing in from both ends'), D('Teleferik kabini', 'Cable car'),
        D('Her kabin en fazla iki kişi ve en fazla L kilo taşıyor; kimse L’den ağır değil. Herkesi taşımak için gereken en az kabini bulun.',
          'Each cabin carries at most two people and at most L kilograms, and nobody weighs more than L. Find the fewest cabins needed to carry everyone.'),
        [['cabins([50, 90, 70, 30, 60], 120)', '3'], ['cabins([80, 80], 100)', '2']],
        D('Sıralayın; en ağır kişiyi en hafif kişiyle eşleştirmeyi deneyin.', 'Sort, then try to pair the heaviest person with the lightest.'),
        'O(n log n)', 'O(n)', `
def cabins(weights, limit):
    w = sorted(weights)
    i, j, count = 0, len(w) - 1, 0
    while i <= j:
        if w[i] + w[j] <= limit:
            i += 1
        j -= 1
        count += 1
    return count`),
      s(3, D('Üçlü sayma', 'Counting triplets'), D('Üçlü menü', 'Three-item menu'),
        D('Farklı üç ürünün toplam fiyatı bütçeyi aşmamalı. Kaç farklı üçlü seçilebilir?',
          'The total price of three different products must stay within the budget. How many different triplets can be chosen?'),
        [['menus([2, 3, 5, 7, 9], 14)', '4'], ['menus([5, 5], 20)', '0']],
        D('Birini sabitleyin. En küçük ve en büyük aday uygunsa aradaki tüm adaylar da uygundur; hepsini birden ekleyin.', 'Fix one item. If the smallest and largest candidates fit, so does everything between them, so add them all at once.'),
        'O(n²)', 'O(n)', `
def menus(prices, budget):
    p, total = sorted(prices), 0
    for i in range(len(p) - 2):
        j, k = i + 1, len(p) - 1
        while j < k:
            if p[i] + p[j] + p[k] <= budget:
                total += k - j
                j += 1
            else:
                k -= 1
    return total`),
    ] },

    { id: 'pencere', ad: D('Kayan Pencere', 'Sliding Window'), sorular: [
      s(1, D('Sabit pencere', 'Fixed window'), D('Adım sayacı', 'Step counter'),
        D('Günlük adımlar veriliyor. Toplamı en yüksek olan k günlük dönemin başladığı günün indeksini bulun; eşitlikte ilk dönemi seçin.',
          'Given daily step counts, find the index of the day on which the k-day period with the highest total begins; on a tie choose the first.'),
        [['best_start([5, 9, 4, 8, 10], 2)', '3'], ['best_start([1, 1, 1], 2)', '0']],
        D('Pencere kayarken giren günü ekleyin, çıkan günü çıkarın.', 'As the window slides, add the day that enters and subtract the day that leaves.'),
        'O(n)', 'O(1)', `
def best_start(steps, k):
    total = sum(steps[:k])
    best, start = total, 0
    for i in range(k, len(steps)):
        total += steps[i] - steps[i - k]
        if total > best:
            best, start = total, i - k + 1
    return start`),
      s(2, D('Değişken pencere', 'Variable window'), D('Tekrarsız çalma listesi', 'No-repeat playlist'),
        D('Sırayla çalınan şarkılar veriliyor. Hiçbir şarkının tekrarlanmadığı en uzun ardışık bölümün uzunluğunu bulun.',
          'Songs are given in playing order. Find the length of the longest consecutive stretch in which no song repeats.'),
        [["no_repeat(['a', 'b', 'a', 'c', 'd'])", '4'], ["no_repeat(['x', 'x'])", '1']],
        D('Her şarkının son çalındığı yeri tutun; tekrar gelirse pencerenin solunu onun sağına alın.', 'Store where each song was last played; when it repeats, move the left edge just past that spot.'),
        'O(n)', 'O(n)', `
def no_repeat(songs):
    last, left, best = {}, 0, 0
    for i, song in enumerate(songs):
        if last.get(song, -1) >= left:
            left = last[song] + 1
        last[song] = i
        best = max(best, i - left + 1)
    return best`),
      s(3, D('En kısa kapsayan pencere', 'Shortest covering window'), D('Müze turu', 'Museum tour'),
        D('Bir koridordaki eserlerin dönemleri sırayla veriliyor. İstenen tüm dönemlerin en az bir eserini gören en kısa ardışık bölümün uzunluğunu bulun; yoksa 0 döndürün.',
          'The periods of the works along a corridor are given in order. Find the length of the shortest consecutive section that shows at least one work from every wanted period, or 0 if there is none.'),
        [["tour(['D', 'C', 'B', 'C', 'D'], {'B', 'D'})", '3'], ["tour(['A'], {'B'})", '0']],
        D('Sağı, koşul sağlanana dek genişletin; sonra sağlandığı sürece solu daraltın.', 'Extend the right edge until the condition holds, then shrink from the left while it still holds.'),
        'O(n)', D('O(dönem sayısı)', 'O(number of periods)'), `
def tour(works, wanted):
    count, left, best = {}, 0, len(works) + 1
    for right, w in enumerate(works):
        if w in wanted:
            count[w] = count.get(w, 0) + 1
        while len(count) == len(wanted):
            best = min(best, right - left + 1)
            out = works[left]
            if out in count:
                count[out] -= 1
                if count[out] == 0:
                    del count[out]
            left += 1
    return best if best <= len(works) else 0`),
    ] },

    { id: 'onek', ad: D('Önek Toplamı', 'Prefix Sum'), sorular: [
      s(1, D('Aralık toplamı', 'Range sum'), D('Kumbara defteri', 'Piggy bank log'),
        D('Her gün kumbaraya atılan para veriliyor. Her (l, r) sorgusu için l. günden r. güne kadar (ikisi de dahil) atılan toplamı bulun.',
          'The money saved each day is given. For every query (l, r), find the total saved from day l to day r, both included.'),
        [['savings([5, 0, 10, 20, 5], [(1, 3), (0, 4)])', '[30, 40]']],
        D('P[i] ilk i günün toplamı olsun; cevap P[r + 1] - P[l].', 'Let P[i] be the total of the first i days; the answer is P[r + 1] - P[l].'),
        'O(n + q)', 'O(n)', `
def savings(days, queries):
    prefix = [0]
    for x in days:
        prefix.append(prefix[-1] + x)
    return [prefix[r + 1] - prefix[l] for l, r in queries]`),
      s(2, D('Önek + sözlük', 'Prefix + dictionary'), D('Dengeli kapı', 'Balanced gate'),
        D('Bir kapıdan geçişler G (giriş) ve C (çıkış) harfleriyle kaydediliyor. Giriş ve çıkış sayısının eşit olduğu en uzun ardışık bölümün uzunluğunu bulun.',
          'Passages through a gate are logged as G (in) and C (out). Find the length of the longest consecutive section with equally many G and C.'),
        [["balanced('GGCGC')", '4'], ["balanced('GG')", '0']],
        D('G = +1, C = -1 sayın. Aynı önek toplamı iki yerde görülüyorsa arası dengelidir.', 'Treat G as +1 and C as -1. If the same prefix sum occurs twice, the section between them is balanced.'),
        'O(n)', 'O(n)', `
def balanced(log):
    first, total, best = {0: 0}, 0, 0
    for i, c in enumerate(log, 1):
        total += 1 if c == 'G' else -1
        if total in first:
            best = max(best, i - first[total])
        else:
            first[total] = i
    return best`),
      s(3, D('Fark dizisi', 'Difference array'), D('Otopark doluluğu', 'Car park load'),
        D('Her araç için geldiği ve ayrıldığı saat (ikisi de dahil) veriliyor; saatler 0 ile h - 1 arasında. Aynı anda parkta bulunan en fazla araç sayısını bulun.',
          'For each car you get its first and last hour in the car park, both included; hours run from 0 to h - 1. Find the largest number of cars parked at the same time.'),
        [['peak_load(10, [(1, 4), (2, 6), (4, 8)])', '3'], ['peak_load(5, [])', '0']],
        D('Girişte +1, çıkıştan sonraki saatte -1 yazın; önek toplamı doluluğu verir.', 'Write +1 at arrival and -1 one hour after departure; the prefix sum is the load.'),
        'O(h + n)', 'O(h)', `
def peak_load(h, cars):
    diff = [0] * (h + 1)
    for first, last in cars:
        diff[first] += 1
        diff[last + 1] -= 1
    best = load = 0
    for change in diff:
        load += change
        best = max(best, load)
    return best`),
    ] },

    { id: 'bagli-liste', ad: D('Bağlı Liste', 'Linked List'), gorsel: 'liste.html', on: DUGUM, sorular: [
      s(1, D('Düğüm silme', 'Deleting nodes'), D('Vagon ayırma', 'Uncoupling wagons'),
        D('Bir tren, vagon yüklerinin bağlı listesidir. Yükü x olan tüm vagonları çıkarıp kalan treni döndürün.',
          'A train is a linked list of wagon loads. Remove every wagon with load x and return the remaining train.'),
        [['to_list(uncouple(build([4, 7, 4, 9]), 4))', '[7, 9]'], ['to_list(uncouple(build([4, 4]), 4))', '[]']],
        D('Başa sahte bir düğüm ekleyin; böylece ilk vagon özel durum olmaz.', 'Add a dummy node at the front so that the first wagon is not a special case.'),
        'O(n)', 'O(1)', `
def uncouple(head, x):
    dummy = Node(None, head)
    node = dummy
    while node.next:
        if node.next.val == x:
            node.next = node.next.next
        else:
            node = node.next
    return dummy.next`),
      s(2, D('Aralıklı iki işaretçi', 'Two pointers with a gap'), D('Sondan k. durak', 'k-th stop from the end'),
        D('Bir hattın durakları bağlı listede; uzunluğu bilinmiyor. Listeyi yalnızca bir kez gezerek sondan k. durağı bulun (son durak k = 1). Durak yoksa None döndürün.',
          'The stops of a line form a linked list of unknown length. Find the k-th stop from the end in a single pass (the last stop is k = 1). Return None if there is no such stop.'),
        [['from_end(build([5, 8, 2, 9]), 2)', '2'], ['from_end(build([5]), 3)', 'None']],
        D('İlk işaretçiyi k adım önden gönderin, sonra ikisini birlikte yürütün.', 'Send the first pointer k steps ahead, then move both together.'),
        'O(n)', 'O(1)', `
def from_end(head, k):
    lead = head
    for _ in range(k):
        if lead is None:
            return None
        lead = lead.next
    node = head
    while lead:
        node, lead = node.next, lead.next
    return node.val`),
      s(3, D('Gruplar hâlinde ters çevirme', 'Reversing in groups'), D('Halk dansı', 'Folk dance'),
        D('Dansçılar tek sıra. Baştan başlayarak her k kişilik grup kendi içinde ters dönüyor; sonda k’den az kişi kalırsa yerlerinde duruyor. Yeni sırayı bulun.',
          'Dancers stand in a line. Starting from the front, every group of k reverses in place; if fewer than k remain at the end, they stay put. Find the new line.'),
        [['to_list(dance(build([1, 2, 3, 4, 5]), 2))', '[2, 1, 4, 3, 5]'], ['to_list(dance(build([1, 2]), 3))', '[1, 2]']],
        D('Önce grupta k düğüm olduğunu doğrulayın, sonra bağları çevirip önceki gruba ekleyin.', 'First check that the group has k nodes, then reverse its links and attach it to the previous group.'),
        'O(n)', 'O(1)', `
def dance(head, k):
    dummy = Node(None, head)
    before = dummy
    while True:
        end = before
        for _ in range(k):
            end = end.next
            if end is None:
                return dummy.next
        first, after = before.next, end.next
        prev, node = after, first
        while node is not after:
            node.next, prev, node = prev, node, node.next
        before.next = end
        before = first`),
    ] },

    { id: 'yigin', ad: D('Yığın', 'Stack'), gorsel: 'liste.html?mod=yigin', sorular: [
      s(1, D('Eşleştirme', 'Matching'), D('Etiket denetçisi', 'Tag checker'),
        D('Bir HTML sayfasının etiketleri sırayla veriliyor: "b" açar, "/b" kapatır. Tüm etiketler doğru sırada kapanıyor mu?',
          'The tags of an HTML page are given in order: "b" opens and "/b" closes. Are all tags closed in the right order?'),
        [["closed(['b', 'i', '/i', '/b'])", 'True'], ["closed(['b', 'i', '/b', '/i'])", 'False']],
        D('Açılanı yığına koyun; kapanan etiket yığının tepesiyle aynı olmalı.', 'Push opening tags; a closing tag must match the top of the stack.'),
        'O(n)', 'O(n)', `
def closed(tags):
    stack = []
    for t in tags:
        if not t.startswith('/'):
            stack.append(t)
        elif not stack or stack.pop() != t[1:]:
            return False
    return not stack`),
      s(2, D('Monoton yığın', 'Monotonic stack'), D('Daha kalabalık gün', 'A busier day'),
        D('Bir müzenin günlük ziyaretçi sayıları veriliyor. Her gün için, daha kalabalık bir güne kadar kaç gün geçtiğini bulun; öyle bir gün yoksa 0 yazın.',
          'Given the daily visitor counts of a museum, find for each day how many days pass until a busier one. Write 0 if there is none.'),
        [['busier([20, 18, 23, 19, 25])', '[2, 1, 2, 1, 0]'], ['busier([5, 4])', '[0, 0]']],
        D('Cevabını bekleyen günleri yığında tutun; kalabalık bir gün gelince bekleyenleri çözün.', 'Keep the days still waiting for an answer on a stack and resolve them when a busier day arrives.'),
        'O(n)', 'O(n)', `
def busier(visitors):
    wait, stack = [0] * len(visitors), []
    for i, v in enumerate(visitors):
        while stack and visitors[stack[-1]] < v:
            j = stack.pop()
            wait[j] = i - j
        stack.append(i)
    return wait`),
      s(3, D('En büyük dikdörtgen', 'Largest rectangle'), D('Duvar afişi', 'Wall banner'),
        D('Yan yana, birer metre genişliğinde duvarların yükseklikleri veriliyor. Duvarların dışına taşmadan asılabilecek en büyük dikdörtgen afişin alanını bulun.',
          'You get the heights of adjacent walls, each one metre wide. Find the area of the largest rectangular banner that fits entirely on the walls.'),
        [['banner([2, 4, 5, 3, 1])', '9'], ['banner([3])', '3']],
        D('Yığında artan yükseklikler tutun. Bir yükseklik yığından çıkarken sol ve sağ sınırı bellidir.', 'Keep increasing heights on the stack. When a height is popped, its left and right limits are known.'),
        'O(n)', 'O(n)', `
def banner(walls):
    stack, best = [], 0
    for i, h in enumerate(walls + [0]):
        while stack and walls[stack[-1]] >= h:
            height = walls[stack.pop()]
            left = stack[-1] + 1 if stack else 0
            best = max(best, height * (i - left))
        stack.append(i)
    return best`),
    ] },

    { id: 'kuyruk', ad: D('Kuyruk', 'Queue'), gorsel: 'liste.html?mod=kuyruk', sorular: [
      s(1, D('Sıra benzetimi', 'Queue simulation'), D('Ortak yazıcı', 'Shared printer'),
        D('Her işin sayfa sayısı veriliyor. Yazıcı sıradaki işten en fazla q sayfa basıyor; iş bitmediyse sıranın sonuna geçiyor. İşlerin bitiş sırasını bulun.',
          'You get the page count of each job. The printer prints at most q pages of the job in front; an unfinished job goes to the back. Find the order in which the jobs finish.'),
        [['finish([3, 1, 2], 1)', '[1, 2, 0]'], ['finish([5], 2)', '[0]']],
        D('Kuyrukta (iş, kalan sayfa) ikililerini tutun.', 'Keep (job, pages left) pairs in the queue.'),
        D('O(tur sayısı)', 'O(number of turns)'), 'O(n)', `
from collections import deque

def finish(pages, q):
    queue, done = deque(enumerate(pages)), []
    while queue:
        job, left = queue.popleft()
        if left <= q:
            done.append(job)
        else:
            queue.append((job, left - q))
    return done`),
      s(2, D('İki yığınla kuyruk', 'Queue from two stacks'), D('Tepsi istasyonu', 'Tray station'),
        D('Elinizde yalnızca iki yığın var. "+x" siparişi ekler, "-" en eski siparişi verir. Verilen siparişleri sırasıyla döndürün; "-" geldiğinde en az bir sipariş beklemektedir.',
          'You only have two stacks. "+x" adds an order and "-" serves the oldest one. Return the served orders in sequence; whenever "-" comes, at least one order is waiting.'),
        [["serve(['+a', '+b', '-', '+c', '-'])", "['a', 'b']"]],
        D('Çıkış yığını boşalınca giriş yığınının tamamını ona aktarın.', 'When the outgoing stack is empty, move the whole incoming stack onto it.'),
        D('İşlem başına O(1) (amortize)', 'O(1) amortised per operation'), 'O(n)', `
def serve(ops):
    incoming, outgoing, served = [], [], []
    for op in ops:
        if op[0] == '+':
            incoming.append(op[1:])
        else:
            if not outgoing:
                while incoming:
                    outgoing.append(incoming.pop())
            served.append(outgoing.pop())
    return served`),
      s(3, D('Çok kaynaklı BFS', 'Multi-source BFS'), D('Haber zinciri', 'Spreading the news'),
        D('Haritada H haberi bilen evler, . diğer evler, # boş arsalardır. Haber her dakika yukarı, aşağı, sağ ve sol komşuya yayılır. Herkesin öğrenmesi kaç dakika sürer? Ulaşılamayan ev varsa -1 döndürün.',
          'On a map, H marks houses that know the news, . other houses and # empty plots. Every minute the news spreads up, down, left and right. How many minutes until everyone knows? Return -1 if some house is unreachable.'),
        [["spread(['H..', '..#', '...'])", '4'], ["spread(['H#.'])", '-1']],
        D('Tüm H evlerini kuyruğa baştan, 0. dakikayla koyun.', 'Put every H house in the queue at the start, at minute 0.'),
        'O(n·m)', 'O(n·m)', `
from collections import deque

def spread(town):
    n, m = len(town), len(town[0])
    time = {(i, j): 0 for i in range(n) for j in range(m) if town[i][j] == 'H'}
    queue = deque(time)
    while queue:
        i, j = queue.popleft()
        for a, b in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
            if 0 <= a < n and 0 <= b < m and town[a][b] == '.' and (a, b) not in time:
                time[a, b] = time[i, j] + 1
                queue.append((a, b))
    houses = sum(row.count('.') + row.count('H') for row in town)
    return max(time.values(), default=0) if len(time) == houses else -1`),
    ] },

    { id: 'deque', ad: D('Çift Uçlu Kuyruk', 'Deque'), sorular: [
      s(1, D('İki uçtan işlem', 'Operations at both ends'), D('İki kapılı tramvay', 'Two-door tram'),
        D('Dar bir tramvaya önden ("front") ya da arkadan ("back") biniliyor; "off_front" ve "off_back" o uçtaki yolcuyu indiriyor. İşlemler bitince içeridekileri önden arkaya listeleyin.',
          'People board a narrow tram at the "front" or the "back"; "off_front" and "off_back" let the person at that end off. List who is inside, front to back, after all operations.'),
        [["tram([('back', 'Ali'), ('front', 'Ece'), ('back', 'Can'), ('off_front', '')])", "['Ali', 'Can']"]],
        D('deque iki uçta da O(1) sürede ekler ve çıkarır; listede baştan silmek O(n)’dir.', 'A deque adds and removes at both ends in O(1); removing from the front of a list is O(n).'),
        'O(n)', 'O(n)', `
from collections import deque

def tram(ops):
    d = deque()
    for op, name in ops:
        if op == 'front':
            d.appendleft(name)
        elif op == 'back':
            d.append(name)
        elif d:
            d.popleft() if op == 'off_front' else d.pop()
    return list(d)`),
      s(2, D('Döndürme', 'Rotation'), D('Halka oyunu', 'Circle game'),
        D('Çocuklar halka olmuş sayıyor; her k. çocuk oyundan çıkıyor ve sayma sonrakinden sürüyor. Sona kalan çocuğu bulun.',
          'Children count around a circle; every k-th child leaves and the count goes on from the next one. Find the last child left.'),
        [["last_child(['Ali', 'Ece', 'Can', 'Su'], 2)", "'Ali'"], ["last_child(['Su'], 3)", "'Su'"]],
        D('k - 1 çocuğu baştan sona taşıyın, sıradakini çıkarın.', 'Move k - 1 children from the front to the back, then remove the next one.'),
        'O(n·k)', 'O(n)', `
from collections import deque

def last_child(names, k):
    circle = deque(names)
    while len(circle) > 1:
        for _ in range(k - 1):
            circle.append(circle.popleft())
        circle.popleft()
    return circle[0]`),
      s(3, D('Monoton deque', 'Monotonic deque'), D('Sakin deniz', 'Calm sea'),
        D('Saatlik dalga yükseklikleri veriliyor. En yüksek ve en alçak dalga farkının f’yi aşmadığı en uzun ardışık sürenin uzunluğunu bulun.',
          'Given hourly wave heights, find the length of the longest consecutive period in which the highest and lowest waves differ by at most f.'),
        [['calm([4, 5, 7, 6, 3], 2)', '3'], ['calm([1, 9], 3)', '1']],
        D('Biri azalan (en büyük), biri artan (en küçük) iki deque tutun; başları pencerenin uç değerleridir.', 'Keep two deques, one decreasing (maximum) and one increasing (minimum); their fronts are the extremes of the window.'),
        'O(n)', 'O(n)', `
from collections import deque

def calm(waves, f):
    high, low, left, best = deque(), deque(), 0, 0
    for i, w in enumerate(waves):
        while high and waves[high[-1]] <= w:
            high.pop()
        while low and waves[low[-1]] >= w:
            low.pop()
        high.append(i)
        low.append(i)
        while waves[high[0]] - waves[low[0]] > f:
            left += 1
            if high[0] < left:
                high.popleft()
            if low[0] < left:
                low.popleft()
        best = max(best, i - left + 1)
    return best`),
    ] },

    { id: 'agac', ad: D('Ağaç', 'Tree'), gorsel: 'bst.html', on: AGAC, sorular: [
      s(1, D('Özyinelemeli sayma', 'Recursive counting'), D('Organizasyon şeması', 'Organisation chart'),
        D('Bir şirkette her yöneticiye en fazla iki kişi bağlı. Kendisine kimse bağlı olmayan çalışan sayısını bulun.',
          'In a company every manager has at most two direct reports. Find how many employees have nobody reporting to them.'),
        [['leaves(T(1, T(2, T(4)), T(3)))', '2'], ['leaves(None)', '0']],
        D('Boş ağaçta 0, yaprakta 1; diğerlerinde iki alt ağacın toplamı.', '0 for an empty tree, 1 for a leaf, otherwise the sum over both subtrees.'),
        'O(n)', D('O(yükseklik)', 'O(height)'), `
def leaves(root):
    if root is None:
        return 0
    if root.left is None and root.right is None:
        return 1
    return leaves(root.left) + leaves(root.right)`),
      s(2, D('Seviye seviye dolaşma', 'Level-order traversal'), D('Turnuva katları', 'Tournament rounds'),
        D('Her düğüm bir oyuncunun puanı. Her seviyedeki en yüksek puanı, kökten aşağıya doğru listeleyin.',
          'Each node holds the score of a player. List the highest score on every level, from the root downwards.'),
        [['row_max(T(5, T(3, T(8)), T(9, None, T(2))))', '[5, 9, 8]'], ['row_max(None)', '[]']],
        D('Kuyrukta bir seviyenin tamamını tutun, işlerken sonraki seviyeyi kurun.', 'Hold one whole level at a time and build the next level while processing it.'),
        'O(n)', D('O(en geniş seviye)', 'O(widest level)'), `
def row_max(root):
    level, out = [root] if root else [], []
    while level:
        out.append(max(node.val for node in level))
        level = [child for node in level
                 for child in (node.left, node.right) if child]
    return out`),
      s(3, D('Ağaçta yol', 'Paths in a tree'), D('En keyifli patika', 'The best trail'),
        D('Parktaki kavşaklar ağaç biçiminde bağlı ve her birinin (eksi de olabilen) bir keyif puanı var. Herhangi bir kavşakta başlayıp herhangi birinde biten, kavşak tekrarlamayan yolların en yüksek toplam puanını bulun.',
          'The junctions of a park form a tree, each with an enjoyment score that may be negative. Find the highest total score of a path that starts and ends anywhere and repeats no junction.'),
        [['best_trail(T(1, T(4), T(-3, T(6))))', '8'], ['best_trail(T(-2))', '-2']],
        D('Her düğüm üstüne tek kollu en iyi yolu bildirir; iki kollu yolu ise orada cevapla karşılaştırırsınız.', 'Each node reports its best one-armed path upwards; compare the two-armed path with the answer at the node itself.'),
        'O(n)', D('O(yükseklik)', 'O(height)'), `
def best_trail(root):
    best = root.val
    def arm(node):
        nonlocal best
        if node is None:
            return 0
        left = max(0, arm(node.left))
        right = max(0, arm(node.right))
        best = max(best, node.val + left + right)
        return node.val + max(left, right)
    arm(root)
    return best`),
    ] },

    { id: 'bst', ad: D('İkili Arama Ağacı', 'Binary Search Tree'), gorsel: 'bst.html', on: BST, sorular: [
      s(1, D('Ağaçta arama', 'Searching a BST'), D('Raf kodu', 'Shelf code'),
        D('Raf kodları ikili arama ağacında duruyor. Bir kodu bulana dek kaç düğüme bakıldığını döndürün; kod yoksa -1 döndürün.',
          'Shelf codes are stored in a binary search tree. Return how many nodes are visited until a code is found, or -1 if it is missing.'),
        [['visits(build([50, 30, 70, 60]), 60)', '3'], ['visits(build([50]), 10)', '-1']],
        D('Küçükse sola, büyükse sağa gidin; her düğümde sayacı artırın.', 'Go left if smaller, right if larger, and count every node.'),
        D('O(yükseklik)', 'O(height)'), 'O(1)', `
def visits(root, code):
    count = 0
    while root:
        count += 1
        if code == root.val:
            return count
        root = root.left if code < root.val else root.right
    return -1`),
      s(2, D('Budayarak dolaşma', 'Traversal with pruning'), D('Fiyat aralığı', 'Price range'),
        D('Birbirinden farklı ürün fiyatları ikili arama ağacında. [a, b] aralığındaki fiyatları artan sırada listeleyin ve gereksiz dallara girmeyin.',
          'Distinct product prices are stored in a binary search tree. List the prices in [a, b] in increasing order without entering useless branches.'),
        [['between(build([50, 30, 70, 60, 20]), 30, 65)', '[30, 50, 60]'], ['between(None, 1, 9)', '[]']],
        D('Düğüm a’dan büyükse solu, b’den küçükse sağı gezmeye değer.', 'The left branch is worth visiting only if the node is above a, the right only if it is below b.'),
        D('O(yükseklik + sonuç)', 'O(height + output)'), D('O(yükseklik + sonuç)', 'O(height + output)'), `
def between(root, a, b):
    out = []
    def go(node):
        if node is None:
            return
        if node.val > a:
            go(node.left)
        if a <= node.val <= b:
            out.append(node.val)
        if node.val < b:
            go(node.right)
    go(root)
    return out`),
      s(3, D('Sıralı dolaşmada bozulma', 'Broken in-order sequence'), D('Karışan iki etiket', 'Two swapped labels'),
        D('Bir ikili arama ağacında yalnızca iki düğümün değerleri yer değiştirmiş. Bu iki değeri küçükten büyüğe döndürün.',
          'In a binary search tree exactly two nodes have had their values swapped. Return the two values, smaller first.'),
        [['swapped(T(5, T(8), T(3)))', '(3, 8)'], ['swapped(T(4, T(2, T(1), T(5)), T(3)))', '(3, 5)']],
        D('Sıralı (in-order) dolaşmada azalan yerleri arayın: ilk bozulmanın solu ve son bozulmanın sağı.', 'Look for drops in the in-order traversal: the left side of the first drop and the right side of the last.'),
        'O(n)', D('O(yükseklik)', 'O(height)'), `
def swapped(root):
    prev = first = second = None
    stack, node = [], root
    while stack or node:
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        if prev is not None and node.val < prev:
            if first is None:
                first = prev
            second = node.val
        prev = node.val
        node = node.right
    return second, first`),
    ] },

    { id: 'heap', ad: D('İkili Yığın', 'Heap'), sorular: [
      s(1, D('En büyük k eleman', 'Top k elements'), D('Kısa film ödülleri', 'Short film awards'),
        D('Çok sayıda filmin puanı akıyor. En yüksek k puanı büyükten küçüğe döndürün; tümünü sıralamayın.',
          'Scores for a large number of films stream in. Return the k highest scores, largest first, without sorting them all.'),
        [['top([71, 88, 64, 93, 79], 3)', '[93, 88, 79]'], ['top([5], 1)', '[5]']],
        D('k elemanlı bir min-heap tutun; tepedeki en zayıf adaydır.', 'Keep a min-heap of size k; its top is the weakest candidate.'),
        'O(n log k)', 'O(k)', `
import heapq

def top(scores, k):
    heap = []
    for x in scores:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)
    return sorted(heap, reverse=True)`),
      s(2, D('k sıralı listeyi birleştirme', 'Merging k sorted lists'), D('Kasa kayıtları', 'Till records'),
        D('Her kasanın satış saatleri kendi içinde sıralı. Tüm kasaları tek bir sıralı listede birleştirin.',
          'The sale times of each till are already sorted. Merge all tills into one sorted list.'),
        [['merge([[1, 6], [2, 3], [5]])', '[1, 2, 3, 5, 6]'], ['merge([[], [4]])', '[4]']],
        D('Heap’te her kasanın yalnızca sıradaki kaydı bulunsun.', 'Keep only the next record of each till in the heap.'),
        'O(n log k)', 'O(k)', `
import heapq

def merge(tills):
    heap = [(t[0], i, 0) for i, t in enumerate(tills) if t]
    heapq.heapify(heap)
    out = []
    while heap:
        time, i, j = heapq.heappop(heap)
        out.append(time)
        if j + 1 < len(tills[i]):
            heapq.heappush(heap, (tills[i][j + 1], i, j + 1))
    return out`),
      s(3, D('İki heap ile ortanca', 'Median with two heaps'), D('Canlı jüri puanı', 'Live jury score'),
        D('Jüri puanları tek tek geliyor. Her yeni puandan sonra o ana kadarki ortancayı (medyan) listeye ekleyin. Çift sayıda puanda ortadaki ikisinin ortalamasını alın.',
          'Jury scores arrive one by one. After each new score, append the median so far to the list. For an even count, average the two middle scores.'),
        [['medians([5, 2, 9, 4])', '[5, 3.5, 5, 4.5]']],
        D('Küçük yarıyı max-heap’te, büyük yarıyı min-heap’te tutup boyutlarını dengeleyin.', 'Keep the lower half in a max-heap and the upper half in a min-heap, and balance their sizes.'),
        'O(n log n)', 'O(n)', `
import heapq

def medians(scores):
    low, high, out = [], [], []
    for x in scores:
        heapq.heappush(low, -x)
        heapq.heappush(high, -heapq.heappop(low))
        if len(high) > len(low):
            heapq.heappush(low, -heapq.heappop(high))
        if len(low) > len(high):
            out.append(-low[0])
        else:
            out.append((high[0] - low[0]) / 2)
    return out`),
    ] },

    { id: 'graf', ad: D('Graf', 'Graph'), gorsel: 'graf.html', sorular: [
      s(1, D('Bağlı bileşenler', 'Connected components'), D('Kulüp grupları', 'Club circles'),
        D('n öğrenci ve tanışıklık çiftleri veriliyor. Tanıdığının tanıdığı da aynı gruptan sayılırsa kaç grup vardır?',
          'You get n students and pairs who know each other. If friends of friends belong to the same circle, how many circles are there?'),
        [['circles(5, [(0, 1), (1, 2), (3, 4)])', '2'], ['circles(3, [])', '3']],
        D('Ziyaret edilmemiş her öğrenciden bir dolaşma başlatın; her başlangıç yeni bir gruptur.', 'Start a traversal from every unvisited student; each start is a new circle.'),
        'O(V + E)', 'O(V + E)', `
def circles(n, pairs):
    graph = [[] for _ in range(n)]
    for a, b in pairs:
        graph[a].append(b)
        graph[b].append(a)
    seen, count = set(), 0
    for start in range(n):
        if start in seen:
            continue
        count += 1
        seen.add(start)
        stack = [start]
        while stack:
            for v in graph[stack.pop()]:
                if v not in seen:
                    seen.add(v)
                    stack.append(v)
    return count`),
      s(2, D('Topolojik sıralama', 'Topological sort'), D('Yemek tarifi', 'Recipe steps'),
        D('Bir tarifin adımları 0’dan n - 1’e numaralı; (a, b), a’nın b’den önce yapılması gerektiğini söyler. Geçerli bir sıra bulun; aynı anda birden çok adım uygunsa önce hazır olanı seçin. Döngü varsa [] döndürün.',
          'The steps of a recipe are numbered 0 to n - 1, and (a, b) means a must come before b. Find a valid order, taking first whichever step became ready first. Return [] if there is a cycle.'),
        [['steps(4, [(0, 1), (0, 2), (1, 3), (2, 3)])', '[0, 1, 2, 3]'], ['steps(2, [(0, 1), (1, 0)])', '[]']],
        D('Bekleyen önkoşulu kalmayan adımları kuyruğa alın (Kahn algoritması).', 'Queue the steps that have no prerequisites left (Kahn’s algorithm).'),
        'O(V + E)', 'O(V + E)', `
from collections import deque

def steps(n, rules):
    after, need = [[] for _ in range(n)], [0] * n
    for a, b in rules:
        after[a].append(b)
        need[b] += 1
    queue = deque(i for i in range(n) if need[i] == 0)
    order = []
    while queue:
        x = queue.popleft()
        order.append(x)
        for y in after[x]:
            need[y] -= 1
            if need[y] == 0:
                queue.append(y)
    return order if len(order) == n else []`),
      s(3, D('Durumlu Dijkstra', 'Dijkstra with state'), D('Tek kullanımlık geçiş', 'One free pass'),
        D('Çift yönlü yolların ücretleri veriliyor. Elinizde bir yolu ücretsiz geçmenizi sağlayan tek bir kupon var. s’den t’ye en ucuz yolculuğun ücretini bulun; yol yoksa -1 döndürün.',
          'You get the tolls of two-way roads and a single coupon that makes one road free. Find the cost of the cheapest trip from s to t, or -1 if there is no route.'),
        [['cheapest(4, [(0, 1, 5), (1, 3, 10), (0, 2, 3), (2, 3, 9)], 0, 3)', '3'], ['cheapest(2, [], 0, 1)', '-1']],
        D('Durumu (şehir, kupon kullanıldı mı) yapın ve bu genişletilmiş grafta Dijkstra çalıştırın.', 'Make the state (city, coupon used?) and run Dijkstra on this larger graph.'),
        'O(E log V)', 'O(V + E)', `
import heapq

def cheapest(n, roads, s, t):
    graph = [[] for _ in range(n)]
    for a, b, toll in roads:
        graph[a].append((b, toll))
        graph[b].append((a, toll))
    done, heap = set(), [(0, s, 0)]
    while heap:
        cost, city, used = heapq.heappop(heap)
        if city == t:
            return cost
        if (city, used) in done:
            continue
        done.add((city, used))
        for v, toll in graph[city]:
            heapq.heappush(heap, (cost + toll, v, used))
            if not used:
                heapq.heappush(heap, (cost, v, 1))
    return -1`),
    ] },

    { id: 'acgozlu', ad: D('Açgözlü Yaklaşım', 'Greedy'), sorular: [
      s(1, D('Sırala ve seç', 'Sort and pick'), D('Hediye bütçesi', 'Gift budget'),
        D('Bütçenizle en çok sayıda hediye almak istiyorsunuz. En fazla kaç hediye alabilirsiniz?',
          'You want to buy as many gifts as possible with your budget. How many can you buy at most?'),
        [['gifts([7, 2, 5, 3], 10)', '3'], ['gifts([20], 10)', '0']],
        D('En ucuzdan başlamak hiçbir zaman zarar vermez. Neden?', 'Starting with the cheapest never hurts. Why?'),
        'O(n log n)', 'O(n)', `
def gifts(prices, budget):
    count = 0
    for p in sorted(prices):
        if p > budget:
            break
        budget -= p
        count += 1
    return count`),
      s(2, D('Aralık seçme', 'Interval scheduling'), D('Tek mikrofon', 'One microphone'),
        D('Konuşmaların başlangıç ve bitiş saatleri veriliyor, ama tek mikrofon var. En fazla kaç konuşma yapılabilir? Biri biterken diğeri başlayabilir.',
          'You get the start and end times of talks, but there is only one microphone. How many talks can take place at most? One may start exactly when another ends.'),
        [['talks([(9, 11), (10, 12), (11, 13), (12, 14)])', '2'], ['talks([(1, 9), (2, 3), (3, 4)])', '2']],
        D('En erken biteni seçmek, sonrakilere en çok yeri bırakır.', 'Choosing the talk that ends first leaves the most room for the rest.'),
        'O(n log n)', 'O(n)', `
def talks(slots):
    count, free_at = 0, float('-inf')
    for start, end in sorted(slots, key=lambda s: s[1]):
        if start >= free_at:
            count += 1
            free_at = end
    return count`),
      s(3, D('Pişmanlıklı açgözlü', 'Greedy with regret'), D('Teslim maratonu', 'Deadline marathon'),
        D('Her ödevin süresi ve son teslim anı var. Ödevler tek tek, ara vermeden yapılıyor. Zamanında bitirilebilecek en fazla ödev sayısını bulun.',
          'Each assignment has a duration and a deadline, and they are done one at a time without breaks. Find the largest number that can be finished on time.'),
        [['on_time([(3, 4), (2, 3), (2, 6), (4, 8)])', '3'], ['on_time([(5, 4)])', '0']],
        D('Teslim tarihine göre ekleyin; süre aşılırsa seçtiklerinizden en uzununu bırakın.', 'Add by deadline; when you run over, drop the longest one chosen so far.'),
        'O(n log n)', 'O(n)', `
import heapq

def on_time(tasks):
    chosen, now = [], 0
    for length, deadline in sorted(tasks, key=lambda t: t[1]):
        heapq.heappush(chosen, -length)
        now += length
        if now > deadline:
            now += heapq.heappop(chosen)
    return len(chosen)`),
    ] },

    { id: 'geri-izleme', ad: D('Geri İzleme', 'Backtracking'), sorular: [
      s(1, D('Kısıtlı permütasyon', 'Constrained permutations'), D('Küs arkadaşlar', 'Seating a feud'),
        D('Bir sıraya oturacak kişiler ve yan yana oturmak istemeyen iki kişi veriliyor. Kaç farklı oturma düzeni vardır?',
          'You get the people who will sit in a row and two of them who refuse to sit next to each other. How many seatings are possible?'),
        [["seatings(['Ali', 'Ece', 'Can'], {'Ali', 'Ece'})", '2'], ["seatings(['Ali', 'Ece'], {'Ali', 'Ece'})", '0']],
        D('Kişileri tek tek yerleştirin; kural bozulduğu anda o daldan dönün.', 'Seat people one at a time and turn back as soon as the rule is broken.'),
        'O(n · n!)', 'O(n)', `
def seatings(people, feud):
    row = []
    def go():
        if len(row) == len(people):
            return 1
        total = 0
        for p in people:
            if p in row or (row and {row[-1], p} == feud):
                continue
            row.append(p)
            total += go()
            row.pop()
        return total
    return go()`),
      s(2, D('Toplamı tutturma', 'Hitting a target sum'), D('Tam para', 'Exact change'),
        D('Farklı fiyatlı ürünler artan sırada veriliyor ve her birinden en fazla bir tane alınabiliyor. Toplamı tam olarak hedefe eşit tüm seçimleri listeleyin.',
          'Products with different prices are given in increasing order, and each can be bought at most once. List every selection that adds up exactly to the target.'),
        [['exact([2, 3, 5, 7], 10)', '[[2, 3, 5], [3, 7]]'], ['exact([4], 3)', '[]']],
        D('Yalnızca ileri doğru seçin; fiyat kalanı aşınca döngüyü kesin.', 'Only choose forwards, and break the loop once a price exceeds what is left.'),
        'O(2ⁿ)', 'O(n)', `
def exact(prices, target):
    out, chosen = [], []
    def go(start, left):
        if left == 0:
            out.append(chosen[:])
            return
        for i in range(start, len(prices)):
            if prices[i] > left:
                break
            chosen.append(prices[i])
            go(i + 1, left - prices[i])
            chosen.pop()
    go(0, target)
    return out`),
      s(3, D('Graf boyama', 'Graph colouring'), D('Sınav oturumları', 'Exam sessions'),
        D('n sınav ve ortak öğrencisi olan sınav çiftleri veriliyor. Ortak öğrencili sınavlar aynı oturumda olamaz. Yeterli en az oturum sayısını bulun.',
          'You get n exams and the pairs that share students. Exams that share students cannot be in the same session. Find the fewest sessions that suffice.'),
        [['sessions(4, [(0, 1), (1, 2), (2, 0), (2, 3)])', '3'], ['sessions(2, [])', '1']],
        D('Her sınavı açık oturumlara ya da bir yenisine koyun; bilinen en iyi sonuca ulaşan dalı budayın.', 'Put each exam into an open session or a new one, and prune branches that already match the best result.'),
        D('Üstel', 'Exponential'), 'O(n + E)', `
def sessions(n, clashes):
    clash = [set() for _ in range(n)]
    for a, b in clashes:
        clash[a].add(b)
        clash[b].add(a)
    best, groups = n, []
    def place(exam):
        nonlocal best
        if len(groups) >= best:
            return
        if exam == n:
            best = len(groups)
            return
        for g in groups:
            if not (g & clash[exam]):
                g.add(exam)
                place(exam + 1)
                g.remove(exam)
        groups.append({exam})
        place(exam + 1)
        groups.pop()
    place(0)
    return best`),
    ] },

    { id: 'dp', ad: D('Dinamik Programlama', 'Dynamic Programming'), sorular: [
      s(1, D('Tek boyutlu DP', 'One-dimensional DP'), D('Islak taşlar', 'Wet stones'),
        D('Dereyi geçmek için n. taşa ulaşmalısınız (kıyı 0). Her adımda 1 ya da 2 taş ilerleyebilir, ıslak taşlara basamazsınız. Kaç farklı yol vardır?',
          'To cross a stream you must reach stone n, starting from the bank at 0. Each step moves 1 or 2 stones ahead, and wet stones are off limits. How many ways are there?'),
        [['ways(5, {3})', '2'], ['ways(4, set())', '5']],
        D('Bir taşa ulaşma yolu, önceki iki taşın yollarının toplamıdır; ıslak taşta 0’dır.', 'The ways to reach a stone are the sum for the two stones before it, and 0 for a wet stone.'),
        'O(n)', 'O(1)', `
def ways(n, wet):
    before, here = 0, 1
    for stone in range(1, n + 1):
        before, here = here, 0 if stone in wet else before + here
    return here`),
      s(2, D('Sırt çantası', 'Knapsack'), D('Kamp çantası', 'Camping bag'),
        D('Her eşyanın ağırlığı ve faydası var; her birinden bir tane bulunuyor. Çantanın taşıma sınırını aşmadan elde edilebilecek en yüksek toplam faydayı bulun.',
          'Each item has a weight and a usefulness, and there is one of each. Find the highest total usefulness that fits within the weight limit of the bag.'),
        [['pack([(3, 4), (4, 5), (2, 3)], 6)', '8'], ['pack([(9, 9)], 5)', '0']],
        D('best[c], c kapasitesinin en iyi sonucu olsun. Eşyayı iki kez almamak için c’yi büyükten küçüğe gezin.', 'Let best[c] be the best result for capacity c. Go through c from high to low so that no item is used twice.'),
        D('O(n · kapasite)', 'O(n · capacity)'), D('O(kapasite)', 'O(capacity)'), `
def pack(items, limit):
    best = [0] * (limit + 1)
    for weight, value in items:
        for c in range(limit, weight - 1, -1):
            best[c] = max(best[c], best[c - weight] + value)
    return best[limit]`),
      s(3, D('İki dizi üzerinde DP', 'DP over two sequences'), D('Yazım düzeltici', 'Spell checker'),
        D('Bir sözcüğü diğerine çevirmek için harf ekleyebilir, silebilir ya da değiştirebilirsiniz. Gereken en az işlem sayısını bulun.',
          'To turn one word into another you may insert, delete or replace a letter. Find the fewest operations needed.'),
        [["edits('kalem', 'kelam')", '2'], ["edits('', 'su')", '2']],
        D('Son harfler aynıysa bedava ilerleyin; değilse üç işlemin en ucuzuna 1 ekleyin.', 'If the last letters match, move on for free; otherwise add 1 to the cheapest of the three operations.'),
        'O(n·m)', 'O(m)', `
def edits(a, b):
    row = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        diagonal, row[0] = row[0], i
        for j, y in enumerate(b, 1):
            if x == y:
                cost = diagonal
            else:
                cost = 1 + min(diagonal, row[j], row[j - 1])
            diagonal, row[j] = row[j], cost
    return row[-1]`),
    ] },

    { id: 'trie', ad: D('Önek Ağacı', 'Trie'), sorular: [
      s(1, D('Önek sayma', 'Counting prefixes'), D('Rehberde arama', 'Contact search'),
        D('Rehberdeki adlar ve aranan önekler veriliyor. Her önek için o önekle başlayan kaç ad olduğunu bulun.',
          'You get the names in a contact list and some prefixes. For each prefix, find how many names start with it.'),
        [["matches(['ayla', 'aynur', 'can'], ['ay', 'c', 'z'])", '[2, 1, 0]']],
        D('Ad eklerken geçtiğiniz her düğümün sayacını artırın.', 'Increase the counter of every node you pass while inserting a name.'),
        D('O(toplam harf)', 'O(total letters)'), D('O(toplam harf)', 'O(total letters)'), `
def matches(names, prefixes):
    root = {'count': 0}
    for name in names:
        node = root
        for c in name:
            node = node.setdefault(c, {'count': 0})
            node['count'] += 1
    out = []
    for prefix in prefixes:
        node = root
        for c in prefix:
            node = node.get(c, {'count': 0})
        out.append(node['count'])
    return out`),
      s(2, D('Ayırt eden en kısa önek', 'Shortest unique prefix'), D('Klavye kısaltmaları', 'Typing shortcuts'),
        D('Birbirinden farklı komutlar veriliyor. Her komut için, onu diğerlerinden ayıran en kısa öneki bulun; böyle bir önek yoksa komutun tamamını yazın.',
          'You get a list of distinct commands. For each one, find the shortest prefix that tells it apart from the others; if there is none, use the whole command.'),
        [["shortcuts(['kopyala', 'kes', 'kaydet'])", "['ko', 'ke', 'ka']"], ["shortcuts(['kal', 'kale'])", "['kal', 'kale']"]],
        D('Trie’de sayacı 1 olan ilk düğüm, yolun artık yalnızca o komuta ait olduğunu gösterir.', 'The first trie node with a count of 1 shows that the path now belongs to that command alone.'),
        D('O(toplam harf)', 'O(total letters)'), D('O(toplam harf)', 'O(total letters)'), `
def shortcuts(commands):
    root = {'count': 0}
    for word in commands:
        node = root
        for c in word:
            node = node.setdefault(c, {'count': 0})
            node['count'] += 1
    out = []
    for word in commands:
        node, prefix = root, ''
        for c in word:
            node = node[c]
            prefix += c
            if node['count'] == 1:
                break
        out.append(prefix)
    return out`),
      s(3, D('İkili trie', 'Binary trie'), D('En zıt iki kart', 'The most different cards'),
        D('Her kartın bir numarası var; iki kartın zıtlığı numaralarının XOR’udur. En zıt iki kartın zıtlığını bulun. En az iki kart ve 20 bitten kısa numaralar vardır.',
          'Every card has a number, and the contrast of two cards is the XOR of their numbers. Find the highest contrast between two cards. There are at least two cards, with numbers below 2²⁰.'),
        [['contrast([4, 11, 18, 7])', '25'], ['contrast([6, 6])', '0']],
        D('Sayıları en yüksek bitten başlayarak trie’ye ekleyin; ararken her bitte zıt dalı seçmeye çalışın.', 'Insert the numbers from the highest bit down; when searching, prefer the opposite branch at every bit.'),
        'O(20·n)', 'O(20·n)', `
def contrast(cards):
    root = {}
    for x in cards:
        node = root
        for b in range(19, -1, -1):
            node = node.setdefault(x >> b & 1, {})
    best = 0
    for x in cards:
        node, value = root, 0
        for b in range(19, -1, -1):
            bit = x >> b & 1
            if 1 - bit in node:
                value += 1 << b
                node = node[1 - bit]
            else:
                node = node[bit]
        best = max(best, value)
    return best`),
    ] },

    { id: 'segment', ad: D('Segment Ağacı', 'Segment Tree'), sorular: [
      s(1, D('Aralık toplamı + güncelleme', 'Range sum + update'), D('Depo sayacı', 'Warehouse counter'),
        D('Raflardaki ürün sayıları veriliyor. ("set", i, x) i. rafı x yapar, ("sum", l, r) l’den r’ye (dahil) toplamı sorar. Soruların cevaplarını döndürün.',
          'You get the stock on each shelf. ("set", i, x) sets shelf i to x, and ("sum", l, r) asks for the total from l to r, both included. Return the answers.'),
        [["stock([4, 1, 6], [('sum', 0, 2), ('set', 1, 10), ('sum', 0, 2)])", '[11, 20]']],
        D('Yaprakları n’den başlayan bir dizide tutun; i düğümünün çocukları 2i ve 2i + 1’dir.', 'Store the leaves from index n in an array; the children of node i are 2i and 2i + 1.'),
        D('İşlem başına O(log n)', 'O(log n) per operation'), 'O(n)', `
def stock(shelves, ops):
    n = len(shelves)
    tree = [0] * n + shelves
    for i in range(n - 1, 0, -1):
        tree[i] = tree[2 * i] + tree[2 * i + 1]
    out = []
    for op, a, b in ops:
        if op == 'set':
            i = a + n
            tree[i] = b
            while i > 1:
                i //= 2
                tree[i] = tree[2 * i] + tree[2 * i + 1]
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
      s(2, D('Aralık en küçüğü', 'Range minimum'), D('En soğuk saat', 'The coldest hour'),
        D('Saatlik sıcaklıklar veriliyor. ("fix", i, x) bir ölçümü düzeltir, ("min", l, r) aralıktaki (dahil) en düşük sıcaklığı sorar. Soruların cevaplarını döndürün.',
          'You get hourly temperatures. ("fix", i, x) corrects a reading, and ("min", l, r) asks for the lowest temperature in the range, both ends included. Return the answers.'),
        [["coldest([7, 3, 9, 2], [('min', 0, 2), ('fix', 1, 8), ('min', 0, 2)])", '[3, 7]']],
        D('Toplam ağacından tek fark birleştirme işlemidir: min, etkisiz eleman olarak da sonsuz.', 'Only the combining step differs from a sum tree: use min, with infinity as the neutral value.'),
        D('İşlem başına O(log n)', 'O(log n) per operation'), 'O(n)', `
def coldest(temps, ops):
    n = len(temps)
    tree = [0] * (4 * n)
    def build(node, lo, hi):
        if lo == hi:
            tree[node] = temps[lo]
            return
        mid = (lo + hi) // 2
        build(2 * node, lo, mid)
        build(2 * node + 1, mid + 1, hi)
        tree[node] = min(tree[2 * node], tree[2 * node + 1])
    def fix(node, lo, hi, i, x):
        if lo == hi:
            tree[node] = x
            return
        mid = (lo + hi) // 2
        if i <= mid:
            fix(2 * node, lo, mid, i, x)
        else:
            fix(2 * node + 1, mid + 1, hi, i, x)
        tree[node] = min(tree[2 * node], tree[2 * node + 1])
    def ask(node, lo, hi, l, r):
        if r < lo or hi < l:
            return float('inf')
        if l <= lo and hi <= r:
            return tree[node]
        mid = (lo + hi) // 2
        return min(ask(2 * node, lo, mid, l, r),
                   ask(2 * node + 1, mid + 1, hi, l, r))
    build(1, 0, n - 1)
    out = []
    for op, a, b in ops:
        if op == 'fix':
            fix(1, 0, n - 1, a, b)
        else:
            out.append(ask(1, 0, n - 1, a, b))
    return out`),
      s(3, D('Tembel yayılım', 'Lazy propagation'), D('Toplu zam', 'Bulk price change'),
        D('Ürün fiyatları veriliyor. ("add", l, r, x) aralıktaki her fiyata x ekler, ("max", l, r, 0) aralıktaki en yüksek fiyatı sorar. Soruların cevaplarını döndürün.',
          'You get product prices. ("add", l, r, x) adds x to every price in the range, and ("max", l, r, 0) asks for the highest price in it. Return the answers.'),
        [["prices([10, 20, 15, 30], [('add', 0, 2, 5), ('max', 1, 2, 0), ('max', 0, 3, 0)])", '[25, 30]']],
        D('Tam kapsanan düğümde eklemeyi not edip durun; soruda yoldaki notları sonuca katın.', 'At a fully covered node, note the addition and stop; when asking, include the notes along the path.'),
        D('İşlem başına O(log n)', 'O(log n) per operation'), 'O(n)', `
def prices(start, ops):
    n = len(start)
    top, lazy = [0] * (4 * n), [0] * (4 * n)
    def pull(node):
        top[node] = max(top[2 * node], top[2 * node + 1]) + lazy[node]
    def build(node, lo, hi):
        if lo == hi:
            top[node] = start[lo]
            return
        mid = (lo + hi) // 2
        build(2 * node, lo, mid)
        build(2 * node + 1, mid + 1, hi)
        pull(node)
    def add(node, lo, hi, l, r, x):
        if r < lo or hi < l:
            return
        if l <= lo and hi <= r:
            top[node] += x
            lazy[node] += x
            return
        mid = (lo + hi) // 2
        add(2 * node, lo, mid, l, r, x)
        add(2 * node + 1, mid + 1, hi, l, r, x)
        pull(node)
    def ask(node, lo, hi, l, r):
        if r < lo or hi < l:
            return float('-inf')
        if l <= lo and hi <= r:
            return top[node]
        mid = (lo + hi) // 2
        return lazy[node] + max(ask(2 * node, lo, mid, l, r),
                                ask(2 * node + 1, mid + 1, hi, l, r))
    build(1, 0, n - 1)
    out = []
    for op, l, r, x in ops:
        if op == 'add':
            add(1, 0, n - 1, l, r, x)
        else:
            out.append(ask(1, 0, n - 1, l, r))
    return out`),
    ] },
  ];

  // Ek dosyalar (alistirmalar-1.js … -5.js) soruları bu iki yardımcıyla ekler
  window.Alistirma = {
    s,
    ekle(id, sorular) { window.ALISTIRMALAR.find((k) => k.id === id).sorular.push(...sorular); },
  };
})();
