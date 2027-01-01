// Video pembelajaran: baca daftar video yang boleh dilihat siswa, simpan progres, dan pasang video secara massal.
// Video utama = video tampil dengan `order` terkecil; sisanya video tambahan.
'use strict';
const root = typeof __hooks !== 'undefined' ? __hooks : __dirname + '/..';
const core = require(root + '/lib/videoCore.js');

const COLLECTION = { bab: 'subject_videos', dm: 'dm_videos' };

/** Sidik alamat video; alamat yang tidak dikenali menghasilkan ''. */
function mediaOf(url) {
  const v = core.parseVideo(url);
  return v ? $security.sha256(v.url).slice(0, 32) : '';
}

/** Dipanggil sebelum simpan: satu-satunya gerbang alamat video, lewat jalur mana pun ia ditulis. */
function prepare(record) {
  const url = record.getString('url');
  if (!record.isNew() && record.original().getString('url') === url && record.getString('media')) return;
  const v = core.parseVideo(url);
  if (!v) {
    // Baris lama yang alamatnya sudah terlanjur aneh tetap bisa disembunyikan atau diganti judulnya.
    if (!record.isNew() && record.original().getString('url') === url) return;
    throw new BadRequestError('Tautan video belum dikenali.', { url: new ValidationError('invalid_video_url', 'Pakai tautan YouTube, atau berkas .mp4/.webm/.m3u8 yang diawali https.') });
  }
  record.set('url', v.url);
  record.set('media', mediaOf(v.url));
}

function progressOf(app, userId, medias) {
  const out = {};
  const ids = medias.filter(Boolean);
  if (!ids.length) return out;
  const params = { u: userId };
  const or = ids.map((m, i) => { params['m' + i] = m; return 'media = {:m' + i + '}'; }).join(' || ');
  app.findRecordsByFilter('video_progress', 'user = {:u} && (' + or + ')', '', 0, 0, params).forEach((p) => {
    out[p.getString('media')] = { position: p.getInt('position'), duration: p.getInt('duration'), done: p.getBool('done'), at: Date.parse(p.getString('updated').replace(' ', 'T')) || 0 };
  });
  return out;
}

function serialize(app, user, kind, rows) {
  const list = rows.filter((r) => r.getString('media'));
  const prog = progressOf(app, user.id, list.map((r) => r.getString('media')));
  return list.map((r) => ({
    id: r.id, kind: kind, title: r.getString('title'), url: r.getString('url'), poster: r.getString('poster'),
    duration: r.getInt('duration'), media: r.getString('media'), progress: prog[r.getString('media')] || null,
  }));
}

const SORT = 'order,created';
/** Video satu BAB. Pemanggil sudah memastikan BAB dan mata kuliahnya boleh dilihat. */
const ofChapter = (app, user, chapterId) => serialize(app, user, 'bab', app.findRecordsByFilter('subject_videos', 'chapter = {:c} && hidden = false', SORT, 50, 0, { c: chapterId }));
/** Video mata kuliah yang tidak dikaitkan ke BAB mana pun (data lama "Semua BAB"). */
const ofSubject = (app, user, subjectId) => serialize(app, user, 'bab', app.findRecordsByFilter('subject_videos', "subject = {:s} && chapter = '' && hidden = false", SORT, 50, 0, { s: subjectId }));
const ofButir = (app, user, butir) => serialize(app, user, 'dm', app.findRecordsByFilter('dm_videos', 'butir = {:b} && hidden = false', SORT, 50, 0, { b: butir }));

/** id BAB satu mata kuliah yang punya video tampil. */
function videoChapters(app, subjectId) {
  const rows = arrayOf(new DynamicModel({ chapter: '' }));
  app.db().newQuery("SELECT DISTINCT chapter FROM subject_videos WHERE subject = {:s} AND hidden = FALSE AND media != '' AND chapter != ''").bind({ s: subjectId }).all(rows);
  return new Set(rows.map((r) => r.chapter));
}

function doneMedias(app, userId) {
  const rows = arrayOf(new DynamicModel({ media: '' }));
  app.db().newQuery('SELECT media FROM video_progress WHERE user = {:u} AND done = TRUE').bind({ u: userId }).all(rows);
  return new Set(rows.map((r) => r.media));
}

/** Video utama tiap butir: [{ butir, media }]. */
function mainButir(app) {
  const rows = arrayOf(new DynamicModel({ butir: '', media: '' }));
  app.db().newQuery('SELECT butir, media FROM dm_videos WHERE hidden = FALSE AND media != \'\' ORDER BY butir, "order", created').all(rows);
  return rows.filter((r, i) => i === 0 || rows[i - 1].butir !== r.butir);
}

/** Penanda untuk daftar butir: id saja, tanpa alamat video. */
function dmMarks(app, user) {
  const main = mainButir(app);
  const done = doneMedias(app, user.id);
  return { butir: main.map((r) => r.butir), selesai: main.filter((r) => done.has(r.media)).map((r) => r.butir) };
}

