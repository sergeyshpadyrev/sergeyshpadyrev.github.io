import { promises as fs } from 'fs';
import path from 'path';

const manifestPath = path.join(process.cwd(), 'public', 'manifest', 'manifest.md');

export const getManifest = () => fs.readFile(manifestPath, 'utf8');
