/* DLG Arcade – gemensam logik för alla sidor.
   Nytt spel? Bygg det på assets/js/dlg-spel.js, lägg filen i /spel och en rad i TOOLS
   med table: 'ArcadeScore' och game: '<spelets id>'. Ingen ny tabell behövs.
   - added: dagens datum (ÅÅÅÅ-MM-DD). Spelet får märket "Nytt" i NEW_DAYS dagar och blir
     veckans spel den första veckan. Topplistan, filtren och lärarsidan hittar det själva.
   - banor: 'begrepp' eller 'sprak' om spelet använder banbanken (banor.js) och ?bana=&niva=. */

const SUPABASE_URL = 'https://yafkxfuveudkccjkkcto.supabase.co';
// Publik "anon"-nyckel – den får synas i webbläsaren. Skyddet ligger i tabellernas RLS-regler.
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlhZmt4ZnV2ZXVka2NjamtrY3RvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYxMjgxNzMsImV4cCI6MjA5MTcwNDE3M30.yR26rgUwAouA9LV6MuXncOTsIiQvrhhe06o4vqK3pA0';

const TOOLS = [
  { id: 'nastaord', title: 'Nästa ord', short: 'Nästa ord', type: 'Spel', program: 'Alla program', added: '2026-10-21',
    href: 'spel/nasta-ord.html', table: 'NastaOrdHighscore', unit: '',
    bg: '#363B68', soft: 'var(--lk-sky)', time: '5 min',
    courses: ['AI-kunskap'],
    ink: '#C9E0EE', icon: 'message-square-text', short_desc: 'Gissa vilket ord en AI väljer härnäst – och varför.',
    desc: 'Gissa vilket ord en AI skulle välja härnäst. Lär dig hur en språkmodell egentligen tänker – och varför den ibland hittar på.' },
  { id: 'racet', title: 'Begreppsracet', short: 'Begreppsracet', type: 'Spel', program: 'Alla program', added: '2026-10-21',
    href: 'spel/begreppsracet.html', table: 'Highscore', unit: ' m',
    bg: '#A43033', soft: 'var(--lk-pink)', time: '1–10 min',
    courses: ['Hälsopedagogik', 'Fritidskunskap', 'Pedagogik'],
    ink: '#F1D9EA', icon: 'flag', short_desc: 'Kör banan och svara rätt på begreppen för att ta dig i mål.',
    desc: 'Kör banan och svara rätt på begreppen för att ta dig i mål.' },
  { id: 'snake', title: 'Begrepps-Snake Deluxe', short: 'Begrepps-Snake', type: 'Spel', program: 'Alla program', added: '2026-10-21',
    href: 'spel/begrepps-snake.html', table: 'SnakeHighscore', unit: '',
    bg: '#205B4F', soft: 'var(--lk-mint)', time: '1–10 min',
    courses: ['Hälsopedagogik', 'Fritidskunskap', 'Pedagogik'],
    ink: '#E1EFE3', icon: 'route', short_desc: 'Styr ormen till rätt svar och väx för varje begrepp du kan.',
    desc: 'Styr ormen till rätt svar och väx för varje begrepp du kan.' },
  { id: 'invaders', title: 'Begreppsinvaders', short: 'Begreppsinvaders', type: 'Spel', program: 'Alla program', added: '2026-10-25', banor: 'begrepp',
    href: 'spel/begreppsinvaders.html', table: 'ArcadeScore', game: 'invaders', unit: '',
    bg: '#484F59', soft: 'var(--lk-cream)', time: '2–10 min',
    courses: ['Hälsopedagogik', 'Fritidskunskap', 'AI-kunskap'],
    ink: '#F8EAA4', icon: 'rocket', short_desc: 'Läs definitionen och skjut rätt begrepp i tid.',
    desc: 'Begreppen invaderar! Läs definitionen och skjut rätt begrepp innan formationen når marken.' },
  { id: 'slukaren', title: 'Begreppsslukaren', short: 'Begreppsslukaren', type: 'Spel', program: 'Alla program', added: '2026-10-25', banor: 'begrepp',
    href: 'spel/begreppsslukaren.html', table: 'ArcadeScore', game: 'slukaren', unit: '',
    bg: '#848AC4', soft: 'var(--lk-sky)', time: '5–10 min',
    courses: ['Hälsopedagogik', 'Fritidskunskap', 'Pedagogik', 'AI-kunskap'],
    ink: '#17192A', icon: 'circle-dot', short_desc: 'Ät rätt begrepp och väx – mot bottar eller med hela klassen.',
    desc: 'Ät rätt begrepp och väx! Spela mot bottar eller med hela klassen – läraren skapar ett rum och eleverna går med på mobilen.' },
  { id: 'bfrush', title: 'BF-Rush', short: 'BF-Rush', type: 'Spel', program: 'BF', added: '2026-11-02',
    href: 'spel/bf-rush/index.html', table: 'ArcadeScore', game: 'bfrush', unit: '',
    bg: '#F7D563', soft: '#FFE1D4', time: '1–5 min',
    courses: ['Pedagogik', 'Fritidskunskap', 'Hälsopedagogik'],
    ink: '#363B68', icon: 'zap', short_desc: 'Spring genom en vecka på BF – hoppa, glid och välj rätt.', kurs: 'BF-ämnen',
    desc: 'Spring dig igenom en vecka på Barn- och fritidsprogrammet! Hoppa och glid förbi hinder, hjälp barn längs vägen och välj rätt i situationerna – från APL till HELG!' },
  { id: 'habla', title: '¡Habla!', short: '¡Habla!', type: 'Spel', program: 'Alla program', added: '2026-11-04', banor: 'sprak',
    href: 'spel/habla.html', table: 'ArcadeScore', game: 'habla', unit: '',
    bg: '#6F4326', soft: 'var(--lk-cream)', time: '5–10 min',
    courses: ['Spanska', 'Franska', 'Tyska', 'Engelska', 'Moderna språk'],
    ink: '#F8EAA4', icon: 'mic', short_desc: 'Lyssna, läs, säg och skriv glosor. Mikrofonen kollar ditt uttal.', kurs: 'Engelska, spanska, franska, tyska',
    desc: 'Lyssna, läs, säg och skriv glosor på spanska, franska, tyska eller engelska. Mikrofonen kollar ditt uttal, spelet blir svårare ju bättre du blir – och var femte runda väntar en boss.' },
  { id: 'artkannedom', title: 'Artkännedom', short: 'Artkännedom', type: 'Spel', program: 'Alla program', added: '2026-12-09',
    href: 'spel/artkannedom.html',
    unit: '', bg: '#BCB56D', soft: '#E3EFE7', time: '5–15 min',
    courses: ['Naturturism', 'Biologi', 'Naturkunskap'],
    ink: '#17192A', icon: 'leaf', short_desc: 'Känn igen 39 svenska arter inför artförhöret.',
    desc: 'Öva inför artförhöret: känn igen 39 svenska arter från bilder med artkort, flerval, stavning, memory och provläge.' }
];
// Veckans spel väljs automatiskt (se featuredTool). Skriv ett id här för att låsa ett spel.
const FEATURED_ID = null;
const NEW_DAYS = 14;
const PROGRAMS = { BF: 'Barn- och fritid (BF)' };   // kortnamn → namnet i filtret
const TYPES = [...new Set(TOOLS.map(t => t.type))];
const COURSES = [...new Set(TOOLS.flatMap(t => t.courses))].sort((a, b) => a.localeCompare(b, 'sv'));

