// Soal UKMPPD di Catatan Dokter Muda. Soalnya soal biasa di database (kunci tidak dikirim sebelum dijawab);
// yang membedakan hanya `setTitle` = id butir SKDI, sehingga latihan bisa per butir atau per bab catatan.
'use strict';
const HOOKS = typeof __hooks !== 'undefined' ? __hooks : __dirname + '/..';
const u = require(HOOKS + '/lib/util.js');
const learn = require(HOOKS + '/lib/learn.js');
const att = require(HOOKS + '/lib/attempts.js');
const catatan = require(HOOKS + '/lib/catatanDm.js');
const core = require(HOOKS + '/lib/soalDmCore.js');

// Soal tayang milik satu bab catatan yang boleh dilihat pengguna.
function soalBab(app, user, babId) {
  const bab = catatan.bab(babId); // 404 bila id bab tidak sah
  let subject;
  try { subject = app.findFirstRecordByFilter('subjects', 'slug = {:s}', { s: core.slugStase(babId) }); } catch (_) { subject = null; }
  if (!subject || subject.getBool('hidden')) return { bab: bab, subject: null, items: [] };
  return { bab: bab, subject: subject, items: core.milikBab(learn.pool(app, user, { subject: subject.id }), bab) };
}

function ringkas(app, user, babId) {
  return core.hitung(soalBab(app, user, babId).items);
}

function mulai(app, user, babId, body) {
  const data = soalBab(app, user, babId);
  const butir = String(body.butir || '');
  const items = butir ? data.items.filter((x) => x.setTitle === butir) : data.items;
  if (!items.length) throw new BadRequestError('Belum ada soal untuk bagian ini.');
  const n = core.jumlah(body.count, items.length);
  const mode = body.mode === 'exam' ? 'exam' : 'learning';
  const picked = learn.shuffle(learn.pickBalanced(items, n));
  const rec = att.create(app, user, {
    kind: 'practice',
    mode: mode,
    subject: data.subject.id,
    title: 'Soal UKMPPD · ' + core.judul(data.bab, butir),
    settings: { dmBab: babId, dmButir: butir || undefined, count: n, mode: mode },
    ids: picked.map((x) => x.id),
    timerMinutes: 0,
  });
  return att.payload(app, user, rec);
}

module.exports = { ringkas, mulai, user: (e) => u.requireUser(e) };
