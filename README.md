# Veri Yapıları ve Algoritmalar

Veri yapıları ve algoritmaları (data structures & algorithms) adım adım görselleştiren Türkçe / İngilizce bir site.
Kurulum gerekmez: `index.html` dosyasını tarayıcıda açmanız yeterli.

**Canlı site:** https://oktayakkurt.github.io/algoritma-gorsellestirme/

## Klasör yapısı

```
index.html                  Ana sayfa (konu kartları)
css/style.css               Tüm stiller (renkler en üstteki :root içinde)
js/motor.js                 Görselleştirme motoru: Kaydedici, Oynatici, hazır çizimler, yardımcılar
js/konular.js               Ana sayfadaki kartların listesi
js/alistirmalar*.js         Alıştırma soruları (25 konu × 10 soru, ipucu ve Python çözümü)
js/algoritmalar/*.js        Algoritmaların kendisi (arayüzden bağımsız)
js/sayfalar/*.js            Her sayfanın arayüz bağlantıları (düğmeler, girdi, çizim)
gorsellestirmeler/*.html    Görselleştirme sayfaları
```

| Sayfa | Algoritmalar |
|---|---|
| Sıralama (Sorting) | Kabarcık (Bubble), Seçmeli (Selection), Eklemeli (Insertion), Birleştirmeli (Merge), Hızlı (Quick) |
| Arama (Searching) | Doğrusal (Linear), İkili (Binary) |
| Liste | Bağlı Liste (Linked List), Yığın (Stack), Kuyruk (Queue) |
| İkili Arama Ağacı (BST) | Ekleme, arama, silme, in-order / pre-order / post-order |
| Graf (Graph) | BFS, DFS, Dijkstra |
| Alıştırmalar (Exercises) | 25 konuda 10’ar özgün soru (3 kolay, 4 orta, 3 zor) |
| Şablon (Template) | En büyük elemanı bulma – kendi kodunuz için örnek |

## Nasıl çalışır?

Algoritma normal şekilde çalışır ve ekranda göstermek istediğiniz her anda bir **adım** (step) kaydeder:

```js
const k = new Motor.Kaydedici();
k.kaydet(durum, satirNo, 'Türkçe açıklama');
```

- `durum` – çizim için gereken her şey (ör. `{ dizi, renk }`). Her kayıtta kopyalanır.
- `satirNo` – sözde kodda (pseudocode) vurgulanacak satır (0'dan başlar, `-1` = yok).
- `aciklama` – "Şu an" kutusunda görünen metin.

`Motor.Oynatici` bu adımları oynatır; oynat/duraklat, ileri/geri, hız ve klavye kısayolları hazırdır.

## Kendi algoritmanızı eklemek (4 adım)

1. **Algoritma:** `js/algoritmalar/ornek.js`'i kopyalayın (ör. `benim.js`). `calistir()` içine kendi kodunuzu
   yazın ve önemli yerlerde `kay(satır, açıklama, renkler)` çağırın. Sonunda `k.adimlar` döndürün.
2. **Sayfa:** `gorsellestirmeler/sablon.html`'i kopyalayın (ör. `benim.html`) ve alttaki `<script>`
   satırlarını kendi dosyalarınıza çevirin.
3. **Bağlantı:** `js/sayfalar/sablon.js`'i kopyalayın; `const algo = ...` satırını kendi algoritmanıza yönlendirin.
4. **Ana sayfa:** `js/konular.js`'teki `KONULAR` listesine bir nesne ekleyin (`sayfa` alanı dosyanızı göstersin).

### Hazır çizimler

| Fonksiyon | Beklediği durum | Kullanım |
|---|---|---|
| `Motor.ciz.cubuklar(el, durum)` | `{ dizi, renk?, sirali?, aralik? }` | Sıralama gibi dizi işlemleri |
| `Motor.ciz.kutular(el, durum)` | `{ dizi, renk?, etiket?, aralik? }` | Arama, indeksli dizi |

`renk` bir nesnedir: `{ indeks: 'sinif' }`. Sınıflar: `karsilastir`, `degistir`, `sirali`, `kismi`, `pivot`, `aktif`
(kutularda ayrıca `bulundu`, `silinecek`, `yeni`). `aralik: [sol, sag]` verilirse aralık dışı soluk çizilir.

Ağaç veya graf gibi farklı bir görünüm gerekiyorsa kendi çizim fonksiyonunuzu yazın;
örnek olarak `js/sayfalar/bst.js` ve `js/sayfalar/graf.js` içindeki `ciz()` fonksiyonlarına bakın.

### Yardımcılar (`Motor.yardim`)

- `sayiListesi(metin, {min, max, enAz, enFazla})` – "5, 3 8" → `[5, 3, 8]`, hatalıysa Türkçe mesajlı `Error`
- `sayi(metin, {min, max})`, `rastgele(min, max)`, `rastgeleDizi(n, min, max)`, `rastgeleFarkli(n, min, max)`
- `mesaj(el, metin, 'hata' | 'bilgi')`, `karmasiklikTablosu({ enIyi, ortalama, enKotu, bellek })`

## Alıştırma eklemek

`js/alistirmalar-1.js` … `-5.js` dosyalarında ilgili `ekle('konu', [...])` listesinin sonuna bir `s(...)` satırı ekleyin;
alanların sırası `js/alistirmalar.js` dosyasının başında yazar.
Belirli bir konu `gorsellestirmeler/alistirma.html#graf` biçiminde doğrudan açılabilir.

## İki dil (Türkçe / English)

Üst bardaki **English / Türkçe** bağlantısı dili değiştirir; seçim hatırlanır. Adrese `?lang=en` ya da `?lang=tr` eklenerek
belirli bir dil doğrudan açılabilir. Dil altyapısı `js/dil.js` dosyasındadır (her sayfada `motor.js`'ten önce yüklenir).

- **JavaScript'te:** `D('Türkçe metin', 'English text')`. Algoritma dosyalarında `const { D } = window.Motor;` ile alınır.
  İngilizce vermezseniz Türkçe metin kullanılır.
- **HTML'de:** `<h2 data-en="Input">Girdi</h2>`. Ayrıca `data-en-placeholder`, `data-en-aria` ve `data-en-href` desteklenir.
  İçinde giriş kutusu olan etiketlerde yalnızca yazıyı `<span data-en="...">` içine alın.

## İpucu

Sayfalara URL ile algoritma seçtirebilirsiniz: `gorsellestirmeler/siralama.html?algo=hizli`,
`graf.html?algo=dijkstra`, `liste.html?mod=yigin`.
