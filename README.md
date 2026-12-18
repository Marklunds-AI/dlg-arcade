# DLG Arcade

Spelsajt för elever på De la Gardiegymnasiet, Lidköping. Här tränar eleverna ämnesbegrepp och AI-skicklighet genom korta spel med gemensamma topplistor.

**Status:** prototyp. Sajten har ett nytt utseende, stil B "Kvällsarkaden" (december 2026). Se `DESIGN.md` för hur den ska se ut och hur den är byggd, och `ATT-GORA.md` för det som återstår.

## Struktur

| Fil | Vad |
|---|---|
| `index.html` | Startsida med veckans spel, spelväljare och topplista (bläddrar mellan spelen) |
| `verktyg.html` | Alla spel, med filter och sök – sökningen hittar även begrepp i banorna |
| `spela.html?spel=<id>` | Spelsida: spelet i en ram, info, banor och topplista. `&bana=<id>&niva=<latt/normal/hardcore>` skickas vidare till spelet |
| `plugga.html` | Plugga: övningar på begreppsbanorna (Flerval, Artkort, Skriv, Memory, Provläge, Beskriv och gissa, Klassrumsquiz, Duell, Rita och gissa). `?ovning=<id>` förväljer en övning (används från lärarsidan) och `#repetera` öppnar repetera missade begrepp |
| `larare.html` | För lärare: Banskaparen (AI) och uppladdning av egna banor (Google-inloggning), dela en bana med länk och QR-kod, klassrumslägen (lista `KLASSLAGEN`), alla banor, monterläget |
| `spel/` | Själva spelen, en fristående HTML-fil per spel |
| `assets/js/arcade.js` | **Spelkatalogen (`TOOLS`)** och gemensam kod |
| `assets/css/arcade.css` | Grundutseende, byggt på Lidköpings kommuns designsystem. Spel och sidor som inte byggts om använder bara den |
| `assets/css/kvall.css` | **Nya utseendet (stil B).** Läggs efter `arcade.css` och gäller sidor med `<body class="kvall">`. Alla regler börjar med `.kvall` |
| `DESIGN.md` | Designbeskrivningen: färger, typografi, komponenter, rörelse och hur den är byggd i koden |
| `ATT-GORA.md` | Lista över det som återstår |
| `logga-in.html` | Mitt konto: logga in med skolkontot, välj alias, elevskanning och profil (bästa resultat och plats, öva mer på, nivå i ¡Habla!, Artkännedom, utmärkelser), logga ut, ta bort sina resultat |
| `assets/js/konto.js` | **Elevkontona (`DLGKonto`)**: inloggning och spara-rutan i spelen |
| `assets/vendor/` | Lokala kopior av bibliotek från tredje part (supabase-js, pdf.js). Inga anrop till externa CDN:er. Se `LÄS-MIG.md` där |
| `supabase/` | SQL för topplistornas tabeller. `elevkonton.sql` låser topplistorna till inloggade elever |

## Spelmotorn (nya spel)

Nya spel byggs på den gemensamma motorn. Den ger val av bana och nivå, egna banor, frågor, ljud, pekknappar, paus, resultatskärm med missade begrepp och topplista.

| Fil | Vad |
|---|---|
| `assets/js/banor.js` | **Banbanken.** Alla begreppsbanor, grupperade per kurs. Ny bana = ett nytt block här, så syns den i alla motorspel. |
| `assets/js/dlg-spel.js` | **Motorn** (`DLGSpel.start({...})`). Se kommentaren överst i filen. |
| `spel/begreppsinvaders.html` | Första spelet på motorn – använd det som mall. |
| `supabase/arcade-score.sql` | Den gemensamma topplistetabellen `ArcadeScore`. |

Länka direkt till en bana och nivå: `spel/begreppsinvaders.html?bana=salutogent&niva=latt`.

## ¡Habla! – glosor och uttal i fyra språk

