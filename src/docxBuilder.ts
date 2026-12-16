/**
 * Zero-dependency, 100% offline OOXML (.docx) builder for print-ready manuscripts.
 * Produces a standards-compliant ZIP (STORE method 0 + IEEE 802.3 CRC-32) containing
 * valid WordprocessingML parts compatible with Microsoft Word, Google Docs,
 * LibreOffice Writer, and Apple Pages.
 */

export interface ManuscriptInteractionCue {
  label: string;
  detail: string;
}

export interface ManuscriptSlideEntry {
  num: string;
  title: string;
  type: string;
  timing: string;
  stageCue: string;
  script: string;
  qa: string;
  interactions: ManuscriptInteractionCue[];
}

export interface ManuscriptDocumentData {
  title: string;
  subtitle: string;
  organization: string;
  program: string;
  estimatedDuration: string;
  shortcuts: Array<{ keys: string; action: string }>;
  slides: ManuscriptSlideEntry[];
}

export function escapeXml(input: string): string {
  return String(input)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c >>> 0;
  }
  return table;
})();

export function computeCrc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

export interface ZipEntryInput {
  name: string;
  content: string;
}

export function buildStoreZip(entries: ZipEntryInput[]): Uint8Array {
  const encoder = new TextEncoder();
  const localParts: Uint8Array[] = [];
  const centralParts: Uint8Array[] = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = encoder.encode(entry.name);
    const dataBytes = encoder.encode(entry.content);
    const crc = computeCrc32(dataBytes);
    const size = dataBytes.length;

    // Local file header (30 bytes + filename)
    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true); // Local file header signature
    lv.setUint16(4, 20, true);         // Version needed to extract (2.0)
    lv.setUint16(6, 0x0800, true);     // General purpose bit flag (UTF-8 filename)
    lv.setUint16(8, 0, true);          // Compression method: 0 (STORE)
    lv.setUint16(10, 0, true);         // Mod time
    lv.setUint16(12, 0x5421, true);    // Mod date
    lv.setUint32(14, crc, true);       // CRC-32
    lv.setUint32(18, size, true);      // Compressed size
    lv.setUint32(22, size, true);      // Uncompressed size
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);         // Extra field length
    localHeader.set(nameBytes, 30);

    localParts.push(localHeader, dataBytes);

    // Central directory header (46 bytes + filename)
    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true); // Central file header signature
    cv.setUint16(4, 20, true);         // Version made by
    cv.setUint16(6, 20, true);         // Version needed to extract
    cv.setUint16(8, 0x0800, true);     // UTF-8 bit
    cv.setUint16(10, 0, true);         // Method: STORE
    cv.setUint16(12, 0, true);         // Mod time
    cv.setUint16(14, 0x5421, true);    // Mod date
    cv.setUint32(16, crc, true);       // CRC-32
    cv.setUint32(20, size, true);      // Compressed size
    cv.setUint32(24, size, true);      // Uncompressed size
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);         // Extra length
    cv.setUint16(32, 0, true);         // Comment length
    cv.setUint16(34, 0, true);         // Disk start
    cv.setUint16(36, 0, true);         // Internal attrs
    cv.setUint32(38, 0, true);         // External attrs
    cv.setUint32(42, offset, true);    // Relative offset of local header
    centralHeader.set(nameBytes, 46);

    centralParts.push(centralHeader);
    offset += localHeader.length + dataBytes.length;
  }

  const centralSize = centralParts.reduce((sum, p) => sum + p.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);          // End of central dir signature
  ev.setUint16(4, 0, true);                   // Disk number
  ev.setUint16(6, 0, true);                   // Start disk
  ev.setUint16(8, entries.length, true);      // Entries on this disk
  ev.setUint16(10, entries.length, true);     // Total entries
  ev.setUint32(12, centralSize, true);        // Size of central directory
  ev.setUint32(16, offset, true);             // Offset of central directory
  ev.setUint16(20, 0, true);                  // Comment length

  const totalSize = offset + centralSize + eocd.length;
  const out = new Uint8Array(totalSize);
  let cursor = 0;
  for (const part of localParts) {
    out.set(part, cursor);
    cursor += part.length;
  }
  for (const part of centralParts) {
    out.set(part, cursor);
    cursor += part.length;
  }
  out.set(eocd, cursor);
  return out;
}

