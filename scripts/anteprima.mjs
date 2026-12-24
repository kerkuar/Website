// Copia dist/ in anteprima/ con percorsi relativi: si apre con un doppio clic, senza server.
import { cp, readdir, rename, rm, readFile, writeFile } from 'node:fs/promises';
import { join, relative, dirname } from 'node:path';
await cp('dist', 'anteprima', { recursive: true });
await rename('anteprima/_astro', 'anteprima/stile');
for (const f of await readdir('anteprima', { recursive: true })) {
  if (/^(_redirects|robots|sitemap)/.test(f)) { await rm(join('anteprima', f)); continue; }
  if (f.endsWith('.css')) { const c = join('anteprima', f); await writeFile(c, (await readFile(c, 'utf8')).replaceAll('url(/_astro/', 'url(').replaceAll('url("/_astro/', 'url("')); }
  if (!f.endsWith('.html')) continue;
  const p = join('anteprima', f); let s = (await readFile(p, 'utf8')).replaceAll('/_astro/', '/stile/');
  const su = relative(dirname(p), 'anteprima') || '.';
  s = s.replace(/((?:href|src)=")\/(?!\/)([^"#?]*)([#?][^"]*)?"/g, (_, a, x, q = '') => `${a}${su}/${x}${x === '' || x.endsWith('/') ? 'index.html' : ''}${q}"`).replace(/<link rel="(canonical|alternate)"[^>]*>/g, '').replace(/ data-yt="[^"]*"/g, '');
  if (f === 'index.html') s = s.replace('</title>', '</title><meta name="claude:search" content="Anteprima del nuovo sito personale di Andi Shehu, in italiano e in inglese. Una home da scorrere con storie e scene animate, quattro dossier, video, saggi, laboratori e un modulo per scrivere una richiesta di accesso ai documenti. Colori pieni: cielo, arancione, rosa, pesca, blu notte. Sito personale, portfolio.">');
  await writeFile(p, s);
}
