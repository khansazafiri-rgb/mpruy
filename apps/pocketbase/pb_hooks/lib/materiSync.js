// Memasukkan catatan materi dari apps/pocketbase/content/materi (index.json + file .md) ke chapter_notes.
// katalog-fakultas.json (opsional) berisi mata kuliah khusus FKG dan Farmasi beserta BAB dan berkas catatannya;
// yang belum ada di database dibuat, yang sudah ada tidak diubah.
// Dipanggil saat PocketBase mulai (pb_hooks/materi.pb.js), jadi cukup `git pull` + restart untuk memperbarui.
//
// Aturan per BAB (isi catatan = C, sidik jari tersimpan = H, isi di berkas = F):
//   belum ada catatan, atau kosong ................ dibuat dari F
//   H = sha256(C)        (belum pernah disunting) .. diperbarui bila F berbeda
//   H ada tetapi C sudah berbeda ................. disunting admin: dilewati
//   H kosong dan C berpenanda materi:v2 .......... hasil pemasangan lama (sebelum ada H): diperbarui
//   H kosong dan C tanpa penanda ................. tulisan admin: dilewati
const MARK = "<!-- materi:v2 -->";

function readJson(path) {
  try { return JSON.parse(toString($os.readFile(path))); } catch (_) { return null; }
}

// Buat mata kuliah dan BAB fakultas yang belum ada. Mengembalikan daftar catatan dalam bentuk index.json.
function ensureCatalog(app, catalog) {
  const entries = [];
  const find = (name, filter, params) => { try { return app.findFirstRecordByFilter(name, filter, params); } catch (_) { return null; } };
  catalog.forEach((s, i) => {
    let subject = find("subjects", "slug = {:s}", { s: s.slug });
    if (!subject) {
      subject = new Record(app.findCollectionByNameOrId("subjects"));
      subject.set("name", s.name);
      subject.set("slug", s.slug);
      subject.set("faculty", s.faculty);
      subject.set("groupName", s.group);
      subject.set("description", s.description || "");
      subject.set("illustrationKey", s.illustrationKey || "umum");
      subject.set("order", 100 + i);
      app.save(subject);
    }
    s.chapters.forEach((c, n) => {
      if (!find("chapters", "subject = {:s} && title = {:t} && drilling = false", { s: subject.id, t: c.title })) {
        const chapter = new Record(app.findCollectionByNameOrId("chapters"));
        chapter.set("subject", subject.id);
        chapter.set("title", c.title);
        chapter.set("order", n + 1);
        app.save(chapter);
      }
      entries.push({ subject: s.slug, subjectName: s.name, chapter: c.title, file: c.file });
    });
  });
  return entries;
}

function sync(app) {
  const base = `${__hooks}/../content/materi`;
  const main = readJson(`${base}/index.json`);
  if (!main) return { made: 0, updated: 0, same: 0, skipped: 0, missing: 0, absent: true };
  const catalog = readJson(`${base}/katalog-fakultas.json`);
  const index = catalog ? main.concat(ensureCatalog(app, catalog)) : main;
  const notes = app.findCollectionByNameOrId("chapter_notes");
  const out = { made: 0, updated: 0, same: 0, skipped: 0, missing: 0, absent: false };
  index.forEach((e) => {
    let chapter;
    try {
      // Mata kuliah bisa masih memakai slug lama (mis. Genetika: "genetika"), jadi nama ikut dicocokkan.
      // Slug didahulukan: nama yang sama bisa ada di fakultas lain.
      let subject;
      try { subject = app.findFirstRecordByFilter("subjects", "slug = {:s}", { s: e.subject }); }
      catch (_) { subject = app.findFirstRecordByFilter("subjects", "name = {:n} && faculty = ''", { n: e.subjectName || e.subject }); }
      chapter = app.findFirstRecordByFilter("chapters", "subject = {:s} && title = {:t} && drilling = false", { s: subject.id, t: e.chapter });
    } catch (_) {
      console.log(`[materi] BAB tidak ditemukan: ${e.subject} / ${e.chapter}`);
      out.missing++;
      return;
    }
    const content = toString($os.readFile(`${base}/${e.file}`));
    const hash = $security.sha256(content);
    let rec = null;
    try { rec = app.findFirstRecordByFilter("chapter_notes", "chapter = {:c}", { c: chapter.id }); } catch (_) { rec = null; }
    if (!rec) {
      rec = new Record(notes);
      rec.set("chapter", chapter.id);
      rec.set("content", content);
      rec.set("seedHash", hash);
      app.save(rec);
      out.made++;
      return;
    }
    const current = rec.getString("content");
    const stored = rec.getString("seedHash");
    if (current === content) {
      if (stored !== hash) { rec.set("seedHash", hash); app.save(rec); }
      out.same++;
      return;
    }
    const untouched = !current.trim() || (stored ? $security.sha256(current) === stored : current.indexOf(MARK) === 0);
    if (!untouched) { out.skipped++; return; }
    rec.set("content", content);
    rec.set("seedHash", hash);
    app.save(rec);
    out.updated++;
  });
  return out;
}

module.exports = { sync, MARK };