`spel/habla.html` tränar glosor i **spanska, franska, tyska och engelska**. Eleven väljer språk på startskärmen. Fyra utmaningar blandas: lyssna och välj svensk betydelse, läs svenska och välj ordet, säg ordet (taligenkänningen jämför med svaret) och lyssna och skriv. Utmaningarna heter något på varje språk, till exempel Escucha/Lee/Habla/Escribe på spanska och Listen/Read/Speak/Write på engelska. Var femte runda kommer en boss: El Toro, Le Coq, Der Bär eller The Dragon. Runda 8 och 18 är en lucktext (se nedan). Allt ljud kommer från webbläsarens Web Speech API, så det behövs inga ljudfiler eller API-nycklar.

- **Svårigheten följer eleven:** spelet sparar en färdighet (0–100, visas som nivå 1–10) per språk i webbläsaren. Rätt svar höjer den lite och fel sänker den mer, så att den stannar där eleven klarar ungefär tre av fyra. Färdigheten styr:
  - **Utmaningarna:** först mest lyssna och läsa, sedan allt mer tal och skrift.
  - **Tid:** tidsgränsen blir kortare. Under nivå 3 finns ingen tidsgräns.
  - **Alternativen:** de blir mer lika svaret.
  - **Uppläsningen:** den blir snabbare.
  - **Ordvalet:** längre ord och fraser kommer oftare.
  - **Skrivhjälp:** betydelsen visas i skriv-utmaningen bara upp till nivå 6.
  - **Poäng:** högre nivå ger mer poäng.

  Nivåvalet förskjuter färdigheten. Lätt har ett tak och varken tidsgräns eller liv. Hardcore ligger alltid en bit över elevens nivå.
- **Banor:** banorna i `banor.js` som har `sprak` satt till `es-ES`, `fr-FR`, `de-DE` eller `en-GB`. Det finns fem banor per språk, och bara banorna i det valda språket visas. Engelskan är på gymnasienivå: vardagsfraser, false friends, känslor, vård och hälsa samt arbete och skola. Egna banor klistras in som `ord ; svenska`, en glosa per rad, och sparas på det valda språket.
- **Lucktext** (Completa, Complète, Ergänze, Fill in): eleven läser en text på språket där några ord är borttagna och drar ord från ordbanken till rätt lucka. Det går att dra med mus och finger, att trycka på ett ord och sedan på luckan (eller tvärtom), och att använda tangentbordet: Tab till ett ord eller en lucka, Enter väljer, piltangenterna flyttar inom ordbanken eller mellan luckorna, Delete tömmer en lucka. Ett ifyllt ord flyttas genom att dras till en annan lucka eller tillbaka till ordbanken, eller tas bort med ett tryck. *Rätta* blir aktiv när alla luckor är fyllda. Felaktiga luckor visar det valda ordet överstruket bredvid rätt ord, och knappen *Lyssna på texten* läser upp hela texten.
  - **I en vanlig omgång** är runda 8 och 18 lucktexter. Knappen **📝 Bara lucktext** på startskärmen ger en omgång med 3–5 lucktexter.
  - **Texterna** finns i banans `texter` (en lista med strängar). Ord inom `[hakparenteser]` blir luckor, en första rad som börjar med `#` blir rubrik och en rad med bara `---` delar upp flera texter. De inbyggda språkbanorna har en text var. Banor utan texter (t.ex. egna inklistrade glosor) får en luckövning av glosorna: svenskan står till vänster och ordet på språket ska dras dit.
  - **Svårigheten:** på låg nivå är 4 luckor öppna och resten står redan ifyllda. Antalet växer med nivån upp till 10. Från nivå 4 får ordbanken ett extra ord från banan som inte ska användas, från nivå 7 två (Hardcore ett till). Ord som redan står i texten blir aldrig extra ord.
  - **Poäng och liv:** poäng per rätt lucka (mer ju snabbare), bonus när allt är rätt. Allt rätt ökar kombon, under hälften rätt nollställer den och kostar ett liv (Hardcore: allt måste vara rätt). Glosor ur banan som stod i en felaktig lucka hamnar i *Ord att öva på*.
  - **Ordbanken** ligger kvar längst ner när man rullar texten, utom när den tar mer än 40 % av höjden (t.ex. på mobil med många ord). Då ligger den under texten, och texten rullar när man drar ett ord mot kanten.
