import { promises as fs } from 'fs';
import path from 'path';

const familyFile = path.join(process.cwd(), 'public', 'family', 'family.md');

export const getFamily = () => fs.readFile(familyFile, 'utf8');