/** Video tampil dan induknya tidak disembunyikan; null bila tidak boleh diakses. */
function visible(app, kind, id) {
  let r;
  try { r = app.findRecordById(COLLECTION[kind], id); } catch (_) { return null; }
  if (r.getBool('hidden') || !r.getString('media')) return null;
  if (kind === 'bab') {
    try {
      if (app.findRecordById('subjects', r.getString('subject')).getBool('hidden')) return null;
      const c = r.getString('chapter');
      if (c && app.findRecordById('chapters', c).getBool('hidden')) return null;
    } catch (_) { return null; }
  }
  return r;
}

function saveProgress(app, user, body) {
  const kind = COLLECTION[body.kind] ? body.kind : '';
  const video = kind && visible(app, kind, String(body.id || ''));
  if (!video) throw new NotFoundError('Video tidak ditemukan.');
  let out = null;
  app.runInTransaction((tx) => {
    let rec = null;
    try { rec = tx.findFirstRecordByFilter('video_progress', 'user = {:u} && media = {:m}', { u: user.id, m: video.getString('media') }); } catch (_) { rec = null; }
    const old = rec ? { watched: rec.getFloat('watched'), done: rec.getBool('done') } : null;
    const elapsed = rec ? (Date.now() - Date.parse(rec.getString('updated').replace(' ', 'T'))) / 1000 : 0;
    out = core.mergeProgress(old, body, elapsed);
    if (!out) throw new BadRequestError('Durasi video belum diketahui.');
    if (!rec) { rec = new Record(tx.findCollectionByNameOrId('video_progress')); rec.set('user', user.id); rec.set('media', video.getString('media')); }
    rec.set('kind', kind); rec.set('video', video.id);
    Object.keys(out).forEach((k) => rec.set(k, out[k]));
    tx.save(rec);
  });
  return out;
}

/** Ringkasan video untuk halaman Progres. */
function summary(app, user) {
  const done = doneMedias(app, user.id);
  const rows = arrayOf(new DynamicModel({ subject: '', chapter: '', media: '' }));
  app.db().newQuery(
    'SELECT v.subject, v.chapter, v.media FROM subject_videos v JOIN chapters c ON c.id = v.chapter JOIN subjects s ON s.id = v.subject ' +
      'WHERE v.hidden = FALSE AND v.media != \'\' AND c.hidden = FALSE AND s.hidden = FALSE ORDER BY v.chapter, v."order", v.created',
  ).all(rows);
  const perSubject = {};
  rows.forEach((r, i) => {
    if (i && rows[i - 1].chapter === r.chapter) return; // hanya video utama tiap BAB yang dihitung
    const p = (perSubject[r.subject] = perSubject[r.subject] || { total: 0, done: 0 });
    p.total++;
    if (done.has(r.media)) p.done++;
  });
  const main = mainButir(app);
  const total = new DynamicModel({ seconds: 0 });
  app.db().newQuery('SELECT COALESCE(CAST(SUM(watched) AS INTEGER), 0) AS seconds FROM video_progress WHERE user = {:u}').bind({ u: user.id }).one(total);
  const recent = [];
  app.findRecordsByFilter('video_progress', 'user = {:u} && done = false && position >= 10', '-updated', 20, 0, { u: user.id }).forEach((p) => {
    if (recent.length >= 3 || p.getInt('position') >= p.getInt('duration') * 0.95) return; // sudah di ujung: tidak ada yang dilanjutkan
    const kind = p.getString('kind');
    const v = visible(app, kind, p.getString('video'));
    if (!v) return;
    let link = '/catatan-dm/butir/' + v.getString('butir');
    let place = 'Catatan DM';
    if (kind === 'bab') {
      const s = app.findRecordById('subjects', v.getString('subject'));
      place = s.getString('name');
      link = '/mata-kuliah/' + s.getString('slug') + (v.getString('chapter') ? '/materi/' + v.getString('chapter') : '');
    }
    recent.push({ id: v.id, title: v.getString('title'), place: place, link: link, position: p.getInt('position'), duration: p.getInt('duration') });
  });
  const sum = (k) => Object.keys(perSubject).reduce((a, s) => a + perSubject[s][k], 0);
  return {
    bab: { total: sum('total'), done: sum('done') },
    dm: { total: main.length, done: main.filter((r) => done.has(r.media)).length },
    seconds: total.seconds, perSubject: perSubject, recent: recent,
  };
}

// ---------------------------------------------------------------------------
// Admin: pasang video satu per satu atau massal. Aman diulang: pasangan BAB/butir + URL yang sama tidak digandakan.
// ---------------------------------------------------------------------------
function targets(kind) {
  if (kind === 'dm') {
    const set = new Set();
    require(root + '/lib/catatanDm.js').index().stase.forEach((s) => s.bab.forEach((b) => b.butir.forEach((x) => set.add(x.id))));
    return (app, ref) => (set.has(ref) ? { butir: ref } : null);
  }
  return (app, ref) => {
    try { const c = app.findRecordById('chapters', ref); return c.getBool('drilling') ? null : { chapter: c.id, subject: c.getString('subject') }; } catch (_) { return null; }
  };
}