const daysSince = date => (Date.now() - new Date(date + 'T00:00:00')) / 864e5;
TOOLS.forEach(t => { t.isNew = daysSince(t.added) < NEW_DAYS; });

// Ett spel som lagts till den senaste veckan är veckans spel. Annars turas alla om, ett per vecka.
function featuredTool() {
  if (FEATURED_ID) return toolById(FEATURED_ID);
  const fresh = TOOLS.filter(t => daysSince(t.added) < 7).sort((a, b) => b.added.localeCompare(a.added));
  if (fresh.length) return fresh[0];
  const week = Math.floor((Date.now() / 864e5 + 3) / 7);   // byter på måndagar
  return TOOLS[week % TOOLS.length];
}

/* ---------- banor (banor.js + lärarnas banor) ----------
   Spel med banor: 'begrepp' visar banorna utan språk, banor: 'sprak' bara språkbanorna.
   SHARED_BANOR fylls av loadSharedBanor() med de publika banorna från lärarsidan. */
let SHARED_BANOR = [];
const banaFits = (t, b) => t.banor === 'sprak' ? !!b.sprak : !b.sprak;
const toolBanor = (t, extra = []) => !t.banor ? []
  : [...(window.DLG_BANOR || []), ...SHARED_BANOR, ...extra]
    .filter((b, i, all) => banaFits(t, b) && all.findIndex(x => x.id === b.id) === i);