- **AI-genererade banor:** åtta banor (två per språk) är skapade av AI utifrån Skolverkets ämnesplaner för Gy25: *Moderna språk – nybörjare, nivå 1* (vardagliga situationer samt intressen, åsikter och känslor) och *Engelska, nivå 1* (samhälls- och arbetsliv, aktuella frågor och källkritik). Varje bana har 14–15 glosor och två lucktexter. De har `ai: true` och `kalla` i `banor.js` och slutar på *(AI)* i namnet. Spelen visar 🤖 framför namnet och en gul ruta med källan när banan är vald. Lärarsidan visar märket *AI-genererad* och ber läraren granska innehållet. När en lärare har gått igenom en bana tar man bort `ai: true` och *(AI)* i namnet.
- **Direktlänk:** `spel/habla.html?bana=fr-nourriture&niva=latt`. Banan avgör språket. `?sprak=de` väljer bara språket.
- **Taligenkänning:** finns i Chrome och Edge. I Chrome skickas talet till Googles taltjänst medan eleven håller in knappen. Om taligenkänning saknas (t.ex. i Firefox) eller mikrofonen nekas, bedömer eleven sitt uttal själv. Testa det läget med `?mikrofon=av`.
- **Röst:** spelet väljer en röst för språket, till exempel es-ES eller en-GB. Finns ingen sådan tar det valfri röst på samma språk. Saknas röst helt visas en varning på startskärmen.

## Begreppsslukaren och klassrumsläget

Begreppsslukaren är ett ät-och-väx-spel (som agar.io). Frågan visas stort medan allt står still, sedan dyker svarsbitar upp på kartan. Rätt bit ger tillväxt och superkraft i 6 s, och med superkraft kan man slå loss 15 % av andras massa. Ingen kan åka ut.

| Fil | Vad |
|---|---|
| `spel/begreppsslukaren.html` | Fritt spel mot 9 bots, och elevsidan i klassrumsläget (`?rum=KOD`) |
| `spel/begreppsslukaren-larare.html` | Lärarens sida: skapa rum, lobby, tavlan och slutskärmen |
| `assets/js/slukaren.js` | Reglerna (`SL.REGLER` – alla siffror på ett ställe), bots, ritning och styrning |
| `assets/js/slukaren-natet.js` | Klassrummets nät |

### Så startar läraren ett rum

1. Öppna Begreppsslukaren och klicka **Lärare: skapa rum** (eller gå direkt till `spel/begreppsslukaren-larare.html`).
2. Välj bana (även egna banor från den här webbläsaren), när omgången ska sluta (antal frågor eller tid), sekunder per jakt och nivå. Nivån styr hur många felaktiga bitar det finns per rätt.
3. Visa skärmen på projektorn. Eleverna går till sajten → Begreppsslukaren → **Gå med i klassrum**, skriver koden (4 tecken), ett alias och väljer färg. De syns i lobbyn, och ✕ tar bort en spelare (t.ex. vid ett olämpligt alias).
4. Klicka **Starta spelet**. Under spelet kan du pausa och avsluta i förtid. Elever kan gå med även efter start.
5. Slutskärmen visar pallplatserna, flest rätt och klassens fem mest missade begrepp med definition. **Ny omgång med samma klass** behåller eleverna i rummet.

Lärarens flik måste vara öppen hela tiden – den kör spelet. Tappar en elev uppkopplingen (eller laddar om sidan) går hen med igen med samma alias och får tillbaka sin blobb. Klassrumsrundor sparas inte i topplistan.

