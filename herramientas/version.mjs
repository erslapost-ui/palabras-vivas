// Regenera la lista de archivos y la versión de sw.js. Ejecutar tras cualquier cambio:
//   node herramientas/version.mjs
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const raiz = new URL('..', import.meta.url).pathname;
const lee = d => readdirSync(join(raiz, d)).sort().map(f => `${d}/${f}`);
const lista = [
  'index.html', 'arte.js', 'trazos.js', 'manifest.webmanifest',
  ...lee('fuentes').filter(f => f.endsWith('.woff2')),
  ...lee('iconos').filter(f => f.endsWith('.png')),
  ...lee('img'),
  ...lee('voz'),
];
const huella = createHash('sha256');
for (const f of lista) huella.update(f).update(readFileSync(join(raiz, f)));
const version = huella.digest('hex').slice(0, 10);

const sw = join(raiz, 'sw.js');
writeFileSync(sw, readFileSync(sw, 'utf8')
  .replace(/const VERSION = '.*?';/, `const VERSION = '${version}';`)
  .replace(/const ARCHIVOS = \[[\s\S]*?\];/, `const ARCHIVOS = ${JSON.stringify(lista, null, 2)};`));
console.log(`sw.js: versión ${version}, ${lista.length} archivos`);
