// Model simulasi farmakokinetik/farmakodinamik dan penghitung ekspresi aman untuk visual Farmakologi.
// Bagian MODELS disalin apa adanya dari mesin referensi paket (Farmakologi/catatan-interaktif/build/app.js: VZSIM);
// hanya nama pembantu yang diganti. Murni (tanpa DOM) supaya bisa dites di Node.
export function fmt(v, d){ if (!isFinite(v)) return '–'; var a = Math.abs(v); d = d == null ? (a >= 100 ? 0 : a >= 10 ? 1 : a >= 1 ? 2 : 3) : d; return (Math.round(v * Math.pow(10, d)) / Math.pow(10, d)).toString().replace('.', ','); }
const MODELS = {};
MODELS.infus = {
  judul:'Infus konstan sampai steady state',
  params:[{k:'t', l:'Waktu sejak infus dimulai', u:'× t½', min:0, max:5.5, step:.05, v:4}, {k:'th', l:'Waktu paruh obat (t½)', u:'jam', min:1, max:24, step:.5, v:8}, {k:'stop', l:'Hentikan infus pada (0 = tidak dihentikan)', u:'× t½', min:0, max:5, step:.1, v:0}],
  xr:[0, 6], yr:[0, 1.05], xl:'Jumlah waktu paruh (n × t½)', yl:'% kadar steady state (Css)', xt:[[0,'0'],[1,'1'],[2,'2'],[3,'3'],[4,'4'],[5,'5'],[6,'6']], yt:[[0,'0%'],[.25,'25%'],[.5,'50%'],[.75,'75%'],[1,'100%']],
  run:function(p){ var f = function(x){ return (p.stop > 0 && x > p.stop) ? (1 - Math.pow(2, -p.stop)) * Math.pow(2, -(x - p.stop)) : 1 - Math.pow(2, -x); }, c = f(p.t);
    return {series:[{fn:f, nada:'info'}], marks:[{x:p.t, y:c, nada:'good'}], v:[{x:p.t, nada:'good', t:fmt(c * 100) + '%'}], h:[{y:1, nada:'warn', t:'Css (100%)'}],
      out:[['Waktu', fmt(p.t) + ' × t½ = ' + fmt(p.t * p.th) + ' jam'], ['Kadar saat itu', fmt(c * 100) + '% dari Css'], ['Aturan praktis', '1 t½ = 50% · 2 = 75% · 3 = 87,5% · 4 = 93,75% · 5 ≈ 97%']]}; }
};
MODELS.peluruhan = {
  judul:'Dosis IV tunggal: kadar turun setengah tiap t½',
  params:[{k:'D', l:'Dosis IV', u:'mg', min:10, max:500, step:10, v:150}, {k:'Vd', l:'Volume distribusi (Vd)', u:'L', min:5, max:200, step:1, v:50}, {k:'th', l:'Waktu paruh (t½)', u:'jam', min:1, max:24, step:.5, v:6}, {k:'t', l:'Waktu sesudah dosis', u:'jam', min:0, max:48, step:.5, v:6}],
  xr:[0, 48], yr:[0, 1], yfn:function(p){ return [0, p.D / p.Vd * 1.08]; }, xl:'Waktu (jam)', yl:'Kadar plasma (mg/L)', xt:[[0,'0'],[12,'12'],[24,'24'],[36,'36'],[48,'48']],
  run:function(p){ var c0 = p.D / p.Vd, f = function(x){ return c0 * Math.pow(2, -x / p.th); }, c = f(p.t);
    return {series:[{fn:f, nada:'info'}], marks:[{x:p.t, y:c, nada:'good'}], v:[{x:p.t, nada:'good'}], h:[{y:c0, nada:'warn', t:'C₀ = D ÷ Vd'}],
      out:[['C₀ (sesaat sesudah IV)', fmt(c0) + ' mg/L  (= ' + p.D + ' ÷ ' + p.Vd + ')'], ['Kadar pada ' + fmt(p.t) + ' jam', fmt(c) + ' mg/L  (' + fmt(c / c0 * 100) + '% tersisa)'], ['Jumlah t½ terlewati', fmt(p.t / p.th)]]}; }
};
MODELS.multidosis = {
  judul:'Dosis berulang: akumulasi dan steady state',
  params:[{k:'th', l:'Waktu paruh (t½)', u:'jam', min:2, max:24, step:1, v:8}, {k:'tau', l:'Interval pemberian (τ)', u:'jam', min:2, max:24, step:1, v:8}],
  xr:[0, 96], yr:[0, 3.2], xl:'Waktu (jam)', yl:'Kadar relatif (1 = kadar puncak dosis pertama)', xt:[[0,'0'],[24,'24'],[48,'48'],[72,'72'],[96,'96']], yt:[[0,'0'],[1,'1'],[2,'2'],[3,'3']],
  run:function(p){ var k = Math.LN2 / p.th, f = function(x){ var s = 0, n; for (n = 0; n * p.tau <= x; n++) s += Math.exp(-k * (x - n * p.tau)); return s; }, R = 1 / (1 - Math.exp(-k * p.tau));
    return {series:[{fn:f, nada:'info'}], marks:[], v:[{x:4 * p.th, nada:'warn', t:'≈ 4 t½'}], h:[{y:R, nada:'bad', t:'puncak steady state = ' + fmt(R)}],
      out:[['Faktor akumulasi (R)', fmt(R) + '×  (= 1 ÷ (1 − e^(−k·τ)))'], ['Steady state tercapai', '± ' + fmt(4 * p.th) + '–' + fmt(5 * p.th) + ' jam (4–5 × t½), tidak bergantung interval'], ['Pesan', p.tau < p.th ? 'τ lebih pendek dari t½ → akumulasi besar, naik-turun kecil' : 'τ lebih panjang dari t½ → akumulasi kecil, naik-turun lebar']]}; }
};
MODELS.ionisasi = {
  judul:'Ionisasi obat dan ion trapping (Henderson-Hasselbalch)',
  params:[{k:'pka', l:'pKa obat', u:'', min:1, max:12, step:.1, v:5}, {k:'ph', l:'pH lingkungan', u:'', min:0, max:14, step:.1, v:7}, {k:'asam', l:'Jenis (1 = asam lemah, 0 = basa lemah)', u:'', min:0, max:1, step:1, v:1}],
  xr:[0, 14], yr:[0, 1.02], xl:'pH', yl:'% obat bentuk tak terion (larut lemak)', xt:[[0,'0'],[2,'2'],[4,'4'],[6,'6'],[8,'8'],[10,'10'],[12,'12'],[14,'14']], yt:[[0,'0%'],[.5,'50%'],[1,'100%']],
  run:function(p){ var f = function(x){ return p.asam ? 1 / (1 + Math.pow(10, x - p.pka)) : 1 / (1 + Math.pow(10, p.pka - x)); }, c = f(p.ph);
    function row(n, ph){ return [n + ' (pH ' + ph + ')', fmt(f(ph) * 100) + '% tak terion → ' + (f(ph) > .5 ? 'mudah menembus membran' : 'terjebak sebagai ion')]; }
    return {series:[{fn:f, nada:'info'}], marks:[{x:p.ph, y:c, nada:'good'}], v:[{x:p.pka, nada:'warn', t:'pKa'}], h:[{y:.5, nada:'warn', t:'50% saat pH = pKa'}],
      out:[['Pada pH ' + fmt(p.ph), fmt(c * 100) + '% tak terion · ' + fmt((1 - c) * 100) + '% terion'], row('Lambung', 2), row('Plasma', 7.4), row('Urin asam', 5.5), row('Urin basa', 8), ['Kaidah', p.asam ? 'Asam lemah: pH naik → makin terion (urin dibasakan mengeluarkan salisilat)' : 'Basa lemah: pH turun → makin terion (urin diasamkan mengeluarkan amfetamin)']]}; }
};
MODELS.ordenol = {
  judul:'Orde satu vs orde nol: kapan t½ konstan?',
  params:[{k:'c0', l:'Kadar awal', u:'(satuan relatif)', min:10, max:100, step:5, v:80}],
  xr:[0, 12], yr:[0, 105], xl:'Waktu (satuan relatif)', yl:'Kadar obat', xt:[[0,'0'],[3,'3'],[6,'6'],[9,'9'],[12,'12']], yt:[[0,'0'],[25,'25'],[50,'50'],[75,'75'],[100,'100']],
  run:function(p){ var k = .35, vm = 12, f1 = function(x){ return p.c0 * Math.exp(-k * x); }, f0 = function(x){ return Math.max(0, p.c0 - vm * x); }, th1 = Math.LN2 / k, th0 = p.c0 / (2 * vm);
    return {series:[{fn:f1, nada:'info', nama:'orde satu'}, {fn:f0, nada:'bad', nama:'orde nol'}], marks:[], v:[], h:[{y:p.c0 / 2, nada:'warn', t:'separuh kadar awal'}],
      out:[['Orde satu (biru)', 't½ = ' + fmt(th1) + ' (selalu sama, berapa pun dosisnya)'], ['Orde nol (merah)', 'turun linear 12/satuan waktu → t½ = ' + fmt(th0) + ' (naikkan kadar awal, t½ memanjang!)'], ['Contoh klinis', 'Orde nol: etanol, fenitoin dosis tinggi, aspirin dosis tinggi (enzim jenuh)']]}; }
};
MODELS.dosisrespons = {
  judul:'Kurva dosis-respons: potensi, efikasi, agonis parsial, antagonis',
  params:[{k:'ec', l:'Obat A: EC50 (log10 dosis)', u:'', min:-1, max:2.5, step:.05, v:0.3}, {k:'em', l:'Obat A: efikasi maksimal (Emax)', u:'%', min:10, max:100, step:1, v:100}, {k:'ecb', l:'Obat B: EC50 (log10 dosis)', u:'', min:-1, max:2.5, step:.05, v:1.3}, {k:'ant', l:'Antagonis kompetitif pada obat A (0 = tanpa)', u:'× geser kanan', min:0, max:3, step:.1, v:0}, {k:'nk', l:'Antagonis non-kompetitif pada obat A (0 = tanpa)', u:'% Emax hilang', min:0, max:90, step:5, v:0}],
  xr:[-1, 3], yr:[0, 105], xl:'Dosis obat (skala log)', yl:'Efek (% efek maksimal sistem)', xt:[[-1,'0,1'],[0,'1'],[1,'10'],[2,'100'],[3,'1000']], yt:[[0,'0'],[25,'25'],[50,'50'],[75,'75'],[100,'100']],
  run:function(p){ var sg = function(x, ec, em){ return em / (1 + Math.pow(10, ec - x)); }, A = function(x){ return sg(x, p.ec, p.em); }, Bf = function(x){ return sg(x, p.ecb, 100); }, Af = function(x){ return sg(x, p.ec + (p.ant > 0 ? Math.log10(1 + Math.pow(10, p.ant)) : 0), p.em * (1 - p.nk / 100)); };
    var ser = [{fn:A, nada:'info'}, {fn:Bf, nada:'good'}]; if (p.ant > 0 || p.nk > 0) ser.push({fn:Af, nada:'bad', putus:true});
    return {series:ser, marks:[{x:p.ec, y:p.em / 2, nada:'info'}, {x:p.ecb, y:50, nada:'good'}], v:[], h:[{y:50, nada:'warn', t:'50% efek maks'}],
      out:[['Potensi', p.ec < p.ecb ? 'Obat A lebih poten (EC50 lebih kecil, kurva lebih kiri)' : p.ec > p.ecb ? 'Obat B lebih poten' : 'Sama poten'], ['Efikasi', p.em < 100 ? 'Obat A = agonis parsial (Emax ' + p.em + '% < agonis penuh B)' : 'Keduanya agonis penuh (Emax sama)'], ['Antagonis', p.ant > 0 ? 'Kompetitif: kurva A bergeser ke KANAN, Emax tetap (bisa diatasi menaikkan dosis)' : p.nk > 0 ? 'Non-kompetitif: Emax A TURUN, kurva tidak sekadar bergeser' : 'Tanpa antagonis (garis putus merah muncul bila antagonis > 0)'], ['Ingat', 'Potensi = posisi kiri-kanan (EC50) · Efikasi = tinggi plateau (Emax)']]}; }
};
MODELS.indeksterapi = {
  judul:'Indeks terapi: jarak antara efek terapi dan efek toksik',
  params:[{k:'ed', l:'ED50 (dosis efektif untuk 50% pasien), log10', u:'', min:-.5, max:2, step:.05, v:0.5}, {k:'td', l:'TD50 (dosis toksik untuk 50% pasien), log10', u:'', min:0, max:3, step:.05, v:1.5}, {k:'d', l:'Dosis yang diberikan, log10', u:'', min:-.5, max:3, step:.05, v:1}],
  xr:[-.5, 3], yr:[0, 102], xl:'Dosis (skala log)', yl:'% pasien yang terkena efek', xt:[[0,'1'],[1,'10'],[2,'100'],[3,'1000']], yt:[[0,'0'],[25,'25'],[50,'50'],[75,'75'],[100,'100']],
  run:function(p){ var sg = function(x, m){ return 100 / (1 + Math.pow(10, (m - x) * 3)); }, e = sg(p.d, p.ed), t = sg(p.d, p.td), ti = Math.pow(10, p.td - p.ed);
    return {series:[{fn:function(x){ return sg(x, p.ed); }, nada:'good'}, {fn:function(x){ return sg(x, p.td); }, nada:'bad'}], marks:[{x:p.d, y:e, nada:'good'}, {x:p.d, y:t, nada:'bad'}], v:[{x:p.d, nada:'info', t:'dosis'}], h:[],
      out:[['Indeks terapi (TD50 ÷ ED50)', fmt(ti) + (ti < 3 ? ' → sempit: pantau kadar plasma (mis. digoksin, litium, fenitoin, aminofilin, warfarin)' : ' → lebar: relatif aman')], ['Pada dosis ini', fmt(e) + '% pasien terbantu · ' + fmt(t) + '% mengalami toksisitas'], ['Hijau = efek terapi · Merah = efek toksik', 'Makin rapat kedua kurva, makin berbahaya']]}; }
};
export { MODELS };