### Tekniken

Lärarens webbläsare är värd och "sanningen": den kör reglerna 20 gånger/s och skickar en kompakt ögonblicksbild (cirka 0,6 kB) 10 gånger/s. Eleverna skickar bara sin styrriktning, cirka 10 gånger/s, och interpolerar mellan ögonblicksbilderna.

Supabases gratisplan tål **100 Realtime-meddelanden per sekund**. Varje broadcast räknas som 1 skickat plus 1 per mottagare. 30 elever i realtid över Broadcast skulle bli flera tusen per sekund. Därför:

- **Själva spelet går med WebRTC**, direkt mellan tavlan och varje elev. Det kostar inga Supabase-meddelanden.
- **Supabase Broadcast används bara för att hitta varandra.** Varje elev kostar ungefär 8 meddelanden för att gå med. Kanalerna är `slukaren:<KOD>` (inkorg, bara läraren lyssnar), `slukaren:<KOD>:<elev>` (elevens egen kanal) och `slukaren:<KOD>:ut` (reserv).
- **Reservläge:** Om skolnätet stoppar WebRTC går eleven automatiskt över till Broadcast i låg takt (cirka 1,5 bilder/s och styrning varannan sekund vid 30 elever). Det blir ryckigare men fungerar. Takten styrs av `BUDGET` i `slukaren-natet.js`.

Uppmätt med 30 elever (Playwright, lokalt):

| | Supabase-meddelanden |
|---|---|
| 30 elever går med (WebRTC) | cirka 240 totalt, utspritt medan de går med |
| Under spelet, alla via WebRTC | 0/s |
| Under spelet, alla 30 i reservläget (värsta fallet) | cirka 70/s (gränsen är 100/s) |

WebRTC använder Googles publika STUN-server för att hitta vägen mellan enheterna. Ingen speldata går via den. Presence används inte, eftersom gratisplanen bara tål 20 Presence-meddelanden/s.

### Justeringar mot den ursprungliga spelplanen

- **Farten** är `260 × (20/massa)^0,45` i stället för exakt 1/√massa, så att stora blobbar inte blir nästan orörliga.
- **Ett rätt svar per spelare och fråga.** Den som redan ätit rätt passerar resten av bitarna utan effekt, så att alla har en chans.
- **Superkraft** som finns kvar när jakten tar slut sparas till nästa jakt, eftersom allt står still under frysen.
- **Smulor:** max 5 per spelare på kartan, påfyllning 0,2 per spelare och sekund under jakten. I test (en hel omgång med bots) gav de cirka 15 % av tillväxten (taket är 25 %).
- **Bots** "läser" i 2,5–6 s innan de väljer en bit och kör med 70–92 % fart. Annars åt de upp alla rätta svar innan en människa hann reagera.
- **Antal felaktiga bitar per rätt:** Lätt 2, Normal 3, Hardcore 4.

## BF-Rush – monterspelet för Barn- och fritidsprogrammet

En endless runner där man springer igenom en vecka på BF: uppvärmning, måndag–fredag (svenska, planera, APL, matte och NK, idrott och hälsa, engelska, friluftsliv, genomföra, utvärdera) och sedan HELG!. Därefter börjar vecka 2 i högre fart. Spelet är byggt för montern och fungerar helt utan nät.

Allt som hör till spelet ligger i en egen mapp, så att hela mappen kan kopieras till en annan dator:

| Fil | Vad |
|---|---|
| `spel/bf-rush/index.html` | Spelet |
| `spel/bf-rush/bf-rush-innehall.js` | **Alla texter**: schemat, frågor, situationer, skyltar, titlar, fula ord |
| `spel/bf-rush/js/spel.js` | Spelet. **`CONFIG` överst** har alla siffror (fart, hopp, poäng, läspauser, PIN, QR-adress) |
| `spel/bf-rush/js/grafik.js`, `miljoer.js` | Figurer, föremål och de åtta miljöerna (allt ritas med kod) |
| `spel/bf-rush/js/topplista.js` | Lokal topplista och kön till Supabase |
| `spel/bf-rush/js/personal.js` | Personalmenyn |
| `spel/bf-rush/js/qr.js` | QR-kod utan externa bibliotek |
| `spel/bf-rush/img/`, `fonts/` | BF-loggan och typsnitten (Nunito och Inter) |

