/* BF-Rush – topplistan.
   Allt sparas lokalt i webbläsaren (localStorage), så att det fungerar helt utan nät:
     bfrush_dag_ÅÅÅÅ-MM-DD   dagens resultat (en lista per datum – historiken sparas)
     bfrush_basta            bästa någonsin (topp 10)
   Montern (?monter=1) skickar ingenting till sajtens topplista.
   På webben kan eleven efter rundan logga in med skolkontot och spara poängen under sitt alias
   (tabellen ArcadeScore, game: 'bfrush', se assets/js/konto.js). */
(function () {
  'use strict';
  const B = window.BFR = window.BFR || {};

  const TABELL = 'ArcadeScore', SPEL = 'bfrush';
  const VISA = 10;          // dagens topp 10
  const SPARA_PER_DAG = 200;

  const store = {
    get(k, f) { try { const v = localStorage.getItem(k); return v === null ? f : JSON.parse(v); } catch (e) { return f; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const pad = n => String(n).padStart(2, '0');
  const datumText = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  let testDatum = null;   // testerna kan simulera ett annat datum
  const idag = () => testDatum || datumText(new Date());
  const dagNyckel = d => 'bfrush_dag_' + d;
  const sortera = l => l.sort((a, b) => b.poang - a.poang || a.tid - b.tid);

  const dagens = (d = idag()) => sortera(store.get(dagNyckel(d), []));
  const basta = () => sortera(store.get('bfrush_basta', []));
  const datumLista = () => store.get('bfrush_datum', []).slice().sort().reverse();

  // Vilken plats ett resultat skulle få på dagens lista (1–10), eller null om det inte räcker.
  function placering(poang) {
    if (!(poang > 0)) return null;
    const l = dagens();
    let i = l.findIndex(r => poang > r.poang);
    if (i < 0) i = l.length;
    return i < VISA ? i + 1 : null;
  }

  function laggTill({ namn, skola, poang, inriktning, monter }) {
    const d = idag();
    const post = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), namn, skola: skola || '', poang: Math.round(poang), inriktning, tid: Date.now(), datum: d };
    const l = dagens(d); l.push(post);
    store.set(dagNyckel(d), sortera(l).slice(0, SPARA_PER_DAG));
    const datum = store.get('bfrush_datum', []); if (!datum.includes(d)) { datum.push(d); store.set('bfrush_datum', datum); }
    store.set('bfrush_basta', sortera(basta().concat(post)).slice(0, VISA));
    return { post, plats: dagens(d).findIndex(r => r.id === post.id) + 1 };
  }

  function taBort(id, d = idag()) {
    store.set(dagNyckel(d), dagens(d).filter(r => r.id !== id));
    store.set('bfrush_basta', basta().filter(r => r.id !== id));
  }
  function nollstallDag(d = idag()) { store.set(dagNyckel(d), []); }
  // Tömmer alla dagars listor och bästa någonsin (kön till Supabase lämnas orörd).
  function nollstallAllt() {
    datumLista().forEach(d => { try { localStorage.removeItem(dagNyckel(d)); } catch (e) {} });
    store.set('bfrush_datum', []); store.set('bfrush_basta', []);
  }

  // CSV för Excel (semikolon och BOM så att å, ä och ö blir rätt)
  function csv(d = idag()) {
    const rad = v => '"' + String(v ?? '').replace(/"/g, '""') + '"';
    const inr = { fh: 'Fritid och hälsa', psa: 'Pedagogiskt och socialt arbete' };
    const rader = dagens(d).map((r, i) => [i + 1, r.namn, r.skola, r.poang, inr[r.inriktning] || '', new Date(r.tid).toLocaleTimeString('sv-SE')].map(rad).join(';'));
    return '﻿' + ['Plats', 'Namn', 'Skola', 'Poäng', 'Inriktning', 'Tid'].map(rad).join(';') + '\r\n' + rader.join('\r\n') + '\r\n';
  }

  /* ---------- fula ord ----------
     Texten normaliseras först: små bokstäver, 4→a, 0→o, 1→i, 3→e, 5→s, 7→t, @→a, $→s,
     å/ä→a, ö→o, bara bokstäver kvar och upprepade bokstäver slås ihop ("fuuuck" → "fuck"). */
  const ERSATT = { '4': 'a', '@': 'a', '0': 'o', '1': 'i', '!': 'i', '|': 'i', '3': 'e', '5': 's', '$': 's', '7': 't', '8': 'b', '9': 'g', 'å': 'a', 'ä': 'a', 'ö': 'o', 'é': 'e', 'ü': 'u' };
  function normalisera(t, mellanslag = false) {
    let s = String(t || '').toLowerCase().split('').map(ch => ERSATT[ch] || ch).join('');
    s = s.replace(mellanslag ? /[^a-z ]+/g : /[^a-z]+/g, mellanslag ? ' ' : '');
    return s.replace(/(.)\1+/g, '$1');
  }
  function arOk(t) {
    const I = window.BF_INNEHALL || {};
    const hel = normalisera(t), ord = normalisera(t, true).split(/\s+/).filter(Boolean);
    if ((I.fulaOrd || []).some(w => { const n = normalisera(w); return n && hel.includes(n); })) return false;
    if ((I.fulaOrdHela || []).some(w => { const n = normalisera(w); return ord.includes(n) || hel === n; })) return false;
    return true;
  }

  /* ---------- sajtens topplista (bara på webben, inte i montern) ---------- */
  try { localStorage.removeItem('bfrush_ko'); } catch (e) {}   // kön från när resultat skickades utan inloggning
  let rad = null, stilKlar = false;
  function stilOnline() {
    const st = document.createElement('style');
    st.textContent = `.bfo{position:fixed;left:50%;top:calc(12px + env(safe-area-inset-top));transform:translateX(-50%);z-index:5;max-width:calc(100% - 24px);
      display:flex;gap:10px;align-items:center;padding:10px 14px;background:rgba(15,18,34,.92);border:2px solid #ffd23f;border-radius:14px;
      font:700 15px/1.3 "Nunito",sans-serif;color:#fff;box-shadow:0 8px 24px rgba(0,0,0,.4);user-select:auto;-webkit-user-select:auto}
      .bfo .dlgk{justify-content:flex-start}
      .bfo-btn{font:800 15px "Nunito",sans-serif;padding:8px 14px;border-radius:10px;border:0;background:#ffd23f;color:#0f1222;cursor:pointer}
      .bfo-x{background:none;border:0;color:#c9cbe0;font-size:20px;cursor:pointer;padding:0 4px}`;
    document.head.appendChild(st);
  }
  // Visar "Logga in / Spara som <alias>" ovanför spelet efter en runda på webben.
  function online(poang) {
    doljOnline();
    if (!window.DLGKonto || !(poang > 0)) return;
    if (!stilKlar) { stilOnline(); stilKlar = true; }
    rad = document.createElement('div'); rad.className = 'bfo';
    rad.innerHTML = '<div></div><button class="bfo-x" aria-label="Stäng">✕</button>';
    rad.querySelector('.bfo-x').onclick = doljOnline;
    // Klick i rutan ska inte starta om spelet under.
    ['pointerdown', 'mousedown', 'touchstart', 'keydown'].forEach(t => rad.addEventListener(t, e => e.stopPropagation()));
    document.body.appendChild(rad);
    DLGKonto.ruta(rad.firstChild, {
      knapp: 'bfo-btn', text: 'för att spara ' + poang + ' poäng i topplistan', sparaText: 'Spara ' + poang + ' p',
      spara: async () => {
        await DLGKonto.sparaPoang(TABELL, { game: SPEL, score: Math.round(poang), list: 'webb' });
        try { parent !== window && parent.postMessage({ type: 'dlg-score-saved', game: SPEL }, '*'); } catch (e) {}   // spelsidan uppdaterar sin topplista
        setTimeout(doljOnline, 2500);
      }
    });
  }
  function doljOnline() { if (rad) { rad.remove(); rad = null; } }

  B.Topp = {
    VISA, idag, dagens, basta, datumLista, placering, laggTill, taBort, nollstallDag, nollstallAllt, csv, arOk, normalisera,
    online, doljOnline,
    sattTestDatum(d) { testDatum = d; }
  };
})();