// ---------------------------------------------------------------------------
// Penghitung ekspresi kalkulator: tanpa eval/Function. Mendukung angka, nama variabel, + - * / ( ), perbandingan,
// ?: , string 'teks', dan Math.ceil/floor/round/pow/abs/min/max/sqrt/log. Selain itu = NaN.
// ---------------------------------------------------------------------------
const FN = { ceil: Math.ceil, floor: Math.floor, round: Math.round, pow: Math.pow, abs: Math.abs, min: Math.min, max: Math.max, sqrt: Math.sqrt, log: Math.log };

function tokenize(src) {
  const out = []; let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (/\s/.test(c)) { i += 1; continue; }
    let m = /^\d+(?:\.\d+)?(?:e[+-]?\d+)?/i.exec(src.slice(i));
    if (m) { out.push({ t: 'n', v: parseFloat(m[0]) }); i += m[0].length; continue; }
    m = /^[A-Za-z_][A-Za-z0-9_]*(?:\.[A-Za-z_][A-Za-z0-9_]*)?/.exec(src.slice(i));
    if (m) { out.push({ t: 'id', v: m[0] }); i += m[0].length; continue; }
    if (c === "'") { const j = src.indexOf("'", i + 1); if (j < 0) throw new Error('string'); out.push({ t: 's', v: src.slice(i + 1, j) }); i = j + 1; continue; }
    m = /^(>=|<=|==|!=|[-+*/()<>?:,])/.exec(src.slice(i));
    if (m) { out.push({ t: 'op', v: m[0] }); i += m[0].length; continue; }
    throw new Error('karakter');
  }
  return out;
}