### Starta monterläget

1. Öppna `spel/bf-rush/index.html?monter=1`, antingen från sajten (`https://<sajten>/spel/bf-rush/index.html?monter=1`) eller lokalt genom att dubbelklicka på `spel/bf-rush/index.html` och lägga till `?monter=1` sist i adressen.
2. Tryck **F** (eller helskärmsknappen uppe till höger) för helskärm.
3. Tryck en gång på tangentbordet eller skärmen innan besökarna börjar, så att ljudet startar. Chrome tillåter inte ljud förrän någon har tryckt. Med handkontroll räcker det inte, så starta hellre Chrome med `--autoplay-policy=no-user-gesture-required` (och gärna `--kiosk`).

I monterläget visas dagens topp 10 på startskärmen. Efter 25 s utan aktivitet rullar attract mode (topplistan → en demo där figuren spelar själv → "Vad är BF?"). Valfri knapp startar ett nytt spel.

Styrning: hoppa = mellanslag/↑/W, övre halvan av skärmen eller A på handkontrollen (håll inne = högre, tryck igen = dubbelhopp). Glida = ↓/S, nedre halvan eller B. Paus = P/Esc, pausknappen eller Start. I pausmenyn finns **Till start**. M = ljud av/på.

### Personalmenyn

Håll nere **övre vänstra hörnet i 3 sekunder** eller tryck **Ctrl+Shift+B** (⌘+Shift+B på Mac). Du kan också lägga till `?personal=1` i adressen, till exempel `spel/bf-rush/index.html?monter=1&personal=1`. PIN-koden är **2468** (ändras i `CONFIG.personalPin`). I menyn kan du:

- **ta bort ett enskilt resultat** (t.ex. ett olämpligt namn) från dagens lista eller Bästa någonsin
- **exportera listan som CSV**. Den öppnas rätt i Excel och har med namn, skola, poäng, inriktning och tid, så att ni hittar vinnaren. Välj datum i listan för att exportera en tidigare dag.
- **nollställa dagens lista**
- slå av och på ljud och musik, ändra svårighetsgraden (0,8–1,2) och visa FPS
- se hur många resultat som väntar på att skickas till Supabase, och skicka dem direkt

Borttagna resultat försvinner bara i montern. Monterns resultat skickas inte till sajtens topplista.

### Topplistan

Resultaten sparas i webbläsaren (localStorage), en lista per datum, så dagens lista byts automatiskt vid midnatt och historiken finns kvar. Montern skickar ingenting till sajtens topplista, eftersom besökarna inte kan logga in. På webben (utan `?monter=1`) visas efter rundan en ruta där eleven kan logga in med skolkontot och spara poängen i `ArcadeScore` (`game: 'bfrush'`, `list: 'webb'`) under sitt alias.

Topplistan finns i den webbläsare där spelet körs. Använd därför samma dator och webbläsare under hela dagen, och samma adress (filen eller sajten), eftersom de räknas som olika ställen.

### Ändra texterna

Alla texter ligger i `spel/bf-rush/bf-rush-innehall.js`. Läs instruktionen överst i filen. Spara och ladda om spelet (F5).