function wParagraph(
  runsXml: string,
  opts: {
    spaceBefore?: number;
    spaceAfter?: number;
    line?: number;
    keepNext?: boolean;
    keepLines?: boolean;
    pageBreakBefore?: boolean;
    align?: 'left' | 'center' | 'right';
    shadingFill?: string;
    leftBorderColor?: string;
    borderAllColor?: string;
    indentLeft?: number;
  } = {}
): string {
  const pPr: string[] = [];
  if (opts.keepNext) pPr.push('<w:keepNext/>');
  if (opts.keepLines) pPr.push('<w:keepLines/>');
  if (opts.pageBreakBefore) pPr.push('<w:pageBreakBefore/>');
  if (opts.align) pPr.push(`<w:jc w:val="${opts.align}"/>`);

  const spAttrs: string[] = [];
  if (opts.spaceBefore !== undefined) spAttrs.push(`w:before="${opts.spaceBefore}"`);
  if (opts.spaceAfter !== undefined) spAttrs.push(`w:after="${opts.spaceAfter}"`);
  if (opts.line !== undefined) spAttrs.push(`w:line="${opts.line}" w:lineRule="auto"`);
  if (spAttrs.length) pPr.push(`<w:spacing ${spAttrs.join(' ')}/>`);

  if (opts.indentLeft !== undefined) {
    pPr.push(`<w:ind w:left="${opts.indentLeft}"/>`);
  }

  if (opts.leftBorderColor) {
    pPr.push(
      `<w:pBdr><w:left w:val="single" w:sz="18" w:space="8" w:color="${opts.leftBorderColor}"/>` +
      `<w:top w:val="single" w:sz="4" w:space="4" w:color="E2E8F0"/>` +
      `<w:bottom w:val="single" w:sz="4" w:space="4" w:color="E2E8F0"/>` +
      `<w:right w:val="single" w:sz="4" w:space="8" w:color="E2E8F0"/></w:pBdr>`
    );
  } else if (opts.borderAllColor) {
    pPr.push(
      `<w:pBdr><w:top w:val="single" w:sz="6" w:space="6" w:color="${opts.borderAllColor}"/>` +
      `<w:bottom w:val="single" w:sz="6" w:space="6" w:color="${opts.borderAllColor}"/>` +
      `<w:left w:val="single" w:sz="6" w:space="8" w:color="${opts.borderAllColor}"/>` +
      `<w:right w:val="single" w:sz="6" w:space="8" w:color="${opts.borderAllColor}"/></w:pBdr>`
    );
  }

  if (opts.shadingFill) {
    pPr.push(`<w:shd w:val="clear" w:color="auto" w:fill="${opts.shadingFill}"/>`);
  }

  const pPrXml = pPr.length ? `<w:pPr>${pPr.join('')}</w:pPr>` : '';
  return `<w:p>${pPrXml}${runsXml}</w:p>`;
}

function wRun(
  text: string,
  opts: {
    bold?: boolean;
    italic?: boolean;
    sizeHalfPt?: number;
    color?: string;
    font?: string;
  } = {}
): string {
  const rPr: string[] = [];
  const font = opts.font || 'Calibri';
  rPr.push(`<w:rFonts w:ascii="${font}" w:hAnsi="${font}" w:cs="${font}"/>`);
  if (opts.bold) rPr.push('<w:b/>');
  if (opts.italic) rPr.push('<w:i/>');
  if (opts.color) rPr.push(`<w:color w:val="${opts.color}"/>`);
  if (opts.sizeHalfPt) {
    rPr.push(`<w:sz w:val="${opts.sizeHalfPt}"/>`);
    rPr.push(`<w:szCs w:val="${opts.sizeHalfPt}"/>`);
  }
  return `<w:r><w:rPr>${rPr.join('')}</w:rPr><w:t xml:space="preserve">${escapeXml(text)}</w:t></w:r>`;
}