let sharedLoading = null;
function loadSharedBanor() {
  return sharedLoading || (sharedLoading = fetch(`${SUPABASE_URL}/rest/v1/ArcadeBana?select=id,namn,kurs,sprak,begrepp,skapad_av&publik=eq.true&order=kurs,namn`,
    { headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY } })
    .then(r => r.ok ? r.json() : [])
    .then(rows => { SHARED_BANOR = rows.map(b => ({ ...b, sprak: b.sprak || undefined, delad: true })); return SHARED_BANOR; })
    .catch(() => SHARED_BANOR));
}
const playHref = (t, bana, niva) => 'spela.html?spel=' + t.id + (bana ? '&bana=' + encodeURIComponent(bana) : '') + (niva ? '&niva=' + niva : '');

/* ---------- små hjälpare ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const toolById = id => TOOLS.find(t => t.id === id);

const ICONS = {
  'bar-chart': '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  'share': '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
  'sparkles': '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  'upload': '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v4h16v-4"/>',
  'monitor': '<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M8 20h8M12 16v4"/>',
  'table': '<path d="M3 5h18v14H3zM3 10h18M9 5v14"/>',
  'list-checks': '<path d="M9 6h11M9 12h11M9 18h11"/><path d="m4 6 1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>',
  'layers': '<path d="M4 8h12v12H4z"/><path d="M8 4h12v12"/>',
  'pencil': '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m14 6 4 4"/>',
  'grid': '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>',
  'clipboard-check': '<path d="M9 3h6v3H9z"/><path d="M7 4.5H5V21h14V4.5h-2"/><path d="m9 13 2 2 4-4"/>',
  'users': '<path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/><path d="M2 20c0-3 3-5 6-5s6 2 6 5"/><path d="M16 11a3 3 0 1 0 0-6"/><path d="M18 15c2 .5 4 2 4 5"/>',
  'swords': '<path d="m4 4 9 9M4 9V4h5M20 4l-9 9M20 9V4h-5M7 17l-3 3M17 17l3 3"/>',
  'pen-line': '<path d="m18 3 3 3-9 9-3-3z"/><path d="M9 12c-3 0-5 2-5 5 0 1-1 2-2 2 2 2 7 2 8-1 1-2 0-4-1-6"/>',
  'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  'arrow-left': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  'external-link': '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  'clock': '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  'chevron-left': '<path d="m15 18-6-6 6-6"/>',
  'chevron-right': '<path d="m9 18 6-6-6-6"/>',
  'pause': '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
  'play': '<polygon points="6 3 20 12 6 21 6 3"/>',
  'copy': '<rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  'message-square-text': '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M13 8H7"/><path d="M17 12H7"/>',
  'flag': '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/>',
  'route': '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
  'rocket': '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
  'circle-dot': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="1"/>',
  'zap': '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  'mic': '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',
  'leaf': '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  'shuffle': '<path d="m18 14 4 4-4 4"/><path d="m18 2 4 4-4 4"/><path d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"/><path d="M2 6h1.972a4 4 0 0 1 3.6 2.2"/><path d="M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"/>',
  'circle-check': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  'trophy': '<path d="M8 4h8v4a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4"/><path d="M16 6h3a3 3 0 0 1-3 4"/><path d="M12 12v3"/><path d="M9 20h6"/><path d="M10 15h4v5h-4z"/>',
  'star': '<path d="M12 3l2.6 5.6 6 .6-4.5 4 1.3 6L12 16.3 6.6 19.2l1.3-6-4.5-4 6-.6z"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  'x': '<path d="M18 6 6 18M6 6l12 12"/>',
  'repeat': '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  'undo': '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
  'eraser': '<path d="m7 21-4.3-4.3a1 1 0 0 1 0-1.4l9.6-9.6a1 1 0 0 1 1.4 0l5.6 5.6a1 1 0 0 1 0 1.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/>',
  'trash': '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  'check': '<path d="M20 6 9 17l-5-5"/>',
  'log-out': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
  'info': '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  'brush': '<path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"/><path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"/>',
  'graduation-cap': '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>'
};
const icon = (name, size = 20, color = 'currentColor') =>
  `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;

/* ---------- sidhuvud och sidfot ---------- */
/* Sökbar rullgardinslista med färgad ikonruta (samma utseende i Plugga och Alla spel).
   opts: [{id, namn, sub, ini, bg, ink}]. Returnerar { set(id), get() }. */