- **Situationer** (`situationer`): `text`, `ratt`, `fel`, `forklaring` (visas om man väljer fel) och `miljoer` (var situationen kan dyka upp: `forskola`, `fritidsgard`, `idrott`, `skog`, `evenemang`, `planering` eller `apl` för båda APL-miljöerna).
- **Snabbfrågor** (`fragor`): `amne` (Svenska, Matte, Naturkunskap eller Engelska), `fraga`, `ratt`, `fel`, `forklaring`.
- **Utvärdering** (`utvardering`): som situationerna, utan miljöer.
- **Schemat** (`schema`): passens titlar, temat som visas i läspausen (`skylt`) och texten på tavlan.
- **Fula ord** (`fulaOrd`, `fulaOrdHela`): ord som stoppas i namnen.

Spelet väljer alltid den fråga som visades för längst sedan, så ju fler frågor, desto mer variation.

### QR-koden

Skriv adressen till programsidan i `CONFIG.qrAdress` i `spel/bf-rush/js/spel.js`. Koden ritas av spelet självt och syns på slutskärmen och på "Vad är BF?". Lämnas adressen tom visas ingen QR-kod.

### Justera svårighetsgraden

De viktigaste siffrorna i `CONFIG`: `fart.vecka1` (farten måndag–fredag), `fart.veckaStart` (vecka 2 och 3), `bana.luckaPerDag` och `bana.luckaMinst` (hur tätt hindren kommer), `uppvarmning` (lugn start), `vagval.lasTid` (läspausen), `hopp` (hopphöjd) och `titelGranser` (titlarna på slutskärmen).

## Utseendet (stil B) och delade komponenter

- En sida får det nya utseendet med `<link rel="stylesheet" href="assets/css/kvall.css">` efter `arcade.css` och `<body class="kvall">`. Ombyggda sidor: Start, Alla spel, Plugga, Mitt konto, För lärare och spelsidan (`spela.html`). Själva spelen i `spel/` har kvar sina egna utseenden tills de görs om.
- Sidhuvud och sidfot ritas av `renderChrome()` i `arcade.js`.
- `spelkortHTML()` ritar spelkortet. `skapaRullgardin()` ritar den sökbara rullgardinslistan (används i Alla spel). Ikoner finns i `ICONS` och ritas med `icon(namn, storlek, färg)`. Inga emojis används.
- Spelsidan, topplistan och korten läser fortfarande från `TOOLS`, så att lägga till ett spel är oförändrat.
- Förhandsvisa lokalt: `cd` till projektmappen och kör `python3 -m http.server 8765`, öppna sedan `http://localhost:8765`. Webbläsaren sparar CSS och JS, så gör en hård omladdning (Cmd+Shift+R) efter ändringar.

## Lägga till ett spel

1. Kopiera `spel/begreppsinvaders.html`, byt `id` och skriv din spelmekanik i `starta(ctx)`.
2. Lägg till en rad i `TOOLS` i `assets/js/arcade.js` med `table: 'ArcadeScore'`, `game: '<spelets id>'`, `added: '<dagens datum>'` och `banor: 'begrepp'` (eller `'sprak'` för språkbanor). Spelkortet behöver också `bg` och `ink` (färger), `icon` (finns i `ICONS`, lägg till en om den saknas), `short_desc` (högst två rader) och eventuellt `kurs` (visas bara om kursen ska stå på kortet).
3. Klart – ingen ny tabell behövs. (Lägg gärna till ett poängtak för spelet i `supabase/arcade-score.sql`.)

Resten sköter sig självt:

- **Nytt:** spelet får märket i 14 dagar efter `added` (`NEW_DAYS`).
- **Veckans spel:** ett spel som lagts till den senaste veckan blir veckans spel. Annars turas alla spel om, ett per vecka (byte på måndagar). Vill du låsa ett spel skriver du dess id i `FEATURED_ID`.
- **Topplistan** på startsidan, filtren (typ, ämne, program) och lärarsidan läser från `TOOLS`. Typfilter visas bara när det finns mer än en typ. Program får ett längre namn i `PROGRAMS`.

Äldre spel (Begreppsracet, Begrepps-Snake, Nästa ord) har egna banor och egna tabeller tills de flyttas över.

## Lärarnas egna banor