/** Hitung ekspresi dengan variabel env; mengembalikan angka/string, atau NaN bila tidak valid. */
export function evalExpr(expr, env = {}) {
  try {
    const toks = tokenize(String(expr)); let p = 0;
    const peek = () => toks[p]; const eat = (v) => { const t = toks[p]; if (!t || t.v !== v || t.t !== 'op') throw new Error('harap ' + v); p += 1; };
    const isOp = (v) => toks[p] && toks[p].t === 'op' && toks[p].v === v;
    function primary() {
      const t = peek(); if (!t) throw new Error('akhir');
      if (t.t === 'n' || t.t === 's') { p += 1; return t.v; }
      if (isOp('(')) { p += 1; const v = ternary(); eat(')'); return v; }
      if (isOp('-')) { p += 1; return -primary(); }
      if (isOp('+')) { p += 1; return +primary(); }
      if (t.t === 'id') {
        p += 1;
        if (isOp('(')) {
          const name = t.v.replace(/^Math\./, ''); const f = Object.prototype.hasOwnProperty.call(FN, name) ? FN[name] : null; if (!f) throw new Error('fungsi');
          p += 1; const args = []; while (!isOp(')')) { args.push(ternary()); if (isOp(',')) p += 1; else break; } eat(')'); return f(...args);
        }
        if (!Object.prototype.hasOwnProperty.call(env, t.v)) throw new Error('variabel ' + t.v);
        return env[t.v];
      }
      throw new Error('token');
    }
    function mul() { let v = primary(); while (isOp('*') || isOp('/')) { const o = toks[p].v; p += 1; const r = primary(); v = o === '*' ? v * r : v / r; } return v; }
    function add() { let v = mul(); while (isOp('+') || isOp('-')) { const o = toks[p].v; p += 1; const r = mul(); v = o === '+' ? v + r : v - r; } return v; }
    function cmp() { let v = add(); while (['>', '<', '>=', '<=', '==', '!='].some(isOp)) { const o = toks[p].v; p += 1; const r = add(); v = o === '>' ? v > r : o === '<' ? v < r : o === '>=' ? v >= r : o === '<=' ? v <= r : o === '==' ? v === r : v !== r; } return v; }
    function ternary() { const c = cmp(); if (isOp('?')) { p += 1; const a = ternary(); eat(':'); const b = ternary(); return c ? a : b; } return c; }
    const v = ternary(); if (p < toks.length) throw new Error('sisa');
    return typeof v === 'boolean' ? NaN : v;
  } catch { return NaN; }
}
