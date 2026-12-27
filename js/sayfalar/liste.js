/* Bağlı Liste / Yığın / Kuyruk sayfasının arayüz bağlantıları */
(function () {
  'use strict';
  const { Oynatici, yardim, kacis } = window.Motor;
  const L = window.Algoritmalar.liste;
  const EN_FAZLA = 10;

  const sahne = document.getElementById('sahne');
  const degerEl = document.getElementById('deger');
  const konumEl = document.getElementById('konum');
  const konumEtiketi = document.getElementById('konum-etiketi');
  const girdiEl = document.getElementById('girdi');
  const mesajEl = document.getElementById('mesaj');
  const islemlerEl = document.getElementById('islemler');

  let mod = new URLSearchParams(location.search).get('mod');
  if (!L.modlar[mod]) mod = 'liste';
  let liste = [];

  /* ---------- Çizim ---------- */
  function ciz(d) {
    const basAd = d.mod === 'yigin' ? 'tepe (top)' : 'baş (head)';
    const n = d.dugumler.length;
    const basI = d.basIndeks !== undefined ? d.basIndeks : 0;
    const sonI = d.sonIndeks !== undefined ? d.sonIndeks : n - 1;

    let html = '<div class="liste-sahne">';
    if (d.bekleyen !== null && d.bekleyen !== undefined) {
      html += `<div class="bekleyen-satir"><div class="kutu yeni">
        <span class="kutu-etiket">yeni (new)</span><div class="kutu-deger">${kacis(d.bekleyen)}</div><small>&nbsp;</small>
      </div></div>`;
    }
    html += '<div class="zincir">';
    d.dugumler.forEach((v, i) => {
      const etiketler = [];
      if (i === basI) etiketler.push(basAd);
      if (d.mod !== 'yigin' && i === sonI) etiketler.push('son (tail)');
      if (d.isaretci && d.isaretci[i]) etiketler.push(d.isaretci[i]);
      const renk = (d.renk && d.renk[i]) || '';
      html += `<div class="kutu ${renk}">
          <span class="kutu-etiket">${kacis(etiketler.join(' · '))}</span>
          <div class="kutu-deger">${kacis(v)}</div>
          <small>${i}</small>
        </div><div class="ok"></div>`;
    });
    html += `<div class="kutu bos-dugum"><span class="kutu-etiket">${n ? '' : kacis(basAd)}</span>
      <div class="kutu-deger">null</div><small>&nbsp;</small></div>`;
    html += '</div>';
    if (!n) html += '<p class="bos-liste-notu">Yapı boş. Bir eleman ekleyin.</p>';
    html += '</div>';
    sahne.innerHTML = html;
  }

  const oynatici = new Oynatici({ ciz });

  /* ---------- İşlem tanımları (moda göre) ---------- */
  const ISLEMLER = {
    liste: [
      { ad: 'Başa ekle', ing: 'insert head · O(1)', deger: true, f: (v) => L.basaEkle(liste, v, 'liste') },
      { ad: 'Sona ekle', ing: 'insert tail · O(n)', deger: true, f: (v) => L.sonaEkle(liste, v, 'liste') },
      { ad: 'Konuma ekle', ing: 'insert at index · O(n)', deger: true, konum: true, f: (v, i) => L.konumaEkle(liste, i, v) },
      { ad: 'Baştan sil', ing: 'remove head · O(1)', f: () => L.bastanSil(liste, 'liste') },
      { ad: 'Sondan sil', ing: 'remove tail · O(n)', f: () => L.sondanSil(liste) },
      { ad: 'Ara', ing: 'search · O(n)', deger: true, ekleme: false, f: (v) => L.ara(liste, v) },
    ],
    yigin: [
      { ad: 'Ekle', ing: 'push · O(1)', deger: true, f: (v) => L.basaEkle(liste, v, 'yigin') },
      { ad: 'Çıkar', ing: 'pop · O(1)', f: () => L.bastanSil(liste, 'yigin') },
      { ad: 'Tepeye bak', ing: 'peek · O(1)', f: () => L.bak(liste, 'yigin') },
    ],
    kuyruk: [
      { ad: 'Ekle', ing: 'enqueue · O(1)', deger: true, f: (v) => L.sonaEkle(liste, v, 'kuyruk') },
      { ad: 'Çıkar', ing: 'dequeue · O(1)', f: () => L.bastanSil(liste, 'kuyruk') },
      { ad: 'Başa bak', ing: 'peek · O(1)', f: () => L.bak(liste, 'kuyruk') },
    ],
  };

  function islemYap(islem) {
    let v, i;
    try {
      if (islem.deger) v = yardim.sayi(degerEl.value, { min: 0, max: 99 });
      if (islem.konum) i = yardim.sayi(konumEl.value, { min: 0, max: liste.length });
    } catch (hata) {
      yardim.mesaj(mesajEl, hata.message);
      return;
    }
    const eklemeMi = islem.deger && islem.ekleme !== false;
    if (eklemeMi && liste.length >= EN_FAZLA) {
      yardim.mesaj(mesajEl, `Ekranda en fazla ${EN_FAZLA} düğüm gösterilebiliyor.`);
      return;
    }
    yardim.mesaj(mesajEl, '');
    const sonuc = islem.f(v, i);
    liste = sonuc.sonuc;
    oynatici.yukle(sonuc.adimlar, sonuc.kod);
    if (eklemeMi) degerEl.value = yardim.rastgele(1, 99);
  }

  function modDegistir(yeniMod) {
    mod = yeniMod;
    document.querySelectorAll('#sekmeler button').forEach((b) => b.classList.toggle('secili', b.dataset.mod === mod));
    const bilgi = L.modlar[mod];
    document.getElementById('baslik').textContent = `${bilgi.ad} (${bilgi.ing})`;
    document.getElementById('aciklama').innerHTML = `<p>${kacis(bilgi.aciklama)}</p>`;
    konumEtiketi.style.display = mod === 'liste' ? '' : 'none';

    islemlerEl.innerHTML = '';
    ISLEMLER[mod].forEach((islem) => {
      const b = document.createElement('button');
      b.className = 'secenek';
      b.style.textAlign = 'left';
      b.style.background = 'transparent';
      b.innerHTML = '<span><strong></strong><small></small></span>';
      b.querySelector('strong').textContent = islem.ad;
      b.querySelector('small').textContent = islem.ing;
      b.addEventListener('click', () => islemYap(islem));
      islemlerEl.appendChild(b);
    });
    oynatici.goster({ mod, dugumler: liste, renk: {}, isaretci: {}, bekleyen: null }, 'Soldan bir işlem seçin.');
  }

  function olustur() {
    try {
      liste = girdiEl.value.trim() === '' ? [] :
        yardim.sayiListesi(girdiEl.value, { min: 0, max: 99, enAz: 0, enFazla: EN_FAZLA });
    } catch (hata) {
      yardim.mesaj(mesajEl, hata.message);
      return;
    }
    yardim.mesaj(mesajEl, '');
    oynatici.goster({ mod, dugumler: liste, renk: {}, isaretci: {}, bekleyen: null }, 'Yapı oluşturuldu.');
  }

  document.querySelectorAll('#sekmeler button').forEach((b) => b.addEventListener('click', () => modDegistir(b.dataset.mod)));
  document.getElementById('olustur').addEventListener('click', olustur);
  document.getElementById('rastgele').addEventListener('click', () => {
    girdiEl.value = yardim.rastgeleDizi(yardim.rastgele(3, 6), 1, 99).join(', ');
    olustur();
  });

  girdiEl.value = yardim.rastgeleDizi(4, 1, 99).join(', ');
  liste = yardim.sayiListesi(girdiEl.value);
  modDegistir(mod);
})();