/** mode: 'lewati' = biarkan video utama yang sudah ada, 'ganti' = timpa video utamanya. Mengembalikan status baris. */
function attach(tx, kind, find, row, mode) {
  const own = row.ref && find(tx, row.ref);
  if (!own) throw new Error(kind === 'dm' ? 'Kode butir tidak ada di Catatan DM.' : 'BAB tidak ditemukan.');
  const field = kind === 'dm' ? 'butir' : 'chapter';
  const list = tx.findRecordsByFilter(COLLECTION[kind], field + ' = {:r}', SORT, 200, 0, { r: row.ref });
  const media = mediaOf(row.url);
  const fill = (rec) => {
    let changed = false;
    [['title', row.title], ['poster', row.poster], ['duration', row.duration]].forEach((p) => {
      if (p[1] && String(rec.get(p[0])) !== String(p[1])) { rec.set(p[0], p[1]); changed = true; }
    });
    return changed;
  };
  const same = list.find((r) => r.getString('media') === media);
  if (same) { if (!fill(same)) return 'same'; tx.save(same); return 'updated'; }
  if (list.length && !row.extra) {
    if (mode !== 'ganti') return 'kept';
    const main = list.find((r) => !r.getBool('hidden')) || list[0];
    main.set('url', row.url); main.set('title', row.title); main.set('poster', row.poster); main.set('duration', row.duration);
    tx.save(main);
    return 'replaced';
  }
  const rec = new Record(tx.findCollectionByNameOrId(COLLECTION[kind]));
  Object.keys(own).forEach((k) => rec.set(k, own[k]));
  ['title', 'url', 'poster', 'duration'].forEach((k) => rec.set(k, row[k]));
  rec.set('order', list.reduce((a, r) => Math.max(a, r.getInt('order')), 0) + 1);
  tx.save(rec);
  return 'added';
}

const MAX_ROWS = 500;
function checkKind(kind) { if (!COLLECTION[kind]) throw new BadRequestError('Jenis video tidak dikenal.'); }
function checkSize(list) { if (!Array.isArray(list) || !list.length || list.length > MAX_ROWS) throw new BadRequestError('Kirim 1 sampai ' + MAX_ROWS + ' baris sekaligus.'); }
const reason = (err) => { const m = String((err && err.message) || err); return /^(GoError|sql|UNIQUE)/i.test(m) ? 'Server menolak baris ini.' : m; };

/** rows dengan `ref` dipasang; tanpa `ref` masuk tabel pemetaan untuk diperiksa manual. */
function importRows(app, body) {
  checkKind(body.kind); checkSize(body.rows);
  const find = targets(body.kind);
  const out = { added: 0, replaced: 0, updated: 0, same: 0, kept: 0, pending: 0, failed: [] };
  app.runInTransaction((tx) => {
    body.rows.forEach((raw, i) => {
      const row = core.cleanRow(raw);
      try {
        if (row.error) throw new Error(row.error);
        if (row.ref) { out[attach(tx, body.kind, find, row, body.mode)]++; return; }
        const old = tx.findRecordsByFilter('video_mappings', 'kind = {:k} && url = {:u} && title = {:t}', '', 1, 0, { k: body.kind, u: row.url, t: row.title });
        if (old.length) { out.same++; return; }
        const rec = new Record(tx.findCollectionByNameOrId('video_mappings'));
        rec.set('kind', body.kind);
        ['title', 'url', 'poster', 'duration', 'code', 'suggestion'].forEach((k) => rec.set(k, row[k]));
        tx.save(rec);
        out.pending++;
      } catch (err) { out.failed.push({ i: i, reason: reason(err) }); }
    });
  });
  return out;
}

/** Hubungkan baris pemetaan yang sudah diperiksa admin. Baris yang berhasil hilang dari tabel; yang gagal tetap tinggal. */
function linkMappings(app, body) {
  checkSize(body.items);
  const find = {};
  const out = { added: 0, replaced: 0, updated: 0, same: 0, kept: 0, failed: [] };
  app.runInTransaction((tx) => {
    body.items.forEach((it, i) => {
      try {
        const m = tx.findRecordById('video_mappings', String(it.id || ''));
        const kind = m.getString('kind');
        find[kind] = find[kind] || targets(kind);
        const row = core.cleanRow({ ref: it.ref, url: m.getString('url'), title: m.getString('title'), poster: m.getString('poster'), duration: m.getInt('duration'), extra: it.extra });
        const res = attach(tx, kind, find[kind], row, body.mode);
        out[res]++;
        if (res === 'kept') out.failed.push({ i: i, reason: 'Sudah ada video utama. Pasang sebagai tambahan, atau ganti yang lama.' });
        else tx.delete(m);
      } catch (err) { out.failed.push({ i: i, reason: reason(err) }); }
    });
  });
  return out;
}

module.exports = { mediaOf, prepare, ofChapter, ofSubject, ofButir, videoChapters, dmMarks, saveProgress, summary, importRows, linkMappings };