På `larare.html` loggar lärare in med sitt Google-konto på skolan och laddar upp en begreppslista. Den blir en bana i alla spel som har banbanken (glosor i spanska, franska, tyska eller engelska blir banor i ¡Habla!).

- **Format:** en rad per begrepp, med begrepp och förklaring åtskilda av tab, semikolon, kolon eller bindestreck. Det går att klistra in två kolumner direkt från Excel eller Google Kalkylark. En rubrikrad som "Begrepp; Förklaring" hoppas över. 4–200 begrepp.
- **Filer** (`assets/js/dokument.js`): Word (.docx), Excel (.xlsx), PDF, OpenDocument (.odt, .ods), .csv och .txt. Det som läses in hamnar i textrutan, så att läraren kan rätta innan banan sparas.
- **Glosfiler till ¡Habla!:** samma filer fungerar för glosor. En rubrikrad som "Svenska | Franska" gör banan till en glosbana på franska. Står svenskan i första kolumnen vänds kolumnerna. Utan rubrikrad gissar sidan ordningen utifrån artiklar, *att/en/ett* och språkens bokstäver. Knappen *Byt plats på kolumnerna* rättar en felaktig gissning.
  - Word: en tabell med begrepp och förklaring (numreringskolumner och extra kolumner hoppas över), rader som "Begrepp – förklaring", begrepp i fetstil följt av förklaringen, eller begreppet ensamt i fetstil med förklaringen i stycket under. Rubriker hoppas över.
  - Excel: första bladet med två ifyllda kolumner.
  - PDF: texten rad för rad, och tabeller känns igen på luckan mellan kolumnerna. PDF-läsaren (pdf.js 4.10.38 från jsDelivr) hämtas bara när någon väljer en PDF. Inskannade PDF:er (bilder) går inte att läsa.
  - Gamla .doc och .xls, Pages och Numbers går inte att läsa. Spara som .docx, .xlsx eller PDF. Google Dokument och Kalkylark: Arkiv → Ladda ned → Word eller Excel.
- **Lucktexter till ¡Habla!:** glosbanor har en valfri ruta *Lucktexter*. Läraren skriver en kort text på språket med `[hakparenteser]` runt orden som ska bli luckor, och `---` på en egen rad mellan flera texter (högst 10, minst 2 luckor per text, högst 2 500 tecken). Texterna sparas i kolumnen `texter` och spelas i ¡Habla!s lucktextrundor. Sidan skickar bara med `texter` när det finns några, så att banor går att spara även innan kolumnen finns.
- **Synlighet:** *Bara med länk* (banan syns bara via länken eller QR-koden, `?bana=l-xxxxxxxxxx`) eller *Alla i spelen* (visas under sin kurs för alla).
- **Behörighet:** bara lärarkonton som loggat in med Google får skapa banor. Elever har också konton på `@utb.lidkoping.se`, så databasen känner igen lärare på adressformatet `fornamn.efternamn@utb.lidkoping.se` (en punkt före @). Eleverna har ett annat format. Det kontrolleras i databasen (`ar_larare()` i `supabase/larar-banor.sql`), inte bara i sidan. Var och en kan bara ändra och ta bort sina egna banor.
- **Banskaparen (AI):** inloggade lärare kan öppna Banskaparen, en widget i kommunens Intric, i ett eget fönster och klistra in svaret med *Klistra in från Banskaparen*. Knappen läser urklipp och fyller i begreppen, ev. lucktext, namn och kurs. Widgetens adress står i `BANSKAPAREN` i `larare.html`. Intric tillåter inbäddning (iframe) bara på domäner som supporten godkänt; godkänns `marklunds-ai.github.io` kan fönstret bytas mot en iframe med samma adress.
- **Spelen** hämtar lärarbanorna när startskärmen öppnas (`DLGSpel.laddaDelade()` i `dlg-spel.js`). Svarar inte Supabase inom 4 s spelar man med de inbyggda banorna.