function buildDocumentXml(data: ManuscriptDocumentData): string {
  const body: string[] = [];

  // Cover Header Banner (print-friendly light ink on clean paper)
  body.push(
    wParagraph(
      wRun(data.program.toUpperCase(), { bold: true, sizeHalfPt: 18, color: '047857', font: 'Consolas' }),
      { spaceBefore: 0, spaceAfter: 60 }
    )
  );
  body.push(
    wParagraph(
      wRun(data.title, { bold: true, sizeHalfPt: 44, color: '0F172A' }),
      { spaceBefore: 0, spaceAfter: 80 }
    )
  );
  body.push(
    wParagraph(
      wRun(data.subtitle, { bold: true, sizeHalfPt: 24, color: '334155' }),
      { spaceBefore: 0, spaceAfter: 120 }
    )
  );
  body.push(
    wParagraph(
      wRun(`${data.organization}  |  Total Slides: ${data.slides.length}  |  Target Pacing: ${data.estimatedDuration}`, {
        sizeHalfPt: 20,
        color: '475569',
        font: 'Consolas'
      }),
      { spaceBefore: 0, spaceAfter: 200, borderAllColor: 'CBD5E1', shadingFill: 'F8FAFC' }
    )
  );

  // Stage Controls Quick-Reference Box
  body.push(
    wParagraph(
      wRun('STAGE CONTROLS & INTERACTIVE KEYBOARD SHORTCUTS', {
        bold: true,
        sizeHalfPt: 19,
        color: '0F172A',
        font: 'Consolas'
      }),
      { spaceBefore: 80, spaceAfter: 80, keepNext: true }
    )
  );

  const shortcutText = data.shortcuts.map((s) => `[${s.keys}] ${s.action}`).join('   •   ');
  body.push(
    wParagraph(
      wRun(shortcutText, { sizeHalfPt: 19, color: '1E293B', font: 'Consolas' }),
      { spaceBefore: 0, spaceAfter: 240, leftBorderColor: '10B981', shadingFill: 'F0FDF4', line: 276 }
    )
  );

  // Quick Timing & Flow Overview
  body.push(
    wParagraph(
      wRun('PRESENTATION RUN-OF-SHOW (11 SLIDES)', {
        bold: true,
        sizeHalfPt: 19,
        color: '0F172A',
        font: 'Consolas'
      }),
      { spaceBefore: 60, spaceAfter: 80, keepNext: true }
    )
  );

  for (const slide of data.slides) {
    body.push(
      wParagraph(
        wRun(`SLIDE ${slide.num} `, { bold: true, sizeHalfPt: 19, color: '047857', font: 'Consolas' }) +
          wRun(`${slide.title} `, { bold: true, sizeHalfPt: 20, color: '0F172A' }) +
          wRun(`(${slide.timing}) — ${slide.type}`, { sizeHalfPt: 18, color: '64748B', font: 'Consolas' }),
        { spaceBefore: 20, spaceAfter: 40, indentLeft: 180 }
      )
    );
  }

  // Slide-by-Slide Full Manuscript Sections
  data.slides.forEach((slide, idx) => {
    const startNewPage = idx === 0 || idx % 2 === 0;
    body.push(
      wParagraph(
        wRun(`SLIDE ${slide.num} / ${String(data.slides.length).padStart(2, '0')}   `, {
          bold: true,
          sizeHalfPt: 20,
          color: '047857',
          font: 'Consolas'
        }) +
          wRun(slide.title.toUpperCase(), { bold: true, sizeHalfPt: 26, color: '0F172A' }) +
          wRun(`   [${slide.timing}]`, { bold: true, sizeHalfPt: 18, color: '64748B', font: 'Consolas' }),
        {
          spaceBefore: startNewPage ? 0 : 280,
          spaceAfter: 80,
          keepNext: true,
          pageBreakBefore: startNewPage,
          borderAllColor: '0F172A',
          shadingFill: 'F1F5F9'
        }
      )
    );

    // Primary Stage Action Cue
    body.push(
      wParagraph(
        wRun('LIVE STAGE ACTION: ', { bold: true, sizeHalfPt: 19, color: '047857', font: 'Consolas' }) +
          wRun(slide.stageCue, { sizeHalfPt: 21, color: '0F172A' }),
        { spaceBefore: 60, spaceAfter: 100, keepNext: true, leftBorderColor: '10B981', shadingFill: 'F0FDF4', line: 276 }
      )
    );

    // Spoken Manuscript (large, clear, print-friendly 12pt body)
    body.push(
      wParagraph(
        wRun('SPOKEN SCRIPT', { bold: true, sizeHalfPt: 18, color: '475569', font: 'Consolas' }),
        { spaceBefore: 60, spaceAfter: 40, keepNext: true }
      )
    );
    body.push(
      wParagraph(
        wRun(slide.script, { sizeHalfPt: 24, color: '0F172A' }),
        { spaceBefore: 0, spaceAfter: 120, line: 312, keepLines: true }
      )
    );

    // Interactive Click-Through Sub-Cues (if any)
    if (slide.interactions.length > 0) {
      body.push(
        wParagraph(
          wRun('INTERACTIVE TALKING POINTS (WHEN CLICKING ON-SCREEN ELEMENTS)', {
            bold: true,
            sizeHalfPt: 17,
            color: '334155',
            font: 'Consolas'
          }),
          { spaceBefore: 40, spaceAfter: 40, keepNext: true }
        )
      );
      for (const item of slide.interactions) {
        body.push(
          wParagraph(
            wRun(`• ${item.label}: `, { bold: true, sizeHalfPt: 20, color: '0F172A' }) +
              wRun(item.detail, { sizeHalfPt: 20, color: '334155' }),
            { spaceBefore: 20, spaceAfter: 45, indentLeft: 220, line: 270 }
          )
        );
      }
    }

    // Judge Q&A Defense Callout
    body.push(
      wParagraph(
        wRun('JUDGE Q&A DEFENSE: ', { bold: true, sizeHalfPt: 19, color: 'B45309', font: 'Consolas' }) +
          wRun(slide.qa, { italic: true, sizeHalfPt: 21, color: '1E293B' }),
        { spaceBefore: 80, spaceAfter: 160, leftBorderColor: 'F59E0B', shadingFill: 'FFFBEB', line: 276, keepLines: true }
      )
    );
  });

  return (
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" ' +
    'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
    '<w:body>' +
    body.join('') +
    '<w:sectPr>' +
    '<w:headerReference w:type="default" r:id="rId2"/>' +
    '<w:footerReference w:type="default" r:id="rId3"/>' +
    '<w:pgSz w:w="12240" w:h="15840"/>' +
    '<w:pgMar w:top="1080" w:right="1080" w:bottom="1080" w:left="1080" w:header="540" w:footer="540" w:gutter="0"/>' +
    '</w:sectPr>' +
    '</w:body></w:document>'
  );
}

