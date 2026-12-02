(function(){
"use strict";
var C = JSON.parse(document.getElementById('content-data').textContent);

/* ========== penyimpanan lokal (boleh hilang; selalu try/catch) ========== */
var store = {
  get: function(k, d){ try { var v = localStorage.getItem('fm1:'+k); return v ? JSON.parse(v) : d; } catch(e){ return d; } },
  set: function(k, v){ try { localStorage.setItem('fm1:'+k, JSON.stringify(v)); } catch(e){} }
};
var S = {
  set: store.get('settings', {fs:17.5, theme:'system', measure:70}),
  depth: store.get('depth', 'nol'), kilat: store.get('kilat', false),
  status: store.get('status', {}), notes: store.get('notes', {}),
  quiz: store.get('quiz', {}), leit: store.get('leit', {})
};
var T = {spot:null, lesi:null, tab:'deskripsi', peta:false, qfilter:'semua', qonly:false, fcFilter:'semua', fcQueue:null, fcShow:false, gq:''};

/* ========== util ========== */
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function h(tag, props){
  var e = document.createElement(tag);
  if (props) for (var k in props){
    var v = props[k];
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k === 'html') e.innerHTML = v;
    else if (k === 'text') e.textContent = v;
    else if (k.slice(0,2) === 'on') e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (var i = 2; i < arguments.length; i++){
    var c = arguments[i];
    if (c == null || c === false) continue;
    if (Array.isArray(c)) c.forEach(function(x){ if (x != null) e.appendChild(typeof x === 'string' ? document.createTextNode(x) : x); });
    else e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  }
  return e;
}
function $(sel, root){ return (root || document).querySelector(sel); }
function babObj(id){ return C.bab[id]; }
var CHAP = C.bab[Object.keys(C.bab)[0]] || null;
var GL = {}; C.glosarium.forEach(function(g){ GL[g.k] = g; });
function secKey(b, s){ return b + '#' + s; }
function allSections(){ var o = []; Object.keys(C.bab).forEach(function(b){ C.bab[b].bagian.forEach(function(s){ o.push({bab:b, s:s}); }); }); return o; }
function pct(n){ return Math.round(n); }
function emph(p){ return p === 'sering' ? {i:'🔴', t:'Sering keluar'} : p === 'penting' ? {i:'🟡', t:'Penting'} : {i:'🟢', t:'Konsep dasar'}; }
function applySettings(){
  var r = document.documentElement;
  r.style.setProperty('--fs', S.set.fs + 'px');
  r.style.setProperty('--measure', S.set.measure + 'ch');
  if (S.set.theme === 'system') r.removeAttribute('data-theme'); else r.setAttribute('data-theme', S.set.theme);
}

/* ========== markdown mini ========== */
function inline(s){
  s = esc(s);
  s = s.replace(/\{\{ed:([\s\S]+?)\}\}/g, function(m, t){ return '<button type="button" class="ed" data-ed="' + t + '" aria-expanded="false">✎ dikoreksi</button>'; });
  s = s.replace(/\*\*([^*]+?)\*\*/g, '<strong>$1</strong>').replace(/\*([^*\n]+?)\*/g, '<em>$1</em>');
  return s;
}
/* ctx: {b: bagian, gambar:[], visual:[], rantai:[], tabel:[], kotak:[], used:{}} ; mengembalikan elemen div.prose */
function md(src, ctx){
  var root = h('div', {class:'prose'});
  var lines = src.split('\n'), i = 0, para = [];
  function flush(){ if (para.length){ root.appendChild(h('p', {html: inline(para.join(' '))})); para = []; } }
  while (i < lines.length){
    var ln = lines[i];
    if (!ln.trim()){ flush(); i++; continue; }
    var tok = ln.trim().match(/^\{\{(img|viz|rantai|tabel|kotak):([\w-]+)\}\}$/);
    if (tok){ flush(); var c = component(tok[1], tok[2], ctx); if (c) root.appendChild(c); i++; continue; }
    if (/^### /.test(ln)){ flush(); root.appendChild(h('h3', {html: inline(ln.slice(4))})); i++; continue; }
    if (/^- /.test(ln)){ flush(); var ul = h('ul'); while (i < lines.length && /^- /.test(lines[i])){ ul.appendChild(h('li', {html: inline(lines[i].slice(2))})); i++; } root.appendChild(ul); continue; }
    if (/^\d+\. /.test(ln)){ flush(); var ol = h('ol'); while (i < lines.length && /^\d+\. /.test(lines[i])){ ol.appendChild(h('li', {html: inline(lines[i].replace(/^\d+\. /, ''))})); i++; } root.appendChild(ol); continue; }
    para.push(ln.trim()); i++;
  }
  flush();
  return root;
}
function component(kind, id, ctx){
  ctx.used[kind + ':' + id] = true;
  if (kind === 'img'){ var g = ctx.b.gambar.filter(function(x){ return x.id === id; })[0]; return g ? compImg(g) : null; }
  if (kind === 'viz'){ var v = ctx.b.visual.filter(function(x){ return x.id === id; })[0]; return v ? compViz(v) : null; }
  if (kind === 'rantai') return (ctx.b.rantai && ctx.b.rantai.length) ? compRantai(ctx.b.rantai) : null;
  if (kind === 'tabel') return compTabel(ctx.b.tabel[+id]);
  if (kind === 'kotak') return compKotak(ctx.b.kotak[+id]);
  return null;
}

/* ========== komponen ========== */
function compImg(g){
  return h('figure', {class:'gambar'},
    h('button', {class:'zoom', type:'button', 'aria-label':'Perbesar gambar: ' + g.alt, onclick:function(){ lightbox(g.file, g.caption); }},
      h('img', {src:g.file, alt:g.alt, loading:'lazy', width:g.w, height:g.h})),
    h('figcaption', null, g.caption,
      h('span', {class:'lihat', html:'<b>Yang perlu kamu lihat:</b> ' + esc(g.lihat)}),
      h('span', {class:'src', text:'Sumber: ' + g.sumber})));
}
/* ===== mesin visual interaktif (spesifikasi JSON di content/visual/<id>.json) ===== */
var VZN = {bad:'vn-bad', good:'vn-good', info:'vn-info', warn:'vn-warn'};
function vzn(n){ return 'vn ' + (VZN[n] || 'vn-neu'); }
function vzSvg(tag, attrs, kids){ var e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (var k in attrs) e.setAttribute(k, attrs[k]); (kids || []).forEach(function(c){ if (c) e.appendChild(c); }); return e; }
function vzColor(n){ return ({bad:'var(--red)', good:'var(--green)', info:'var(--blue)', warn:'var(--amber)'})[n] || 'var(--accent)'; }
var VZR = {};
/* alur: kartu berurutan dengan panah; Putar = muncul satu per satu; ketuk kartu = buka rincian */
VZR.alur = function(sp){
  var box = h('div', {class:'vz-alur'}), list = h('ol', {class:'vza-list'}), n = 999, timer = null;
  var items = []; (sp.langkah || []).forEach(function(s){ items.push(s.cabang ? s : {cabang:[s]}); });
  function draw(){
    list.innerHTML = '';
    items.forEach(function(g, i){
      if (i >= n) return;
      var li = h('li', {class:'vza-step'}); li.appendChild(h('span', {class:'vza-n', text:String(i + 1)}));
      var row = h('div', {class:'vza-row' + (g.cabang.length > 1 ? ' multi' : '')});
      g.cabang.forEach(function(s){
        var card = h('button', {type:'button', class:'vza-card ' + vzn(s.nada), 'aria-expanded':'false'}, h('b', {html:inline(s.t)}), s.d ? h('span', {class:'vza-d', html:inline(s.d)}) : null);
        if (s.d) card.addEventListener('click', function(){ var o = card.classList.toggle('open'); card.setAttribute('aria-expanded', String(o)); });
        row.appendChild(card);
      });
      li.appendChild(row); list.appendChild(li);
    });
  }
  function play(){
    clearInterval(timer); n = 0; draw();
    var reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
    if (reduce){ n = items.length; draw(); return; }
    timer = setInterval(function(){ n++; draw(); if (n >= items.length) clearInterval(timer); }, 750);
  }
  box.appendChild(list);
  box.appendChild(h('div', {class:'vz-tools'}, h('button', {class:'btn sm primary', type:'button', onclick:play}, '▶ Putar urutan'), h('button', {class:'btn sm', type:'button', onclick:function(){ clearInterval(timer); n = 999; draw(); }}, 'Tampilkan semua'), h('span', {class:'vz-hint', text:'Ketuk kartu untuk rincian.'})));
  draw(); return box;
};
/* banding: 2-3 panel berdampingan; baris sejajar disorot bersama */
VZR.banding = function(sp){
  var box = h('div', {class:'vz-banding'}), grid = h('div', {class:'vzb-grid c' + sp.panel.length}), rows = [];
  sp.panel.forEach(function(p){
    var col = h('div', {class:'vzb-col ' + vzn(p.nada)}), hd = h('div', {class:'vzb-h'}, h('b', {text:p.judul}), p.sub ? h('span', {text:p.sub}) : null);
    col.appendChild(hd);
    (p.nilai || []).forEach(function(v, i){
      var r = h('div', {class:'vzb-r', 'data-i':String(i), tabindex:'0'}, sp.baris ? h('span', {class:'vzb-l', text:sp.baris[i]}) : null, h('span', {class:'vzb-v', html:inline(v)}));
      function on(){ rows.forEach(function(x){ x.classList.toggle('hl', x.getAttribute('data-i') === String(i)); }); }
      r.addEventListener('mouseenter', on); r.addEventListener('focus', on); r.addEventListener('click', on); rows.push(r); col.appendChild(r);
    });
    if (p.hasil) col.appendChild(h('div', {class:'vzb-res', text:p.hasil}));
    grid.appendChild(col);
  });
  box.appendChild(grid); return box;
};
/* tahap: bilah berwarna + penggeser; tahap terpilih tampil sebagai kartu; penanda "titik tak kembali" */
VZR.tahap = function(sp){
  var box = h('div', {class:'vz-tahap'}), T_ = sp.tahap, cur = 0, bar = h('div', {class:'vzt-bar', role:'tablist'}), card = h('div', {class:'vzt-card'}), rng;
  T_.forEach(function(t, i){
    var b = h('button', {type:'button', role:'tab', class:'vzt-seg ' + vzn(t.nada), onclick:function(){ set(i); }}, h('span', {class:'vzt-lab', text:t.label}));
    bar.appendChild(b);
    if (sp.batas && sp.batas.setelah === i) bar.appendChild(h('span', {class:'vzt-batas', title:sp.batas.teks}, h('i', {text:'⛔'}), h('em', {text:sp.batas.teks})));
  });
  rng = h('input', {type:'range', min:'0', max:String(T_.length - 1), value:'0', 'aria-label':'Geser untuk melihat tahap berikutnya'});
  rng.addEventListener('input', function(){ set(+rng.value); });
  function set(i){
    cur = i; rng.value = i; var t = T_[i];
    [].forEach.call(bar.querySelectorAll('.vzt-seg'), function(b, j){ b.setAttribute('aria-selected', String(j === i)); b.classList.toggle('on', j === i); b.classList.toggle('past', j < i); });
    card.className = 'vzt-card ' + vzn(t.nada); card.innerHTML = '';
    card.appendChild(h('div', {class:'vzt-t'}, h('b', {text:t.judul}), h('span', {class:'vzt-w', text:t.label})));
    if (t.butir && t.butir.length){ var ul = h('ul'); t.butir.forEach(function(x){ ul.appendChild(h('li', {html:inline(x)})); }); card.appendChild(ul); }
    if (t.catatan) card.appendChild(h('p', {class:'vzt-note', html:inline(t.catatan)}));
  }
  box.appendChild(bar); box.appendChild(rng); box.appendChild(card); set(0); return box;
};
/* kurva: garis mulus dari titik data; geser sumbu-x untuk membaca nilai tiap seri (gaya referensi: titik tersorot + label hasil) */
function vzMono(pts){ // interpolasi monoton (Fritsch-Carlson)
  var n = pts.length, d = [], m = [], i; for (i = 0; i < n - 1; i++) d.push((pts[i+1][1] - pts[i][1]) / (pts[i+1][0] - pts[i][0]));
  m[0] = d[0]; m[n-1] = d[n-2]; for (i = 1; i < n - 1; i++) m[i] = d[i-1] * d[i] <= 0 ? 0 : (d[i-1] + d[i]) / 2;
  for (i = 0; i < n - 1; i++){ if (d[i] === 0){ m[i] = m[i+1] = 0; continue; } var a = m[i] / d[i], b = m[i+1] / d[i], s = a*a + b*b; if (s > 9){ var t = 3 / Math.sqrt(s); m[i] = t*a*d[i]; m[i+1] = t*b*d[i]; } }
  return function(x){ if (x <= pts[0][0]) return pts[0][1]; if (x >= pts[n-1][0]) return pts[n-1][1]; var k = 0; while (x > pts[k+1][0]) k++; var h_ = pts[k+1][0] - pts[k][0], t2 = (x - pts[k][0]) / h_, t3 = t2*t2, t4 = t3*t2;
    return (2*t4 - 3*t3 + 1) * pts[k][1] + (t4 - 2*t3 + t2) * h_ * m[k] + (-2*t4 + 3*t3) * pts[k+1][1] + (t4 - t3) * h_ * m[k+1]; };
}
VZR.kurva = function(sp){
  var W = 640, H = 340, L = 56, R = 18, Tp = 16, B = 56, X = sp.x, Y = sp.y, box = h('div', {class:'vz-kurva'});
  function sx(v){ return L + (v - X.min) / (X.max - X.min) * (W - L - R); } function sy(v){ return H - B - (v - Y.min) / (Y.max - Y.min) * (H - B - Tp); }
  var svg = vzSvg('svg', {viewBox:'0 0 ' + W + ' ' + H, class:'vzk-svg', role:'img', 'aria-label':sp.judul});
  (Y.tanda || []).forEach(function(t){ svg.appendChild(vzSvg('line', {x1:L, x2:W - R, y1:sy(t.y), y2:sy(t.y), class:'vzk-grid'})); var tx = vzSvg('text', {x:L - 8, y:sy(t.y) + 5, class:'vzk-tk', 'text-anchor':'end'}); tx.textContent = t.t; svg.appendChild(tx); });
  (X.tanda || []).forEach(function(t){ var tx = vzSvg('text', {x:sx(t.x), y:H - B + 22, class:'vzk-tk', 'text-anchor':'middle'}); tx.textContent = t.t; svg.appendChild(tx); });
  svg.appendChild(vzSvg('line', {x1:L, x2:L, y1:Tp, y2:H - B, class:'vzk-ax'})); svg.appendChild(vzSvg('line', {x1:L, x2:W - R, y1:H - B, y2:H - B, class:'vzk-ax'}));
  var xl = vzSvg('text', {x:(L + W - R) / 2, y:H - 10, class:'vzk-al', 'text-anchor':'middle'}); xl.textContent = X.label; svg.appendChild(xl);
  var yl = vzSvg('text', {x:14, y:(Tp + H - B) / 2, class:'vzk-al', 'text-anchor':'middle', transform:'rotate(-90 14 ' + ((Tp + H - B) / 2) + ')'}); yl.textContent = Y.label; svg.appendChild(yl);
  var fns = sp.seri.map(function(s){ return vzMono(s.titik); });
  sp.seri.forEach(function(s, i){
    var d = '', x; for (x = X.min; x <= X.max + 1e-9; x += (X.max - X.min) / 120) d += (d ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + sy(fns[i](x)).toFixed(1);
    svg.appendChild(vzSvg('path', {d:d, class:'vzk-line', style:'stroke:' + vzColor(s.nada)}));
    s.titik.forEach(function(p){ svg.appendChild(vzSvg('circle', {cx:sx(p[0]), cy:sy(p[1]), r:4, style:'fill:' + vzColor(s.nada), class:'vzk-pt'})); });
  });
  var guide = vzSvg('line', {y1:Tp, y2:H - B, class:'vzk-guide'}), dots = sp.seri.map(function(s){ return vzSvg('circle', {r:8, class:'vzk-dot', style:'fill:' + vzColor(s.nada)}); });
  svg.appendChild(guide); dots.forEach(function(d){ svg.appendChild(d); });
  (sp.sorot || []).forEach(function(s){ var g = vzSvg('g', {}); g.appendChild(vzSvg('line', {x1:sx(s.x), x2:sx(s.x), y1:Tp, y2:H - B, class:'vzk-hl'})); var tx = vzSvg('text', {x:sx(s.x) + 6, y:H - B - 8, class:'vzk-hlt'}); tx.textContent = s.t; g.appendChild(tx); svg.appendChild(g); });
  box.appendChild(svg);
  var out = h('div', {class:'vzk-out'}), rng = h('input', {type:'range', min:String(X.min), max:String(X.max), step:String((X.max - X.min) / 100), value:String(sp.mulai != null ? sp.mulai : X.min), 'aria-label':'Geser untuk membaca nilai pada ' + X.label});
  function read(){
    var x = +rng.value; guide.setAttribute('x1', sx(x)); guide.setAttribute('x2', sx(x)); out.innerHTML = '';
    out.appendChild(h('div', {class:'vzk-x', text:X.label + ': ' + (X.max - X.min >= 20 ? Math.round(x) : Math.round(x * 10) / 10)}));
    sp.seri.forEach(function(s, i){ var y = fns[i](x); dots[i].setAttribute('cx', sx(x)); dots[i].setAttribute('cy', sy(y));
      var frac = Math.max(0, Math.min(1, (y - Y.min) / (Y.max - Y.min)));
      out.appendChild(h('div', {class:'vzk-row'}, h('span', {class:'vzk-nm', text:s.nama}), h('span', {class:'vzk-bar'}, h('i', {style:'width:' + (frac * 100) + '%;background:' + vzColor(s.nada)})), h('b', {class:'vzk-v', text:Y.kualitatif ? (frac < .25 ? 'rendah' : frac < .6 ? 'sedang' : 'tinggi') : (Math.round(y * 10) / 10) + (Y.satuan || '')}))); });
  }
  rng.addEventListener('input', read); box.appendChild(rng); box.appendChild(out); read();
  if (sp.kualitatif) box.appendChild(h('p', {class:'vz-hint', text:'Skema kualitatif: bentuk kurva menggambarkan tren, bukan angka hasil pengukuran.'}));
  return box;
};
/* pohon: cari diagnosis dari petunjuk (tanya-jawab bercabang) */
VZR.pohon = function(sp){
  var box = h('div', {class:'vz-pohon'}), path = [], now = sp.mulai;
  function draw(){
    box.innerHTML = ''; var n = sp.simpul[now];
    if (path.length){ var tr = h('ol', {class:'vzp-trail'}); path.forEach(function(p){ tr.appendChild(h('li', null, h('span', {text:sp.simpul[p.dari].tanya}), h('b', {text:p.jawab}))); }); box.appendChild(tr); }
    if (n.hasil){
      box.appendChild(h('div', {class:'vzp-res ' + vzn(n.nada || 'good')}, h('span', {class:'vzp-k', text:'Kemungkinan terbesar'}), h('b', {text:n.hasil}), n.alasan ? h('p', {html:inline(n.alasan)}) : null));
    } else {
      box.appendChild(h('div', {class:'vzp-q'}, h('b', {text:n.tanya})));
      var ops = h('div', {class:'vzp-ops'}); n.opsi.forEach(function(o){ ops.appendChild(h('button', {type:'button', class:'btn', onclick:function(){ path.push({dari:now, jawab:o.t}); now = o.ke; draw(); }}, o.t)); }); box.appendChild(ops);
    }
    var tl = h('div', {class:'vz-tools'}); if (path.length) tl.appendChild(h('button', {class:'btn sm', type:'button', onclick:function(){ var p = path.pop(); now = p.dari; draw(); }}, '← Kembali')); tl.appendChild(h('button', {class:'btn sm', type:'button', onclick:function(){ path = []; now = sp.mulai; draw(); }}, '↻ Mulai lagi')); box.appendChild(tl);
  }
  draw(); return box;
};
/* hierarki: klasifikasi yang bisa dibuka-tutup */
VZR.hierarki = function(sp){
  var box = h('div', {class:'vz-hier'});
  function node(nd, lvl){
    var kids = nd.anak || [], li = h('li', {class:'vzh-n ' + vzn(nd.nada)});
    var head = h('button', {type:'button', class:'vzh-h', 'aria-expanded':String(lvl < 1)}, h('span', {class:'vzh-i', 'aria-hidden':'true', text:kids.length ? '▸' : '•'}), h('b', {text:nd.t}), nd.d ? h('span', {class:'vzh-d', html:inline(nd.d)}) : null);
    li.appendChild(head);
    if (kids.length){ var ul = h('ul', {class:'vzh-c'}); kids.forEach(function(k){ ul.appendChild(node(k, lvl + 1)); }); ul.hidden = lvl >= 1; li.appendChild(ul);
      head.addEventListener('click', function(){ ul.hidden = !ul.hidden; head.setAttribute('aria-expanded', String(!ul.hidden)); li.classList.toggle('open', !ul.hidden); }); if (!ul.hidden) li.classList.add('open'); }
    return li;
  }
  var ul0 = h('ul', {class:'vzh-root'}); ul0.appendChild(node(sp.akar, 0)); box.appendChild(ul0);
  box.appendChild(h('div', {class:'vz-tools'}, h('button', {class:'btn sm', type:'button', onclick:function(){ [].forEach.call(box.querySelectorAll('.vzh-c'), function(u){ u.hidden = false; u.parentNode.classList.add('open'); u.previousSibling.setAttribute('aria-expanded', 'true'); }); }}, 'Buka semua'),
    h('button', {class:'btn sm', type:'button', onclick:function(){ [].forEach.call(box.querySelectorAll('.vzh-c'), function(u, i){ u.hidden = i > 0; u.parentNode.classList.toggle('open', i === 0); u.previousSibling.setAttribute('aria-expanded', String(i === 0)); }); }}, 'Tutup semua')));
  return box;
};
/* zona: peta bagian (saluran/organ) berupa pita berbobot; ketuk bagian untuk melihat penyakitnya */
VZR.zona = function(sp){
  var box = h('div', {class:'vz-zona' + (sp.tegak ? ' tegak' : '')}), band = h('div', {class:'vzz-band'}), card = h('div', {class:'vzz-card'});
  function set(i){ var z = sp.zona[i]; [].forEach.call(band.children, function(b, j){ b.classList.toggle('on', i === j); b.setAttribute('aria-pressed', String(i === j)); });
    card.className = 'vzz-card ' + vzn(z.nada); card.innerHTML = ''; card.appendChild(h('div', {class:'vzt-t'}, h('b', {text:z.t}), z.sub ? h('span', {class:'vzt-w', text:z.sub}) : null));
    var ul = h('ul'); (z.butir || []).forEach(function(x){ ul.appendChild(h('li', {html:inline(x)})); }); card.appendChild(ul); }
  sp.zona.forEach(function(z, i){ band.appendChild(h('button', {type:'button', class:'vzz-seg ' + vzn(z.nada), style:'flex:' + (z.bobot || 1), 'aria-pressed':'false', onclick:function(){ set(i); }}, h('span', {text:z.t}))); });
  box.appendChild(band); box.appendChild(card); set(0); return box;
};
/* ===== visual tambahan Farmakologi: simulasi (model PK/PD), skema (SVG interaktif), kalkulator, pasangan ===== */
function vzFmt(v, d){ if (!isFinite(v)) return '–'; var a = Math.abs(v); d = d == null ? (a >= 100 ? 0 : a >= 10 ? 1 : a >= 1 ? 2 : 3) : d; return (Math.round(v * Math.pow(10, d)) / Math.pow(10, d)).toString().replace('.', ','); }
/* grafik garis generik: seri = [{fn, nama, nada, putus}], xr=[min,max], yr=[min,max]; penanda vertikal opsional */
function vzPlot(o){
  var W = 640, H = 330, L = 58, R = 16, Tp = 14, B = 54, box = h('div', {class:'vzsim-plot'});
  function sx(v){ return L + (v - o.xr[0]) / (o.xr[1] - o.xr[0]) * (W - L - R); } function sy(v){ return H - B - (v - o.yr[0]) / (o.yr[1] - o.yr[0]) * (H - B - Tp); }
  var svg = vzSvg('svg', {viewBox:'0 0 ' + W + ' ' + H, class:'vzk-svg', role:'img', 'aria-label':o.judul || 'grafik'}), dyn = vzSvg('g', {});
  (o.yt || []).forEach(function(t){ svg.appendChild(vzSvg('line', {x1:L, x2:W - R, y1:sy(t[0]), y2:sy(t[0]), class:'vzk-grid'})); var tx = vzSvg('text', {x:L - 8, y:sy(t[0]) + 5, class:'vzk-tk', 'text-anchor':'end'}); tx.textContent = t[1]; svg.appendChild(tx); });
  (o.xt || []).forEach(function(t){ var tx = vzSvg('text', {x:sx(t[0]), y:H - B + 22, class:'vzk-tk', 'text-anchor':'middle'}); tx.textContent = t[1]; svg.appendChild(tx); svg.appendChild(vzSvg('line', {x1:sx(t[0]), x2:sx(t[0]), y1:H - B, y2:H - B + 5, class:'vzk-ax'})); });
  svg.appendChild(vzSvg('line', {x1:L, x2:L, y1:Tp, y2:H - B, class:'vzk-ax'})); svg.appendChild(vzSvg('line', {x1:L, x2:W - R, y1:H - B, y2:H - B, class:'vzk-ax'}));
  var xl = vzSvg('text', {x:(L + W - R) / 2, y:H - 10, class:'vzk-al', 'text-anchor':'middle'}); xl.textContent = o.xl; svg.appendChild(xl);
  var yl = vzSvg('text', {x:14, y:(Tp + H - B) / 2, class:'vzk-al', 'text-anchor':'middle', transform:'rotate(-90 14 ' + ((Tp + H - B) / 2) + ')'}); yl.textContent = o.yl; svg.appendChild(yl);
  svg.appendChild(dyn); box.appendChild(svg);
  box.update = function(series, marks, vlines, hlines){
    dyn.innerHTML = '';
    (hlines || []).forEach(function(l){ dyn.appendChild(vzSvg('line', {x1:L, x2:W - R, y1:sy(l.y), y2:sy(l.y), class:'vzk-hl', style:'stroke:' + vzColor(l.nada || 'info')})); if (l.t){ var tx = vzSvg('text', {x:W - R - 4, y:sy(l.y) - 5, class:'vzk-hlt', 'text-anchor':'end', style:'fill:' + vzColor(l.nada || 'info')}); tx.textContent = l.t; dyn.appendChild(tx); } });
    (vlines || []).forEach(function(l){ dyn.appendChild(vzSvg('line', {x1:sx(l.x), x2:sx(l.x), y1:Tp, y2:H - B, class:'vzk-hl', style:'stroke:' + vzColor(l.nada || 'info')})); if (l.t){ var tx = vzSvg('text', {x:sx(l.x) + 5, y:Tp + 14, class:'vzk-hlt', style:'fill:' + vzColor(l.nada || 'info')}); tx.textContent = l.t; dyn.appendChild(tx); } });
    series.forEach(function(s){ var d = '', x, n = 160; for (x = o.xr[0]; x <= o.xr[1] + 1e-9; x += (o.xr[1] - o.xr[0]) / n){ var y = Math.max(o.yr[0] - (o.yr[1] - o.yr[0]) * .05, Math.min(o.yr[1] + (o.yr[1] - o.yr[0]) * .05, s.fn(x))); d += (d ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + sy(y).toFixed(1); }
      dyn.appendChild(vzSvg('path', {d:d, class:'vzk-line', style:'stroke:' + vzColor(s.nada) + (s.putus ? ';stroke-dasharray:7 6' : '')})); });
    (marks || []).forEach(function(m){ dyn.appendChild(vzSvg('circle', {cx:sx(m.x), cy:sy(m.y), r:7, class:'vzk-dot', style:'fill:' + vzColor(m.nada || 'good')})); });
  };
  return box;
}
var VZSIM = {};
VZSIM.infus = {
  judul:'Infus konstan sampai steady state',
  params:[{k:'t', l:'Waktu sejak infus dimulai', u:'× t½', min:0, max:5.5, step:.05, v:4}, {k:'th', l:'Waktu paruh obat (t½)', u:'jam', min:1, max:24, step:.5, v:8}, {k:'stop', l:'Hentikan infus pada (0 = tidak dihentikan)', u:'× t½', min:0, max:5, step:.1, v:0}],
  xr:[0, 6], yr:[0, 1.05], xl:'Jumlah waktu paruh (n × t½)', yl:'% kadar steady state (Css)', xt:[[0,'0'],[1,'1'],[2,'2'],[3,'3'],[4,'4'],[5,'5'],[6,'6']], yt:[[0,'0%'],[.25,'25%'],[.5,'50%'],[.75,'75%'],[1,'100%']],
  run:function(p){ var f = function(x){ return (p.stop > 0 && x > p.stop) ? (1 - Math.pow(2, -p.stop)) * Math.pow(2, -(x - p.stop)) : 1 - Math.pow(2, -x); }, c = f(p.t);
    return {series:[{fn:f, nada:'info'}], marks:[{x:p.t, y:c, nada:'good'}], v:[{x:p.t, nada:'good', t:vzFmt(c * 100) + '%'}], h:[{y:1, nada:'warn', t:'Css (100%)'}],
      out:[['Waktu', vzFmt(p.t) + ' × t½ = ' + vzFmt(p.t * p.th) + ' jam'], ['Kadar saat itu', vzFmt(c * 100) + '% dari Css'], ['Aturan praktis', '1 t½ = 50% · 2 = 75% · 3 = 87,5% · 4 = 93,75% · 5 ≈ 97%']]}; }
};
VZSIM.peluruhan = {
  judul:'Dosis IV tunggal: kadar turun setengah tiap t½',
  params:[{k:'D', l:'Dosis IV', u:'mg', min:10, max:500, step:10, v:150}, {k:'Vd', l:'Volume distribusi (Vd)', u:'L', min:5, max:200, step:1, v:50}, {k:'th', l:'Waktu paruh (t½)', u:'jam', min:1, max:24, step:.5, v:6}, {k:'t', l:'Waktu sesudah dosis', u:'jam', min:0, max:48, step:.5, v:6}],
  xr:[0, 48], yr:[0, 1], yfn:function(p){ return [0, p.D / p.Vd * 1.08]; }, xl:'Waktu (jam)', yl:'Kadar plasma (mg/L)', xt:[[0,'0'],[12,'12'],[24,'24'],[36,'36'],[48,'48']],
  run:function(p){ var c0 = p.D / p.Vd, f = function(x){ return c0 * Math.pow(2, -x / p.th); }, c = f(p.t);
    return {series:[{fn:f, nada:'info'}], marks:[{x:p.t, y:c, nada:'good'}], v:[{x:p.t, nada:'good'}], h:[{y:c0, nada:'warn', t:'C₀ = D ÷ Vd'}],
      out:[['C₀ (sesaat sesudah IV)', vzFmt(c0) + ' mg/L  (= ' + p.D + ' ÷ ' + p.Vd + ')'], ['Kadar pada ' + vzFmt(p.t) + ' jam', vzFmt(c) + ' mg/L  (' + vzFmt(c / c0 * 100) + '% tersisa)'], ['Jumlah t½ terlewati', vzFmt(p.t / p.th)]]}; }
};
VZSIM.multidosis = {
  judul:'Dosis berulang: akumulasi dan steady state',
  params:[{k:'th', l:'Waktu paruh (t½)', u:'jam', min:2, max:24, step:1, v:8}, {k:'tau', l:'Interval pemberian (τ)', u:'jam', min:2, max:24, step:1, v:8}],
  xr:[0, 96], yr:[0, 3.2], xl:'Waktu (jam)', yl:'Kadar relatif (1 = kadar puncak dosis pertama)', xt:[[0,'0'],[24,'24'],[48,'48'],[72,'72'],[96,'96']], yt:[[0,'0'],[1,'1'],[2,'2'],[3,'3']],
  run:function(p){ var k = Math.LN2 / p.th, f = function(x){ var s = 0, n; for (n = 0; n * p.tau <= x; n++) s += Math.exp(-k * (x - n * p.tau)); return s; }, R = 1 / (1 - Math.exp(-k * p.tau));
    return {series:[{fn:f, nada:'info'}], marks:[], v:[{x:4 * p.th, nada:'warn', t:'≈ 4 t½'}], h:[{y:R, nada:'bad', t:'puncak steady state = ' + vzFmt(R)}],
      out:[['Faktor akumulasi (R)', vzFmt(R) + '×  (= 1 ÷ (1 − e^(−k·τ)))'], ['Steady state tercapai', '± ' + vzFmt(4 * p.th) + '–' + vzFmt(5 * p.th) + ' jam (4–5 × t½), tidak bergantung interval'], ['Pesan', p.tau < p.th ? 'τ lebih pendek dari t½ → akumulasi besar, naik-turun kecil' : 'τ lebih panjang dari t½ → akumulasi kecil, naik-turun lebar']]}; }
};
VZSIM.ionisasi = {
  judul:'Ionisasi obat dan ion trapping (Henderson-Hasselbalch)',
  params:[{k:'pka', l:'pKa obat', u:'', min:1, max:12, step:.1, v:5}, {k:'ph', l:'pH lingkungan', u:'', min:0, max:14, step:.1, v:7}, {k:'asam', l:'Jenis (1 = asam lemah, 0 = basa lemah)', u:'', min:0, max:1, step:1, v:1}],
  xr:[0, 14], yr:[0, 1.02], xl:'pH', yl:'% obat bentuk tak terion (larut lemak)', xt:[[0,'0'],[2,'2'],[4,'4'],[6,'6'],[8,'8'],[10,'10'],[12,'12'],[14,'14']], yt:[[0,'0%'],[.5,'50%'],[1,'100%']],
  run:function(p){ var f = function(x){ return p.asam ? 1 / (1 + Math.pow(10, x - p.pka)) : 1 / (1 + Math.pow(10, p.pka - x)); }, c = f(p.ph);
    function row(n, ph){ return [n + ' (pH ' + ph + ')', vzFmt(f(ph) * 100) + '% tak terion → ' + (f(ph) > .5 ? 'mudah menembus membran' : 'terjebak sebagai ion')]; }
    return {series:[{fn:f, nada:'info'}], marks:[{x:p.ph, y:c, nada:'good'}], v:[{x:p.pka, nada:'warn', t:'pKa'}], h:[{y:.5, nada:'warn', t:'50% saat pH = pKa'}],
      out:[['Pada pH ' + vzFmt(p.ph), vzFmt(c * 100) + '% tak terion · ' + vzFmt((1 - c) * 100) + '% terion'], row('Lambung', 2), row('Plasma', 7.4), row('Urin asam', 5.5), row('Urin basa', 8), ['Kaidah', p.asam ? 'Asam lemah: pH naik → makin terion (urin dibasakan mengeluarkan salisilat)' : 'Basa lemah: pH turun → makin terion (urin diasamkan mengeluarkan amfetamin)']]}; }
};
VZSIM.ordenol = {
  judul:'Orde satu vs orde nol: kapan t½ konstan?',
  params:[{k:'c0', l:'Kadar awal', u:'(satuan relatif)', min:10, max:100, step:5, v:80}],
  xr:[0, 12], yr:[0, 105], xl:'Waktu (satuan relatif)', yl:'Kadar obat', xt:[[0,'0'],[3,'3'],[6,'6'],[9,'9'],[12,'12']], yt:[[0,'0'],[25,'25'],[50,'50'],[75,'75'],[100,'100']],
  run:function(p){ var k = .35, vm = 12, f1 = function(x){ return p.c0 * Math.exp(-k * x); }, f0 = function(x){ return Math.max(0, p.c0 - vm * x); }, th1 = Math.LN2 / k, th0 = p.c0 / (2 * vm);
    return {series:[{fn:f1, nada:'info', nama:'orde satu'}, {fn:f0, nada:'bad', nama:'orde nol'}], marks:[], v:[], h:[{y:p.c0 / 2, nada:'warn', t:'separuh kadar awal'}],
      out:[['Orde satu (biru)', 't½ = ' + vzFmt(th1) + ' (selalu sama, berapa pun dosisnya)'], ['Orde nol (merah)', 'turun linear 12/satuan waktu → t½ = ' + vzFmt(th0) + ' (naikkan kadar awal, t½ memanjang!)'], ['Contoh klinis', 'Orde nol: etanol, fenitoin dosis tinggi, aspirin dosis tinggi (enzim jenuh)']]}; }
};
VZSIM.dosisrespons = {
  judul:'Kurva dosis-respons: potensi, efikasi, agonis parsial, antagonis',
  params:[{k:'ec', l:'Obat A: EC50 (log10 dosis)', u:'', min:-1, max:2.5, step:.05, v:0.3}, {k:'em', l:'Obat A: efikasi maksimal (Emax)', u:'%', min:10, max:100, step:1, v:100}, {k:'ecb', l:'Obat B: EC50 (log10 dosis)', u:'', min:-1, max:2.5, step:.05, v:1.3}, {k:'ant', l:'Antagonis kompetitif pada obat A (0 = tanpa)', u:'× geser kanan', min:0, max:3, step:.1, v:0}, {k:'nk', l:'Antagonis non-kompetitif pada obat A (0 = tanpa)', u:'% Emax hilang', min:0, max:90, step:5, v:0}],
  xr:[-1, 3], yr:[0, 105], xl:'Dosis obat (skala log)', yl:'Efek (% efek maksimal sistem)', xt:[[-1,'0,1'],[0,'1'],[1,'10'],[2,'100'],[3,'1000']], yt:[[0,'0'],[25,'25'],[50,'50'],[75,'75'],[100,'100']],
  run:function(p){ var sg = function(x, ec, em){ return em / (1 + Math.pow(10, ec - x)); }, A = function(x){ return sg(x, p.ec, p.em); }, Bf = function(x){ return sg(x, p.ecb, 100); }, Af = function(x){ return sg(x, p.ec + (p.ant > 0 ? Math.log10(1 + Math.pow(10, p.ant)) : 0), p.em * (1 - p.nk / 100)); };
    var ser = [{fn:A, nada:'info'}, {fn:Bf, nada:'good'}]; if (p.ant > 0 || p.nk > 0) ser.push({fn:Af, nada:'bad', putus:true});
    return {series:ser, marks:[{x:p.ec, y:p.em / 2, nada:'info'}, {x:p.ecb, y:50, nada:'good'}], v:[], h:[{y:50, nada:'warn', t:'50% efek maks'}],
      out:[['Potensi', p.ec < p.ecb ? 'Obat A lebih poten (EC50 lebih kecil, kurva lebih kiri)' : p.ec > p.ecb ? 'Obat B lebih poten' : 'Sama poten'], ['Efikasi', p.em < 100 ? 'Obat A = agonis parsial (Emax ' + p.em + '% < agonis penuh B)' : 'Keduanya agonis penuh (Emax sama)'], ['Antagonis', p.ant > 0 ? 'Kompetitif: kurva A bergeser ke KANAN, Emax tetap (bisa diatasi menaikkan dosis)' : p.nk > 0 ? 'Non-kompetitif: Emax A TURUN, kurva tidak sekadar bergeser' : 'Tanpa antagonis (garis putus merah muncul bila antagonis > 0)'], ['Ingat', 'Potensi = posisi kiri-kanan (EC50) · Efikasi = tinggi plateau (Emax)']]}; }
};
VZSIM.indeksterapi = {
  judul:'Indeks terapi: jarak antara efek terapi dan efek toksik',
  params:[{k:'ed', l:'ED50 (dosis efektif untuk 50% pasien), log10', u:'', min:-.5, max:2, step:.05, v:0.5}, {k:'td', l:'TD50 (dosis toksik untuk 50% pasien), log10', u:'', min:0, max:3, step:.05, v:1.5}, {k:'d', l:'Dosis yang diberikan, log10', u:'', min:-.5, max:3, step:.05, v:1}],
  xr:[-.5, 3], yr:[0, 102], xl:'Dosis (skala log)', yl:'% pasien yang terkena efek', xt:[[0,'1'],[1,'10'],[2,'100'],[3,'1000']], yt:[[0,'0'],[25,'25'],[50,'50'],[75,'75'],[100,'100']],
  run:function(p){ var sg = function(x, m){ return 100 / (1 + Math.pow(10, (m - x) * 3)); }, e = sg(p.d, p.ed), t = sg(p.d, p.td), ti = Math.pow(10, p.td - p.ed);
    return {series:[{fn:function(x){ return sg(x, p.ed); }, nada:'good'}, {fn:function(x){ return sg(x, p.td); }, nada:'bad'}], marks:[{x:p.d, y:e, nada:'good'}, {x:p.d, y:t, nada:'bad'}], v:[{x:p.d, nada:'info', t:'dosis'}], h:[],
      out:[['Indeks terapi (TD50 ÷ ED50)', vzFmt(ti) + (ti < 3 ? ' → sempit: pantau kadar plasma (mis. digoksin, litium, fenitoin, aminofilin, warfarin)' : ' → lebar: relatif aman')], ['Pada dosis ini', vzFmt(e) + '% pasien terbantu · ' + vzFmt(t) + '% mengalami toksisitas'], ['Hijau = efek terapi · Merah = efek toksik', 'Makin rapat kedua kurva, makin berbahaya']]}; }
};
VZR.simulasi = function(sp){
  var M = VZSIM[sp.model], box = h('div', {class:'vz-sim'}), vals = {}, ctrls = h('div', {class:'vzsim-ctrl'}), out = h('div', {class:'vzsim-out'}), plot;
  var params = M.params.filter(function(q){ return !(sp.sembunyi || []).some(function(k){ return k === q.k; }); }).map(function(q){ var o = {}; for (var k in q) o[k] = q[k]; if (sp.nilai && sp.nilai[q.k] != null) o.v = sp.nilai[q.k]; return o; });
  params.forEach(function(p){ vals[p.k] = p.v; });
  var lab = {};
  function upd(){
    var yr = M.yfn ? M.yfn(vals) : M.yr; plot.o.yr = yr; var r = M.run(vals); plot.update(r.series, r.marks, r.v, r.h);
    out.innerHTML = ''; r.out.forEach(function(x){ out.appendChild(h('div', {class:'vzsim-row'}, h('span', {class:'vzsim-k', text:x[0]}), h('b', {class:'vzsim-v', text:x[1]}))); });
    params.forEach(function(p){ lab[p.k].textContent = vzFmt(vals[p.k]) + (p.u ? ' ' + p.u : ''); });
  }
  plot = vzPlotBind(M, sp);
  params.forEach(function(p){
    var vl = h('b', {class:'vzsim-val'}), inp = h('input', {type:'range', min:String(p.min), max:String(p.max), step:String(p.step), value:String(p.v), 'aria-label':p.l});
    inp.addEventListener('input', function(){ vals[p.k] = +inp.value; upd(); }); lab[p.k] = vl;
    ctrls.appendChild(h('label', {class:'vzsim-c'}, h('span', {class:'vzsim-l', text:p.l}), vl, inp));
  });
  box.appendChild(plot); box.appendChild(ctrls); box.appendChild(out);
  box.appendChild(h('div', {class:'vz-tools'}, h('button', {class:'btn sm', type:'button', onclick:function(){ params.forEach(function(p){ vals[p.k] = p.v; }); [].forEach.call(ctrls.querySelectorAll('input'), function(i, n){ i.value = String(params[n].v); }); upd(); }}, '↺ Kembalikan nilai awal'), h('span', {class:'vz-hint', text:'Geser penggeser untuk melihat apa yang berubah.'})));
  upd(); return box;
};
function vzPlotBind(M, sp){ var o = {xr:M.xr, yr:M.yr, xl:M.xl, yl:M.yl, xt:M.xt, yt:M.yt, judul:sp.judul}, pl = vzPlot(o); pl.o = o; return pl; }
/* skema: SVG buatan sendiri, beberapa keadaan (tab); elemen ber-data-tip bisa diketuk */
VZR.skema = function(sp){
  var box = h('div', {class:'vz-skema'}), tabs = h('div', {class:'vzs-tabs', role:'tablist'}), stage = h('div', {class:'vzs-stage'}), tip = h('div', {class:'vzs-tip', 'aria-live':'polite'}), card = h('div', {class:'vzs-card'}), cur = 0;
  function set(i){
    cur = i; var p = sp.panel[i]; [].forEach.call(tabs.children, function(b, j){ b.classList.toggle('on', j === i); b.setAttribute('aria-selected', String(j === i)); });
    stage.innerHTML = p.svg; tip.textContent = p.tip || 'Ketuk bagian gambar yang bergaris putus-putus untuk membaca keterangannya.';
    [].forEach.call(stage.querySelectorAll('[data-tip]'), function(e){ e.setAttribute('tabindex', '0'); e.classList.add('vzs-hot'); function on(){ tip.textContent = e.getAttribute('data-tip'); [].forEach.call(stage.querySelectorAll('.vzs-sel'), function(x){ x.classList.remove('vzs-sel'); }); e.classList.add('vzs-sel'); } e.addEventListener('click', on); e.addEventListener('keydown', function(ev){ if (ev.key === 'Enter' || ev.key === ' '){ ev.preventDefault(); on(); } }); });
    card.className = 'vzs-card ' + vzn(p.nada); card.innerHTML = ''; card.appendChild(h('div', {class:'vzt-t'}, h('b', {text:p.judul}), p.sub ? h('span', {class:'vzt-w', text:p.sub}) : null));
    if (p.butir && p.butir.length){ var ul = h('ul'); p.butir.forEach(function(x){ ul.appendChild(h('li', {html:inline(x)})); }); card.appendChild(ul); }
  }
  sp.panel.forEach(function(p, i){ tabs.appendChild(h('button', {type:'button', role:'tab', class:'vzs-tab ' + vzn(p.nada), onclick:function(){ set(i); }}, p.tab || p.judul)); });
  box.appendChild(tabs); box.appendChild(stage); box.appendChild(tip); box.appendChild(card);
  if (sp.panel.length > 1) box.appendChild(h('div', {class:'vz-tools'}, h('button', {class:'btn sm', type:'button', onclick:function(){ set((cur + sp.panel.length - 1) % sp.panel.length); }}, '← Sebelumnya'), h('button', {class:'btn sm primary', type:'button', onclick:function(){ set((cur + 1) % sp.panel.length); }}, 'Berikutnya →')));
  set(0); return box;
};
/* kalkulator: isi angka, lihat langkah hitung satu per satu */
VZR.kalkulator = function(sp){
  var box = h('div', {class:'vz-kalk'}), vals = {}, inputs = h('div', {class:'vzc-in'}), steps = h('ol', {class:'vzc-steps'}), res = h('div', {class:'vzc-res'}), fields = {};
  (sp.input || []).forEach(function(f){ vals[f.k] = f.v; var inp = h('input', {type:'number', step:String(f.step || 'any'), value:String(f.v), inputmode:'decimal', 'aria-label':f.l}); inp.addEventListener('input', function(){ vals[f.k] = parseFloat(inp.value.replace(',', '.')); calc(); }); fields[f.k] = inp;
    inputs.appendChild(h('label', {class:'vzc-f'}, h('span', {text:f.l}), h('span', {class:'vzc-iw'}, inp, f.u ? h('em', {text:f.u}) : null))); });
  function ev(expr, env){ try { var ks = Object.keys(env); return Function.apply(null, ks.concat('return (' + expr + ');')).apply(null, ks.map(function(k){ return env[k]; })); } catch (e){ return NaN; } }
  function calc(){
    var env = {}; for (var k in vals) env[k] = vals[k]; steps.innerHTML = '';
    (sp.langkah || []).forEach(function(s, i){ var v = ev(s.f, env); env[s.k || ('s' + i)] = v; steps.appendChild(h('li', null, h('span', {class:'vzc-sl', text:s.l}), h('code', {text:s.tampil || s.f.replace(/\*/g, ' × ').replace(/\//g, ' ÷ ')}), h('b', {text:'= ' + (typeof v === 'string' ? v : vzFmt(v)) + (s.u ? ' ' + s.u : '')}))); });
    var r = sp.hasil ? ev(sp.hasil.f, env) : NaN; res.innerHTML = ''; if (sp.hasil) res.appendChild(h('div', {class:'vzc-r'}, h('span', {text:sp.hasil.l}), h('b', {text:(typeof r === 'string' ? r : vzFmt(r)) + (sp.hasil.u ? ' ' + sp.hasil.u : '')}))); if (sp.hasil && sp.hasil.catatan) res.appendChild(h('p', {class:'vz-hint', text:sp.hasil.catatan}));
  }
  box.appendChild(inputs);
  if (sp.contoh && sp.contoh.length){ var ex = h('div', {class:'vz-tools'}, h('span', {class:'vz-hint', text:'Contoh soal:'})); sp.contoh.forEach(function(c){ ex.appendChild(h('button', {class:'btn sm', type:'button', onclick:function(){ for (var k in c.nilai){ vals[k] = c.nilai[k]; fields[k].value = String(c.nilai[k]); } calc(); }}, c.nama)); }); box.appendChild(ex); }
  box.appendChild(steps); box.appendChild(res); calc(); return box;
};
/* pasangan: cocokkan kiri-kanan; benar = terkunci hijau */
VZR.pasangan = function(sp){
  var box = h('div', {class:'vz-pas'}), n = sp.pasangan.length, L = h('div', {class:'vzp2-col'}), Rr = h('div', {class:'vzp2-col'}), sel = null, ok = 0, bad = 0, st = h('div', {class:'vz-tools'}), msg = h('b', {class:'vzp2-msg'});
  var order = sp.pasangan.map(function(_, i){ return i; }).sort(function(a, b){ return ((a * 7 + 3) % n) - ((b * 7 + 3) % n) || a - b; });
  if (n > 2 && order.every(function(v, i){ return v === i; })) order.reverse();
  function stat(){ msg.textContent = 'Benar ' + ok + '/' + n + ' · salah ' + bad + (ok === n ? ' · 🎉 Semua cocok!' : ''); }
  var lb = [], rb = [];
  sp.pasangan.forEach(function(p, i){ var b = h('button', {type:'button', class:'vzp2-b', 'data-i':String(i), html:inline(p.a)}); b.addEventListener('click', function(){ if (b.disabled) return; if (sel) sel.classList.remove('sel'); sel = b; b.classList.add('sel'); }); lb.push(b); L.appendChild(b); });
  order.forEach(function(i){ var b = h('button', {type:'button', class:'vzp2-b', 'data-i':String(i), html:inline(sp.pasangan[i].b)}); b.addEventListener('click', function(){
    if (b.disabled || !sel) return; var a = sel; sel = null; a.classList.remove('sel');
    if (a.getAttribute('data-i') === b.getAttribute('data-i')){ a.disabled = b.disabled = true; a.classList.add('ok'); b.classList.add('ok'); ok++; } else { bad++; a.classList.add('no'); b.classList.add('no'); setTimeout(function(){ a.classList.remove('no'); b.classList.remove('no'); }, 700); }
    stat(); }); rb.push(b); Rr.appendChild(b); });
  box.appendChild(h('p', {class:'vz-hint', text:sp.petunjuk || 'Ketuk satu kotak di kiri, lalu pasangannya di kanan.'})); box.appendChild(h('div', {class:'vzp2-grid'}, L, Rr));
  st.appendChild(msg); st.appendChild(h('button', {class:'btn sm', type:'button', onclick:function(){ lb.concat(rb).forEach(function(b){ b.disabled = false; b.className = 'vzp2-b'; }); ok = bad = 0; sel = null; stat(); }}, '↻ Ulangi')); box.appendChild(st); stat(); return box;
};
function compViz(v){
  var hdr = h('header', null, h('h4', {text:v.judul}), h('span', {class:'badge-skema', text:v.tipe === 'spec' ? 'Visual interaktif (ilustrasi belajar)' : 'Ilustrasi belajar'}),
      v.statusVisual === 'perlu-dicek' ? h('span', {class:'chip warn', title:(v.sumberCek || '') + (v.istilahHilang && v.istilahHilang.length ? ' | Istilah belum ada di teks bab: ' + v.istilahHilang.join(', ') : ''), text:'⚠️ perlu dicek'}) : h('span', {class:'chip', title:(v.sumberCek || '') + (v.luarBab ? ' | Sebagian dari luar bab: ' + v.luarBab : ''), text:v.luarBab ? '✓ selaras bab (+ sebagian dari textbook)' : '✓ selaras dengan bab'}));
  var body = v.tipe === 'spec' ? (VZR[v.spec.jenis] ? VZR[v.spec.jenis](v.spec) : h('p', {text:'Jenis visual tidak dikenal: ' + v.spec.jenis})) : h('div', {html:v.html});
  return h('div', {class:'vzbox' + (v.tipe === 'spec' ? ' vzs' : '')}, hdr, body, h('p', {class:'cap', text:v.caption}));
}
function compKotak(k){
  var m = {intuisi:['💡','Intuisi'], mikroskop:['🔬','Yang tampak di mikroskop'], klinis:['🩺','Klinis'], ujian:['⭐','Poin ujian'], cek:['⚠️','Perlu dicek']}[k.jenis] || ['•', k.jenis];
  return h('div', {class:'kotak ' + k.jenis, role:'note'}, h('span', {class:'ico', 'aria-hidden':'true', text:m[0]}),
    h('div', null, h('span', {class:'tt', text:m[1]}), h('div', {html:inline(k.isi)})));
}
function compRantai(r){
  var n = 1, box = h('div', {class:'rantai'}), ol = h('ol');
  box.appendChild(h('h4', {text:'Rantai sebab-akibat: pikirkan dulu, lalu buka'}));
  box.appendChild(ol);
  var tools = h('div', {class:'tbtools'});
  function draw(){
    ol.innerHTML = '';
    r.forEach(function(s, i){
      if (i < n){
        ol.appendChild(h('li', {class:'step'}, h('span', {class:'n', text:String(i + 1)}),
          h('div', null, h('div', {html:inline(s.langkah)}), s.kenapa ? h('span', {class:'why', html:'<b>Kenapa:</b> ' + inline(s.kenapa)}) : null)));
      } else if (i === n){
        ol.appendChild(h('li', {class:'step'}, h('span', {class:'n', text:'?'}),
          h('div', {class:'tebak'}, h('p', {text:'🤔 ' + (s.tanya || 'Menurutmu selanjutnya apa?')}),
            h('button', {class:'btn sm primary', type:'button', onclick:function(){ n++; draw(); }}, 'Tampilkan jawabannya'))));
      }
    });
    tools.innerHTML = '';
    if (n < r.length) tools.appendChild(h('button', {class:'btn sm', type:'button', onclick:function(){ n = r.length; draw(); }}, 'Buka semua langkah'));
    else tools.appendChild(h('button', {class:'btn sm', type:'button', onclick:function(){ n = 1; draw(); }}, 'Ulangi dari awal'));
  }
  draw(); box.appendChild(tools);
  return box;
}
function compTabel(t){
  var wrap = h('div', {class:'tblwrap'}), guess = false, hl = -1;
  wrap.appendChild(h('h4', {text:t.judul}));
  var sc = h('div', {class:'tscroll'}), tools = h('div', {class:'tbtools'});
  function draw(){
    sc.innerHTML = '';
    var tb = h('table'), th = h('thead'), tr = h('tr');
    t.kolom.forEach(function(c, j){
      var b = h('button', {type:'button', 'aria-label':'Sorot kolom ' + (c || j + 1), 'aria-pressed':hl === j ? 'true' : 'false', onclick:function(){ hl = hl === j ? -1 : j; draw(); }}, c || ' ');
      tr.appendChild(h('th', {class:hl === j ? 'hl' : '', scope:'col'}, b));
    });
    th.appendChild(tr); tb.appendChild(th);
    var tbd = h('tbody');
    t.baris.forEach(function(row){
      var r = h('tr');
      row.forEach(function(cell, j){
        var td = h('td', {class:(hl === j ? 'hl ' : '') + (guess && j > 0 && cell ? 'cover' : ''), html:inline(cell || '')});
        if (guess && j > 0 && cell){
          td.setAttribute('tabindex', '0'); td.setAttribute('role', 'button'); td.setAttribute('aria-label', 'Ketuk untuk membuka jawaban');
          var open = function(){ td.classList.remove('cover'); td.removeAttribute('role'); td.removeAttribute('tabindex'); };
          td.addEventListener('click', open); td.addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); open(); } });
        }
        r.appendChild(td);
      });
      tbd.appendChild(r);
    });
    tb.appendChild(tbd); sc.appendChild(tb);
    tools.innerHTML = '';
    tools.appendChild(h('button', {class:'btn sm', type:'button', 'aria-pressed':guess ? 'true' : 'false', onclick:function(){ guess = !guess; draw(); }}, guess ? 'Keluar dari mode tebak' : '🙈 Tutup isi lalu tebak'));
    if (guess) tools.appendChild(h('button', {class:'btn sm', type:'button', onclick:function(){ draw(); }}, 'Tutup ulang semua'));
    tools.appendChild(h('span', {class:'chip', text:'Ketuk judul kolom untuk menyorot'}));
  }
  draw(); wrap.appendChild(sc); wrap.appendChild(tools);
  return wrap;
}

/* ========== tooltip istilah & koreksi ========== */
var tip = null;
function hideTip(){ if (tip){ tip.remove(); tip = null; } }
document.addEventListener('click', function(e){
  var t = e.target.closest && e.target.closest('.term');
  var ed = e.target.closest && e.target.closest('.ed');
  if (ed){
    var nx = ed.nextElementSibling;
    if (nx && nx.classList.contains('ed-note')){ nx.remove(); ed.setAttribute('aria-expanded', 'false'); }
    else { ed.insertAdjacentElement('afterend', h('span', {class:'ed-note', role:'note', text:ed.getAttribute('data-ed')})); ed.setAttribute('aria-expanded', 'true'); }
    return;
  }
  if (t){
    hideTip();
    var g = GL[t.getAttribute('data-k')]; if (!g) return;
    tip = h('div', {class:'tip', role:'tooltip'}, h('b', {text:g.t}), g.a);
    document.body.appendChild(tip);
    var r = t.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
    var left = Math.max(8, Math.min(window.innerWidth - tw - 8, r.left)), top = r.bottom + 6;
    if (top + th > window.innerHeight - 8) top = Math.max(8, r.top - th - 6);
    tip.style.left = left + 'px'; tip.style.top = top + 'px';
    e.stopPropagation();
    return;
  }
  hideTip();
}, true);
document.addEventListener('keydown', function(e){ if (e.key === 'Escape') hideTip(); });
window.addEventListener('scroll', hideTip, {passive:true});

var TERMRX = null, TERMMAP = {};
(function(){
  var alts = [];
  C.glosarium.forEach(function(g){ (g.cari || []).forEach(function(a){
    var acr = /^[A-Z0-9&-]{2,6}$/.test(a); TERMMAP[(acr ? '=' : '') + (acr ? a : a.toLowerCase())] = g.k; alts.push(a);
  }); });
  alts.sort(function(a, b){ return b.length - a.length; });
  TERMRX = new RegExp('(^|[^\\p{L}\\p{N}])(' + alts.map(function(a){ return a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')(?=$|[^\\p{L}\\p{N}])', 'giu');
})();
function termify(root){
  var used = {}, nodes = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode:function(n){
    var p = n.parentNode; if (!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
    if (p.closest('h2,h3,h4,button,a,.term,.ed,.ed-note,figcaption,.vzbox,th,.tip,textarea,.kotak .tt')) return NodeFilter.FILTER_REJECT;
    return NodeFilter.FILTER_ACCEPT; }});
  while (w.nextNode()) nodes.push(w.currentNode);
  nodes.forEach(function(n){
    var txt = n.nodeValue, out = null, last = 0, m; TERMRX.lastIndex = 0;
    while ((m = TERMRX.exec(txt))){
      var word = m[2], k = TERMMAP['=' + word] || TERMMAP[word.toLowerCase()];
      if (!k || used[k]) continue;
      if (/^[A-Z0-9&-]{2,6}$/.test(word) === false && TERMMAP['=' + word] === undefined && !TERMMAP[word.toLowerCase()]) continue;
      used[k] = 1;
      out = out || document.createDocumentFragment();
      var start = m.index + m[1].length;
      out.appendChild(document.createTextNode(txt.slice(last, start)));
      out.appendChild(h('button', {class:'term', type:'button', 'data-k':k, 'aria-label':'Arti istilah ' + word}, word));
      last = start + word.length;
    }
    if (out){ out.appendChild(document.createTextNode(txt.slice(last))); n.parentNode.replaceChild(out, n); }
  });
}

/* ========== lightbox ========== */
function lightbox(src, cap){
  var scale = 1, x = 0, y = 0, drag = null;
  var img = h('img', {src:src, alt:cap || ''}), stage = h('div', {class:'stage'}, img);
  function fit(){ var sw = stage.clientWidth, sh = stage.clientHeight, nw = img.naturalWidth || 1, nh = img.naturalHeight || 1; scale = Math.min(sw / nw, sh / nh, 1.6); x = 0; y = 0; ap(); }
  function ap(){ img.style.transform = 'translate(-50%,-50%) translate(' + x + 'px,' + y + 'px) scale(' + scale + ')'; }
  var close = function(){ ov.remove(); document.removeEventListener('keydown', kd); };
  var kd = function(e){ if (e.key === 'Escape') close(); if (e.key === '+') { scale *= 1.25; ap(); } if (e.key === '-') { scale /= 1.25; ap(); } };
  var ov = h('div', {class:'lb', role:'dialog', 'aria-modal':'true', 'aria-label':'Gambar diperbesar'},
    h('div', {class:'bar'}, h('button', {class:'btn sm', type:'button', onclick:close}, '✕ Tutup'),
      h('button', {class:'btn sm', type:'button', 'aria-label':'Perbesar', onclick:function(){ scale *= 1.3; ap(); }}, '＋'),
      h('button', {class:'btn sm', type:'button', 'aria-label':'Perkecil', onclick:function(){ scale /= 1.3; ap(); }}, '－'),
      h('button', {class:'btn sm', type:'button', onclick:fit}, 'Pas layar'),
      h('span', {text:'Geser untuk menggerakkan, roda/cubit untuk zoom'})),
    stage, h('p', {text:cap || ''}));
  stage.addEventListener('pointerdown', function(e){ drag = {x:e.clientX - x, y:e.clientY - y}; stage.setPointerCapture(e.pointerId); });
  stage.addEventListener('pointermove', function(e){ if (drag){ x = e.clientX - drag.x; y = e.clientY - drag.y; ap(); } });
  stage.addEventListener('pointerup', function(){ drag = null; });
  stage.addEventListener('wheel', function(e){ e.preventDefault(); scale *= e.deltaY < 0 ? 1.12 : 1 / 1.12; ap(); }, {passive:false});
  document.addEventListener('keydown', kd);
  document.body.appendChild(ov);
  if (img.complete) fit(); else img.addEventListener('load', fit);
}

/* ========== shell ========== */
var app = document.getElementById('app'), main, side, scrim;
function shell(){
  app.innerHTML = ''; app.className = 'app';
  var search = h('div', {class:'search'});
  var inp = h('input', {type:'search', id:'gsearch', placeholder:'Cari…', 'aria-label':'Cari istilah atau penyakit di seluruh catatan', autocomplete:'off'});
  var res = h('div', {class:'results', hidden:true});
  inp.addEventListener('input', function(){ T.gq = inp.value; doSearch(inp.value, res); });
  inp.addEventListener('focus', function(){ if (inp.value.length > 1) doSearch(inp.value, res); });
  document.addEventListener('click', function(e){ if (!search.contains(e.target)) res.hidden = true; });
  search.appendChild(inp); search.appendChild(res);
  var links = h('nav', {class:'toplinks', 'aria-label':'Menu utama'});
  [['Beranda','beranda'],['Bab',null],['Praktikum','praktikum'],['Latihan','latihan'],['Flashcard','kartu'],['Glosarium','glosarium']].filter(function(x){ return x[1] !== 'praktikum' || C.praktikum.daftar.length; }).forEach(function(x){
    links.appendChild(h('button', {type:'button', 'data-r':x[1] || 'bab', onclick:function(){ if (!x[1]) { toggleSide(true); return; } if (x[1] === 'praktikum'){ T.lesi = null; T.spot = null; } if (x[1] === 'latihan') T.qfilter = 'semua'; go(x[1]); }}, x[0]));
  });
  var top = h('header', {class:'topbar'},
    h('button', {class:'btn sm menu', type:'button', 'aria-label':'Buka daftar bab', onclick:function(){ toggleSide(true); }}, '☰'),
    h('span', {class:'brand', text:'Catatan Farmakologi'}), links, h('span', {class:'spacer'}), search,
    h('button', {class:'btn sm', type:'button', 'aria-label':'Pengaturan tampilan', onclick:openSettings}, 'Aa'));
  side = h('nav', {class:'sidebar', 'aria-label':'Daftar bab'});
  scrim = h('div', {class:'scrim', hidden:true, onclick:function(){ toggleSide(false); }});
  main = h('main', {id:'main'});
  app.appendChild(side); app.appendChild(top); app.appendChild(main); app.appendChild(scrim);
}
function markTop(){
  var r = location.hash.slice(1) || 'beranda'; var k = r.indexOf('bab-') === 0 ? 'bab' : (r === 'review' ? 'latihan' : (r.indexOf('praktikum') === 0 ? 'praktikum' : r));
  [].forEach.call(document.querySelectorAll('.toplinks button'), function(b){ if (b.getAttribute('data-r') === k) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
}
function toggleSide(o){ side.classList.toggle('open', o); scrim.hidden = !o; }
function navBtn(label, route, opts){
  opts = opts || {};
  var cur = location.hash.slice(1) === route;
  var b = h('button', {class:'navitem' + (opts.soon ? ' soon' : ''), type:'button', 'aria-current':cur ? 'page' : null, onclick:function(){ if (opts.soon) return; if (route.indexOf('praktikum') === 0){ T.lesi = null; T.spot = null; } if (route === 'latihan' || route === 'review'){ T.qfilter = 'semua'; T.qshow = 25; } go(route); toggleSide(false); }},
    opts.no != null ? h('span', {class:'no', text:String(opts.no)}) : null, h('span', {text:label}), opts.tag ? h('span', {class:'tag', text:opts.tag}) : null);
  if (opts.soon) b.setAttribute('aria-disabled', 'true');
  return b;
}
function babProgress(id){
  var b = C.bab[id]; if (!b) return null;
  var n = b.bagian.length, k = b.bagian.filter(function(s){ return S.status[secKey(id, s.id)] === 'paham'; }).length;
  return {n:n, k:k, p:pct(100 * k / n)};
}
function drawSide(){
  side.innerHTML = '';
  side.appendChild(h('div', {class:'brand', style:'padding:6px 8px;font-size:19px'}, 'Catatan Farmakologi'));
  side.appendChild(navBtn('🏠 Beranda', 'beranda'));
  var lastU = null;
  C.babList.forEach(function(b){
    if (b.ujian !== lastU){ lastU = b.ujian; var nU = C.babList.filter(function(x){ return x.ujian === b.ujian; }).length;
      side.appendChild(h('h2', {text:(b.ujian === 'UTB' ? 'UTB · sudah diujikan' : 'UAB · ujian berikutnya') + ' (' + nU + ' bab)'})); }
    var pr = babProgress(b.id);
    side.appendChild(navBtn(b.judul, 'bab-' + b.id, {no:b.no, soon:!b.ada, tag:b.ada ? null : 'segera'}));
    if (pr) side.appendChild(h('div', {class:'prog', title:pr.k + ' dari ' + pr.n + ' bagian sudah paham'}, h('i', {style:'width:' + pr.p + '%'})));
  });
  if (C.praktikum.daftar.length) side.appendChild(h('h2', {text:'Praktikum'}));
  C.praktikum.daftar.forEach(function(p){ side.appendChild(navBtn(p.judul, 'praktikum-' + p.id, {soon:!p.ada, tag:p.ada ? null : 'segera'})); });
  side.appendChild(h('h2', {text:'Alat belajar'}));
  var wrong = Object.keys(S.quiz).filter(function(k){ return S.quiz[k] && S.quiz[k].ok === false; }).length;
  side.appendChild(navBtn('📝 Latihan soal', 'latihan'));
  side.appendChild(navBtn('🔁 Review salah', 'review', {tag:wrong ? String(wrong) : null}));
  side.appendChild(navBtn('🗂️ Flashcard', 'kartu'));
  side.appendChild(navBtn('📖 Glosarium', 'glosarium'));
}

/* ========== router ========== */
function go(route){ if (location.hash.slice(1) === route) render(); else location.hash = route; }
window.addEventListener('hashchange', render);
function scrollToSec(id){ var el = document.getElementById('sec-' + id); if (!el) return; var d = Math.abs(el.getBoundingClientRect().top); el.scrollIntoView({behavior: d < 2500 && !matchMedia('(prefers-reduced-motion:reduce)').matches ? 'smooth' : 'auto', block:'start'}); }
function render(){
  hideTip();
  var r = location.hash.slice(1) || 'beranda';
  drawSide(); markTop(); main.innerHTML = '';
  var wrap = h('div', {class:'wrap'}); main.appendChild(wrap);
  if (r === 'beranda') viewHome(wrap);
  else if (r.indexOf('bab-') === 0){ var id = r.slice(4); if (C.bab[id]) viewBab(wrap, id); else viewSoon(wrap, id); }
  else if (r === 'latihan') viewQuiz(wrap, false);
  else if (r === 'review') viewQuiz(wrap, true);
  else if (r === 'kartu') viewCards(wrap);
  else if (r === 'glosarium') viewGloss(wrap);
  else if (r === 'praktikum' || r.indexOf('praktikum-') === 0){ T.pk = r === 'praktikum' ? 'p2' : r.slice(10); if (C.praktikum.mod[T.pk]) viewPrak(wrap); else viewHome(wrap); }
  else viewHome(wrap);
  window.scrollTo(0, 0);
}
function viewSoon(w, id){
  var b = C.babList.filter(function(x){ return x.id === id; })[0] || {judul:id};
  w.appendChild(h('div', {class:'hero'}, h('h1', {text:b.judul}), h('p', {text:'Catatan bab ini belum dikerjakan. Soal-soalnya sudah ada di Latihan soal.'}),
    h('button', {class:'btn primary', type:'button', onclick:function(){ go('beranda'); }}, 'Kembali ke beranda')));
}

/* ========== beranda ========== */
function viewHome(w){
  w.appendChild(h('div', {class:'hero'}, h('h1', {text:'Catatan Farmakologi'}),
    h('p', {text:'Dijelaskan dari nol, lengkap dengan gambar dari PPT dosen dan latihan soal tahun lalu. Bab yang sudah jadi tampil di bawah; sisanya dikerjakan bertahap.'})));
  var gr = h('div', {class:'grid'}), lastH = null;
  C.babList.filter(function(x){ return C.bab[x.id]; }).forEach(function(bi){ var bn = bi.id;
    if (bi.ujian !== lastH){ lastH = bi.ujian; gr.appendChild(h('h2', {style:'grid-column:1/-1;margin:14px 0 0', text:bi.ujian === 'UTB' ? 'UTB · sudah diujikan (catatan untuk yang mengulang)' : 'UAB · ujian berikutnya'})); }
    var B = C.bab[bn], pr = babProgress(bn), nq = C.soal.filter(function(q){ return q.bab === bn; }).length;
    gr.appendChild(h('button', {class:'card link', type:'button', onclick:function(){ go('bab-' + bn); }}, h('h3', {text:B.judul}), h('p', {text:B.bagian.length + ' bagian · ' + nq + ' soal · ' + pr.k + '/' + pr.n + ' sudah paham'}))); });
  C.praktikum.daftar.forEach(function(pk){ if (!pk.ada) return; var M = C.praktikum.mod[pk.id];
    gr.appendChild(h('button', {class:'card link', type:'button', onclick:function(){ T.lesi = null; T.spot = null; go('praktikum-' + pk.id); }}, h('h3', {text:'Praktikum ' + pk.id.toUpperCase()}), h('p', {text:M.lesi.length + ' lesi · Spot Test'}))); });
  gr.appendChild(h('button', {class:'card link', type:'button', onclick:function(){ T.qfilter = 'semua'; go('latihan'); }}, h('h3', {text:'Latihan soal'}), h('p', {text:C.soal.length + ' soal dengan kunci dan pembahasan'})));
  gr.appendChild(h('button', {class:'card link', type:'button', onclick:function(){ go('kartu'); }}, h('h3', {text:'Flashcard'}), h('p', {text:'Kotak Leitner 3 tingkat'})));
  w.appendChild(gr);
  w.appendChild(h('h2', {class:'h2s', text:'Cara membaca penandanya'}));
  w.appendChild(h('div', {class:'legend'}, h('span', {class:'chip sering', text:'🔴 Sering keluar (di atas rata-rata bab)'}), h('span', {class:'chip penting', text:'🟡 Penting'}), h('span', {class:'chip dasar', text:'🟢 Konsep dasar / jarang keluar'})));
  w.appendChild(h('p', {class:'prose', style:'color:var(--muted)', text:'Dihitung dari jumlah soal di tabulasi per sub-topik. Konsep dasar jarang ditanya langsung, tetapi dibutuhkan untuk memahami yang lain. Mode Kilat di dalam bab menyembunyikan bagian 🟢.'}));
}

/* ========== bab ========== */
function viewBab(w, id){
  var B = C.bab[id];
  w.appendChild(h('div', {class:'bab-head'}, h('h1', {text:B.judul}), h('div', {class:'sub', text:B.judulId + ' · Sumber: ' + B.sumberPpt})));
  var tools = h('div', {class:'tools', role:'toolbar', 'aria-label':'Pengaturan baca bab'});
  var seg = h('div', {class:'seg', role:'group', 'aria-label':'Kedalaman baca'});
  [['nol','Dari nol'],['standar','Standar'],['ringkas','Ringkas']].forEach(function(d){
    seg.appendChild(h('button', {type:'button', 'aria-pressed':S.depth === d[0] ? 'true' : 'false', onclick:function(){ S.depth = d[0]; store.set('depth', d[0]); render(); }}, d[1]));
  });
  tools.appendChild(seg);
  tools.appendChild(h('button', {class:'btn', type:'button', 'aria-pressed':S.kilat ? 'true' : 'false', title:'Sembunyikan bagian 🟢, sisakan 🔴🟡', onclick:function(){ S.kilat = !S.kilat; store.set('kilat', S.kilat); render(); }}, '⚡ Kilat'));
  if (B.peta) tools.appendChild(h('button', {class:'btn', type:'button', 'aria-pressed':T.peta ? 'true' : 'false', onclick:function(){ T.peta = !T.peta; render(); }}, 'Peta konsep'));
  w.appendChild(tools);
  if (T.peta && B.peta) w.appendChild(petaView(B));
  var pm = B.pembuka;
  var pb = h('div', {class:'pembuka'}, h('h2', {text:'Kasus pembuka'}), h('p', {style:'margin:0 0 12px', text:pm.pertanyaan}),
    h('button', {class:'btn sm', type:'button', onclick:function(){ scrollToSec(pm.jawabanDiBagian); }}, 'Lompat ke jawabannya'));
  w.appendChild(pb);

  var adaPenting = B.bagian.some(function(s){ return s.penekanan !== 'dasar'; });   /* bab yang semua bagiannya 🟢 tetap ditampilkan penuh di mode Kilat */
  var secs = B.bagian.filter(function(s){ return !(S.kilat && adaPenting && s.penekanan === 'dasar'); });
  var hidden = B.bagian.length - secs.length;
  if (S.kilat) w.appendChild(h('p', {style:'margin:0 0 14px'}, h('span', {class:'chip dasar', text:adaPenting ? 'Mode Kilat: ' + hidden + ' bagian 🟢 disembunyikan' : 'Mode Kilat: tidak ada bagian 🔴🟡 di bab ini, semua bagian ditampilkan'})));
  var toc = h('details', {class:'toc'}), sm = h('summary', {text:'Daftar isi'});
  toc.appendChild(sm);
  if (window.innerWidth >= 960) toc.open = true;
  var ol = h('ol'), nomor = {}; B.bagian.forEach(function(s, i){ nomor[s.id] = i + 1; });
  secs.forEach(function(s){
    var st = S.status[secKey(id, s.id)];
    ol.appendChild(h('li', null, h('a', {href:'#' + location.hash.slice(1), 'data-id':s.id, onclick:function(e){ e.preventDefault(); scrollToSec(s.id); if (window.innerWidth < 960) toc.open = false; }},
      h('span', {class:'n', text:String(nomor[s.id])}), h('span', {text:s.judul.split(':')[0]}), h('span', {class:'st', text:st === 'paham' ? '✓' : st === 'ulang' ? '↻' : ''}))));
  });
  toc.appendChild(ol);
  var pg = babProgress(id);
  toc.appendChild(h('div', {class:'dibaca'}, h('span', {text:'Sudah paham'}), h('div', {class:'prog'}, h('i', {style:'width:' + pg.p + '%'})), h('span', {text:pg.k + '/' + pg.n})));
  var layout = h('div', {class:'layout'}); var content = h('div', {style:'min-width:0'});
  layout.appendChild(toc); layout.appendChild(content); w.appendChild(layout);
  secs.forEach(function(s){ content.appendChild(drawSec(id, s, nomor[s.id])); });
  setupToc(toc, secs);
}
function setupToc(toc, secs){
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){ if (e.isIntersecting){
      toc.querySelectorAll('a').forEach(function(a){ a.classList.toggle('active', a.getAttribute('data-id') === e.target.getAttribute('data-id')); });
    } });
  }, {rootMargin:'-20% 0px -70% 0px'});
  secs.forEach(function(s){ var el = document.getElementById('sec-' + s.id); if (el) io.observe(el); });
}
function petaView(B){
  var p = B.peta, ns = {}; p.nodes.forEach(function(n){ ns[n.id] = n; });
  var svg = '<svg viewBox="0 0 ' + p.viewBox[0] + ' ' + p.viewBox[1] + '" role="group" aria-label="Peta konsep bab. Ketuk kotak untuk lompat ke bagiannya.">';
  p.edges.forEach(function(e){ var a = ns[e[0]], b = ns[e[1]]; var x1 = a.x + a.w / 2, y1 = a.y + a.h, x2 = b.x + b.w / 2, y2 = b.y;
    svg += '<path class="edge" d="M' + x1 + ' ' + y1 + ' C' + x1 + ' ' + (y1 + 22) + ' ' + x2 + ' ' + (y2 - 22) + ' ' + x2 + ' ' + y2 + '"/>'; });
  p.kolom.forEach(function(c){ svg += '<text class="col" x="' + c.x + '" y="' + c.y + '">' + esc(c.teks) + '</text>'; });
  p.nodes.forEach(function(n){ svg += '<g class="nd ' + n.warna + '" tabindex="0" role="button" aria-label="' + esc(n.label) + '" data-id="' + n.id + '"><rect x="' + n.x + '" y="' + n.y + '" width="' + n.w + '" height="' + n.h + '" rx="10"/><text x="' + (n.x + n.w / 2) + '" y="' + (n.y + n.h / 2 + 5) + '" text-anchor="middle">' + esc(n.label.length > 20 ? n.label.slice(0, 18) + '…' : n.label) + '</text></g>'; });
  svg += '</svg>';
  var box = h('div', {class:'petabox', html:svg});
  box.addEventListener('click', function(e){ var g = e.target.closest('.nd'); if (g) scrollToSec(g.getAttribute('data-id')); });
  box.addEventListener('keydown', function(e){ var g = e.target.closest && e.target.closest('.nd'); if (g && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); scrollToSec(g.getAttribute('data-id')); } });
  return box;
}
function soalOf(secId, bid){ return C.soal.filter(function(s){ return s.bab === bid && s.subtopik === secId; }); }
function drawSec(bid, s, no){
  var em = emph(s.penekanan), sec = h('section', {class:'bagian', id:'sec-' + s.id, 'data-id':s.id, 'aria-labelledby':'h-' + s.id});
  var tl = h('div', {style:'min-width:0'}, h('h2', {id:'h-' + s.id, text:s.judul}),
    h('div', {class:'meta'}, h('span', {class:'chip ' + s.penekanan, text:em.i + ' ' + em.t + (s.frekuensiSoal ? ' · ±' + s.frekuensiSoal + ' soal' : '')})));
  sec.appendChild(h('header', null, h('span', {class:'num', 'aria-hidden':'true', text:(no < 10 ? '0' : '') + no}), tl));
  if (s.pemicu) sec.appendChild(h('div', {class:'pemicu', html:inline(s.pemicu)}));
  var ctx = {b:s, used:{}};
  var body = h('div');
  if (S.depth !== 'ringkas'){
    if (S.depth === 'nol' && s.dariNol){ body.appendChild(h('div', {class:'dasar-box'}, h('span', {class:'lbl', text:'Dasar dulu'}), md(s.dariNol, {b:s, used:{}}))); }
    body.appendChild(md(s.standar, ctx));
    if (s.rantai && s.rantai.length && !ctx.used['rantai:0']) body.appendChild(compRantai(s.rantai));
    (s.visual || []).forEach(function(v){ if (!ctx.used['viz:' + v.id]) body.appendChild(compViz(v)); });
    (s.kotak || []).forEach(function(k, i){ if (!ctx.used['kotak:' + i]) body.appendChild(compKotak(k)); });
    (s.tabel || []).forEach(function(t, i){ if (!ctx.used['tabel:' + i]) body.appendChild(compTabel(t)); });
  } else {
    var ul = h('ul'); (s.ringkas || []).forEach(function(x){ ul.appendChild(h('li', {html:inline(x)})); });
    body.appendChild(h('div', {class:'prose'}, ul));
    (s.tabel || []).forEach(function(t){ body.appendChild(compTabel(t)); });
  }
  termify(body);
  sec.appendChild(body);
  if (s.cekDiri && s.cekDiri.length){
    var cd = h('div', {class:'cekdiri'}, h('h4', {text:'Cek dirimu'}));
    s.cekDiri.forEach(function(q){ cd.appendChild(h('details', null, h('summary', {text:q.tanya}), h('p', {class:'ans', html:inline(q.jawab)}))); });
    sec.appendChild(cd);
  }
  (s.perluDicek || []).forEach(function(x){ sec.appendChild(h('div', {class:'kunci-warn', text:'⚠️ perlu dicek: ' + x})); });
  if (s.tautan && s.tautan.length){
    var tt = h('div', {class:'terkait'}, h('span', {text:'Terkait:'}));
    s.tautan.forEach(function(t){
      var p = t.split('#'), bab = p[0], ada = !!C.bab[bab];
      var nm = ada ? C.bab[bab].judul : (C.babList.filter(function(b){ return b.id === bab; })[0] || {judul:bab}).judul;
      tt.appendChild(h('button', {type:'button', disabled:!ada || null, title:ada ? '' : 'Bab belum dibuat', onclick:function(){ if (bab === bid){ scrollToSec(p[1]); } else { go('bab-' + bab); } }}, nm + (p[1] ? ' › ' + p[1] : '') + (ada ? '' : ' (belum dibuat)')));
    });
    sec.appendChild(tt);
  }
  /* kaki bagian: progres, soal, flashcard, catatan */
  var key = secKey(bid, s.id), foot = h('div', {class:'secfoot'}), qs = soalOf(s.id, bid);
  var list = h('ol', {class:'ujian-list', hidden:true});
  qs.forEach(function(q){ list.appendChild(h('li', null, h('button', {type:'button', class:'btn sm', style:'min-height:34px;margin-right:6px', onclick:function(){ T.qbab = bid; T.qfilter = s.id; T.focusQ = q.id; go('latihan'); }}, '#' + q.nomorAsli), q.stem.replace(/^\[Soal Gambar\] /, '').slice(0, 110) + (q.stem.length > 110 ? '…' : ''))); });
  var nt = h('div', {class:'notes', hidden:true}, h('textarea', {'aria-label':'Catatan pribadi untuk bagian ' + s.judul, placeholder:'Tulis pemahamanmu sendiri di sini (tersimpan di perangkat ini)…'}));
  var ta = nt.querySelector('textarea'); ta.value = S.notes[key] || '';
  ta.addEventListener('input', function(){ S.notes[key] = ta.value; store.set('notes', S.notes); });
  function fill(){
    foot.innerHTML = '';
    function stBtn(val, label){ return h('button', {class:'btn sm' + (S.status[key] === val ? '' : ' quiet'), type:'button', 'aria-pressed':S.status[key] === val ? 'true' : 'false', onclick:function(){ S.status[key] = S.status[key] === val ? null : val; store.set('status', S.status); drawSide(); fill(); var a = document.querySelector('.toc a[data-id="' + s.id + '"] .st'); if (a) a.textContent = S.status[key] === 'paham' ? '✓' : S.status[key] === 'ulang' ? '↻' : ''; } }, label); }
    foot.appendChild(stBtn('paham', '✓ Sudah paham'));
    foot.appendChild(stBtn('ulang', '↻ Perlu diulang'));
    foot.appendChild(h('span', {class:'grow'}));
    if (qs.length) foot.appendChild(h('button', {class:'btn sm quiet', type:'button', 'aria-expanded':String(!list.hidden), onclick:function(){ list.hidden = !list.hidden; fill(); }}, (list.hidden ? 'Soal terkait (' : 'Tutup soal (') + qs.length + ')'));
    if (s.flashcard && s.flashcard.length) foot.appendChild(h('button', {class:'btn sm quiet', type:'button', onclick:function(){ T.fcFilter = bid + '#' + s.id; T.fcQueue = null; go('kartu'); }}, 'Flashcard (' + s.flashcard.length + ')'));
    foot.appendChild(h('button', {class:'btn sm quiet', type:'button', 'aria-expanded':String(!nt.hidden), onclick:function(){ nt.hidden = !nt.hidden; fill(); }}, 'Catatanku' + (S.notes[key] ? ' •' : '')));
  }
  fill(); sec.appendChild(foot); if (qs.length) sec.appendChild(list); sec.appendChild(nt);
  return sec;
}

/* ========== latihan soal ========== */
function viewQuiz(w, onlyWrong){
  T.qonly = !!onlyWrong; T.qbab = T.qbab || (C.soalBab[0] ? C.soalBab[0].id : 'semua'); T.qshow = T.qshow || 25;
  w.appendChild(h('div', {class:'hero'}, h('h1', {text:onlyWrong ? 'Review salah' : 'Latihan soal'}), h('p', {text:onlyWrong ? 'Soal yang jawabannya salah. Jawab ulang sampai benar.' : C.soal.length + ' soal dari tabulasi. Kunci dan pembahasan dari file skimming kamu; bab yang sudah dikerjakan punya tautan ke catatan.'})));
  var fl = h('div', {class:'tools'});
  var sb = h('select', {class:'btn', 'aria-label':'Pilih bab'}, onlyWrong ? h('option', {value:'semua', text:'Semua bab'}) : null);
  C.soalBab.forEach(function(b){ sb.appendChild(h('option', {value:b.id, text:b.judul + ' (' + b.n + ')'})); });
  sb.value = onlyWrong && !T.qbabSet ? 'semua' : T.qbab;
  sb.addEventListener('change', function(){ T.qbab = sb.value; T.qbabSet = true; T.qfilter = 'semua'; T.qshow = 25; render(); });
  fl.appendChild(sb);
  var bag = C.bab[T.qbab] ? C.bab[T.qbab].bagian : null;
  if (bag){
    var sel = h('select', {id:'qf', class:'btn', 'aria-label':'Filter sub-topik'}, h('option', {value:'semua', text:'Semua sub-topik'}));
    bag.forEach(function(b){ var n = soalOf(b.id, T.qbab).length; if (n) sel.appendChild(h('option', {value:b.id, text:b.judul.split(':')[0] + ' (' + n + ')'})); });
    sel.value = T.qfilter; sel.addEventListener('change', function(){ T.qfilter = sel.value; T.qshow = 25; render(); });
    fl.appendChild(sel);
  }
  if (!onlyWrong) fl.appendChild(h('button', {class:'btn', type:'button', onclick:function(){ var ids = {}; C.soal.forEach(function(q){ if (T.qbab === q.bab) ids[q.id] = 1; }); Object.keys(ids).forEach(function(k){ delete S.quiz[k]; }); store.set('quiz', S.quiz); render(); }}, 'Ulangi bab ini'));
  w.appendChild(fl);
  var qs = C.soal.filter(function(q){ return (T.qbab === 'semua' || q.bab === T.qbab) && (!bag || T.qfilter === 'semua' || q.subtopik === T.qfilter) && (!onlyWrong || (S.quiz[q.id] && S.quiz[q.id].ok === false)); });
  if (T.focusQ){ var ix = qs.map(function(q){ return q.id; }).indexOf(T.focusQ); if (ix >= T.qshow) T.qshow = ix + 5; }
  T.statbar = h('div', {class:'statbar'}); fillStats(); w.appendChild(T.statbar);
  if (!qs.length) w.appendChild(h('p', {class:'card', text: onlyWrong ? 'Belum ada soal yang salah. Bagus, atau kamu belum menjawab apa pun.' : 'Tidak ada soal untuk filter ini.'}));
  qs.slice(0, T.qshow).forEach(function(q){ w.appendChild(drawQ(q)); });
  if (qs.length > T.qshow) w.appendChild(h('button', {class:'btn', type:'button', onclick:function(){ T.qshow += 25; var y = window.scrollY; render(); window.scrollTo(0, y); }}, 'Tampilkan 25 soal lagi (' + (qs.length - T.qshow) + ' tersisa)'));
  if (T.focusQ){ var f = document.getElementById('q-' + T.focusQ); T.focusQ = null; if (f) setTimeout(function(){ f.scrollIntoView({block:'start'}); }, 30); }
}
function fillStats(){
  if (!T.statbar) return;
  var done = C.soal.filter(function(q){ return S.quiz[q.id]; }).length, ok = C.soal.filter(function(q){ return S.quiz[q.id] && S.quiz[q.id].ok; }).length;
  T.statbar.innerHTML = '';
  T.statbar.appendChild(h('span', {class:'chip', text:'Terjawab ' + done + '/' + C.soal.length}));
  T.statbar.appendChild(h('span', {class:'chip dasar', text:'Benar ' + ok}));
  T.statbar.appendChild(h('span', {class:'chip sering', text:'Salah ' + (done - ok)}));
}
function drawQ(q){
  var box = h('article', {class:'q', id:'q-' + q.id});
  var st = S.quiz[q.id];
  var sec = C.bab[q.bab] ? C.bab[q.bab].bagian.filter(function(b){ return b.id === q.subtopik; })[0] : null;
  var bj = (C.soalBab.filter(function(b){ return b.id === q.bab; })[0] || {judul:''}).judul;
  box.appendChild(h('div', {style:'display:flex;flex-wrap:wrap;gap:6px;align-items:center'},
    h('b', {text:'Soal #' + q.nomorAsli}), h('span', {class:'chip', text:bj}), (q.tipe === '1234' ? h('span', {class:'chip', text:'1-2-3-4'}) : (q.tipe === 'sebab_akibat' ? h('span', {class:'chip', text:'Sebab-Akibat'}) : null)), sec ? h('span', {class:'chip ' + sec.penekanan, text:emph(sec.penekanan).i + ' ' + sec.judul.split(':')[0]}) : null,
    (q.status_kunci === 'disimpulkan' || q.status_kunci === 'meragukan') ? h('span', {class:'chip warn', title:q.sumberKunci, text:q.status_kunci === 'meragukan' ? '⚠️ soal meragukan' : '⚠️ kunci belum terverifikasi'}) : null));
  box.appendChild(h('div', {class:'stem', text:q.stem}));
  if (q.catatanGambar && !q.gambar) box.appendChild(h('p', {class:'chip warn', style:'white-space:normal', text:'ℹ️ ' + q.catatanGambar}));
  if (q.gambar) box.appendChild(h('button', {class:'zoom', type:'button', style:'display:block;border:1px solid var(--line);border-radius:14px;padding:6px;background:#fff;cursor:zoom-in;max-width:100%', 'aria-label':'Perbesar gambar soal', onclick:function(){ lightbox(q.gambar, 'Gambar soal #' + q.nomorAsli); }}, h('img', {src:q.gambar, alt:'Gambar untuk soal ' + q.nomorAsli, loading:'lazy', style:'max-height:320px;display:block;margin:0 auto'})));
  if (q.gambar && q.gambarKeterangan) box.appendChild(h('p', {style:'margin:6px 0 10px;font-size:14px;color:var(--muted)', text:(q.gambarStatus === 'ilustrasi' ? 'Gambar ilustrasi (bukan gambar asli soal): ' : 'Gambar pendamping (bukan gambar asli soal): ') + q.gambarKeterangan}));
  var opts = h('div');
  var per = q.pembahasan.opsi || {};
  Object.keys(q.opsi).forEach(function(L){
    var cls = 'opt', why = null, dis = false;
    if (st){
      dis = true;
      if (L === q.kunci) cls += ' ok'; else if (L === st.sel) cls += ' no';
      if (per[L]) why = h('span', {class:'why', html:'<b>' + (L === q.kunci ? 'Benar. ' : 'Salah. ') + '</b>' + esc(per[L])});
    }
    opts.appendChild(h('button', {class:cls, type:'button', disabled:dis || null, 'aria-label':'Pilihan ' + L, onclick:function(){ S.quiz[q.id] = {sel:L, ok:L === q.kunci}; store.set('quiz', S.quiz); box.replaceWith(drawQ(q)); drawSide(); fillStats(); }},
      h('span', {class:'l', text:L + '.'}), h('span', null, q.opsi[L], why)));
  });
  if (!Object.keys(q.opsi).length && !st){   /* soal tanpa pilihan (pilihan asli tidak tercatat): tampilkan jawaban saja */
    opts.appendChild(h('p', {class:'chip warn', style:'white-space:normal', text:'ℹ️ Pilihan jawaban soal ini tidak tercatat di tabulasi. Jawab dalam hati, lalu buka jawabannya.'}));
    opts.appendChild(h('button', {class:'btn primary', type:'button', onclick:function(){ S.quiz[q.id] = {sel:'-', ok:null}; store.set('quiz', S.quiz); box.replaceWith(drawQ(q)); drawSide(); fillStats(); }}, 'Tampilkan jawaban'));
  }
  box.appendChild(opts);
  if (st){
    box.appendChild(h('div', {class:'reveal ' + (st.ok === null ? 'ok' : (st.ok ? 'ok' : 'no')), html:'<b>' + (st.ok === null ? 'Jawaban:' : (st.ok ? '✓ Benar.' : '✗ Belum tepat. Kunci: ' + q.kunci + '.')) + '</b> ' + esc(q.pembahasan.benar) + '<br><small>Dasar kunci: ' + esc(q.sumberKunci) + '</small>' + (q.catatan ? '<br><small>' + esc(q.catatan) + '</small>' : '') + (q.qc && q.qc.catatan ? '<br><small>🔎 Catatan QC: ' + esc(q.qc.catatan) + '</small>' : '') + (q.catatanGambar ? '<br><small>ℹ️ ' + esc(q.catatanGambar) + '</small>' : '')}));
    var acts = h('div', {class:'tbtools'});
    if (q.tautanBagian) acts.appendChild(h('button', {class:'btn sm primary', type:'button', onclick:function(){ go('bab-' + q.bab); setTimeout(function(){ scrollToSec(q.subtopik); }, 120); }}, '📖 Baca lagi bagian ini'));
    else acts.appendChild(h('span', {class:'chip', text:'Catatan bab ini belum dibuat'}));
    acts.appendChild(h('button', {class:'btn sm', type:'button', onclick:function(){ delete S.quiz[q.id]; store.set('quiz', S.quiz); box.replaceWith(drawQ(q)); drawSide(); fillStats(); }}, 'Coba lagi'));
    box.appendChild(acts);
  }
  return box;
}

/* ========== flashcard (kotak Leitner 3 tingkat) ========== */
function cardList(){
  var o = [];
  Object.keys(C.bab).forEach(function(bn){ C.bab[bn].bagian.forEach(function(b){ (b.flashcard || []).forEach(function(f, i){ o.push({key:bn + '#' + b.id + '#' + i, sec:bn + '#' + b.id, depan:f.depan, belakang:f.belakang, judul:b.judul}); }); }); });
  return o;
}
function viewCards(w){
  var all = cardList();
  w.appendChild(h('div', {class:'hero'}, h('h1', {text:'Flashcard'}), h('p', {text:'Kotak Leitner sederhana: jawaban benar naik ke kotak berikutnya (3 kotak), yang lupa kembali ke kotak 1. Kartu di kotak 1 ditampilkan lebih dulu.'})));
  var sel = h('select', {class:'btn', 'aria-label':'Pilih bagian kartu'}, h('option', {value:'semua', text:'Semua bagian (' + all.length + ' kartu)'}));
  Object.keys(C.bab).forEach(function(bn){ C.bab[bn].bagian.forEach(function(b){ if (b.flashcard && b.flashcard.length) sel.appendChild(h('option', {value:bn + '#' + b.id, text:C.bab[bn].judul.split(',')[0].slice(0, 22) + ' › ' + b.judul.split(':')[0] + ' (' + b.flashcard.length + ')'})); }); });
  sel.value = T.fcFilter; sel.addEventListener('change', function(){ T.fcFilter = sel.value; T.fcQueue = null; render(); });
  w.appendChild(h('div', {class:'tools'}, sel));
  var pool = all.filter(function(c){ return T.fcFilter === 'semua' || c.sec === T.fcFilter; });
  var boxes = [0, 0, 0, 0]; pool.forEach(function(c){ boxes[S.leit[c.key] || 1]++; });
  w.appendChild(h('div', {class:'boxes'}, h('span', {class:'chip sering', text:'Kotak 1: ' + boxes[1]}), h('span', {class:'chip penting', text:'Kotak 2: ' + boxes[2]}), h('span', {class:'chip dasar', text:'Kotak 3: ' + boxes[3]})));
  if (!T.fcQueue){ T.fcQueue = pool.slice().sort(function(a, b){ return (S.leit[a.key] || 1) - (S.leit[b.key] || 1); }).map(function(c){ return c.key; }); T.fcShow = false; }
  var cur = pool.filter(function(c){ return c.key === T.fcQueue[0]; })[0];
  if (!cur){ w.appendChild(h('div', {class:'card'}, h('h3', {text:'Selesai untuk saat ini 🎉'}), h('p', {text:'Semua kartu pada antrean sudah dijawab.'}), h('button', {class:'btn primary', type:'button', onclick:function(){ T.fcQueue = null; render(); }}, 'Mulai lagi')));
    return; }
  w.appendChild(h('div', {class:'card-flash'},
    h('button', {class:'fc' + (T.fcShow ? ' back' : ''), type:'button', 'aria-live':'polite', onclick:function(){ T.fcShow = !T.fcShow; render(); }},
      h('div', null, h('small', {text:(T.fcShow ? 'Jawaban' : 'Pertanyaan') + ' · ' + cur.judul.split(':')[0]}), T.fcShow ? cur.belakang : cur.depan))));
  if (!T.fcShow) w.appendChild(h('p', {style:'color:var(--muted)', text:'Ketuk kartu untuk melihat jawaban.'}));
  else w.appendChild(h('div', {class:'tbtools'},
    h('button', {class:'btn primary', type:'button', onclick:function(){ var bx = S.leit[cur.key] || 1; S.leit[cur.key] = Math.min(3, bx + 1); store.set('leit', S.leit); T.fcQueue.shift(); T.fcShow = false; render(); }}, '✓ Ingat'),
    h('button', {class:'btn', type:'button', onclick:function(){ S.leit[cur.key] = 1; store.set('leit', S.leit); var k = T.fcQueue.shift(); T.fcQueue.push(k); T.fcShow = false; render(); }}, '✗ Lupa')));
  w.appendChild(h('p', {style:'color:var(--muted)', text:'Sisa antrean: ' + T.fcQueue.length}));
}

/* ========== glosarium ========== */
function viewGloss(w){
  w.appendChild(h('div', {class:'hero'}, h('h1', {text:'Glosarium'}), h('p', {text:'Istilah yang dipakai di catatan, dengan arti singkat.'})));
  var inp = h('input', {type:'search', class:'btn', style:'width:100%;max-width:420px', placeholder:'Cari istilah…', 'aria-label':'Cari glosarium'});
  var list = h('div');
  function draw(){ list.innerHTML = ''; var q = inp.value.toLowerCase();
    C.glosarium.slice().sort(function(a, b){ return a.t.localeCompare(b.t); }).filter(function(g){ return !q || (g.t + ' ' + g.a).toLowerCase().indexOf(q) >= 0; })
      .forEach(function(g){ list.appendChild(h('div', {class:'glos-item'}, h('b', {text:g.t}), ': ' + g.a)); }); }
  inp.addEventListener('input', draw); w.appendChild(inp); w.appendChild(list); draw();
}

/* ========== pencarian ========== */
var INDEX = null;
function strip(s){ return String(s).replace(/\{\{[^}]*\}\}/g, ' ').replace(/[*#]/g, '').replace(/\s+/g, ' '); }
function buildIndex(){
  INDEX = [];
  allSections().forEach(function(x){ var s = x.s; INDEX.push({t:s.judul, sub:'Bab: ' + C.bab[x.bab].judul, hay:strip(s.judul + ' ' + (s.ringkas || []).join(' ') + ' ' + s.standar + ' ' + (s.dariNol || '')).toLowerCase(), act:function(){ go('bab-' + x.bab); setTimeout(function(){ scrollToSec(s.id); }, 80); }}); });
  C.glosarium.forEach(function(g){ INDEX.push({t:g.t, sub:'Glosarium', hay:(g.t + ' ' + g.a + ' ' + (g.cari || []).join(' ')).toLowerCase(), act:function(){ go('glosarium'); }}); });
  C.soal.forEach(function(q){ INDEX.push({t:'Soal #' + q.nomorAsli + ': ' + q.stem.slice(0, 70) + '…', sub:'Latihan soal', hay:(q.stem + ' ' + Object.keys(q.opsi).map(function(k){ return q.opsi[k]; }).join(' ')).toLowerCase(), act:function(){ T.qbab = q.bab; T.qfilter = q.subtopik; T.focusQ = q.id; go('latihan'); }}); });
  Object.keys(C.praktikum.mod).forEach(function(pid){ C.praktikum.mod[pid].lesi.forEach(function(l){ INDEX.push({t:l.nama, sub:'Praktikum ' + pid.toUpperCase(), hay:(l.nama + ' ' + l.organ + ' ' + l.ciriKunci + ' ' + Object.keys(l.tab).map(function(k){ return l.tab[k]; }).join(' ')).toLowerCase(), act:function(){ T.pk = pid; T.lesi = l.id; T.tab = 'deskripsi'; go('praktikum-' + pid); }}); }); });
}
function doSearch(q, res){
  q = q.trim().toLowerCase();
  if (q.length < 2){ res.hidden = true; return; }
  if (!INDEX) buildIndex();
  var out = [];
  INDEX.forEach(function(e){ var i = e.hay.indexOf(q), ti = e.t.toLowerCase().indexOf(q); if (i >= 0 || ti >= 0) out.push({e:e, sc:(ti >= 0 ? 0 : 100) + (i >= 0 ? i / 1000 : 0)}); });
  out.sort(function(a, b){ return a.sc - b.sc; });
  res.innerHTML = ''; res.hidden = false;
  if (!out.length){ res.appendChild(h('div', {style:'padding:12px 14px;color:var(--muted)', text:'Tidak ada hasil.'})); return; }
  out.slice(0, 12).forEach(function(o){ res.appendChild(h('button', {type:'button', onclick:function(){ res.hidden = true; o.e.act(); }}, h('b', {text:o.e.t}), h('small', {text:o.e.sub}))); });
}

/* ========== pengaturan ========== */
function openSettings(){
  var ov = h('div', {class:'lb', style:'background:rgba(10,8,25,.55);align-items:center;justify-content:center;padding:16px', role:'dialog', 'aria-modal':'true', 'aria-label':'Pengaturan tampilan'});
  var card = h('div', {class:'card', style:'max-width:420px;width:100%;background:var(--surface);color:var(--fg)'});
  function row(lbl, el){ return h('div', {style:'margin:12px 0'}, h('div', {style:'font-weight:700;margin-bottom:6px', text:lbl}), el); }
  function segOf(items, cur, fn){ var d = h('div', {class:'seg'}); items.forEach(function(it){ d.appendChild(h('button', {type:'button', 'aria-pressed':String(cur() === it[0]), onclick:function(){ fn(it[0]); [].forEach.call(d.children, function(b, i){ b.setAttribute('aria-pressed', String(items[i][0] === it[0])); }); }}, it[1])); }); return d; }
  card.appendChild(h('h3', {text:'Tampilan'}));
  card.appendChild(row('Ukuran huruf', segOf([[15.5, 'A−'], [17.5, 'A'], [19.5, 'A+'], [21.5, 'A++']], function(){ return S.set.fs; }, function(v){ S.set.fs = v; store.set('settings', S.set); applySettings(); })));
  card.appendChild(row('Tema', segOf([['system', 'Sistem'], ['light', 'Terang'], ['dark', 'Gelap']], function(){ return S.set.theme; }, function(v){ S.set.theme = v; store.set('settings', S.set); applySettings(); })));
  card.appendChild(row('Lebar baris', segOf([[60, 'Sempit'], [70, 'Normal'], [85, 'Lebar']], function(){ return S.set.measure; }, function(v){ S.set.measure = v; store.set('settings', S.set); applySettings(); })));
  card.appendChild(h('button', {class:'btn primary', type:'button', onclick:function(){ ov.remove(); }}, 'Selesai'));
  ov.appendChild(card); ov.addEventListener('click', function(e){ if (e.target === ov) ov.remove(); });
  document.body.appendChild(ov);
}

/* ========== praktikum ========== */
function PM(){ return C.praktikum.mod[T.pk || 'p2']; }
function lesiById(id){ return PM().lesi.filter(function(l){ return l.id === id; })[0]; }
function thumb(l){ var g = (l.gambar || []).filter(function(x){ return x.jenis === 'mikro'; })[0] || l.gambar[0]; return g ? g.file : ''; }
function viewPrak(w){
  if (T.spot){ viewSpot(w); return; }
  if (T.lesi){ viewLesi(w, lesiById(T.lesi)); return; }
  var P2 = PM();
  w.appendChild(h('div', {class:'hero'}, h('h1', {text:P2.judul}), h('div', {class:'prose', html:md(P2.pengantar, {b:{gambar:[], visual:[], rantai:[], tabel:[], kotak:[]}, used:{}}).innerHTML})));
  w.appendChild(h('div', {class:'tools'}, h('button', {class:'btn primary', type:'button', onclick:function(){ startSpot(); }}, '🎯 Mulai Spot Test'), h('p', {style:'color:var(--muted);font-size:14.5px;margin:0', text:P2.sumber})));
  var g = h('div', {class:'grid'});
  P2.lesi.forEach(function(l){ g.appendChild(h('button', {class:'lesi-card', type:'button', onclick:function(){ T.lesi = l.id; T.tab = 'deskripsi'; render(); }},
    h('img', {src:thumb(l), alt:'Foto mikroskopis ' + l.nama, loading:'lazy'}), h('div', null, h('b', {text:l.nama}), h('div', {style:'color:var(--muted);font-size:14.5px', text:l.organ + ' · ' + l.kelompok})))); });
  w.appendChild(g);
  Object.keys(P2).filter(function(k){ return k.indexOf('pembedaTabel') === 0 && P2[k]; }).forEach(function(k){ w.appendChild(compTabel(P2[k])); });
}
function viewLesi(w, l){
  w.appendChild(h('button', {class:'btn sm', type:'button', onclick:function(){ T.lesi = null; render(); }}, '← Semua lesi'));
  w.appendChild(h('div', {class:'bab-head', style:'margin-top:10px'}, h('h1', {text:l.nama}), h('div', {class:'sub', text:l.organ + ' · ' + l.kelompok})));
  w.appendChild(h('div', {class:'kotak mikroskop'}, h('span', {class:'ico', text:'🔬'}), h('div', null, h('span', {class:'tt', text:'Ciri kunci'}), l.ciriKunci)));
  var tabs = [['deskripsi', 'Deskripsi'], ['klinis', 'Klinis'], ['makro', 'Makroskopis'], ['mikro', 'Mikroskopis']];
  if ((l.tab.normal || '').trim() || (l.pembanding)) tabs.push(['normal', 'Bentukan normal']);
  var tb = h('div', {class:'tabs', role:'tablist', 'aria-label':'Aspek lesi'});
  tabs.forEach(function(t){ tb.appendChild(h('button', {type:'button', role:'tab', 'aria-selected':String(T.tab === t[0]), onclick:function(){ T.tab = t[0]; render(); }}, t[1])); });
  w.appendChild(tb);
  var txt = (l.tab[T.tab] || '').trim() || 'Tidak ada keterangan pada sheet.';
  var panel = h('div', {role:'tabpanel'}); var body = md(txt, {b:{gambar:[], visual:[], rantai:[], tabel:[], kotak:[]}, used:{}}); termify(body); panel.appendChild(body);
  var jenis = T.tab === 'makro' || T.tab === 'mikro' || T.tab === 'normal' ? T.tab : null;
  if (jenis){
    var imgs = (l.gambar || []).filter(function(g){ return g.jenis === jenis; });
    if (imgs.length){ var gal = h('div', {class:'gal'}); imgs.forEach(function(g){ gal.appendChild(h('figure', null, h('button', {class:'zoom', type:'button', 'aria-label':'Perbesar foto: ' + g.caption, onclick:function(){ lightbox(g.file, g.caption); }}, h('img', {src:g.file, alt:g.caption, loading:'lazy'})), h('figcaption', null, g.caption, h('span', {class:'lihat', html:'<b>Yang perlu kamu lihat:</b> ' + esc(g.lihat)})))); }); panel.appendChild(gal); }
    else panel.appendChild(h('p', {class:'chip', text:'Belum ada foto untuk bagian ini di sheet.'}));
  }
  if (T.tab === 'normal' && l.pembanding) panel.appendChild(compare(l.pembanding));
  if (T.tab === 'deskripsi' && l.visual) l.visual.forEach(function(v){ panel.appendChild(compViz(v)); });
  w.appendChild(panel);
  if (l.pembeda){ var pb = md('**Pembeda lesi mirip:** ' + l.pembeda, {b:{gambar:[], visual:[], rantai:[], tabel:[], kotak:[]}, used:{}}); w.appendChild(h('div', {class:'kotak cek'}, h('span', {class:'ico', text:'↔️'}), pb)); }
  (l.perluDicek || []).forEach(function(x){ w.appendChild(h('div', {class:'kunci-warn', text:'⚠️ perlu dicek: ' + x})); });
  w.appendChild(h('div', {class:'tbtools'}, h('button', {class:'btn primary', type:'button', onclick:function(){ startSpot(l.id); }}, '🎯 Uji lesi ini di Spot Test')));
}
function compare(p){
  var box = h('div', {class:'cmp', role:'group', 'aria-label':'Pembanding normal dan patologis'});
  var base = h('img', {src:p.patologis, alt:p.catPato, loading:'lazy'});
  var top = h('div', {class:'top'}, h('img', {src:p.normal, alt:p.catNormal, loading:'lazy'}));
  var rng = h('input', {type:'range', min:'0', max:'100', value:'50', 'aria-label':'Geser untuk membandingkan: kiri normal, kanan patologis'});
  function set(){ top.style.clipPath = 'inset(0 ' + (100 - rng.value) + '% 0 0)'; }
  rng.addEventListener('input', set); set();
  box.appendChild(base); box.appendChild(top);
  box.appendChild(h('span', {class:'lab', style:'left:8px', text:p.catNormal})); box.appendChild(h('span', {class:'lab', style:'right:8px', text:p.catPato}));
  box.appendChild(rng);
  return h('div', null, box, h('p', {style:'color:var(--muted);font-size:15px', text:'Geser pegangan: bagian kiri menampilkan ' + p.catNormal + ', kanan ' + p.catPato + '. Foto berasal dari sheet dan bisa berbeda pembesaran.'}));
}
function shuffle(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function startSpot(first){
  var ids = shuffle(PM().lesi.map(function(l){ return l.id; }));
  if (first){ ids = [first].concat(ids.filter(function(x){ return x !== first; })); }
  T.spot = {order:ids, i:0, hints:0, ans:null, ok:0, tot:0};
  T.lesi = null; go('praktikum-' + T.pk);
}
function viewSpot(w){
  var sp = T.spot, l = lesiById(sp.order[sp.i]);
  w.appendChild(h('div', {style:'display:flex;gap:8px;flex-wrap:wrap;align-items:center'}, h('button', {class:'btn sm', type:'button', onclick:function(){ T.spot = null; render(); }}, '← Keluar'), h('span', {class:'chip', text:'Spot Test · ' + (sp.i + 1) + '/' + sp.order.length}), h('span', {class:'chip dasar', text:'Benar ' + sp.ok + ' dari ' + sp.tot})));
  w.appendChild(h('h1', {style:'font-size:22px;margin:12px 0 8px', text:'Lesi apa ini?'}));
  w.appendChild(h('div', {class:'spot-img'}, h('img', {src:l.spot.gambar, alt:'Preparat untuk ditebak (nama disembunyikan)'})));
  var hb = h('div', {class:'hintbtns'}), hintsOut = h('div');
  var H = [['Petunjuk 1: klinis', l.spot.hintKlinis], ['Petunjuk 2: makroskopis', l.spot.hintMakro], ['Petunjuk 3: mikroskopis', l.spot.hintMikro]];
  H.forEach(function(x, i){
    if (i < sp.hints) hintsOut.appendChild(h('div', {class:'kotak klinis'}, h('span', {class:'ico', text:'💡'}), h('div', null, h('span', {class:'tt', text:x[0]}), x[1])));
  });
  if (sp.hints < 3 && sp.ans == null) hb.appendChild(h('button', {class:'btn sm', type:'button', onclick:function(){ sp.hints++; render(); }}, '💡 ' + H[sp.hints][0]));
  w.appendChild(hb); w.appendChild(hintsOut);
  var grid = h('div', {class:'optgrid'});
  PM().lesi.forEach(function(o){
    var cls = 'opt';
    if (sp.ans != null){ if (o.id === l.id) cls += ' ok'; else if (o.id === sp.ans) cls += ' no'; }
    grid.appendChild(h('button', {class:cls, type:'button', disabled:sp.ans != null || null, onclick:function(){ sp.ans = o.id; sp.tot++; if (o.id === l.id) sp.ok++; render(); }}, o.nama));
  });
  w.appendChild(grid);
  if (sp.ans != null){
    var ok = sp.ans === l.id;
    w.appendChild(h('div', {class:'reveal ' + (ok ? 'ok' : 'no')}, h('b', {text:ok ? '✓ Benar: ' + l.nama : '✗ Jawabanmu salah. Yang benar: ' + l.nama}),
      h('p', {html:'<b>Ciri yang harus kamu lihat:</b> ' + esc(l.ciriKunci)}), h('p', {html:'<b>Kenapa diagnosisnya itu:</b> ' + esc(l.spot.penjelasan)})));
    var nb = h('div', {class:'tbtools'}, h('button', {class:'btn', type:'button', onclick:function(){ T.spot = null; T.lesi = l.id; T.tab = 'mikro'; render(); }}, 'Buka kartu lesi'));
    if (sp.i < sp.order.length - 1) nb.appendChild(h('button', {class:'btn primary', type:'button', onclick:function(){ sp.i++; sp.hints = 0; sp.ans = null; render(); }}, 'Soal berikutnya →'));
    else nb.appendChild(h('button', {class:'btn primary', type:'button', onclick:function(){ startSpot(); }}, 'Ulangi dengan urutan acak'));
    w.appendChild(nb);
  }
}

/* ========== mulai ========== */
applySettings(); shell(); render();
})();