### Engångsinställning

1. **Databasen:** kör `supabase/larar-banor.sql` i Supabase (SQL Editor → New query → Run). Kör den igen efter uppdateringar, t.ex. när kolumnen `texter` (lucktexter) kom till. Tills den är körd hämtar spelen lärarbanorna utan lucktexter.
2. **Google:** i [Google Cloud Console](https://console.cloud.google.com/) – helst i skolans Google Workspace – skapa ett projekt. Under *Google Auth Platform* väljer du målgruppen **Internal** (då kan bara skolans konton logga in). Skapa sedan en *OAuth-klient* av typen *Webbapplikation* med den auktoriserade omdirigeringsadressen `https://yafkxfuveudkccjkkcto.supabase.co/auth/v1/callback`.
3. **Supabase:** Authentication → Sign In / Providers → **Google**: slå på och klistra in klient-id och klienthemlighet från steg 2.
4. **Supabase:** Authentication → URL Configuration: sätt *Site URL* till `https://marklunds-ai.github.io/dlg-arcade/` och lägg till `https://marklunds-ai.github.io/dlg-arcade/larare.html`, `https://marklunds-ai.github.io/dlg-arcade/logga-in.html`, `http://localhost:8765/larare.html` och `http://localhost:8765/logga-in.html` under *Redirect URLs*.

Ta bort en olämplig bana: Table Editor → `ArcadeBana`.

## Topplistor

Topplistorna ligger i Supabase. Alla kan läsa dem, men för att spara måste eleven **logga in med sitt Google-konto på skolan** (`@utb.lidkoping.se`) och ha valt ett **alias**. Det finns inget fritt namnfält, så ingen kan skriva något kränkande i topplistan.

- **Aliaset** väljs på `logga-in.html` ur två färdiga listor (adjektiv och djur), och databasen lägger till ett ledigt nummer, t.ex. *Snabba Uttern 42*. Orden finns i `alias_adjektiv()` och `alias_djur()` i `supabase/elevkonton.sql`. Den som byter alias får det nya namnet på alla sina gamla resultat.
- **Namnet sätts av databasen.** En trigger skriver aliaset och elevens användar-id på varje nytt resultat, oavsett vad webbläsaren skickar. Bara skolkonton med alias får spara (RLS), ingen kan ändra eller radera via webben, och användar-id lämnas aldrig ut.
- **I spelen** ritar `assets/js/konto.js` rutan på resultatskärmen: *Logga in med skolkontot* → *Välj ditt alias* → *Sparas som Snabba Uttern 42 [Spara]*. Inloggningen öppnas i ett eget fönster, så poängen ligger kvar medan eleven loggar in. Motorspelen får rutan automatiskt.
- **Eleven kan ta bort** sitt alias och alla sina resultat på `logga-in.html`. Vem som har ett visst alias syns för en administratör i Supabase (`ArcadeProfil.user_id` → Authentication → Users).
- **Gamla resultat** som sparades utan inloggning döljs men finns kvar i tabellerna (`user_id` är tomt). De kan raderas i Table Editor.
- **Engångsinställning:** kör `supabase/elevkonton.sql` i Supabase och lägg till `logga-in.html` under *Redirect URLs* (se Lärarnas egna banor ovan). Google-inloggningen är samma som lärarnas.

| Spel | Tabell |
|---|---|
| Nästa ord | `NastaOrdHighscore` |
| Begreppsracet | `Highscore` |
| Begrepps-Snake Deluxe | `SnakeHighscore` |
| Begreppsinvaders, Begreppsslukaren, BF-Rush, ¡Habla! och alla nya motorspel | `ArcadeScore` (kolumnen `game`) |

Lärarnas banor ligger i tabellen `ArcadeBana`.

## Publicering

Sajten publiceras med GitHub Pages direkt från grenen `main`. Det finns inget byggsteg, så det räcker att pusha ändringarna.