function skapaRullgardin(el, { label, opts, value = '', onChange }) {
  let cur = value, open = false, q = '';
  const rutaHTML = (o, liten) => `<span class="dd-ik" style="background:${o.bg};color:${o.ink};${liten ? 'width:30px;height:30px;font-size:13px' : ''}">${esc(o.ini)}</span>`;
  function rita(fokusSok) {
    const c = opts.find(o => o.id === cur) || opts[0];
    const lista = opts.filter(o => !q || o.namn.toLowerCase().includes(q.toLowerCase()));
    el.classList.add('dd');
    el.innerHTML = `<button type="button" class="dd-knapp ${open ? 'open' : ''}" aria-haspopup="listbox" aria-expanded="${open}" aria-label="${esc(label)}: ${esc(c.namn)}">
      ${rutaHTML(c)}<span class="dd-text"><b>${esc(c.namn)}</b><small>${esc(c.sub || '')}</small></span>
      <svg class="dd-pil" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C9E0EE" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>
      ${open ? `<div class="dd-lista"><input type="search" class="dd-sok" aria-label="Sök ${esc(label.toLowerCase())}" placeholder="Sök ${esc(label.toLowerCase())}…" value="${esc(q)}">
        <div role="listbox" aria-label="${esc(label)}" class="dd-rader">
          ${lista.map(o => `<button type="button" role="option" aria-selected="${o.id === cur}" class="dd-rad ${o.id === cur ? 'sel' : ''}" data-id="${esc(o.id)}">${rutaHTML(o, 1)}<span class="dd-n">${esc(o.namn)}</span><span class="dd-s">${esc(o.sub || '')}</span><span class="dd-ok" aria-hidden="true">${o.id === cur ? '✓' : ''}</span></button>`).join('')}
          ${lista.length ? '' : '<p class="dd-tom">Inget matchar din sökning.</p>'}</div></div>` : ''}`;
    el.querySelector('.dd-knapp').onclick = () => { open = !open; q = ''; rita(true); };
    const sok = el.querySelector('.dd-sok');
    if (sok) {
      if (fokusSok) sok.focus();
      sok.oninput = e => { q = e.target.value; const p = e.target.selectionStart; rita(true); const s2 = el.querySelector('.dd-sok'); s2.setSelectionRange(p, p); };
    }
    el.querySelectorAll('.dd-rad').forEach(b => b.onclick = () => { cur = b.dataset.id; open = false; q = ''; rita(); el.querySelector('.dd-knapp').focus(); if (onChange) onChange(cur); });
  }
  const stang = () => { if (open) { open = false; q = ''; rita(); } };
  document.addEventListener('click', e => { if (!e.composedPath().includes(el)) stang(); });
  el.addEventListener('keydown', e => { if (e.key === 'Escape' && open) { stang(); el.querySelector('.dd-knapp').focus(); } });
  rita();
  return { set(id) { cur = id; open = false; rita(); }, get: () => cur };
}

