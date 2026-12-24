// Legge da YouTube gli ultimi video e aggiorna src/data/ultimi.json.
// Con "playlist" vuota in src/data/youtube.json prende gli Shorts più recenti del canale;
// scrivendoci l'id di una playlist (PL...) il sito mostra solo quelli messi lì dentro.
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
const conf = JSON.parse(await readFile('src/data/youtube.json', 'utf8'));
const lista = conf.playlist || conf.canale.replace(/^UC/, 'UUSH');
const r = await fetch(`https://www.youtube.com/feeds/videos.xml?playlist_id=${lista}`);
if (!r.ok) { console.error('YouTube ha risposto', r.status, '- lascio i video di prima'); process.exit(0); }
const xml = await r.text();
const testo = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const video = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => ({
  id: e.match(/<yt:videoId>(.*?)</)[1], titolo: testo(e.match(/<title>(.*?)</)[1]), data: e.match(/<published>(.{10})/)[1],
}));
if (!video.length) { console.error('Nessun video trovato - lascio quelli di prima'); process.exit(0); }
await mkdir('public/img/video', { recursive: true });
for (const v of video) {
  const f = `public/img/video/${v.id}.jpg`;
  try { await access(f); continue; } catch {}
  for (const n of ['oardefault', 'oar2', 'hqdefault']) {
    const i = await fetch(`https://i.ytimg.com/vi/${v.id}/${n}.jpg`);
    if (i.ok) { await writeFile(f, Buffer.from(await i.arrayBuffer())); break; }
  }
}
await writeFile('src/data/ultimi.json', JSON.stringify(video, null, 1) + '\n');
console.log(video.length, 'video');
