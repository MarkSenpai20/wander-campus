import test from 'node:test';
import assert from 'node:assert/strict';
import { computeCrc32, escapeXml, generateManuscriptDocx } from './docxBuilder';
import { WANDERCAMPUS_MANUSCRIPT } from './manuscriptData';

test('escapeXml encodes all five XML reserved characters safely', () => {
  assert.equal(escapeXml('A & B < C > "D" \'E\''), 'A &amp; B &lt; C &gt; &quot;D&quot; &apos;E&apos;');
});

test('computeCrc32 matches standard IEEE 802.3 test vector "123456789"', () => {
  const bytes = new TextEncoder().encode('123456789');
  assert.equal(computeCrc32(bytes), 0xcbf43926);
});

test('generateManuscriptDocx outputs valid ZIP archive with required OOXML parts and all 11 slides', () => {
  const docx = generateManuscriptDocx(WANDERCAMPUS_MANUSCRIPT);

  // Must start with ZIP Local File Header signature PK\x03\x04
  assert.equal(docx[0], 0x50);
  assert.equal(docx[1], 0x4b);
  assert.equal(docx[2], 0x03);
  assert.equal(docx[3], 0x04);

  // Must contain End of Central Directory signature near the end
  const view = new DataView(docx.buffer, docx.byteOffset, docx.byteLength);
  assert.equal(view.getUint32(docx.length - 22, true), 0x06054b50);

  // Because STORE (method 0) is used, XML payloads are inspectable directly in UTF-8
  const rawText = new TextDecoder('utf-8', { fatal: false }).decode(docx);
  const requiredParts = [
    '[Content_Types].xml',
    '_rels/.rels',
    'word/_rels/document.xml.rels',
    'word/styles.xml',
    'word/header1.xml',
    'word/footer1.xml',
    'word/document.xml'
  ];
  for (const part of requiredParts) {
    assert.ok(rawText.includes(part), `Missing OOXML part: ${part}`);
  }

  assert.equal(WANDERCAMPUS_MANUSCRIPT.slides.length, 11);
  for (const slide of WANDERCAMPUS_MANUSCRIPT.slides) {
    assert.ok(rawText.includes(`SLIDE ${slide.num}`), `Missing SLIDE ${slide.num}`);
    assert.ok(rawText.includes(escapeXml(slide.title.toUpperCase())), `Missing title for slide ${slide.num}`);
  }
  assert.ok(rawText.includes('JUDGE Q&amp;A DEFENSE:'));
  assert.ok(rawText.includes('LIVE STAGE ACTION:'));
});