function renderChrome(active) {
  const file = location.pathname.split('/').pop() || 'index.html';
  const page = file.startsWith('spela') ? 'spela' : file.startsWith('verktyg') ? 'verktyg' : file.startsWith('larare') ? 'larare' : file.startsWith('plugga') ? 'plugga' : file.startsWith('logga-in') ? 'konto' : 'start';
  trackView(page, page === 'spela' ? (new URLSearchParams(location.search).get('spel') || featuredTool().id) : null);
  const header = $('#site-header');
  if (header) header.innerHTML = `
    <div class="wrap">
      <a class="brand" href="index.html" aria-label="DLG Arcade, till startsidan">
        <img src="assets/img/lidkoping-logo-vit.png" alt="Lidköpings kommun" width="113" height="38">
        <span class="divider"></span>
        <span class="name">DLG Arcade</span>
      </a>
      <nav class="nav" aria-label="Huvudmeny">
        <div class="nav-box">
          <a href="index.html" ${active === 'start' ? 'aria-current="page"' : ''}>Start</a>
          <a href="verktyg.html" ${active === 'verktyg' ? 'aria-current="page"' : ''}>Alla spel</a>
          <a href="plugga.html" ${active === 'plugga' ? 'aria-current="page"' : ''}>Plugga</a>
          <a href="logga-in.html" ${active === 'konto' ? 'aria-current="page"' : ''}>Mitt konto</a>
        </div>
        <a class="nav-teacher" href="larare.html" ${active === 'larare' ? 'aria-current="page"' : ''}>${icon('graduation-cap', 18)}För lärare</a>
      </nav>
    </div>`;
  const footer = $('#site-footer');
  if (footer) footer.innerHTML = `
    <svg class="wave" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
      <path fill="var(--lk-yellow)" d="M0 1000L0 1000C250 1000 250 200 500 200C750 200 750 1000 1000 1000L1000 1000Z"/>
    </svg>
    <footer class="site-footer">
      <div class="wrap">
        <div class="col">
          <span class="big">DLG Arcade</span>
          <span>De la Gardiegymnasiet, en del av Lidköpings kommun</span>
          <span class="proto-badge">Prototyp</span>
        </div>
        <div class="col">
          <b>Kontakt</b>
          <span>Samuel Marklund, yrkeslärare</span>
          <a href="mailto:samuel.marklund@utb.lidkoping.se">samuel.marklund@utb.lidkoping.se</a>
        </div>
      </div>
    </footer>`;
}

/* ---------- kort ---------- */
// hit = { bana, text } från sökningen på Alla spel: kortet länkar då direkt till banan.
function cardHTML(t, variant = 'start', hit = null) {
  const ticks = '<div class="ticks"><span></span><span></span><span></span><span></span></div>';
  const tags = `<div class="tags">
      <span class="tag" style="background:${t.soft}">${esc(t.type)}</span>
      ${variant === 'lib' ? `<span class="tag grey">${esc(t.program)}</span>` : ''}
      ${t.isNew ? '<span class="tag new">Nytt</span>' : ''}
    </div>`;
  const meta = variant === 'lib' ? `<div class="meta">
      <span>${icon('clock', 16)}${esc(t.time)}</span>
      <span>${icon('graduation-cap', 16)}${esc(t.courses.join(', '))}</span>
    </div>` : '';
  const hitHTML = hit ? `<div class="hit">${icon('search', 16)}<span>${esc(hit.text)}</span></div>` : '';
  return `<a class="card" href="${playHref(t, hit && hit.bana)}" style="background:${t.bg}">
    ${ticks}
    <div class="label">${tags}
      <div class="title">${esc(t.title)}</div>
      <div class="desc">${esc(t.desc)}</div>${hitHTML}${meta}
    </div>
    <div class="go">Spela ${icon('arrow-right', 22)}</div>
  </a>`;
}

