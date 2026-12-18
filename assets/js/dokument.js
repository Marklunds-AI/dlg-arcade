/* DLG Arcade – läser begreppslistor ur dokument (lärarsidan, "Ladda upp egna banor").
   DLGDokument.las(file) → { text, info, rubrik }
   text = en rad per begrepp, "begrepp<TAB>förklaring", som lärarsidan sedan tolkar och visar.
   rubrik = rubrikraden om dokumentet hade en, t.ex. ['Svenska', 'Franska'] (lärarsidan ser språket i den).

   Klarar:
   - Word (.docx) och OpenDocument-text (.odt): tabeller med två kolumner, rader som
     "Begrepp – förklaring" / "Begrepp: förklaring", begrepp i fetstil följt av förklaringen,
     och ordlistor där begreppet står ensamt i fetstil och förklaringen på raden under.
   - Excel (.xlsx) och OpenDocument-kalkyl (.ods): första bladet med två kolumner.
   - PDF: texten rad för rad. Tabeller känns igen på luckan mellan kolumnerna.
     PDF-läsaren (pdf.js från Mozilla) hämtas först när någon väljer en PDF.
   - Text (.txt, .csv, .tsv), i UTF-8 eller Windows-1252.
   Word och Excel är zip-filer med XML i, och de packas upp med webbläsarens egen DecompressionStream. */
