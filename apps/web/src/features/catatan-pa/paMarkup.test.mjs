import assert from 'node:assert/strict';
import { test } from 'node:test';
import { blocks, emphasisOf, inline, markGlossary, ringkasIntro, sectionFlow, splitStandar } from './paMarkup.js';

test('inline: tebal, miring, catatan editor, istilah', () => {
  assert.deepEqual(inline('a **b** *c* d'), [{ t: 'text', v: 'a ' }, { t: 'b', kids: [{ t: 'text', v: 'b' }] }, { t: 'text', v: ' ' }, { t: 'i', kids: [{ t: 'text', v: 'c' }] }, { t: 'text', v: ' d' }]);
  assert.deepEqual(inline('x {{ed:cek ulang}} y'), [{ t: 'text', v: 'x ' }, { t: 'ed', v: 'cek ulang' }, { t: 'text', v: ' y' }]);
  assert.deepEqual(inline('{{g:eksudat|eksudat}}'), [{ t: 'g', k: 'eksudat', v: 'eksudat' }]);
  assert.deepEqual(inline('2 * 3'), [{ t: 'text', v: '2 * 3' }]);
});

test('inline: tebal berisi miring dan penanda tak berpasangan', () => {
  assert.deepEqual(inline('**potong beku / *frozen section***'), [{ t: 'b', kids: [{ t: 'text', v: 'potong beku / ' }, { t: 'i', kids: [{ t: 'text', v: 'frozen section' }] }] }]);
  assert.deepEqual(inline('**Tim (*MDT Meeting*)** ok'), [{ t: 'b', kids: [{ t: 'text', v: 'Tim (' }, { t: 'i', kids: [{ t: 'text', v: 'MDT Meeting' }] }, { t: 'text', v: ')' }] }, { t: 'text', v: ' ok' }]);
  assert.deepEqual(inline('***x***'), [{ t: 'b', kids: [{ t: 'i', kids: [{ t: 'text', v: 'x' }] }] }]);
  assert.deepEqual(inline('a ** b'), [{ t: 'text', v: 'a ** b' }]);
  assert.deepEqual(inline('**buka saja'), [{ t: 'text', v: '**buka saja' }]);
});

test('blocks: paragraf, subjudul, daftar', () => {
  const b = blocks('Satu\ndua\n\n### Judul\n- a\n- b\n  lanjut\n\n1. x\n2. y');
  assert.deepEqual(b, [{ type: 'p', text: 'Satu dua' }, { type: 'h3', text: 'Judul' }, { type: 'ul', items: ['a', 'b lanjut'] }, { type: 'ol', items: ['x', 'y'] }]);
});

test('splitStandar: token satu baris dan teks', () => {
  assert.deepEqual(splitStandar('{{tabel:0}}\nteks A\nteks B\n{{img:s31}}\n\n{{viz:abc-1}}'), [
    { kind: 'tabel', arg: '0' }, { kind: 'md', text: 'teks A\nteks B' }, { kind: 'img', arg: 's31' }, { kind: 'viz', arg: 'abc-1' },
  ]);
});

test('markGlossary: hanya kemunculan pertama, batas kata, bukan di dalam token', () => {
  const g = [{ k: 'eksudat', t: 'Eksudat', cari: ['Eksudat'] }, { k: 'crp', t: 'CRP', cari: ['CRP'] }];
  const out = markGlossary(['Eksudat dan eksudat. **CRP** naik; {{ed:CRP?}}', 'eksudat lagi, CRPx'], g);
  assert.equal(out[0], '{{g:eksudat|Eksudat}} dan eksudat. **{{g:crp|CRP}}** naik; {{ed:CRP?}}');
  assert.equal(out[1], 'eksudat lagi, CRPx');
  assert.deepEqual(markGlossary(['transeksudat'], g), ['transeksudat']);
});

test('sectionFlow: kedalaman baca dan elemen yang tidak dipanggil token', () => {
  const part = { dariNol: 'Dasar', standar: 'Isi\n{{tabel:0}}', ringkas: ['r1', 'r2'], tabel: [{}, {}], kotak: [{}], rantai: [{}] };
  assert.deepEqual(sectionFlow(part, 'ringkas'), [{ kind: 'li', text: 'r1' }, { kind: 'li', text: 'r2' }]);
  assert.deepEqual(sectionFlow(part, 'standar').map((x) => x.kind), ['md', 'tabel', 'tabel', 'kotak', 'rantai']);
  assert.deepEqual(sectionFlow(part, 'dari-nol').slice(0, 2).map((x) => x.kind), ['md', 'md']);
});

test('penekanan', () => {
  assert.deepEqual([0, 1, 2, 3, 4, 7].map((n) => emphasisOf(n)), ['dasar', 'dasar', 'penting', 'penting', 'sering', 'sering']);
  assert.deepEqual([0, 1, 2, 3, 4, 7].map((n) => emphasisOf(n, [3, 2])), ['dasar', 'dasar', 'penting', 'sering', 'sering', 'sering']); // Patologi Klinik
});

test('ringkasIntro: paragraf pembuka, dipotong di akhir kalimat, atau tiga butir pertama', () => {
  assert.equal(ringkasIntro('**Apa itu?** Penumpukan lemak.\n\nParagraf kedua.'), '**Apa itu?** Penumpukan lemak.');
  assert.equal(ringkasIntro('- a\n- b\n- c\n- d\n\nteks'), '- a\n- b\n- c');
  assert.equal(ringkasIntro('{{img:s1}}\n### Judul\n\nPembuka singkat.'), 'Pembuka singkat.');
  const panjang = 'Kalimat satu cukup panjang untuk uji. '.repeat(30);
  const r = ringkasIntro(panjang, 200); assert.ok(r.length <= 200 && r.endsWith('.'), r.length);
  assert.equal(ringkasIntro('### Judul\n- a\n- b\n{{tabel:0}}'), '- a\n- b'); // judul langsung diikuti daftar
  assert.equal(ringkasIntro('{{rantai:0}}\n### Judul\n{{tabel:0}}\n\n### Lain\nTeks pembuka.'), 'Teks pembuka.'); // judul tanpa isi dilewati
  assert.equal(ringkasIntro('1. **A**: x\n   - sub\n2. **B**: y\n3. **C**: z\n4. **D**: w'), '1. **A**: x\n   - sub\n2. **B**: y\n3. **C**: z');
  assert.equal(ringkasIntro(''), ''); assert.equal(ringkasIntro('{{tabel:0}}'), '');
});
