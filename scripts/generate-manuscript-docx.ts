import fs from 'node:fs';
import path from 'node:path';
import { generateManuscriptDocx } from '../src/docxBuilder';
import { WANDERCAMPUS_MANUSCRIPT } from '../src/manuscriptData';

const docxBytes = generateManuscriptDocx(WANDERCAMPUS_MANUSCRIPT);
const outputPath = path.resolve(process.cwd(), 'WanderCampus-Presenter-Manuscript.docx');
fs.writeFileSync(outputPath, docxBytes);
console.log(`Generated ${outputPath} (${docxBytes.length} bytes)`);