export function generateManuscriptDocx(data: ManuscriptDocumentData): Uint8Array {
  const contentTypesXml =
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
    '<Default Extension="xml" ContentType="application/xml"/>' +
    '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>' +
    '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>' +
    '<Override PartName="/word/header1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/>' +
    '<Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/>' +
    '</Types>';

  const rootRelsXml =
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>' +
    '</Relationships>';

  const docRelsXml =
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' +
    '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/header" Target="header1.xml"/>' +
    '<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer1.xml"/>' +
    '</Relationships>';

  const stylesXml =
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">' +
    '<w:docDefaults><w:rPrDefault><w:rPr>' +
    '<w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>' +
    '<w:sz w:val="22"/><w:szCs w:val="22"/><w:color w:val="0F172A"/>' +
    '</w:rPr></w:rPrDefault></w:docDefaults>' +
    '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>' +
    '</w:styles>';

  const headerXml =
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<w:hdr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">' +
    wParagraph(
      wRun(`${data.title}  —  PRESENTER MANUSCRIPT & STAGE SCRIPT`, {
        sizeHalfPt: 16,
        color: '64748B',
        font: 'Consolas'
      }),
      { align: 'right', spaceBefore: 0, spaceAfter: 0 }
    ) +
    '</w:hdr>';

  const footerXml =
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<w:ftr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">' +
    '<w:p><w:pPr><w:jc w:val="center"/></w:pPr>' +
    wRun(`${data.organization}  |  Page `, { sizeHalfPt: 16, color: '64748B', font: 'Consolas' }) +
    '<w:r><w:fldChar w:fldCharType="begin"/></w:r>' +
    '<w:r><w:instrText xml:space="preserve"> PAGE </w:instrText></w:r>' +
    '<w:r><w:fldChar w:fldCharType="separate"/></w:r>' +
    '<w:r><w:t>1</w:t></w:r>' +
    '<w:r><w:fldChar w:fldCharType="end"/></w:r>' +
    wRun(' of ', { sizeHalfPt: 16, color: '64748B', font: 'Consolas' }) +
    '<w:r><w:fldChar w:fldCharType="begin"/></w:r>' +
    '<w:r><w:instrText xml:space="preserve"> NUMPAGES </w:instrText></w:r>' +
    '<w:r><w:fldChar w:fldCharType="separate"/></w:r>' +
    '<w:r><w:t>6</w:t></w:r>' +
    '<w:r><w:fldChar w:fldCharType="end"/></w:r>' +
    '</w:p></w:ftr>';

  const documentXml = buildDocumentXml(data);

  return buildStoreZip([
    { name: '[Content_Types].xml', content: contentTypesXml },
    { name: '_rels/.rels', content: rootRelsXml },
    { name: 'word/_rels/document.xml.rels', content: docRelsXml },
    { name: 'word/styles.xml', content: stylesXml },
    { name: 'word/header1.xml', content: headerXml },
    { name: 'word/footer1.xml', content: footerXml },
    { name: 'word/document.xml', content: documentXml }
  ]);
}
