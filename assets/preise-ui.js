/* Filament-Preisvergleich: Filter, Sortierung, Materialübersicht. Daten: window.PREISE (assets/preise.js), Texte: window.PV */
(function () {
  'use strict';
  var T = window.PV, PAGE = 50, shown = PAGE, view = [], P, med = {};
  var $ = function (id) { return document.getElementById(id); };
  function fmt(n) { return n.toLocaleString(T.cur, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €'; }
  function median(a) { a = a.slice().sort(function (x, y) { return x - y; }); var m = a.length >> 1; return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2; }
  var FEN = { 'Matt': 'Matte', 'Leuchtend (Glow)': 'Glow', 'Marmor': 'Marble', 'Holz': 'Wood', 'Glitzer': 'Glitter', 'Mehrfarbig': 'Multicolour' };
  function fname(i) { var n = P.fins[i]; return T.lg === 'en' && FEN[n] ? FEN[n] : n; }
  function mname(i) { return P.mats[i] === 'Sonstige' ? T.mat0 : P.mats[i]; }
  function init() {
    P = window.PREISE; if (!P) return setTimeout(init, 50);
    var by = {};
    P.rows.forEach(function (r) { (by[r[2]] = by[r[2]] || []).push(r[5]); });
    Object.keys(by).forEach(function (k) { med[k] = median(by[k]); });
    // Übersicht je Material
    var sum = $('pvSum'), keys = Object.keys(by).sort(function (a, b) { return by[b].length - by[a].length; });
    keys.forEach(function (k) {
      var tr = document.createElement('tr'), mn = Math.min.apply(null, by[k]);
      [mname(+k), fmt(mn).replace(' €', ''), fmt(med[k]).replace(' €', ''), String(by[k].length)].forEach(function (v) { var td = document.createElement('td'); td.textContent = v; tr.appendChild(td); });
      sum.appendChild(tr);
    });
    var sM = $('pvMat'), sB = $('pvBrand'), sF = $('pvFin'), q = $('pvQ'), so = $('pvSort'), dl = $('pvDeals');
    function fill(sel, arr, lab) { var o = document.createElement('option'); o.value = ''; o.textContent = T.all; sel.appendChild(o); arr.forEach(function (n, i) { var p = document.createElement('option'); p.value = i; p.textContent = lab ? lab(n, i) : n; sel.appendChild(p); }); }
    fill(sM, P.mats, function (n, i) { return mname(i); }); fill(sB, P.brands); fill(sF, P.fins, function (n, i) { return fname(i); });
    function apply() {
      var m = sM.value, b = sB.value, f = sF.value, s = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean), d = dl.checked;
      view = P.rows.filter(function (r) {
        if (m !== '' && r[2] != m) return false;
        if (b !== '' && r[0] != b) return false;
        if (f !== '' && r[7] != f) return false;
        if (d && !(r[6] && r[4] <= r[6] * 0.8)) return false;
        if (s.length) { var h = (P.brands[r[0]] + ' ' + r[1]).toLowerCase(); for (var i = 0; i < s.length; i++) if (h.indexOf(s[i]) < 0) return false; }
        return true;
      });
      var k = so.value;
      view.sort(function (x, y) {
        if (k === 'p') return x[4] - y[4] || x[5] - y[5];
        if (k === 'sav') return (y[6] ? (y[6] - y[4]) / y[6] : 0) - (x[6] ? (x[6] - x[4]) / x[6] : 0) || x[5] - y[5];
        if (k === 'med') return (1 - y[5] / med[y[2]]) - (1 - x[5] / med[x[2]]) || x[5] - y[5];
        return x[5] - y[5] || x[4] - y[4];
      });
      shown = PAGE; render();
    }
    function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
    function render() {
      var list = $('pvList'); list.textContent = ''; var frag = document.createDocumentFragment();
      view.slice(0, shown).forEach(function (r) {
        var li = el('li', 'pv-item'), top = el('div', 'pv-top');
        top.appendChild(el('small', '', P.brands[r[0]])); top.appendChild(el('span', 'jk-mt', mname(r[2])));
        if (r[7] < P.fins.length - 1) top.appendChild(el('span', 'jk-mt', fname(r[7])));
        li.appendChild(top); li.appendChild(el('b', 'pv-name', r[1]));
        var pr = el('div', 'pv-prices'); pr.appendChild(el('span', 'pv-kg', fmt(r[5]) + '/kg')); pr.appendChild(el('span', 'pv-p', fmt(r[4])));
        if (r[6]) { var u = el('s', 'pv-uvp', fmt(r[6])); u.title = T.uvp; pr.appendChild(u); pr.appendChild(el('span', 'pv-sav', '−' + Math.round((1 - r[4] / r[6]) * 100) + ' %')); }
        var below = Math.round((1 - r[5] / med[r[2]]) * 100);
        if (below >= 10) pr.appendChild(el('span', 'pv-med', below + T.belowMed));
        li.appendChild(pr);
        var a = el('a', 'pv-buy', T.ad + ' · ' + T.buy + ' ↗');
        a.href = 'https://www.awin1.com/pclick.php?p=' + encodeURIComponent(r[3]) + '&a=3021867&m=21761&clickref=3dtoolbox';
        a.target = '_blank'; a.rel = 'sponsored nofollow noopener noreferrer'; li.appendChild(a);
        frag.appendChild(li);
      });
      list.appendChild(frag);
      $('pvCount').textContent = view.length ? view.length + T.spools : T.none;
      $('pvMore').hidden = view.length <= shown;
    }
    [sM, sB, sF, so].forEach(function (e) { e.addEventListener('change', apply); });
    dl.addEventListener('change', apply); q.addEventListener('input', apply);
    $('pvMore').addEventListener('click', function () { shown += PAGE; render(); });
    apply();
  }
  init();
})();
