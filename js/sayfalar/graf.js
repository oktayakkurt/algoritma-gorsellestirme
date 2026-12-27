/* Graf sayfasının arayüz bağlantıları */
(function () {
  'use strict';
  const { Oynatici, yardim, kacis, D } = window.Motor;
  const G = window.Algoritmalar.graf;
  const ALGOLAR = { bfs: G.bfs, dfs: G.dfs, dijkstra: G.dijkstra };

  const sahne = document.getElementById('sahne');
  const ekBilgi = document.getElementById('ek-bilgi');
  const ornekEl = document.getElementById('ornek');
  const basEl = document.getElementById('baslangic');
  const secimEl = document.getElementById('algoritma-secimi');

  const urlAlgo = new URLSearchParams(location.search).get('algo');
  let secili = ALGOLAR[urlAlgo] ? urlAlgo : 'bfs';
  let graf = G.ORNEKLER.ornek1;

  /* ---------- Çizim ---------- */
  function ciz(d) {
    const algo = ALGOLAR[secili];
    const R = 22;
    let kenarlar = '';
    let agirliklar = '';
    graf.kenarlar.forEach(([u, v, w]) => {
      const a = graf.dugumler[u], b = graf.dugumler[v];
      const sinif = (d.kenarRenk && d.kenarRenk[G.anahtar(u, v)]) || '';
      kenarlar += `<line class="kenar ${sinif}" x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"/>`;
      if (algo.agirlikli) {
        const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        agirliklar += `<g class="agirlik"><rect x="${mx - 12}" y="${my - 11}" width="24" height="22" rx="6"/>
          <text x="${mx}" y="${my}">${w}</text></g>`;
      }
    });
    let dugumler = '';
    graf.dugumler.forEach((p, i) => {
      const sinif = (d.dugumRenk && d.dugumRenk[i]) || '';
      let alt = '';
      if (d.mesafe) {
        const m = d.mesafe[i];
        alt = `<text class="alt-yazi" x="${p.x}" y="${p.y + R + 14}">${m === null || m === Infinity ? '∞' : m}</text>`;
      }
      dugumler += `<g class="dugum ${sinif}"><circle cx="${p.x}" cy="${p.y}" r="${R}"/>
        <text x="${p.x}" y="${p.y}">${i}</text>${alt}</g>`;
    });
    sahne.innerHTML = `<svg class="svg-sahne" viewBox="0 0 650 400" preserveAspectRatio="xMidYMid meet">
      ${kenarlar}${agirliklar}${dugumler}</svg>`;

    // Sağ panel: veri yapısı ve ziyaret sırası
    const icerik = d.yapi && d.yapi.icerik.length
      ? d.yapi.icerik.map((x) => `<span class="cip">${kacis(x)}</span>`).join('')
      : `<span class="bos">${D('(boş)', '(empty)')}</span>`;
    const sira = d.sira && d.sira.length
      ? d.sira.map((x) => `<span class="cip">${kacis(x)}</span>`).join('')
      : `<span class="bos">${D('(henüz yok)', '(none yet)')}</span>`;
    let html = `<h2>${kacis(d.yapi ? d.yapi.ad : '')}</h2><div class="yapi-seridi">${icerik}</div>
      <h2>${secili === 'dijkstra' ? D('Kesinleşme sırası', 'Settle order') : D('Ziyaret sırası (visit order)', 'Visit order')}</h2><div class="yapi-seridi">${sira}</div>`;
    if (d.mesafe) {
      html += `<h2>${D('Mesafe tablosu (distance)', 'Distance table')}</h2><table class="mesafe-tablosu"><tr><th>${D('Düğüm', 'Node')}</th><th>${D('Mesafe', 'Distance')}</th></tr>`;
      graf.dugumler.forEach((_, i) => {
        const m = d.mesafe[i];
        const kesin = d.dugumRenk && d.dugumRenk[i] === 'kesin';
        html += `<tr class="${kesin ? 'kesin' : ''}"><td>${i}</td><td>${m === null || m === Infinity ? '∞' : m}</td></tr>`;
      });
      html += '</table>';
    }
    ekBilgi.innerHTML = html;
  }

  const oynatici = new Oynatici({ ciz });

  /* ---------- Kontroller ---------- */
  Object.entries(ALGOLAR).forEach(([anahtar, algo]) => {
    const etiket = document.createElement('label');
    etiket.className = 'secenek';
    etiket.innerHTML = '<input type="radio" name="algo"><span><strong></strong><small></small></span>';
    const radyo = etiket.querySelector('input');
    radyo.checked = anahtar === secili;
    etiket.querySelector('strong').textContent = algo.ad;
    etiket.querySelector('small').textContent = algo.ing || '';
    radyo.addEventListener('change', () => { secili = anahtar; bilgi(); calistir(); });
    secimEl.appendChild(etiket);
  });

  Object.entries(G.ORNEKLER).forEach(([anahtar, o]) => {
    const op = document.createElement('option');
    op.value = anahtar;
    op.textContent = o.ad;
    ornekEl.appendChild(op);
  });

  function baslangicSecenekleri() {
    basEl.innerHTML = graf.dugumler.map((_, i) => `<option value="${i}">${i}</option>`).join('');
  }

  function bilgi() {
    const a = ALGOLAR[secili];
    document.getElementById('algoritma-basligi').textContent = (a.ing ? `${a.ad} (${a.ing})` : a.ad);
    const el = document.getElementById('algoritma-aciklama');
    el.innerHTML = '';
    const p = document.createElement('p');
    p.textContent = a.aciklama;
    el.appendChild(p);
    el.insertAdjacentHTML('beforeend', yardim.karmasiklikTablosu(a.karmasiklik));
  }

  function calistir(otomatik) {
    const algo = ALGOLAR[secili];
    oynatici.yukle(algo.calistir(graf, Number(basEl.value)), algo.kod, { otomatik: otomatik !== false });
  }

  ornekEl.addEventListener('change', () => {
    graf = G.ORNEKLER[ornekEl.value];
    baslangicSecenekleri();
    calistir(false);
  });
  basEl.addEventListener('change', () => calistir(false));
  document.getElementById('calistir').addEventListener('click', () => calistir());

  baslangicSecenekleri();
  bilgi();
  calistir(false);
})();