(function () {
  'use strict';

  const SKRIPT = document.currentScript && document.currentScript.src;
  const PDFJS = new URL('../vendor/', SKRIPT || location.href).href;   // lokala kopior av pdf.js (assets/vendor)

  /* ---------- zip ---------- */
  async function packaUpp(buf) {
    const v = new DataView(buf), u8 = new Uint8Array(buf);
    let eocd = -1;
    for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 66000); i--) {
      if (v.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error('Filen är inte ett giltigt dokument (zip saknas).');
    const antal = v.getUint16(eocd + 10, true);
    let p = v.getUint32(eocd + 16, true);
    const filer = {};
    const dec = new TextDecoder();
    for (let n = 0; n < antal; n++) {
      if (v.getUint32(p, true) !== 0x02014b50) break;
      const metod = v.getUint16(p + 10, true), storlek = v.getUint32(p + 20, true);
      const namnLen = v.getUint16(p + 28, true), extraLen = v.getUint16(p + 30, true), kommLen = v.getUint16(p + 32, true);
      const lokal = v.getUint32(p + 42, true);
      const namn = dec.decode(u8.subarray(p + 46, p + 46 + namnLen));
      filer[namn] = { metod, storlek, lokal };
      p += 46 + namnLen + extraLen + kommLen;
    }
    return {
      namn: Object.keys(filer),
      async text(namn) {
        const f = filer[namn]; if (!f) return null;
        const start = f.lokal + 30 + v.getUint16(f.lokal + 26, true) + v.getUint16(f.lokal + 28, true);
        const data = u8.subarray(start, start + f.storlek);
        if (f.metod === 0) return dec.decode(data);
        if (f.metod !== 8 || !window.DecompressionStream) throw new Error('Webbläsaren kan inte packa upp filen. Prova Chrome eller Edge.');
        const strom = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
        return new Response(strom).text();
      }
    };
  }
  const xml = s => new DOMParser().parseFromString(s, 'application/xml');
  const kids = (el, tag) => [...el.children].filter(c => c.tagName === tag);

  /* ---------- gemensamt: rader → "begrepp<TAB>förklaring" ---------- */
  const rensa = s => String(s || '').replace(/ /g, ' ').replace(/[ \t]+/g, ' ').trim();
  // Delar "Begrepp – förklaring", "Begrepp: förklaring", "Begrepp ; förklaring". Inledande numrering och punkter tas bort.
  function delaRad(rad) {
    rad = rensa(rad).replace(/^(\d{1,3}[.)]|[•·▪◦●■*–-])\s+/, '');
    if (!rad) return null;
    const m = rad.match(/^(.{1,80}?)\s*(?:;|\s[-–—]\s|:)\s*(.+)$/);
    return m ? [m[1].trim(), m[2].trim()] : [rad];
  }
  // Tabellrader: tomma kolumner och en numreringskolumn först (1, 2, 3 …) hoppas över.
  function tabellTillRader(rader) {
    rader = rader.map(r => r.map(rensa)).filter(r => r.some(Boolean));
    if (!rader.length) return [];
    const bredd = Math.max(...rader.map(r => r.length));
    const kolumner = [];
    for (let k = 0; k < bredd; k++) {
      const varden = rader.map(r => r[k] || '').filter(Boolean);
      if (!varden.length) continue;
      if (varden.filter(x => /^\d{1,3}[.)]?$/.test(x)).length >= varden.length * 0.8) continue;
      kolumner.push(k);
    }
    if (kolumner.length < 2) return rader.map(r => r.filter(Boolean).join(' ')).map(delaRad).filter(Boolean);
    // Fler än två kolumner (t.ex. Begrepp | Förklaring | Exempel): de två första används.
    const [a, b] = kolumner;
    return rader.map(r => [r[a] || '', r[b] || '']);
  }
  // Rubrikrader som "Begrepp | Förklaring" eller "Svenska | Franska" hoppas över, var de än står.
  // Den första sparas i resultatet (rubrik), så att lärarsidan kan se språket och kolumnordningen.
  const RUBRIK = /^(nr|#|begrepp(et)?|ord(et)?|term(er)?|glosa|glosor|uttryck|spanska|franska|tyska|engelska|definition(er)?|förklaring(ar)?|betydelse|beskrivning|svenska|översättning)$/i;
  const antalRader = text => text ? text.split('\n').length : 0;
  let rubrik = null;
  const tillText = par => par.filter(p => {
    if (!p || !p[0]) return false;
    if (RUBRIK.test(p[0]) && RUBRIK.test(p[1] || '')) { rubrik = rubrik || [p[0], p[1]]; return false; }
    return true;
  }).map(p => p.length > 1 && p[1] ? p[0] + '\t' + p[1] : p[0]).join('\n');

  /* Stycken med fetstil: [{ text, fet (hela stycket fetstil), fetBorjan (fetstil först, sedan vanlig text), rubrik }] → par */
  function styckenTillPar(stycken) {
    const ut = [];
    for (let i = 0; i < stycken.length; i++) {
      const s = stycken[i];
      if (!s.text || s.rubrik) continue;
      const nasta = stycken[i + 1];
      // "Begrepp" ensamt i fetstil, förklaringen i nästa stycke
      if (s.fet && s.text.length <= 80 && !/[.:;]\s*$/.test(s.text.replace(/:$/, '')) && nasta && nasta.text && !nasta.fet && !nasta.rubrik && !delaRad(nasta.text)[1]) {
        ut.push([s.text.replace(/\s*[:–—-]\s*$/, ''), rensa(nasta.text)]); i++; continue;
      }
      // **Begrepp** förklaring
      if (s.fetBorjan) {
        ut.push([s.fetBorjan.replace(/\s*[:–—-]\s*$/, '').replace(/^(\d{1,3}[.)]|[•·▪◦●■*–-])\s+/, ''), s.text.slice(s.fetBorjanLangd).replace(/^\s*[:;–—-]?\s*/, '')]);
        continue;
      }
      ut.push(delaRad(s.text));
    }
    return ut;
  }

  /* ---------- Word (.docx) ---------- */
  async function lasDocx(zip) {
    const doc = xml(await zip.text('word/document.xml'));
    const body = doc.getElementsByTagName('w:body')[0];
    if (!body) throw new Error('Hittade ingen text i Word-filen.');
    const arFet = r => {
      const b = r.getElementsByTagName('w:b')[0];
      return !!b && !/^(0|false)$/.test(b.getAttribute('w:val') || '');
    };
    const stycke = p => {
      const stil = (p.getElementsByTagName('w:pStyle')[0] || { getAttribute: () => '' }).getAttribute('w:val') || '';
      let text = '', fetText = '', fetSlut = true, allaFet = true, harText = false, storst = 0;
      for (const r of p.getElementsByTagName('w:r')) {
        const sz = r.getElementsByTagName('w:sz')[0];
        if (sz) storst = Math.max(storst, +sz.getAttribute('w:val') || 0);
        let t = '';
        for (const c of r.children) {
          if (c.tagName === 'w:t') t += c.textContent;
          else if (c.tagName === 'w:tab') t += ' ';
          else if (c.tagName === 'w:br') t += ' ';
        }
        if (!t) continue;
        const fet = arFet(r);
        if (t.trim()) { harText = true; if (!fet) allaFet = false; }
        if (fetSlut && fet) fetText += t; else if (t.trim()) fetSlut = false;
        text += t;
      }
      text = text.replace(/ /g, ' ');
      const ren = rensa(text);
      const fb = rensa(fetText);
      return {
        text: ren, fet: harText && allaFet,
        fetBorjan: !allaFet && fb && fb.length <= 80 ? fb : '',
        fetBorjanLangd: fb ? ren.indexOf(fb) + fb.length : 0,
        // Rubrikstil, eller text som är minst 15 pt (w:sz är i halva punkter)
        rubrik: /^(heading|rubrik|title|titel|subtitle|underrubrik)/i.test(stil) || storst >= 30
      };
    };
    const tabeller = [], stycken = [];
    for (const el of body.children) {
      if (el.tagName === 'w:tbl') {
        tabeller.push(kids(el, 'w:tr').map(tr => kids(tr, 'w:tc').map(tc =>
          [...tc.getElementsByTagName('w:p')].map(p => stycke(p).text).filter(Boolean).join(' '))));
      } else if (el.tagName === 'w:p') stycken.push(stycke(el));
    }
    return valjBasta(tabeller, stycken, 'Word-filen');
  }

  /* ---------- OpenDocument-text (.odt) ---------- */
  async function lasOdt(zip) {
    const doc = xml(await zip.text('content.xml'));
    const text = [...doc.getElementsByTagName('office:text')][0];
    if (!text) throw new Error('Hittade ingen text i filen.');
    const tabeller = [], stycken = [];
    const ga = el => {
      for (const c of el.children) {
        if (c.tagName === 'table:table') tabeller.push([...c.getElementsByTagName('table:table-row')].map(tr =>
          kids(tr, 'table:table-cell').map(tc => [...tc.getElementsByTagName('text:p')].map(p => rensa(p.textContent)).join(' '))));
        else if (c.tagName === 'text:p') stycken.push({ text: rensa(c.textContent) });
        else if (c.tagName === 'text:h') stycken.push({ text: rensa(c.textContent), rubrik: true });
        else if (c.tagName === 'text:list' || c.tagName === 'text:list-item' || c.tagName === 'text:section') ga(c);
      }
    };
    ga(text);
    return valjBasta(tabeller, stycken, 'filen');
  }

  /* Varannan rad begrepp, varannan förklaring (t.ex. en tabell som kopierats från en webbsida).
     Ett kort stycke följt av ett längre, eller ett som slutar med punkt, blir ett par. */
  function radvisaPar(stycken) {
    const rader = stycken.filter(s => s.text && !s.rubrik && !/^\d{1,3}[.)]?$/.test(s.text)).map(s => s.text);
    const ut = [];
    for (let i = 0; i < rader.length - 1; i++) {
      const a = rader[i], b = rader[i + 1];
      if (a.length <= 60 && !/\.$/.test(a) && b.length > 20 && (b.length > a.length * 1.5 || /\.$/.test(b))) { ut.push([a, b]); i++; }
    }
    return ut;
  }

  // Finns det en tabell med minst 4 rader används den (den största). Annars styckena.
  function valjBasta(tabeller, stycken, vad) {
    const basta = tabeller.map(tabellTillRader).filter(r => r.filter(p => p[1]).length >= 4).sort((a, b) => b.length - a.length)[0];
    if (basta) { const text = tillText(basta); return { text, info: `Läste tabellen i ${vad} (${antalRader(text)} rader).` }; }
    const par = styckenTillPar(stycken);
    const parvis = radvisaPar(stycken);
    const antal = l => l.filter(p => p && p[1]).length;
    if (antal(par) < 4 && antal(parvis) >= 4)
      return { text: tillText(parvis), info: `Läste ${parvis.length} begrepp ur ${vad}, där begrepp och förklaring stod på varsin rad.` };
    const text = tillText(par);
    return { text, info: `Läste ${antalRader(text)} rader ur ${vad}.` };
  }

  /* ---------- Excel (.xlsx) ---------- */
  async function lasXlsx(zip) {
    const delade = [];
    const ss = await zip.text('xl/sharedStrings.xml');
    if (ss) for (const si of xml(ss).getElementsByTagName('si'))
      delade.push([...si.getElementsByTagName('t')].map(t => t.textContent).join(''));
    const blad = zip.namn.filter(n => /^xl\/worksheets\/sheet\d+\.xml$/.test(n))
      .sort((a, b) => +a.match(/\d+/)[0] - +b.match(/\d+/)[0]);
    const kol = ref => { let n = 0; for (const c of ref.replace(/\d+/g, '')) n = n * 26 + c.charCodeAt(0) - 64; return n - 1; };
    for (const namn of blad) {
      const rader = [];
      for (const row of xml(await zip.text(namn)).getElementsByTagName('row')) {
        const rad = [];
        for (const c of kids(row, 'c')) {
          const t = c.getAttribute('t'), v = (c.getElementsByTagName('v')[0] || {}).textContent;
          const varde = t === 's' ? delade[+v] : t === 'inlineStr' ? [...c.getElementsByTagName('t')].map(x => x.textContent).join('') : v;
          rad[kol(c.getAttribute('r') || 'A')] = varde || '';
        }
        rader.push([...rad].map(x => x || ''));
      }
      const par = tabellTillRader(rader);
      if (par.filter(p => p[1]).length >= 4) { const text = tillText(par); return { text, info: `Läste ${antalRader(text)} rader ur Excel-filen.` }; }
    }
    throw new Error('Hittade inget blad med två kolumner (begrepp och förklaring) i Excel-filen.');
  }

  /* ---------- OpenDocument-kalkyl (.ods) ---------- */
  async function lasOds(zip) {
    const doc = xml(await zip.text('content.xml'));
    for (const tabell of doc.getElementsByTagName('table:table')) {
      const rader = [...tabell.getElementsByTagName('table:table-row')].map(tr => {
        const rad = [];
        for (const tc of kids(tr, 'table:table-cell')) {
          const upprepa = Math.min(+tc.getAttribute('table:number-columns-repeated') || 1, 5);
          const t = [...tc.getElementsByTagName('text:p')].map(p => p.textContent).join(' ');
          for (let i = 0; i < upprepa; i++) rad.push(t);
        }
        return rad;
      });
      const par = tabellTillRader(rader);
      if (par.filter(p => p[1]).length >= 4) { const text = tillText(par); return { text, info: `Läste ${antalRader(text)} rader ur kalkylfilen.` }; }
    }
    throw new Error('Hittade inget blad med två kolumner i filen.');
  }

  /* ---------- PDF ---------- */
  async function lasPdf(buf) {
    let pdfjs;
    try { pdfjs = await import(PDFJS + 'pdf.min.mjs'); }
    catch (e) { throw new Error('PDF-läsaren kunde inte hämtas. Kontrollera nätet och försök igen.'); }
    pdfjs.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.mjs';
    const pdf = await pdfjs.getDocument({ data: new Uint8Array(buf), isEvalSupported: false }).promise;
    const rader = [];
    for (let s = 1; s <= Math.min(pdf.numPages, 30); s++) {
      const sida = await pdf.getPage(s);
      const inn = await sida.getTextContent();
      // Gruppera textbitarna i rader efter höjd, och sortera dem från vänster till höger.
      const bitar = inn.items.filter(it => it.str && it.str.trim()).map(it => ({
        x: it.transform[4], y: it.transform[5], b: it.width, h: Math.abs(it.transform[3]) || 10, t: it.str }));
      bitar.sort((a, b) => b.y - a.y || a.x - b.x);
      let rad = null;
      for (const it of bitar) {
        if (!rad || Math.abs(rad.y - it.y) > it.h * 0.5) { rad = { y: it.y, bitar: [] }; rader.push(rad); }
        rad.bitar.push(it);
      }
    }
    // En stor lucka mellan två bitar på samma rad = ny kolumn (tabell).
    const par = rader.map(r => {
      r.bitar.sort((a, b) => a.x - b.x);
      const celler = [r.bitar[0].t];
      for (let i = 1; i < r.bitar.length; i++) {
        const fore = r.bitar[i - 1], lucka = r.bitar[i].x - (fore.x + fore.b);
        if (lucka > fore.h * 2.5) celler.push(r.bitar[i].t); else celler[celler.length - 1] += (lucka > fore.h * 0.15 ? ' ' : '') + r.bitar[i].t;
      }
      return celler.length >= 2 ? [rensa(celler[0]), rensa(celler.slice(1).join(' '))] : delaRad(celler[0]);
    }).filter(Boolean);
    if (!par.length) throw new Error('PDF-filen innehåller ingen text som går att läsa (den kan vara inskannad som bild).');
    const text = tillText(par);
    return { text, info: `Läste ${antalRader(text)} rader ur PDF-filen${pdf.numPages > 30 ? ' (de första 30 sidorna)' : ''}. Kontrollera förhandsvisningen – PDF:er kan bli ojämna.` };
  }

  /* ---------- text ---------- */
  function lasText(buf) {
    try { return new TextDecoder('utf-8', { fatal: true }).decode(buf); }
    catch (e) { return new TextDecoder('windows-1252').decode(buf); }
  }

  async function las(file) {
    rubrik = null;
    const res = await lasFil(file);
    if (rubrik) res.rubrik = rubrik;
    return res;
  }
  async function lasFil(file) {
    const namn = file.name.toLowerCase();
    if (file.size > 20e6) throw new Error('Filen är för stor (max 20 MB).');
    if (/\.(doc|xls|ppt|pptx|pages|numbers|key)$/.test(namn))
      throw new Error('Det filformatet går inte att läsa. Spara dokumentet som .docx (Word) eller .xlsx (Excel), eller som PDF, och försök igen.');
    const buf = await file.arrayBuffer();
    if (namn.endsWith('.pdf')) return lasPdf(buf);
    if (/\.(docx|xlsx|odt|ods)$/.test(namn)) {
      const zip = await packaUpp(buf);
      if (zip.namn.includes('word/document.xml')) return lasDocx(zip);
      if (zip.namn.includes('xl/workbook.xml')) return lasXlsx(zip);
      const typ = (await zip.text('mimetype')) || '';
      if (typ.includes('spreadsheet')) return lasOds(zip);
      if (typ.includes('text')) return lasOdt(zip);
      throw new Error('Filen gick inte att läsa.');
    }
    return { text: lasText(buf), info: '', csv: namn.endsWith('.csv') };
  }

  window.DLGDokument = { las, _delaRad: delaRad, _tabell: tabellTillRader };
})();
