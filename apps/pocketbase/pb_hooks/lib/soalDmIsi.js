// Memasukkan soal content/soal-dm ke database. Aman diulang: kode soal yang sudah ada dilewati, jadi soal yang
// sudah diubah admin tidak ditimpa. Versi yang sudah dimuat dicatat di pb_data, sehingga restart biasa tidak
// memuat ulang (soal yang dihapus admin tidak muncul lagi sampai isi content/soal-dm berubah).
'use strict';
const HOOKS = typeof __hooks !== 'undefined' ? __hooks : __dirname + '/..';
const importer = require(HOOKS + '/lib/importer.js');

const BASE = HOOKS + '/../content/soal-dm';
const baca = (nama) => JSON.parse(toString($os.readFile(BASE + '/' + nama)));

// Satu mata kuliah per stase Catatan DM. Dibuat di sini (bukan migrasi) supaya hanya ada bila soalnya dimuat.
// faculty "dokter-muda" membuatnya tidak muncul di katalog preklinik.
function siapkanStase(app) {
  const catatan = JSON.parse(toString($os.readFile(HOOKS + '/../content/catatan-dm/index.json')));
  const col = app.findCollectionByNameOrId('subjects');
  catatan.stase.forEach((stase, i) => {
    const slug = 'dm-' + String(stase.kode).toLowerCase();
    try { app.findFirstRecordByFilter('subjects', 'slug = {:s}', { s: slug }); return; } catch (_) { /* belum ada */ }
    const r = new Record(col);
    r.set('name', 'UKMPPD · ' + stase.nama);
    r.set('slug', slug);
    r.set('illustrationKey', 'umum');
    r.set('description', 'Soal latihan UKMPPD per butir SKDI, mengikuti Catatan Dokter Muda.');
    r.set('order', 900 + i);
    r.set('hidden', false);
    r.set('faculty', 'dokter-muda');
    r.set('groupName', 'Dokter Muda');
    app.save(r);
  });
}

function muat(app) {
  let index;
  try { index = baca('index.json'); } catch (_) { console.log('[soal-dm] content/soal-dm/index.json tidak ada; dilewati.'); return; }
  const penanda = app.dataDir() + '/soal_dm.versi';
  try { if (toString($os.readFile(penanda)) === index.versi) return; } catch (_) { /* belum pernah dimuat */ }

  siapkanStase(app);
  let masuk = 0, gagal = 0;
  index.bab.forEach((bab) => {
    try {
      const d = baca(bab + '.json');
      const subject = app.findFirstRecordByFilter('subjects', 'slug = {:s}', { s: d.subject });
      const ada = {};
      app.findRecordsByFilter('questions', "subject = {:s} && code != ''", '', 0, 0, { s: subject.id }).forEach((q) => { ada[q.getString('code')] = true; });
      const baru = d.questions.filter((q) => !ada[q.code]);
      if (!baru.length) return;
      const hasil = importer.run(app, {
        input: { schemaVersion: d.schemaVersion, chapter: d.chapter, questions: baru },
        subject: subject.id,
        butirByCode: d.butirByCode,
        source: 'admin',
        skipInvalid: true,
      });
      if (hasil.invalid) console.log('[soal-dm] ' + bab + ': ' + hasil.invalid + ' soal bermasalah dilewati.');
      masuk += hasil.created;
    } catch (err) {
      gagal++;
      console.log('[soal-dm] ' + bab + ' gagal: ' + err);
    }
  });
  if (!gagal) $os.writeFile(penanda, index.versi, 420);
  console.log('[soal-dm] ' + masuk + ' soal masuk, ' + gagal + ' bab gagal.');
}

module.exports = { muat };
