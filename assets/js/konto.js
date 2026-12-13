/* DLG Arcade – elevkonton (DLGKonto).
   Eleven loggar in med sitt Google-konto på skolan och väljer ett alias (sidan logga-in.html).
   Topplistorna tar namnet från aliaset i databasen – se supabase/elevkonton.sql.

   Inloggningen sker i ett eget fönster, så att spelet och poängen ligger kvar medan eleven loggar in.
   Fungerar även inne i spela.html:s iframe, eftersom sidorna delar inloggning (samma webbplats).

   Användning i ett spel:
     <script src="../assets/js/konto.js"></script>
     const ruta = DLGKonto.ruta(element, {
       knapp: 'btn small',                  // spelets egen knappklass
       spara: async () => { await DLGKonto.sparaPoang('ArcadeScore', { game, score, list, difficulty }); }
     });
     // Rutan visar "Logga in", "Välj alias" eller "Sparas som Snabba Uttern 42 [Spara]" och ritar om sig själv.

   Övrigt:
     await DLGKonto.klar              // inloggningen är kontrollerad
     DLGKonto.lage()                  // { laddar, fel, inloggad, skolkonto, alias, kanSpara }
     DLGKonto.onAndring(fn)           // anropas när eleven loggar in, ut eller byter alias
     DLGKonto.loggaIn()               // öppnar inloggningsfönstret
     DLGKonto.sparaPoang(tabell, rad, { returnera: 'id' })   // namnet sätts av databasen
*/
(function () {
  'use strict';

  const SUPABASE_URL = 'https://yafkxfuveudkccjkkcto.supabase.co';
  const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlhZmt4ZnV2ZXVka2NjamtrY3RvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYxMjgxNzMsImV4cCI6MjA5MTcwNDE3M30.yR26rgUwAouA9LV6MuXncOTsIiQvrhhe06o4vqK3pA0';
  const SB_CDN = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.117.3/dist/umd/supabase.js';
  const DOMAN = 'utb.lidkoping.se';

  // Sajtens rot räknas ut från var den här filen ligger (assets/js/konto.js).
  const SKRIPT = document.currentScript && document.currentScript.src;
  const LOGGA_IN = new URL('../../logga-in.html', SKRIPT || location.href).href;

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const arSkolkonto = u => !!u && (u.email || '').toLowerCase().endsWith('@' + DOMAN);

  let sb = null, anv = null, profil = null, laddar = true, fel = null;
  const lyssnare = new Set();

  function laddaBibliotek() {
    if (window.supabase) return Promise.resolve();
    return new Promise((ok, nej) => {
      const s = document.createElement('script');
      s.src = SB_CDN; s.onload = ok; s.onerror = () => nej(new Error('Inloggningen kunde inte laddas.'));
      document.head.appendChild(s);
    });
  }

  async function hamtaProfil() {
    profil = null;
    if (!anv) return;
    const { data, error } = await sb.from('ArcadeProfil').select('alias').maybeSingle();
    if (!error) profil = data;
  }

  function meddela() { const l = lage(); lyssnare.forEach(f => { try { f(l); } catch (e) { console.error(e); } }); }

  // Läser inloggningen på nytt, t.ex. när inloggningsfönstret är klart.
  async function uppdatera() {
    if (!sb) return;
    const { data } = await sb.auth.getSession();
    anv = data.session ? data.session.user : null;
    await hamtaProfil();
    meddela();
  }

  const klar = (async () => {
    try {
      await laddaBibliotek();
      // Spelen läser aldrig inloggningskoden i adressen – det gör bara logga-in.html.
      sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { flowType: 'pkce', detectSessionInUrl: false } });
      const { data } = await sb.auth.getSession();
      anv = data.session ? data.session.user : null;
      await hamtaProfil();
      sb.auth.onAuthStateChange((ev, s) => {
        const ny = s ? s.user : null;
        if ((ny && ny.id) === (anv && anv.id)) return;
        anv = ny;
        // Supabase vill inte att man anropar databasen direkt i den här händelsen.
        setTimeout(() => hamtaProfil().then(meddela), 0);
      });
    } catch (e) { fel = e; }
    laddar = false;
    meddela();
  })();

  // Inloggningsfönstret meddelar när eleven är klar (inloggad, alias valt eller utloggad).
  try { new BroadcastChannel('dlg-konto').onmessage = () => uppdatera(); } catch (e) {}
  addEventListener('focus', () => { if (!laddar) uppdatera(); });

  function lage() {
    return {
      laddar, fel: fel && fel.message,
      inloggad: !!anv,
      skolkonto: arSkolkonto(anv),
      alias: profil ? profil.alias : null,
      kanSpara: !!(anv && arSkolkonto(anv) && profil)
    };
  }

  function loggaIn() {
    const w = window.open(LOGGA_IN + '?popup=1', 'dlg-konto', 'width=520,height=720');
    if (w) { try { w.focus(); } catch (e) {} return; }
    // Fönstret blockerades – gå till inloggningen i samma flik och kom tillbaka efteråt.
    let tillbaka = location.href;
    try { tillbaka = window.top.location.href; } catch (e) {}
    const url = LOGGA_IN + '?tillbaka=' + encodeURIComponent(tillbaka);
    try { window.top.location.href = url; } catch (e) { location.href = url; }
  }

  function felText(error) {
    const m = (error && error.message) || '';
    if (error && error.code === '42501') return /alias/i.test(m) ? 'Välj ett alias först.' : `Bara skolans konton (@${DOMAN}) kan spara.`;
    if (/JWT|token/i.test(m)) return 'Inloggningen har gått ut. Logga in igen.';
    return m || 'Okänt fel.';
  }

  async function sparaPoang(tabell, rad, { returnera } = {}) {
    await klar;
    if (!lage().kanSpara) throw new Error('Logga in och välj ett alias först.');
    let q = sb.from(tabell).insert(rad);
    if (returnera) q = q.select(returnera).single();
    const { data, error } = await q;
    if (error) throw new Error(felText(error));
    return data;
  }

  /* ---------- rutan i spelens resultatskärm ---------- */
  const G = '<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true" style="vertical-align:-4px;margin-right:6px;background:#fff;border-radius:50%;padding:1px"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.1 5.5c4.2-3.9 7.2-9.6 7.2-16.9z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C1 16.6 0 20.2 0 24s1 7.4 2.6 10.7l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.1-5.5c-2 1.4-4.6 2.2-8.8 2.2-6.3 0-11.6-4.1-13.5-9.9l-7.9 6.1C6.6 42.6 14.6 48 24 48z"/></svg>';
  let stilKlar = false;
  function stil() {
    if (stilKlar) return; stilKlar = true;
    const s = document.createElement('style');
    s.textContent = `.dlgk{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;justify-content:center}
      .dlgk-text{font-size:.92em;line-height:1.35}.dlgk-text b{white-space:nowrap}
      .dlgk-lank{background:none;border:0;padding:0;color:inherit;font:inherit;text-decoration:underline;cursor:pointer;opacity:.85}
      .dlgk-msg{flex-basis:100%;text-align:center;font-size:.88em;min-height:1em}`;
    document.head.appendChild(s);
  }

  // Ritar inloggning/alias/spara-knapp i el och håller det uppdaterat. Returnerar { sparat(), ta bort() }.
  function ruta(el, { knapp = '', spara, sparaText = 'Spara', text = 'för att komma med i topplistan' } = {}) {
    stil();
    if (el._dlgk) el._dlgk.ta_bort();   // ny runda i samma element: börja om
    let sparad = false, sparar = false, msg = '';
    function rita(l = lage()) {
      el.dataset.dlgk = '1';
      el.classList.add('dlgk');
      let h;
      if (sparad) h = '';
      else if (l.laddar) h = '<span class="dlgk-text">Kollar inloggningen…</span>';
      else if (l.fel) h = `<span class="dlgk-text">${esc(l.fel)} Kontrollera nätet och ladda om sidan.</span>`;
      else if (!l.inloggad) h = `<button type="button" class="${esc(knapp)}" data-k="in">${G}Logga in med skolkontot</button><span class="dlgk-text">${esc(text)}</span>`;
      else if (!l.skolkonto) h = `<span class="dlgk-text">Bara skolans konton (@${DOMAN}) kommer med i topplistan.</span><button type="button" class="dlgk-lank" data-k="in">Byt konto</button>`;
      else if (!l.alias) h = `<button type="button" class="${esc(knapp)}" data-k="in">Välj ditt alias</button><span class="dlgk-text">${esc(text)}</span>`;
      else h = `<span class="dlgk-text">Sparas som <b>${esc(l.alias)}</b> <button type="button" class="dlgk-lank" data-k="in">byt</button></span>`
        + (spara ? `<button type="button" class="${esc(knapp)}" data-k="spara"${sparar ? ' disabled' : ''}>${esc(sparaText)}</button>` : '');
      el.innerHTML = h + `<span class="dlgk-msg" aria-live="polite">${esc(msg)}</span>`;
    }
    const klick = async e => {
      const b = e.target.closest('[data-k]'); if (!b) return;
      if (b.dataset.k === 'in') { loggaIn(); return; }
      if (b.dataset.k === 'spara' && spara && !sparar) {
        sparar = true; msg = 'Sparar…'; rita();
        try { await spara(); sparad = true; msg = 'Sparat!'; }
        catch (err) { msg = 'Kunde inte spara. ' + (err.message || ''); }
        sparar = false; rita();
      }
    };
    el.addEventListener('click', klick);
    const f = l => { if (el.dataset.dlgk && !el.isConnected) { lyssnare.delete(f); return; } rita(l); };
    lyssnare.add(f);
    rita();
    return el._dlgk = {
      sparat() { sparad = true; msg = 'Sparat!'; rita(); },
      ta_bort() { lyssnare.delete(f); el.removeEventListener('click', klick); el._dlgk = null; },
      knapp: () => el.querySelector('[data-k="spara"]') || el.querySelector('[data-k="in"]')
    };
  }

  window.DLGKonto = {
    klar, lage, uppdatera, loggaIn, sparaPoang, ruta, LOGGA_IN,
    onAndring(fn) { lyssnare.add(fn); return () => lyssnare.delete(fn); },
    get klient() { return sb; }
  };
})();
