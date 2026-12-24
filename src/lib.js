// Indirizzi di tutte le pagine, nelle due lingue.
export const rotte = {
  home: ['', 'en'],
  europa: ['temi/europa-e-stati-uniti', 'en/topics/europe-and-the-united-states'],
  sapere: ['temi/il-diritto-di-sapere', 'en/topics/the-right-to-know'],
  organizzarsi: ['temi/organizzarsi', 'en/topics/organising'],
  albania: ['temi/albania', 'en/topics/albania'],
  video: ['video', 'en/videos'],
  saggi: ['saggi', 'en/essays'],
  lavori: ['lavori', 'en/work'],
  aula: ['in-aula', 'en/workshops'],
  chi: ['chi', 'en/about'],
  scrivi: ['scrivi', 'en/write'],
};
export const url = (k, l) => { const p = rotte[k][l === 'it' ? 0 : 1]; return p ? `/${p}/` : '/'; };
export const urlSaggio = (a) => a.esterno ?? (a.lang === 'it' ? `/saggi/${a.slug}/` : `/en/essays/${a.slug}/`);
export const data = (iso, l) => new Date(iso + 'T12:00:00Z').toLocaleDateString(l === 'it' ? 'it-IT' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
