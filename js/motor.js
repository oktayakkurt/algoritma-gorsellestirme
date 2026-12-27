/* =========================================================
   Veri Yapıları — Görselleştirme Motoru
   ---------------------------------------------------------
   Fikir çok basit:
   1) Algoritma çalışırken her önemli anda "fotoğraf" çeker
      (Kaydedici.kaydet). Her fotoğraf = bir ADIM.
   2) Oynatıcı bu adımları sırayla ekrana çizer; geri/ileri
      sarma, hız ayarı, sözde kod vurgusu buradan gelir.

   Bir adım şu üç şeyden oluşur:
     durum    : çizim fonksiyonunun ihtiyaç duyduğu her şey (dizi, renkler...)
     satir    : sözde kodda vurgulanacak satır (0'dan başlar, -1 = hiçbiri)
     aciklama : o an ne olduğunu anlatan Türkçe cümle
   ========================================================= */
(function () {
  'use strict';

  /** Bir nesnenin derin kopyasını alır (adımlar birbirini etkilemesin diye). */
  function kopya(nesne) {
    if (typeof structuredClone === 'function') return structuredClone(nesne);
    return JSON.parse(JSON.stringify(nesne));
  }

  /** HTML içine güvenle yazmak için özel karakterleri kaçırır. */
  function kacis(metin) {
    return String(metin)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ---------------------------------------------------------
     Kaydedici: algoritma içinde adım toplamak için
     --------------------------------------------------------- */
  class Kaydedici {
    constructor() {
      this.adimlar = [];
    }
    kaydet(durum, satir, aciklama) {
      this.adimlar.push({
        durum: kopya(durum),
        satir: satir === undefined || satir === null ? -1 : satir,
        aciklama: aciklama || '',
      });
    }
  }

  /* ---------------------------------------------------------
     Oynatıcı: adımları oynatır, kontrol çubuğunu yönetir
     Sayfada şu id'ler bulunmalı:
       #kontrol-cubugu, #kod-paneli, #durum-metni
     --------------------------------------------------------- */
  const IKON = {
    bas: '<svg viewBox="0 0 24 24"><path d="M6 5h2v14H6zM19 5v14L9 12z"/></svg>',
    geri: '<svg viewBox="0 0 24 24"><path d="M16 6v12L7 12z"/></svg>',
    oynat: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
    duraklat: '<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',
    ileri: '<svg viewBox="0 0 24 24"><path d="M8 6v12l9-6z"/></svg>',
    son: '<svg viewBox="0 0 24 24"><path d="M5 5v14l10-7zM16 5h2v14h-2z"/></svg>',
  };

  class Oynatici {
    /**
     * @param {object} secenekler
     * @param {(durum:object, adim:object) => void} secenekler.ciz  Her adımda çağrılan çizim fonksiyonu
     */
    constructor(secenekler) {
      this.ciz = secenekler.ciz;
      this.adimlar = [];
      this.indeks = 0;
      this.oynuyor = false;
      this.zamanlayici = null;
      this.kodEl = document.getElementById('kod-paneli');
      this.durumEl = document.getElementById('durum-metni');
      this._kontrolleriOlustur(document.getElementById('kontrol-cubugu'));
      this._klavyeKisayollari();
    }

    _kontrolleriOlustur(kap) {
      kap.innerHTML = `
        <div class="kontroller">
          <button data-k="bas" title="Başa dön (Home)" aria-label="Başa dön">${IKON.bas}</button>
          <button data-k="geri" title="Bir adım geri (←)" aria-label="Bir adım geri">${IKON.geri}</button>
          <button data-k="oynat" class="oynat" title="Oynat / Duraklat (Boşluk)" aria-label="Oynat">${IKON.oynat}</button>
          <button data-k="ileri" title="Bir adım ileri (→)" aria-label="Bir adım ileri">${IKON.ileri}</button>
          <button data-k="son" title="Sona git (End)" aria-label="Sona git">${IKON.son}</button>
        </div>
        <input class="ilerleme" type="range" min="0" max="0" value="0" aria-label="Adım">
        <span class="adim-sayaci">0 / 0</span>
        <label class="hiz">Hız <input type="range" min="1" max="10" value="5" aria-label="Hız"></label>
        <span class="kisayol">Boşluk: oynat · ← →: adım</span>`;

      this.btn = {};
      kap.querySelectorAll('[data-k]').forEach((b) => { this.btn[b.dataset.k] = b; });
      this.ilerlemeEl = kap.querySelector('.ilerleme');
      this.sayacEl = kap.querySelector('.adim-sayaci');
      this.hizEl = kap.querySelector('.hiz input');

      try {
        const kayitli = localStorage.getItem('algogorsel-hiz');
        if (kayitli) this.hizEl.value = kayitli;
      } catch (e) { /* localStorage kapalı olabilir */ }
      this.hizEl.addEventListener('input', () => {
        try { localStorage.setItem('algogorsel-hiz', this.hizEl.value); } catch (e) { /* yok say */ }
      });

      this.btn.bas.onclick = () => { this.duraklat(); this.git(0); };
      this.btn.geri.onclick = () => { this.duraklat(); this.git(this.indeks - 1); };
      this.btn.oynat.onclick = () => (this.oynuyor ? this.duraklat() : this.oynat());
      this.btn.ileri.onclick = () => { this.duraklat(); this.git(this.indeks + 1); };
      this.btn.son.onclick = () => { this.duraklat(); this.git(this.adimlar.length - 1); };
      this.ilerlemeEl.oninput = () => { this.duraklat(); this.git(Number(this.ilerlemeEl.value)); };
    }

    _klavyeKisayollari() {
      document.addEventListener('keydown', (e) => {
        if (/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(e.target.tagName) && e.target.type !== 'range') return;
        if (e.code === 'Space') { e.preventDefault(); this.btn.oynat.click(); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); this.btn.geri.click(); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); this.btn.ileri.click(); }
        else if (e.key === 'Home') this.btn.bas.click();
        else if (e.key === 'End') this.btn.son.click();
      });
    }

    /**
     * Yeni bir adım listesi yükler.
     * @param {Array} adimlar  Kaydedici.adimlar
     * @param {string[]} kod   Sözde kod satırları
     * @param {{otomatik?: boolean}} [ayar]  otomatik=true ise hemen oynatmaya başlar
     */
    yukle(adimlar, kod, ayar) {
      const otomatik = !ayar || ayar.otomatik !== false;
      this.duraklat();
      this.adimlar = adimlar || [];
      this._koduYaz(kod || []);
      this.ilerlemeEl.max = Math.max(0, this.adimlar.length - 1);
      this.git(0);
      if (otomatik && this.adimlar.length > 1) this.oynat();
    }

    /** Animasyon olmadan sadece bir durumu çizer (ör. sayfa ilk açıldığında). */
    goster(durum, aciklama) {
      this.yukle([{ durum, satir: -1, aciklama: aciklama || '' }], [], { otomatik: false });
    }

    _koduYaz(kod) {
      this.kodEl.innerHTML = '';
      kod.forEach((satir, i) => {
        const li = document.createElement('li');
        li.textContent = satir;
        li.dataset.satir = i;
        this.kodEl.appendChild(li);
      });
    }

    git(i) {
      if (!this.adimlar.length) {
        this.sayacEl.textContent = '0 / 0';
        return;
      }
      i = Math.max(0, Math.min(this.adimlar.length - 1, i));
      this.indeks = i;
      const adim = this.adimlar[i];
      this.ciz(adim.durum, adim);
      this.kodEl.querySelectorAll('li').forEach((li) => {
        li.classList.toggle('aktif', Number(li.dataset.satir) === adim.satir);
      });
      this.durumEl.textContent = adim.aciklama;
      this.ilerlemeEl.value = i;
      this.sayacEl.textContent = `${i + 1} / ${this.adimlar.length}`;
    }

    /** Hız 1 → ~1.2 sn, hız 10 → ~0.1 sn */
    gecikme() {
      return 1300 - Number(this.hizEl.value) * 120;
    }

    oynat() {
      if (this.adimlar.length < 2) return;
      if (this.indeks >= this.adimlar.length - 1) this.git(0);
      this.oynuyor = true;
      this._oynatDugmesi();
      const tik = () => {
        if (!this.oynuyor) return;
        if (this.indeks >= this.adimlar.length - 1) { this.duraklat(); return; }
        this.git(this.indeks + 1);
        this.zamanlayici = setTimeout(tik, this.gecikme());
      };
      this.zamanlayici = setTimeout(tik, this.gecikme());
    }

    duraklat() {
      this.oynuyor = false;
      clearTimeout(this.zamanlayici);
      this._oynatDugmesi();
    }

    _oynatDugmesi() {
      if (!this.btn) return;
      this.btn.oynat.innerHTML = this.oynuyor ? IKON.duraklat : IKON.oynat;
      this.btn.oynat.setAttribute('aria-label', this.oynuyor ? 'Duraklat' : 'Oynat');
    }
  }

  /* ---------------------------------------------------------
     Hazır çizim fonksiyonları — kendi sayfalarınızda da kullanın
     --------------------------------------------------------- */
  const ciz = {
    /**
     * Çubuk grafiği çizer.
     * durum = { dizi:number[], renk?:{[indeks]:sınıf}, sirali?:number[], aralik?:[sol,sag] }
     * sınıflar: karsilastir | degistir | sirali | kismi | pivot | aktif
     */
    cubuklar(el, durum) {
      const dizi = durum.dizi;
      const n = dizi.length;
      const max = Math.max(1, ...dizi);
      el.classList.add('cubuklar');
      if (el.children.length !== n || !el.querySelector('.cubuk')) {
        el.innerHTML = Array.from({ length: n }, (_, i) =>
          `<div class="cubuk"><div class="cubuk-alan"><div class="cubuk-govde"><span></span></div></div><small>${i}</small></div>`
        ).join('');
      }
      Array.from(el.children).forEach((c, i) => {
        const deger = dizi[i];
        const govde = c.querySelector('.cubuk-govde');
        govde.style.height = (deger / max) * 100 + '%';
        govde.firstChild.textContent = deger;
        const renk = (durum.renk && durum.renk[i]) || (durum.sirali && durum.sirali.includes(i) ? 'sirali' : '');
        const soluk = durum.aralik && (i < durum.aralik[0] || i > durum.aralik[1]);
        c.className = 'cubuk' + (renk ? ' ' + renk : '') + (soluk ? ' soluk' : '');
      });
    },

    /**
     * Kutu (dizi hücresi) görünümü çizer.
     * durum = { dizi:number[], renk?:{[indeks]:sınıf}, etiket?:{[indeks]:metin}, aralik?:[sol,sag] }
     */
    kutular(el, durum) {
      el.classList.remove('cubuklar');
      el.innerHTML = `<div class="kutular">${durum.dizi.map((v, i) => {
        const renk = (durum.renk && durum.renk[i]) || '';
        const soluk = durum.aralik && (i < durum.aralik[0] || i > durum.aralik[1]);
        const etiket = (durum.etiket && durum.etiket[i]) || '';
        return `<div class="kutu ${renk} ${soluk ? 'soluk' : ''}">
            <span class="kutu-etiket">${kacis(etiket)}</span>
            <div class="kutu-deger">${kacis(v)}</div>
            <small>${i}</small>
          </div>`;
      }).join('')}</div>`;
    },
  };

  /* ---------------------------------------------------------
     Yardımcılar: girdi okuma, rastgele sayı, mesaj gösterme
     --------------------------------------------------------- */
  const yardim = {
    /** "5, 3 8" gibi bir metni sayı dizisine çevirir; hatalıysa Türkçe mesajla Error fırlatır. */
    sayiListesi(metin, ayar) {
      const { min = 1, max = 99, enAz = 1, enFazla = 20 } = ayar || {};
      const parcalar = String(metin).split(/[\s,;]+/).filter(Boolean);
      if (parcalar.length < enAz) throw new Error(`En az ${enAz} sayı girin.`);
      if (parcalar.length > enFazla) throw new Error(`En fazla ${enFazla} sayı girebilirsiniz.`);
      return parcalar.map((p) => yardim.sayi(p, { min, max }));
    },

    sayi(metin, ayar) {
      const { min = 0, max = 99 } = ayar || {};
      const s = String(metin).trim();
      const n = Number(s);
      if (s === '' || !Number.isInteger(n) || n < min || n > max) {
        throw new Error(`"${s || '(boş)'}" geçersiz: ${min} ile ${max} arasında bir tam sayı girin.`);
      }
      return n;
    },

    rastgele(min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    },

    rastgeleDizi(n, min, max) {
      return Array.from({ length: n }, () => yardim.rastgele(min === undefined ? 5 : min, max === undefined ? 99 : max));
    },

    /** Birbirinden farklı rastgele sayılar */
    rastgeleFarkli(n, min, max) {
      const kume = new Set();
      while (kume.size < n) kume.add(yardim.rastgele(min, max));
      return Array.from(kume);
    },

    mesaj(el, metin, tur) {
      el.textContent = metin || '';
      el.className = 'mesaj' + (metin ? ' ' + (tur || 'hata') : '');
    },

    /** Karmaşıklık nesnesini küçük bir tabloya çevirir */
    karmasiklikTablosu(k) {
      if (!k) return '';
      const satirlar = [
        ['En iyi durum (best case)', k.enIyi],
        ['Ortalama (average case)', k.ortalama],
        ['En kötü durum (worst case)', k.enKotu],
        ['Ek bellek (space complexity)', k.bellek],
      ].filter((s) => s[1]);
      return `<table class="karmasiklik-tablosu">${satirlar
        .map((s) => `<tr><td>${s[0]}</td><td>${kacis(s[1])}</td></tr>`).join('')}</table>`;
    },
  };

  window.Motor = { Kaydedici, Oynatici, ciz, yardim, kopya, kacis };
  window.Algoritmalar = window.Algoritmalar || {};
})();
