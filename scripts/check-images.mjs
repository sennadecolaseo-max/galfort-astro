// Roda antes do build. Falha o build se faltarem imagens em src/assets/,
// para um deploy sem fotos não passar silencioso com placeholders.
import { access } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { IMAGES } from './image-manifest.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'assets');
const missing = [];
for (const rel of IMAGES) {
  try { await access(join(root, rel)); } catch { missing.push(rel); }
}
if (missing.length) {
  console.error(`\n✗ Faltam ${missing.length} de ${IMAGES.length} imagens em src/assets/:`);
  for (const rel of missing) console.error(`  - ${rel}`);
  console.error('Rode: npm run images:download\n');
  process.exit(1);
}
