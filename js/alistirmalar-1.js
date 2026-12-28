/* Ek alıştırmalar 1: matematik, özyineleme, bit, dizi, metin */
(function () {
  'use strict';
  const { D } = window;
  const { s, ekle } = window.Alistirma;

  ekle('matematik', [
    s(1, D('Asallık', 'Primality'), D('Tek sıra bando', 'Single-file band'),
      D('n kişilik bir bando, 1 × n dışında hiçbir tam dikdörtgen düzende dizilemiyorsa “inatçı”dır. n ≥ 2 için bandonun inatçı olup olmadığını bulun.',
        'A band of n people is “stubborn” if it cannot form any full rectangle other than 1 × n. For n ≥ 2, decide whether the band is stubborn.'),
      [['stubborn(7)', 'True'], ['stubborn(12)', 'False']],
      D('Bölenler çift gelir; biri mutlaka √n’den büyük değildir.', 'Divisors come in pairs, and one of each pair is at most √n.'), 'O(√n)', 'O(1)', `
def stubborn(n):
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True`),
    s(1, D('Bölen sayma', 'Counting divisors'), D('Eşit paketler', 'Equal packs'),
      D('n kurabiye, hiç artmayacak biçimde eşit paketlere konacak. Kaç farklı paket boyu seçilebilir?',
        'n cookies are to be put into equal packs with none left over. How many different pack sizes are possible?'),
      [['pack_sizes(12)', '6'], ['pack_sizes(9)', '3']],
      D('d bölense n / d de bölendir; ikisi eşitse bir kez sayın.', 'If d divides n, so does n / d; count them once when they are equal.'), 'O(√n)', 'O(1)', `
def pack_sizes(n):
    count, d = 0, 1
    while d * d <= n:
        if n % d == 0:
            count += 1 if d * d == n else 2
        d += 1
    return count`),
    s(2, D('Asal eleği', 'Prime sieve'), D('Komşu asallar', 'Neighbouring primes'),
      D('Farkı 2 olan ve ikisi de n’yi aşmayan kaç asal çifti vardır?', 'How many pairs of primes differ by 2 with neither exceeding n?'),
      [['twins(20)', '4'], ['twins(4)', '0']],
      D('Önce Eratosthenes eleğini kurun, sonra p ve p - 2’ye bakın.', 'Build the sieve of Eratosthenes first, then check p and p - 2.'), 'O(n log log n)', 'O(n)', `
def twins(n):
    prime = [False, False] + [True] * max(0, n - 1)
    p = 2
    while p * p <= n:
        if prime[p]:
            for m in range(p * p, n + 1, p):
                prime[m] = False
        p += 1
    return sum(prime[i] and prime[i - 2] for i in range(5, n + 1))`),
    s(2, D('Faktöriyelin çarpanları', 'Factors of a factorial'), D('Sıfırla biten sayı', 'Numbers ending in zeros'),
      D('n kitap bir rafa n! farklı biçimde dizilebilir. Bu sayının sonunda kaç sıfır olduğunu, n!’i hesaplamadan bulun.',
        'n books can be arranged on a shelf in n! ways. Find how many zeros this number ends in without computing n!.'),
      [['zeros(25)', '6'], ['zeros(4)', '0']],
      D('Her sıfır bir 5 çarpanı ister. 25’in iki, 125’in üç tane 5’i vardır.', 'Every zero needs a factor of 5; 25 holds two of them and 125 three.'), 'O(log n)', 'O(1)', `
def zeros(n):
    count = 0
    while n:
        n //= 5
        count += n
    return count`),
    s(2, D('Asal çarpanlara ayırma', 'Prime factorisation'), D('En büyük yapı taşı', 'The largest building block'),
      D('n ≥ 2 sayısının en büyük asal çarpanını bulun.', 'Find the largest prime factor of a number n ≥ 2.'),
      [['block(84)', '7'], ['block(13)', '13']],
      D('Küçük çarpanları bölerek tüketin; 1’den büyük bir şey kalırsa o asaldır.', 'Divide out small factors; whatever is left above 1 is prime.'), 'O(√n)', 'O(1)', `
def block(n):
    best, d = 1, 2
    while d * d <= n:
        while n % d == 0:
            best = d
            n //= d
        d += 1
    return n if n > 1 else best`),
    s(3, D('Modüler kombinasyon', 'Modular combinations'), D('Izgara şehir', 'Grid city'),
      D('Bir şehirde a blok doğuya, b blok kuzeye gidilecek. Kaç farklı en kısa yol vardır? Sonucu 1 000 000 007’ye göre kalan olarak verin.',
        'You must go a blocks east and b blocks north. How many shortest routes are there? Give the result modulo 1,000,000,007.'),
      [['routes(2, 3)', '10'], ['routes(0, 5)', '1']],
      D('Cevap C(a + b, a). Bölme yerine x^(M-2) ile çarpın (Fermat).', 'The answer is C(a + b, a). Instead of dividing, multiply by x^(M-2) (Fermat).'), 'O(a + b)', 'O(1)', `
def routes(a, b):
    M = 10**9 + 7
    top = bottom = 1
    for i in range(1, a + 1):
        top = top * (b + i) % M
        bottom = bottom * i % M
    return top * pow(bottom, M - 2, M) % M`),
    s(3, D('Taban dönüşümü', 'Base conversion'), D('Dördü olmayan asansör', 'The lift without fours'),
      D('Bir binada içinde 4 rakamı geçen kat numaraları atlanıyor: 1, 2, 3, 5, … 13, 15, … Gerçekte n. olan katın numarasını bulun.',
        'A building skips every floor number that contains the digit 4: 1, 2, 3, 5, … 13, 15, … Find the label of the floor that is really the n-th.'),
      [['label(4)', '5'], ['label(13)', '15']],
      D('Dokuz rakam kullanılıyor: n’yi 9 tabanında yazın, 4 ve üstü basamakları bir artırın.', 'Nine digits are in use: write n in base 9 and raise every digit of 4 or more by one.'), 'O(log n)', 'O(1)', `
def label(n):
    result, place = 0, 1
    while n:
        digit = n % 9
        result += (digit + (digit >= 4)) * place
        n //= 9
        place *= 10
    return result`),
  ]);

  ekle('ozyineleme', [
    s(1, D('Problemi küçültme', 'Shrinking the problem'), D('Yarıya bölünen kurdele', 'Halving a ribbon'),
      D('n cm’lik kurdele her kesimde yarıya iniyor (küsurat atılıyor). 1 cm kalana kadar kaç kesim yapılır? Döngü kullanmayın; n ≥ 1.',
        'A ribbon of n cm is cut in half each time, dropping any fraction. How many cuts until 1 cm is left? Do not use a loop; n ≥ 1.'),
      [['cuts(10)', '3'], ['cuts(1)', '0']],
      D('Taban durum n = 1. Diğerlerinde bir kesim yapıp kalanı fonksiyona bırakın.', 'The base case is n = 1. Otherwise make one cut and leave the rest to the function.'), 'O(log n)', 'O(log n)', `
def cuts(n):
    if n == 1:
        return 0
    return 1 + cuts(n // 2)`),
    s(1, D('Çağrıdan önce ve sonra', 'Before and after the call'), D('Dağa çıkış ve iniş', 'Down and back up'),
      D('n. kattan 1. kata inip geri çıkan bir asansörün geçtiği katları listeleyin. Yalnızca özyineleme kullanın.',
        'A lift goes from floor n down to floor 1 and back up. List the floors it passes, using recursion only.'),
      [['trip(3)', '[3, 2, 1, 2, 3]'], ['trip(1)', '[1]']],
      D('n, içteki çağrının sonucunun hem başına hem sonuna gelir.', 'n goes both before and after the result of the inner call.'), 'O(n²)', 'O(n)', `
def trip(n):
    if n == 1:
        return [1]
    return [n] + trip(n - 1) + [n]`),
    s(2, D('Hanoi kuleleri', 'Towers of Hanoi'), D('Tabak taşıma', 'Moving plates'),
      D('Büyükten küçüğe dizili n tabak A rafından C rafına taşınacak. Her seferinde tek tabak taşınır, büyük tabak küçüğün üstüne konmaz, B yardımcı raftır. En kısa hamle listesini yazın.',
        'n plates stacked from large to small must move from shelf A to shelf C. Move one plate at a time, never put a larger plate on a smaller one, and use B as a helper. Give the shortest list of moves.'),
      [['plates(2)', "['A>B', 'A>C', 'B>C']"], ['plates(1)', "['A>C']"]],
      D('Üstteki n - 1 tabağı B’ye alın, en büyüğü taşıyın, sonra n - 1 tabağı üstüne koyun.', 'Move the top n - 1 plates to B, move the largest, then bring the n - 1 plates onto it.'), 'O(2ⁿ)', 'O(2ⁿ)', `
def plates(n, a='A', b='B', c='C'):
    if n == 0:
        return []
    return plates(n - 1, a, c, b) + [a + '>' + c] + plates(n - 1, b, a, c)`),
    s(2, D('Kısıtlı dizi üretme', 'Generating constrained strings'), D('Işık şeridi', 'Light strip'),
      D('n lambalı şeritte yan yana iki lamba birlikte yanamaz. Tüm geçerli durumları 0 ve 1’lerle, sözlük sırasında listeleyin.',
        'On a strip of n lamps no two neighbours may be lit together. List every valid state as 0s and 1s in dictionary order.'),
      [['patterns(3)', "['000', '001', '010', '100', '101']"], ['patterns(1)', "['0', '1']"]],
      D('Her zaman 0 ekleyebilirsiniz; 1’i yalnızca son karakter 1 değilse ekleyin.', 'You can always add 0; add 1 only if the last character is not 1.'), D('O(n · sonuç)', 'O(n · output)'), 'O(n)', `
def patterns(n):
    out = []
    def go(text):
        if len(text) == n:
            out.append(text)
            return
        go(text + '0')
        if not text.endswith('1'):
            go(text + '1')
    go('')
    return out`),
    s(2, D('Durum ayrımı', 'Case analysis'), D('Yurt odaları', 'Dorm rooms'),
      D('n öğrenci tek ya da çift kişilik odalara yerleşecek. Oda numaraları önemsizse kaç farklı yerleşim vardır?',
        'n students will stay in single or double rooms. If room numbers do not matter, how many arrangements are there?'),
      [['rooms(4)', '10'], ['rooms(1)', '1']],
      D('Son öğrenci ya yalnız kalır ya da n - 1 kişiden biriyle eşleşir.', 'The last student either stays alone or pairs with one of the other n - 1.'), 'O(n)', 'O(n)', `
from functools import lru_cache

@lru_cache(None)
def rooms(n):
    if n <= 1:
        return 1
    return rooms(n - 1) + (n - 1) * rooms(n - 2)`),
    s(3, D('Catalan yapısı', 'Catalan structure'), D('Kesişmeyen ipler', 'Ropes that never cross'),
      D('Çember olmuş n kişi (n çift) ikişerli eşleşip aralarına ip geriyor. İplerin hiç kesişmediği kaç eşleşme vardır?',
        'n people (n is even) stand in a circle, pair up and stretch a rope between each pair. In how many pairings do no ropes cross?'),
      [['ropes(6)', '5'], ['ropes(2)', '1']],
      D('Birinci kişinin ipi çemberi, birbirinden bağımsız iki çift boyutlu gruba böler.', 'The first person’s rope splits the circle into two independent groups of even size.'), 'O(n²)', 'O(n)', `
from functools import lru_cache

@lru_cache(None)
def ropes(n):
    if n == 0:
        return 1
    return sum(ropes(k) * ropes(n - 2 - k) for k in range(0, n, 2))`),
    s(3, D('Özyinelemeli çözümleme', 'Recursive parsing'), D('Tam parantezli hesap', 'Fully bracketed sums'),
      D('İfade ya bir doğal sayıdır ya da iki ifade ve bir işaretle (+, - veya *) “(x+y)” biçimindedir. eval kullanmadan değerini bulun.',
        'An expression is either a natural number or has the form “(x+y)”, with two expressions and one of the signs +, - or *. Find its value without using eval.'),
      [["calc('(3+(2*5))')", '13'], ["calc('42')", '42']],
      D('Bir ifadeyi okuyup konumu ilerleten tek bir fonksiyon yazın; parantez görünce kendini iki kez çağırsın.', 'Write one function that reads an expression and advances the position; on a bracket it calls itself twice.'), 'O(n)', 'O(n)', `
def calc(text):
    pos = 0
    def read():
        nonlocal pos
        if text[pos] == '(':
            pos += 1
            x = read()
            sign = text[pos]
            pos += 1
            y = read()
            pos += 1
            return x + y if sign == '+' else x - y if sign == '-' else x * y
        start = pos
        while pos < len(text) and text[pos].isdigit():
            pos += 1
        return int(text[start:pos])
    return read()`),
  ]);

  ekle('bit', [
    s(1, D('İkinin kuvveti', 'Power of two'), D('Baysız turnuva', 'A tournament without byes'),
      D('Elemeli turnuvada hiç kimsenin tur atlamaması için oyuncu sayısı 2’nin kuvveti olmalı. n ≥ 1 oyuncu buna uygun mu? Döngü kullanmayın.',
        'In a knockout tournament nobody skips a round only if the number of players is a power of 2. Does n ≥ 1 qualify? Do not use a loop.'),
      [['fair(16)', 'True'], ['fair(12)', 'False']],
      D('2’nin kuvvetinde tek bir 1 biti vardır.', 'A power of two has exactly one 1 bit.'), 'O(1)', 'O(1)', `
def fair(n):
    return n & (n - 1) == 0`),
    s(1, D('Bit farkı', 'Bit difference'), D('Anahtar paneli', 'Switch panel'),
      D('İki panelin anahtarları a ve b sayılarının bitleridir. Birinci paneli ikinciye benzetmek için kaç anahtar çevrilmeli?',
        'The switches of two panels are the bits of a and b. How many switches must be flipped to make the first panel match the second?'),
      [['flips(10, 7)', '3'], ['flips(4, 4)', '0']],
      D('XOR, farklı olan bitlerde 1 verir.', 'XOR gives 1 exactly where the bits differ.'), 'O(log n)', 'O(1)', `
def flips(a, b):
    diff, count = a ^ b, 0
    while diff:
        count += diff & 1
        diff >>= 1
    return count`),
    s(2, D('XOR ile ayırma', 'Splitting with XOR'), D('İki yalnız çorap', 'Two lonely socks'),
      D('Çorap numaralarının hepsi ikişer kez geçiyor; yalnızca iki farklı numara birer kez geçiyor. Bu ikisini küçükten büyüğe, sabit ek bellekle bulun.',
        'Every sock number appears twice, except for two different numbers that appear once. Find those two, smaller first, with constant extra space.'),
      [['lonely([4, 9, 4, 7, 9, 2])', '[2, 7]'], ['lonely([1, 3])', '[1, 3]']],
      D('Tümünün XOR’undaki bir 1 biti iki sayıyı ayırır; diziyi o bite göre iki gruba bölün.', 'A 1 bit in the XOR of everything separates the two; split the list by that bit.'), 'O(n)', 'O(1)', `
def lonely(socks):
    both = 0
    for x in socks:
        both ^= x
    bit = both & -both
    a = 0
    for x in socks:
        if x & bit:
            a ^= x
    return sorted([a, a ^ both])`),
    s(2, D('Gray kodu', 'Gray code'), D('Tek adımlı kadran', 'One-switch dial'),
      D('0’dan 2ⁿ - 1’e kadar tüm sayıları, art arda gelen ikisi yalnızca bir bitte farklı olacak biçimde dizin. Yansıtmalı Gray sırasını döndürün.',
        'Arrange all numbers from 0 to 2ⁿ - 1 so that neighbours differ in exactly one bit. Return the reflected Gray order.'),
      [['dial(2)', '[0, 1, 3, 2]'], ['dial(3)', '[0, 1, 3, 2, 6, 7, 5, 4]']],
      D('i. eleman i XOR (i >> 1)’dir.', 'Element i is i XOR (i >> 1).'), 'O(2ⁿ)', 'O(2ⁿ)', `
def dial(n):
    return [i ^ (i >> 1) for i in range(1 << n)]`),
    s(2, D('Her bitin katkısı', 'Contribution per bit'), D('Sınıfın farklılığı', 'How different is the class'),
      D('Her öğrencinin evet/hayır yanıtları bir sayının bitlerinde saklı (30 bitten kısa). Tüm öğrenci çiftleri için farklı yanıt sayılarının toplamını bulun.',
        'Each student’s yes/no answers are stored as the bits of a number below 2³⁰. Find the total number of differing answers over all pairs of students.'),
      [['total_diff([1, 2, 3])', '4'], ['total_diff([5])', '0']],
      D('Bir bitte k tane 1 ve n - k tane 0 varsa katkısı k · (n - k) olur.', 'A bit with k ones and n - k zeros contributes k · (n - k).'), 'O(30·n)', 'O(1)', `
def total_diff(answers):
    total = 0
    for b in range(30):
        ones = sum(x >> b & 1 for x in answers)
        total += ones * (len(answers) - ones)
    return total`),
    s(3, D('Bit bit açgözlü kurma', 'Building bit by bit'), D('Ortak yetkiler', 'Shared permissions'),
      D('Kullanıcı yetkileri 30 bitten kısa maskelerdir; büyük bitler daha önemlidir. İki farklı kullanıcının ortak yetkilerinden (AND) oluşabilecek en büyük değeri bulun. En az iki kullanıcı vardır.',
        'User permissions are masks below 2³⁰, and higher bits matter more. Find the largest value that the shared permissions (AND) of two different users can have. There are at least two users.'),
      [['shared([12, 8, 14, 7])', '12'], ['shared([1, 2])', '0']],
      D('En yüksek bitten başlayın; o biti eklenmiş hedefi en az iki kişi kapsıyorsa biti tutun.', 'Start at the highest bit and keep it if at least two users cover the target with that bit added.'), 'O(30·n)', 'O(1)', `
def shared(masks):
    best = 0
    for b in range(29, -1, -1):
        goal = best | (1 << b)
        if sum(m & goal == goal for m in masks) >= 2:
            best = goal
    return best`),
    s(3, D('Aralıkta bit sayma', 'Counting bits over a range'), D('Led sayacı', 'LED counter'),
      D('İkili bir sayaç 1’den n’ye kadar tüm sayıları gösteriyor. Toplam kaç led yanmış olur? n çok büyük olabilir.',
        'A binary counter shows every number from 1 to n. How many LEDs light up in total? n can be very large.'),
      [['leds(5)', '7'], ['leds(1)', '1']],
      D('b. bit, 2ᵇ⁺¹ uzunluklu her turda 2ᵇ kez yanar. Tam turları ve artanı ayrı sayın.', 'Bit b is lit 2ᵇ times in every cycle of length 2ᵇ⁺¹. Count full cycles and the remainder separately.'), 'O(log n)', 'O(1)', `
def leds(n):
    total, half = 0, 1
    while half <= n:
        cycles, rest = divmod(n + 1, 2 * half)
        total += cycles * half + max(0, rest - half)
        half *= 2
    return total`),
  ]);

  ekle('dizi', [
    s(1, D('Sağdan tarama', 'Scanning from the right'), D('Deniz manzarası', 'Sea view'),
      D('Evler yan yana, deniz sağda. Sağındaki tüm evlerden yüksek olan evler denizi görür. Denizi gören evlerin yüksekliklerini soldan sağa listeleyin.',
        'Houses stand in a row with the sea on the right. A house sees the sea if it is taller than every house to its right. List the heights of those houses from left to right.'),
      [['view([5, 3, 4, 1])', '[5, 4, 1]'], ['view([2, 2])', '[2]']],
      D('Sağdan sola gidip o ana kadarki en büyüğü tutun.', 'Go from right to left and keep the maximum so far.'), 'O(n)', 'O(n)', `
def view(houses):
    out, tallest = [], 0
    for h in reversed(houses):
        if h > tallest:
            out.append(h)
            tallest = h
    return out[::-1]`),
    s(1, D('Yerinde sıkıştırma', 'In-place compaction'), D('Boş kutular sona', 'Empty boxes last'),
      D('0’lar boş kutulardır. Dolu kutuların sırasını bozmadan boşları sona taşıyın; ek liste kullanmayın.',
        '0 marks an empty box. Move the empty ones to the end without changing the order of the others and without an extra list.'),
      [['tidy([0, 3, 0, 5, 1])', '[3, 5, 1, 0, 0]'], ['tidy([0])', '[0]']],
      D('Sıradaki dolu kutunun yazılacağı yeri ayrı bir işaretçiyle izleyin.', 'Track where the next full box should go with a separate pointer.'), 'O(n)', 'O(1)', `
def tidy(boxes):
    place = 0
    for i in range(len(boxes)):
        if boxes[i] != 0:
            boxes[place], boxes[i] = boxes[i], boxes[place]
            place += 1
    return boxes`),
    s(2, D('Sonraki permütasyon', 'Next permutation'), D('Sıradaki şifre', 'The next code'),
      D('Aynı rakamlarla yazılabilecek şifreler küçükten büyüğe deneniyor. Verilen şifreden hemen sonrakini bulun; son şifreyse ilkine dönün.',
        'Codes made of the same digits are tried in increasing order. Find the one right after the given code; after the last, go back to the first.'),
      [['next_code([1, 3, 2])', '[2, 1, 3]'], ['next_code([3, 2, 1])', '[1, 2, 3]']],
      D('Sağdan ilk artan yeri bulun, sağındaki en küçük büyükle değiştirin, kuyruğu ters çevirin.', 'Find the first rise from the right, swap with the smallest larger digit after it, and reverse the tail.'), 'O(n)', 'O(1)', `
def next_code(a):
    i = len(a) - 2
    while i >= 0 and a[i] >= a[i + 1]:
        i -= 1
    if i >= 0:
        j = len(a) - 1
        while a[j] <= a[i]:
            j -= 1
        a[i], a[j] = a[j], a[i]
    l, r = i + 1, len(a) - 1
    while l < r:
        a[l], a[r] = a[r], a[l]
        l, r = l + 1, r - 1
    return a`),
    s(2, D('Farkları toplama', 'Summing differences'), D('Altın bozdurma', 'Trading gold'),
      D('Günlük gram fiyatları biliniyor. Elde en fazla 1 gram tutarak istediğiniz kadar alıp satabilirsiniz. En yüksek kâr nedir?',
        'The daily price of a gram of gold is known. You may buy and sell as often as you like but hold at most one gram. What is the highest profit?'),
      [['profit([3, 5, 2, 6])', '6'], ['profit([5, 4])', '0']],
      D('Uzun bir yükseliş, günlük artışların toplamına eşittir.', 'A long rise equals the sum of its daily increases.'), 'O(n)', 'O(1)', `
def profit(prices):
    return sum(max(0, prices[i] - prices[i - 1])
               for i in range(1, len(prices)))`),
    s(2, D('Önek ve sonek çarpımı', 'Prefix and suffix products'), D('Kendisi hariç', 'Everyone but me'),
      D('Her konum için, o konum dışındaki tüm sayıların çarpımını bulun. Bölme işlemi kullanmayın.',
        'For each position find the product of all the numbers except the one at that position. Do not use division.'),
      [['others([2, 3, 4])', '[12, 8, 6]'], ['others([5, 0])', '[0, 5]']],
      D('Soldakilerin çarpımını bir geçişte, sağdakilerinkini ters geçişte uygulayın.', 'Apply the product of the left side in one pass and the right side in a reverse pass.'), 'O(n)', D('O(1) (sonuç hariç)', 'O(1) besides the output'), `
def others(a):
    out, left = [], 1
    for x in a:
        out.append(left)
        left *= x
    right = 1
    for i in range(len(a) - 1, -1, -1):
        out[i] *= right
        right *= a[i]
    return out`),
    s(3, D('Diziyi tablo gibi kullanma', 'Array as its own table'), D('Boştaki numara', 'The free number'),
      D('Dolap numaraları karışık veriliyor; eksi ve sıfır değerler hatalı kayıtlardır. Kullanılmayan en küçük pozitif numarayı sabit ek bellekle bulun.',
        'Locker numbers come in random order, and zero or negative values are faulty records. Find the smallest unused positive number with constant extra space.'),
      [['free_number([3, 1, 4, -2])', '2'], ['free_number([1, 2])', '3']],
      D('x değerini x - 1 indeksine yerleştirin; sonra yanlış olan ilk yere bakın.', 'Put value x at index x - 1, then look for the first wrong spot.'), 'O(n)', 'O(1)', `
def free_number(a):
    n = len(a)
    for i in range(n):
        while 1 <= a[i] <= n and a[a[i] - 1] != a[i]:
            j = a[i] - 1
            a[i], a[j] = a[j], a[i]
    for i in range(n):
        if a[i] != i + 1:
            return i + 1
    return n + 1`),
    s(3, D('Boyer–Moore oylaması', 'Boyer–Moore voting'), D('Üçte bir barajı', 'The one-third threshold'),
      D('Oyların üçte birinden fazlasını alan adayları alfabetik döndürün. Aday sayısı kadar sayaç tutmayın; sabit ek bellek kullanın.',
        'Return, in alphabetical order, the candidates with more than one third of the votes. Do not keep a counter per candidate; use constant extra space.'),
      [["passed(['a', 'b', 'a', 'c', 'b', 'a', 'b'])", "['a', 'b']"], ["passed(['a', 'b', 'c'])", '[]']],
      D('En fazla iki aday barajı geçebilir. İki aday ve iki sayaç tutun; üçüncü bir oy ikisini de azaltsın.', 'At most two can pass. Keep two candidates with counters, and let a third vote reduce both.'), 'O(n)', 'O(1)', `
def passed(votes):
    x = y = None
    cx = cy = 0
    for v in votes:
        if v == x:
            cx += 1
        elif v == y:
            cy += 1
        elif cx == 0:
            x, cx = v, 1
        elif cy == 0:
            y, cy = v, 1
        else:
            cx, cy = cx - 1, cy - 1
    return sorted(c for c in {x, y} - {None} if votes.count(c) * 3 > len(votes))`),
  ]);

  ekle('metin', [
    s(1, D('Harf sayma', 'Counting letters'), D('Harf karoları', 'Letter tiles'),
      D('Elinizdeki harf karolarıyla istenen sözcük yazılabilir mi? Her karo bir kez kullanılır.',
        'Can the word be written with the letter tiles you have? Each tile can be used once.'),
      [["can_write('elma', 'amelks')", 'True'], ["can_write('baba', 'abc')", 'False']],
      D('Karoları sayın, sözcüğün her harfinde birer eksiltin.', 'Count the tiles and take one away for each letter of the word.'), 'O(n + m)', D('O(harf çeşidi)', 'O(distinct letters)'), `
def can_write(word, tiles):
    left = {}
    for c in tiles:
        left[c] = left.get(c, 0) + 1
    for c in word:
        if left.get(c, 0) == 0:
            return False
        left[c] -= 1
    return True`),
    s(1, D('Karakter kaydırma', 'Shifting characters'), D('Çember alfabe', 'Circular alphabet'),
      D('a–z harflerinden oluşan metinde her harfi alfabede k ilerletin; z’den sonra a gelir, diğer karakterler değişmez.',
        'Move every letter a–z in the text k places forward in the alphabet; a follows z, and other characters stay unchanged.'),
      [["encode('abz', 2)", "'cdb'"], ["encode('a b', 1)", "'b c'"]],
      D('Harfi 0–25 arasına çevirip 26’ya göre kalan alın.', 'Map the letter to 0–25 and work modulo 26.'), 'O(n)', 'O(n)', `
def encode(text, k):
    out = []
    for c in text:
        if 'a' <= c <= 'z':
            c = chr((ord(c) - ord('a') + k) % 26 + ord('a'))
        out.append(c)
    return ''.join(out)`),
    s(2, D('Metin çözümleme', 'Parsing text'), D('Fiyat etiketi', 'Price tag'),
      D('Türkçe yazılmış bir fiyatı kuruşa çevirin: nokta binlikleri, virgül iki basamaklı kuruşu ayırır; kuruş kısmı olmayabilir.',
        'Turn a Turkish price into kuruş: dots separate thousands and a comma separates the two-digit kuruş part, which may be missing.'),
      [["kurus('1.250,75')", '125075'], ["kurus('40')", '4000']],
      D('Rakamları sırayla değere katın: değer = değer · 10 + rakam.', 'Fold the digits into the value: value = value · 10 + digit.'), 'O(n)', 'O(1)', `
def kurus(tag):
    value, has_comma = 0, False
    for c in tag:
        if c == ',':
            has_comma = True
        elif c != '.':
            value = value * 10 + ord(c) - ord('0')
    return value if has_comma else value * 100`),
    s(2, D('Elde ile toplama', 'Adding with carry'), D('Dev toplam', 'A giant sum'),
      D('Metin olarak verilen iki doğal sayıyı, tamamını int’e çevirmeden toplayın.',
        'Add two natural numbers given as text, without converting them whole to int.'),
      [["add('958', '67')", "'1025'"], ["add('0', '0')", "'0'"]],
      D('Sondan başlayın, eldeyi bir sonraki basamağa taşıyın.', 'Start from the end and carry over to the next digit.'), 'O(n + m)', 'O(n + m)', `
def add(a, b):
    i, j, carry, out = len(a) - 1, len(b) - 1, 0, []
    while i >= 0 or j >= 0 or carry:
        if i >= 0:
            carry += int(a[i])
        if j >= 0:
            carry += int(b[j])
        out.append(str(carry % 10))
        carry //= 10
        i, j = i - 1, j - 1
    return ''.join(reversed(out))`),
    s(2, D('Ortak önek', 'Common prefix'), D('Ortak klasör yolu', 'Shared folder path'),
      D('Dosya yollarının hepsinin paylaştığı en uzun başlangıç metnini bulun. En az bir yol vardır.',
        'Find the longest starting text shared by all file paths. There is at least one path.'),
      [["common(['ders/graf/bfs', 'ders/graf/dfs'])", "'ders/graf/'"], ["common(['a', 'b'])", "''"]],
      D('En kısa yolun harflerini diğerlerininkiyle karşılaştırın; ilk farkta durun.', 'Compare the letters of the shortest path with the others and stop at the first difference.'), D('O(toplam harf)', 'O(total letters)'), 'O(1)', `
def common(paths):
    shortest = min(paths, key=len)
    for i, c in enumerate(shortest):
        if any(p[i] != c for p in paths):
            return shortest[:i]
    return shortest`),
    s(3, D('Merkezden genişleme', 'Expanding around the centre'), D('En uzun ayna', 'The longest mirror'),
      D('Metnin, tersten de aynı okunan en uzun ardışık parçasını bulun; eşitlikte ilkini döndürün.',
        'Find the longest consecutive part of the text that reads the same backwards; on a tie return the first.'),
      [["mirror('kabakule')", "'kabak'"], ["mirror('abba')", "'abba'"]],
      D('Her harf ve her harf arası bir merkez olabilir; iki yana doğru genişleyin.', 'Every letter and every gap can be a centre; expand to both sides.'), 'O(n²)', 'O(1)', `
def mirror(text):
    best = ''
    for centre in range(len(text)):
        for l, r in ((centre, centre), (centre, centre + 1)):
            while l >= 0 and r < len(text) and text[l] == text[r]:
                l, r = l - 1, r + 1
            if r - l - 1 > len(best):
                best = text[l + 1:r]
    return best`),
    s(3, D('KMP araması', 'KMP search'), D('Motif arama', 'Finding a motif'),
      D('Bir ezgide verilen motifin başladığı tüm konumları doğrusal sürede bulun; eşleşmeler üst üste binebilir. Motif boş değildir.',
        'Find every position where a motif starts in a melody, in linear time; matches may overlap. The motif is not empty.'),
      [["find('ababa', 'aba')", '[0, 2]'], ["find('abc', 'd')", '[]']],
      D('Motifin önek tablosu, uyuşmazlıkta melodide geri gitmeden nereden devam edeceğinizi söyler.', 'The prefix table of the motif tells you where to resume after a mismatch without going back in the melody.'), 'O(n + m)', 'O(m)', `
def find(melody, motif):
    fail, k = [0] * len(motif), 0
    for i in range(1, len(motif)):
        while k and motif[i] != motif[k]:
            k = fail[k - 1]
        k += motif[i] == motif[k]
        fail[i] = k
    out, k = [], 0
    for i, c in enumerate(melody):
        while k and (k == len(motif) or c != motif[k]):
            k = fail[k - 1]
        k += c == motif[k]
        if k == len(motif):
            out.append(i - k + 1)
            k = fail[k - 1]
    return out`),
  ]);
})();