/* Nytt spelkort (stil B, "Kvällsarkaden"). Samma kort på startsidan och Alla spel. */
// hit = { bana, text } från sökningen på Alla spel: kortet länkar då direkt till banan.
function spelkortHTML(t, i = 0, hit = null) {
  const prog = t.program === 'BF' ? 'BF' : 'Alla program';
  const wave = '<svg class="gk-wave" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path d="M0 5C14 0 28 0 46 5S84 10 100 4V10H0Z"/></svg>';
  return `<a class="gk${i % 2 ? ' flip' : ''}" href="${playHref(t, hit && hit.bana)}" style="--bg:${t.bg};--ink:${t.ink};--i:${i}">
    <div class="gk-img">
      <span class="gk-pills"><span class="pill pill-dark">${esc(t.type)}</span>${t.isNew ? '<span class="pill pill-yellow">Nytt</span>' : ''}</span>
      <span class="pill pill-prog">${prog}</span>
      <span class="gk-icon">${icon(t.icon, 84)}</span>
      ${wave}
    </div>
    <div class="gk-body">
      <h3 class="gk-title">${esc(t.title)}</h3>
      <p class="gk-desc">${esc(t.short_desc || t.desc)}</p>
      <div class="gk-course">${t.kurs ? esc(t.kurs) : ''}</div>
      ${hit ? `<div class="gk-hit">${icon('search', 16)}<span>${esc(hit.text)}</span></div>` : ''}
      <div class="gk-foot">
        <span class="gk-time">${icon('clock', 16)}${esc(t.time)}</span>
        <span class="gk-btn">Spela ${icon('arrow-right', 18)}</span>
      </div>
    </div>
  </a>`;
}

/* ---------- rubriker som ska få plats ----------
   Krymper texten i varje element tills det längsta ordet ryms på en rad (minst min px).
   Körs igen när fönstrets storlek ändras. */
function fitText(sel, min = 18) {
  const run = () => document.querySelectorAll(sel).forEach(el => {
    el.style.fontSize = '';
    el.style.overflowWrap = 'normal';
    let size = parseFloat(getComputedStyle(el).fontSize);
    while (el.scrollWidth > el.clientWidth + 1 && size > min) el.style.fontSize = (size -= 1) + 'px';
    el.style.overflowWrap = '';
  });
  run();
  if (document.fonts) document.fonts.ready.then(run);
  if (!fitText.sels) {
    fitText.sels = new Map();
    let timer;
    addEventListener('resize', () => { clearTimeout(timer); timer = setTimeout(() => fitText.sels.forEach((m, s) => fitText(s, m)), 100); });
  }
  fitText.sels.set(sel, min);
}

/* ---------- topplistor (Supabase REST) ---------- */
async function fetchTop(tool, limit = 5) {
  if (!tool.table) return []; // spel utan topplista (t.ex. Artkännedom)
  // Spel i den gemensamma tabellen ArcadeScore filtreras på kolumnen game.
  const filter = tool.game ? `&game=eq.${encodeURIComponent(tool.game)}` : '';
  const url = `${SUPABASE_URL}/rest/v1/${tool.table}?select=name,score${filter}&order=score.desc&limit=${limit}`;
  const res = await fetch(url, { headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY } });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return (await res.json()).map(r => ({ name: r.name, score: Number(r.score) || 0, tool }));
}

function rowsHTML(rows, showGame) {
  if (!rows.length) return '<div class="status">Inga resultat än – bli först!</div>';
  return rows.map((r, i) => `<div class="row" style="--i:${i}">
      <span class="rank">${i + 1}</span>
      <span class="who"><b>${esc(r.name)}</b>${showGame ? `<small>${esc(r.tool.short)}</small>` : ''}</span>
      <span class="pts">${fmt(r.score)}${r.tool.unit}</span>
    </div>`).join('');
}

const statusHTML = msg => `<div class="status">${esc(msg)}</div>`;

/* ---------- anonym besöksräknare ----------
   Sparar bara sida, spel och enhetstyp. Inga cookies, inget ID, ingen IP i vår tabell. */
function trackView(page, game = null) {
  try {
    if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) || location.protocol === 'file:') return;
    const w = Math.min(screen.width, window.innerWidth || screen.width);
    const device = w < 600 ? 'mobil' : w < 1024 ? 'surfplatta' : 'dator';
    fetch(`${SUPABASE_URL}/rest/v1/PageViews`, {
      method: 'POST', keepalive: true,
      headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ page, game, device })
    }).catch(() => {});
  } catch (e) {}
}
