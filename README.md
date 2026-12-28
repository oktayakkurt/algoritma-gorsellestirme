# Veri Yapıları ve Algoritmalar

**[Türkçe başla](https://oktayakkurt.github.io/algoritma-gorsellestirme/?lang=tr) · [Explore in English](https://oktayakkurt.github.io/algoritma-gorsellestirme/?lang=en) · [Alıştırmaları aç](https://oktayakkurt.github.io/algoritma-gorsellestirme/gorsellestirmeler/alistirma.html)**

Bir diziyi sıralarken hangi iki eleman karşılaştırılıyor? BFS ile DFS aynı grafı hangi sırayla dolaşıyor? Algoritmayı istediğiniz adımda durdurun, görseldeki değişimi inceleyin ve o anda çalışan sözde kod satırını takip edin.

> **English** · Explore data structures and algorithms step by step. Pause, rewind and follow the highlighted pseudocode. Practice with 250 exercises, each with a hint and a Python solution.

## İlk deneme

[Hızlı sıralamayı açın](https://oktayakkurt.github.io/algoritma-gorsellestirme/gorsellestirmeler/siralama.html?algo=hizli) ve girdi olarak `5, 3, 8, 1, 4` yazın. Pivot seçildiğinde durun. Hangi elemanların pivotun solunda kalacağını tahmin edin, ardından **→** tuşuyla adım adım ilerleyerek tahmininizi kontrol edin.

| Tuş | İşlev |
| --- | --- |
| **Boşluk** | Oynat veya duraklat |
| **←** / **→** | Önceki veya sonraki adıma geç |
| **Home** / **End** | İlk veya son adıma git |

Oynatma hızını sayfadaki kontrollerden ayarlayabilirsiniz. Üst menüden seçtiğiniz dil sonraki ziyaretiniz için hatırlanır.

## Konular

| Konu | Neleri inceleyebilirsiniz? |
| --- | --- |
| [Sıralama](https://oktayakkurt.github.io/algoritma-gorsellestirme/gorsellestirmeler/siralama.html) | Kabarcık (Bubble), Seçmeli (Selection), Eklemeli (Insertion), Birleştirmeli (Merge) ve Hızlı (Quick) sıralama |
| [Arama](https://oktayakkurt.github.io/algoritma-gorsellestirme/gorsellestirmeler/arama.html) | Doğrusal arama (Linear Search) ve ikili arama (Binary Search) |
| [Liste, yığın ve kuyruk](https://oktayakkurt.github.io/algoritma-gorsellestirme/gorsellestirmeler/liste.html) | Bağlı liste (Linked List), [yığın (Stack)](https://oktayakkurt.github.io/algoritma-gorsellestirme/gorsellestirmeler/liste.html?mod=yigin) ve kuyruk (Queue) |
| [İkili arama ağacı (BST)](https://oktayakkurt.github.io/algoritma-gorsellestirme/gorsellestirmeler/bst.html) | Ekleme, arama, silme ve üç dolaşım sırası (in-order, pre-order, post-order) |
| [Graf](https://oktayakkurt.github.io/algoritma-gorsellestirme/gorsellestirmeler/graf.html) | Genişlik öncelikli arama (BFS), derinlik öncelikli arama (DFS) ve [Dijkstra ile en kısa yol](https://oktayakkurt.github.io/algoritma-gorsellestirme/gorsellestirmeler/graf.html?algo=dijkstra) |
| [Kendi algoritmanız](https://oktayakkurt.github.io/algoritma-gorsellestirme/gorsellestirmeler/sablon.html) | Dizideki en büyük elemanı bulan örnek üzerinden yeni bir görselleştirme oluşturma |

## Alıştırmalar

**25 konu, 250 soru.** Her konuda 3 kolay, 4 orta ve 3 zor soru bulunur. Önce kendi çözümünüzü deneyin. Takıldığınızda ipucunu açın, ardından yaklaşımınızı Python çözümüyle karşılaştırın.

[Tüm alıştırmalar](https://oktayakkurt.github.io/algoritma-gorsellestirme/gorsellestirmeler/alistirma.html) · [Doğrudan graf sorularına geç](https://oktayakkurt.github.io/algoritma-gorsellestirme/gorsellestirmeler/alistirma.html#graf)

## Bilgisayarınızda çalıştırma

Kurulum veya derleme gerekmez. GitHub'da **Code → Download ZIP** seçeneğiyle projeyi indirin, arşivi çıkartın ve ana klasördeki `index.html` dosyasını tarayıcıda açın.

Git kullanıyorsanız depoyu şu komutla klonlayabilirsiniz.

```bash
git clone https://github.com/oktayakkurt/algoritma-gorsellestirme.git
```

## Geliştirici rehberi

Algoritma çalışırken `Motor.Kaydedici` her adımın bir kopyasını saklar. `Motor.Oynatici` bu kayıtları sırayla gösterir. Böylece kullanıcı bir önceki adıma döndüğünde algoritmanın yeniden çalışması gerekmez.

```js
const { D } = window.Motor;
const k = new Motor.Kaydedici();
const dizi = [5, 3, 8];

k.kaydet(
  { dizi, renk: { 0: 'karsilastir', 1: 'karsilastir' } },
  0,
  D('5 ile 3 karşılaştırılıyor.', 'Comparing 5 and 3.')
);
```

Bu kayıt ilk iki elemanı vurgular. İkinci argüman, sözde kodda vurgulanacak satırın indeksidir. İlk satır için `0`, vurguyu kaldırmak için `-1` kullanın. Son argüman **Şu an** kutusunda gösterilir.

### Yeni bir algoritma ekleme

1. [Algoritma örneğini](js/algoritmalar/ornek.js) aynı klasöre `benim.js` adıyla kopyalayın. `calistir()` içinde her önemli işlemde `kay(satır, açıklama, renkler)` çağırın ve sonunda `k.adimlar` döndürün.
2. [HTML şablonunu](gorsellestirmeler/sablon.html) aynı klasöre `benim.html` adıyla kopyalayın. Sayfanın sonundaki algoritma ve arayüz betiklerinin yollarını güncelleyin.
3. [Arayüz örneğini](js/sayfalar/sablon.js) aynı klasöre `benim.js` adıyla kopyalayın. `const algo = ...` satırında yeni algoritmanızı seçin.
4. [Konu listesine](js/konular.js) yeni bir kart ekleyin. `KONULAR` dizisindeki diğer kartları örnek alarak `sayfa` alanını yeni HTML dosyanıza yönlendirin.

<details>
<summary><strong>Dosya ve klasörler</strong></summary>

| Yol | İçerik |
| --- | --- |
| [index.html](index.html) | Ana sayfa ve konu kartları |
| [css/style.css](css/style.css) | Ortak stiller ve `:root` içindeki renkler |
| [js/motor.js](js/motor.js) | Adım kaydı, oynatma, çizimler ve yardımcı işlevler |
| [js/dil.js](js/dil.js) | Dil seçimi ve çeviriler |
| [js/konular.js](js/konular.js) | Ana sayfadaki konu listesi |
| [js/alistirmalar.js](js/alistirmalar.js) ve `alistirmalar-1.js` … `-5.js` | Soru biçimi ve soru bankası |
| [js/algoritmalar/](js/algoritmalar/) | Arayüzden bağımsız algoritmalar |
| [js/sayfalar/](js/sayfalar/) | Girdiler, düğmeler ve sayfaya özgü çizimler |
| [gorsellestirmeler/](gorsellestirmeler/) | Görselleştirme sayfaları |

</details>

<details>
<summary><strong>Çizimler ve yardımcı işlevler</strong></summary>

| İşlev | Durum alanları | Kullanım |
| --- | --- | --- |
| `Motor.ciz.cubuklar(el, durum)` | `{ dizi, renk?, sirali?, aralik? }` | Değerleri çubuk boylarıyla karşılaştırma |
| `Motor.ciz.kutular(el, durum)` | `{ dizi, renk?, etiket?, aralik? }` | Elemanları indeksleriyle gösterme |

`?` ile işaretlenen alanlar isteğe bağlıdır. Örneğin `renk: { 2: 'pivot' }` üçüncü elemanı vurgular. `aralik: [sol, sag]` aralığın dışındaki elemanları soluk gösterir.

- Ortak sınıflar `karsilastir`, `degistir`, `sirali`, `kismi`, `pivot` ve `aktif` olarak tanımlanır.
- Kutularda ayrıca `bulundu`, `silinecek` ve `yeni` kullanılabilir.
- Özel çizimler için [ağaç](js/sayfalar/bst.js) ve [graf](js/sayfalar/graf.js) sayfalarındaki `ciz()` işlevlerini inceleyin.

| `Motor.yardim` işlevi | Görevi |
| --- | --- |
| `sayiListesi(metin, {min, max, enAz, enFazla})` | `"5, 3 8"` girdisini `[5, 3, 8]` dizisine dönüştürür. Geçersiz girdide hata verir. |
| `sayi(metin, {min, max})` | Tek bir sayıyı doğrular. |
| `rastgele(min, max)`, `rastgeleDizi(n, min, max)`, `rastgeleFarkli(n, min, max)` | Rastgele sayı, sayı dizisi veya tekrarsız dizi üretir. |
| `mesaj(el, metin, tur)` | `hata` veya `bilgi` mesajı gösterir. |
| `karmasiklikTablosu({ enIyi, ortalama, enKotu, bellek })` | Zaman ve bellek karmaşıklığını tabloya dönüştürür. |

</details>

<details>
<summary><strong>Alıştırma ve çeviri ekleme</strong></summary>

**Yeni soru** eklemek için `js/alistirmalar-1.js` ile `js/alistirmalar-5.js` arasındaki dosyalarda ilgili `ekle('konu', [...])` listesini bulun. Listenin sonuna bir `s(...)` çağrısı ekleyin. Alan sırasını [alistirmalar.js](js/alistirmalar.js) dosyasının başında bulabilirsiniz.

**İki dilli metinler** için her sayfada `dil.js` dosyasını `motor.js` dosyasından önce yükleyin. JavaScript içinde `D('Girdi', 'Input')` kullanın. İngilizce karşılık verilmezse Türkçe metin gösterilir.

```html
<h2 data-en="Input">Girdi</h2>
<label>
  <span data-en="Numbers">Sayılar</span>
  <input placeholder="Sayı girin" data-en-placeholder="Enter numbers">
</label>
```

Bağlantılar için `data-en-href`, erişilebilirlik etiketleri için `data-en-aria` kullanabilirsiniz. Sayfayı belirli bir dilde açmak için adrese `?lang=en` veya `?lang=tr` ekleyin. Adreste zaten bir parametre varsa `&lang=en` biçimini kullanın.

</details>

