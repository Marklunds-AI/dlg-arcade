# DLG Arcade – ny design (stil B, "Kvällsarkaden")

Designfil (alla sidor på dator och mobil, klickbara med Play):
https://claude.ai/artifact/CAYGwfbxVrFKkFL4VkgxVk

> **Obs 2026-12-18:** avsnitt 1 (punkt 7) och 12 (Plugga) är ersatta av `DESIGN.html` i samma mapp (Plugga 2.0 med gemensam övningsram). Där det skiljer sig gäller `DESIGN.html`.

Den här filen beskriver hur sajten ska se ut. Lägg den i repot som `DESIGN.md` och följ den när sidor och spel byggs om eller läggs till.

---

## 1. Viktigast – läs först

**Alla funktioner ska finnas kvar.** Alla sidor, spel, knappar, länkar, filter, inloggning, topplistor (Supabase), banbanken, lärarverktygen, monterläget och besöksräknaren ska fungera exakt som i dag. Det här är i första hand ett nytt utseende.

**Innehållsändringar som är beslutade:**

1. **Spelkorten:** speltid (t.ex. "1–10 min") visas på alla kort. Kurs visas bara på två kort: ¡Habla! ("Engelska, spanska, franska, tyska") och BF-Rush ("BF-ämnen"). Inga andra kurser på korten. Filtret "Alla ämnen" på Alla spel ska fungera som i dag (det använder `courses` i `TOOLS`, som ligger kvar).
2. **Kortare beskrivningar på korten** (max två rader). Lägg dem som nytt fält, t.ex. `short_desc`, och behåll `desc` för andra ställen:
   - Nästa ord: "Gissa vilket ord en AI väljer härnäst – och varför."
   - Begreppsracet: "Kör banan och svara rätt på begreppen för att ta dig i mål."
   - Begrepps-Snake Deluxe: "Styr ormen till rätt svar och väx för varje begrepp du kan."
   - Begreppsinvaders: "Läs definitionen och skjut rätt begrepp i tid."
   - Begreppsslukaren: "Ät rätt begrepp och väx – mot bottar eller med hela klassen."
   - BF-Rush: "Spring genom en vecka på BF – hoppa, glid och välj rätt."
   - ¡Habla!: "Lyssna, läs, säg och skriv glosor. Mikrofonen kollar ditt uttal."
   - Artkännedom: "Känn igen 39 svenska arter inför artförhöret."
3. **Alla spel:** sökrutan och filtren får synliga etiketter ovanför: "Sök", "Ämne", "Program".
4. **Topplistan:** pausknappen heter "Pausa" och, när listan står still, "Fortsätt" (i dag "Bläddra själv").
5. **Plugga:** "Bana" heter "Tema" i hela Plugga-vyn. Ingressen blir "Välj ämne, tema och övning. Det du missar sparas i webbläsaren, så att du kan repetera det senare."
6. **Plugga, övningstexter:**
   - Klassrumsquiz: "Hela klassen samtidigt, var och en på sin mobil eller dator"
   - Duell: "Två elever på var sin mobil eller dator, samma frågor samtidigt"
   - Rita och gissa: "En ritar, de andra gissar på sina mobiler eller datorer"
   - Etikett på de tre: "Flera enheter".
7. **För lärare:** AI-genererade banor märks med etiketten "AI-genererad" i stället för robot-emojin. Inga emojier någonstans (designsystemet).

**Nytt som ska byggas** (se avsnitt 9–11): topplistans byteseffekt, Mitt konto med elevskanning och profil, Utmärkelser, Plugga med rullgardinslistor och ny övningsvy, Banskaparen först på lärarsidan.

---

## 2. Designsystem

Sajten följer **Lidköpings kommuns designsystem** men i mörkt läge med en egen spelkänsla.

- **Typsnitt:** Inter (rubriker, brödtext, knappar) och Inria Serif (slogan, ingresser, siffror i topplistor och steg). Använd kommunens woff2-filer (Inter 300–900, Inria Serif 300/400/700 normal och kursiv).
- **Logga:** Lidköpings kommun, vit version (`tone="white"`, liggande), uppe till vänster, höjd 40 px dator / 32 px mobil. Loggan och "DLG Arcade" är en länk till startsidan med `aria-label="DLG Arcade, till startsidan"`, alt-text "Lidköpings kommun".
- **Ikoner:** Lucide-stil, linje 1,75, rundade ändar, `currentColor`. Aldrig emoji.
- **Hörn:** ytor och kort har raka hörn (0). Knappar och fält 4 px. Etiketter/piller 999 px.
- **Inga skuggor på innehåll** utom vid hover-lyft (se Rörelse) och öppna rullgardinslistor.
- **Gradienter, mönster och emojier används inte.**
- **Fokus:** 3 px ljusblå ram (`#C9E0EE`), 2 px avstånd, på allt klickbart.
- **Klickytor:** minst 44 × 44 px.

---

## 3. Färger

### Grund

| Roll | Färg |
|---|---|
| Sidbakgrund | `#17192A` |
| Kort, paneler | `#22253B` |
| Inre ytor (fält, skannerram, steg-kort) | `#17192A` / `#1C1F33` |
| Kantlinje | `#2E3149` |
| Kantlinje, stark / streckad | `#4A4F6B` |
| Rubriker | `#FFFFFF` |
| Brödtext | `#EDEDEF` |
| Dämpad text | `#B9BCC7` |
| Svag text (källor, platshållare) | `#9095A2` |
| Primärknapp (bakgrund / text) | `#C9E0EE` / `#17192A` |
| Konturknapp (kant och text) | `#C9E0EE` |
| Gul accent (DLG Arcade-loggotext, "Arcade", "spel", Veckans spel, aktiv prick, rank 1) | `#F7D563` |
| Rätt / klart | `#E1EFE3` (mint) |
| Fel / repetera | `#F1D9EA` (rosa) |
| Varning / AI-varning | `#F8EAA4` |
| Info-yta (Banskaparen) | `#26304F`, kant `#364470` |
| Marinblå (knapp på gul yta) | `#363B68`, hover `#2A2E52` |

### Spelens färgpar (bildfältet på spelkorten)

Varje spel har ett fast par ur kommunens palett: bakgrund i bildfältet och färg på ikonen.

| Spel | Bakgrund | Ikon |
|---|---|---|
| Nästa ord | `#363B68` | `#C9E0EE` |
| Begreppsracet | `#A43033` | `#F1D9EA` |
| Begrepps-Snake Deluxe | `#205B4F` | `#E1EFE3` |
| Begreppsinvaders | `#484F59` | `#F8EAA4` |
| Begreppsslukaren | `#848AC4` | `#17192A` |
| BF-Rush | `#F7D563` | `#363B68` |
| ¡Habla! | `#6F4326` | `#F8EAA4` |
| Artkännedom | `#BCB56D` | `#17192A` |

Nya spel får ett par ur samma palett (`#363B68, #A43033, #205B4F, #484F59, #848AC4, #F7D563, #6F4326, #BCB56D, #C3B7AB` med ljus eller mörk ikon så att kontrasten räcker). Lägg färgen i `TOOLS` (`bg`, `ink`), inte slumpat.

---

## 4. Typografi och storlekar

| Element | Dator | Mobil | Stil |
|---|---|---|---|
| Startsidans rubrik "DLG / Arcade" | 136 px | 88 px | Inter 800, radavstånd 0,88, spärrning −0,045em. "Arcade" gul |
| Sidrubrik (Alla spel, Mitt konto, Plugga, För lärare) | 88 px | 56 px | Inter 800, −0,04em. Andra ordet gult. `clamp(56px, 7vw, 88px)` |
| Slogan / ingress | 30 px (start), 23–26 px | 20–24 px | Inria Serif 400. Kursivt slut ("*Slå rekordet.*") i `#C9E0EE` |
| Avsnittsrubrik ("Välj ditt spel") | 40 px | 32 px | Inter 700, −0,03em |
| Panelrubrik (High score, Din profil) | 28–36 px | 28 px | Inter 700 |
| Spelkortets titel | 20 px | 20 px | Inter 700, en rad |
| Brödtext | 15–17 px | 15–17 px | Inter 400, radavstånd 1,45–1,5 |
| Små etiketter | 12–14 px | 12–14 px | Inter 600–700 |
| Siffror i topplista och steg | 26–40 px | 26–40 px | Inria Serif |

Versaler används aldrig i rubriker (meningsversal).

---

## 5. Avstånd och raster

- Innehållsbredd max **1280 px**, sidmarginal **24 px** (mobil **16 px**).
- Avstånd mellan block: 32–40 px. Inne i kort: 18–28 px.
- Spelkortens rutnät: `grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 20px` (mobil 16 px, en kolumn).
- Brytpunkt: under ca 768 px lägger allt sig i en kolumn, menyn ligger under loggan.

---

## 6. Sidhuvud och meny

- Mörk (`#17192A`), kantlinje nederst `#2E3149`, fast högst upp (sticky).
- Vänster: logga, tunt streck (`#4A4F6B`), "DLG Arcade" i gul Inter 800 20 px.
- Höger: menyn Start, Alla spel, Plugga, Mitt konto samlad i en ruta (`#22253B`, kant `#2E3149`, 8 px hörn, 4 px inre marginal). Aktiv sida har ljusblå bakgrund `#C9E0EE` och mörk text. Därefter knappen **För lärare** (konturknapp med mössikon; ifylld när man är på lärarsidan).
- **Mobil:** rad 1 = logga + "DLG Arcade" + För lärare (liten). Rad 2 = menyrutan i full bredd med de fyra länkarna jämnt fördelade (rullar i sidled om det inte får plats). Ingen hamburgermeny.

---

## 7. Startsidan

1. **Toppen** (två kolumner, staplas på mobil):
   - Vänster: raden "De la Gardiegymnasiet · Lidköpings kommun" (14–15 px, `#B9BCC7`), rubriken "DLG" / "Arcade", slogan "Lär dig begreppen. *Slå rekordet.*", knapparna **Börja spela** (primär, stor, pil) och **Se alla spel** (kontur, stor). På mobil är knapparna i full bredd.
   - Höger: **Veckans spel** – gult kort (`#F7D563`, max 460 px brett): "Veckans spel" + speltid överst, bildfält (marinblått, ikon i gult), spelets namn 34 px, kort beskrivning, knappen **Spela nu** (marinblå, full bredd).
2. **Välj ditt spel** (vänster, bred) + **High score** (höger spalt, ca 340 px). På mobil kommer topplistan efter spelen.
3. Sista rutan i rutnätet: **"Nästa spel laddas…" / "Fler spel om AI och begrepp läggs upp här."** – streckad kant `#4A4F6B`, ingen fyllning.
4. Typfiltret ("Alla" / typer) visas som i dag bara när det finns fler än en typ.
5. Sidfot: "DLG Arcade", "De la Gardiegymnasiet, en del av Lidköpings kommun", "Prototyp" och Kontakt-spalten – som i dag.

---

## 8. Spelkortet – en gemensam komponent

Samma kort på startsidan och Alla spel. **Alla kort i en rad är lika höga.**

Uppifrån och ned:

1. **Bildfält** – bildförhållande **4:3 på dator, 16:9 på mobil**, bakgrund = spelets färg. Ikon 84 px (mobil 72 px) centrerad, linje 1,4. Fältet är byggt så att ikonen kan bytas mot en riktig bild (`<img>` med `object-fit: cover` som fyller fältet).
   - Uppe till vänster: piller "Spel" (mörk `#17192A`, ljus text) och vid behov "Nytt" (gul, mörk text).
   - Uppe till höger: piller med program ("BF" eller "Alla program"), mörk halvgenomskinlig bakgrund.
   - **Vågformen** längst ned i bildfältet: kommunens våg i kortets färg `#22253B`, 32 px hög (mobil 28 px). Varannat kort spegelvänd.
2. **Textdel** (`#22253B`, kant `#2E3149`, inre marginal 18 px, avstånd 8 px):
   - Titel 20 px Inter 700, vit, **en rad** (`white-space: nowrap; overflow: hidden; text-overflow: ellipsis`). Alla nuvarande namn får plats.
   - Beskrivning 15 px, `#B9BCC7`, **exakt två rader** höjd (`height: 2.9em; overflow: hidden`).
   - Kursrad 13 px `#C9E0EE` – bara på ¡Habla! och BF-Rush, men raden reserverar alltid 20 px så korten blir lika höga.
   - Nederst: klockikon + speltid till vänster, knappen **Spela** (primär, liten, pil) till höger.

---

## 9. Topplistan (High score)

- Panel `#22253B`, kant `#2E3149`. Rubrik "High score" + gult piller "Hela skolan".
- Under: **‹** (Föregående spel) – spelets namn (länk till spelet, 18 px, vit) + "2 av 7" – **›** (Nästa spel). Pilknapparna är ikonknappar, 44 px.
- Fem rader. Rad 1 har gul bakgrund `#F7D563`, mörk text och fet stil. Övriga rader: rank i Inria Serif 26 px, namn, resultat till höger (tabellsiffror). Tom lista: "Inga resultat än – bli först!" som i dag.
- Fot: prickar (en per spel med topplista) + knappen **Pausa / Fortsätt**. Den aktiva pricken är en stapel (32 × 10 px) som fylls med gult under 7 sekunder (tidslinje till nästa byte).
- Texten "Listan byter spel av sig själv. Topplistorna uppdateras direkt när någon sparar ett resultat." längst ned.
- **Beteende som i dag:** byter var 7:e sekund, står still när musen är över listan eller fokus är i den, och står still från början om användaren valt "minska rörelse".
- **Byteseffekt:** raderna glider ut åt höger en i taget (32 px, tonar ut, 240 ms, 40 ms mellan raderna) och stannar inom rutan (`overflow: hidden`). Därefter glider nästa spels rader in från vänster en i taget (från −32 px, 360 ms, 70 ms mellan raderna). Spelets namn gör samma sak. Pricken växer mjukt (300 ms).
- En ny rad som kommer in i realtid (någon slår rekord) blinkar kort gult.

---

## 10. Alla spel

- Rubrik "Alla **spel**", ingress "Hitta spel för dina kurser – *eller sök på ett begrepp.*"
- Filterpanel (`#22253B`): **Sök** (fält, platshållare "Sök spel eller begrepp, t.ex. KASAM"), **Ämne** (Alla ämnen …), **Program** (Alla program / Barn- och fritid (BF)) på en rad; under: knappen **Bara nya** (piller, av/på) och antal "8 spel" till höger. Mobil: fälten under varandra.
- Fälten är mörka (`#17192A`, kant `#9095A2`, 44 px höga, 4 px hörn).
- Samma spelkort i fyra kolumner. Inget matchar: streckad ruta "Inga spel matchar. Prova ett annat ord eller välj Alla ämnen."

---

## 11. Mitt konto

### Skanningen (överst)
- Panel i två delar. **Vänster:** skannerram (`#1C1F33`) med gula hörnmarkeringar, texterna "Skanner 01" och "DLG Arcade" i hörnen, och en **elevsiluett** (huvud, hals och axlar, utan ansikte) fylld med tunna vågräta linjer, med två gula mätpunkter. **Höger:** status, logg, alias och knappar.
- **Sekvens (ca 3 s):**
  1. 0–1,8 s: en gul skanningslinje (3 px, gult sken) sveper ned och upp över siluetten. Status: "Skannar elev…".
  2. 0,3 / 0,8 / 1,3 s: loggraderna "Skolkonto hittat", "Resultat hämtade", "Pluggdata läst" tonar in (ny elev: "Profilen är ny").
  3. 1,9 s: "Elev identifierad" (med bock) ersätter statusen.
  4. 2,0–2,8 s: "Ditt alias i topplistorna" och aliaset (gult, 52 px) skrivs fram bokstav för bokstav.
  5. 2,6 s och framåt: profilkorten tonar in ett i taget (0,25 s mellanrum), rubrikerna skrivs fram.
- Knappar: **Byt alias**, **Logga ut**, **Skanna igen** (kör sekvensen igen). "Inloggad som …@utb.lidkoping.se", "Ta bort mina resultat" och integritetstexten finns kvar.
- Inte inloggad: inloggningsflödet som i dag, i samma stil.

### Din profil – bara det eleven har
Visa **bara de kort där eleven har uppgifter**. Inga tomma fält.

| Kort | Innehåll | Källa |
|---|---|---|
| Utmärkelser (full bredd, först) | Runda märken 68 px i palettfärger med ikon, namn och var de togs. "Nytt sedan sist" + gul ring som pulsar två gånger, sist i skanningen | Artkännedom-medaljerna finns i dag; övriga belöningar läggs till senare |
| Bästa resultat | Spel (färgprick), bästa resultat, piller "Plats N" (gult om plats 1) | Topplistorna (Supabase) |
| Öva mer på | De mest missade begreppen med tema och "Missad N gånger", knappen **Repetera i Plugga (N begrepp)** | `localStorage` `dlg_plugga_missade` |
| Nivå i ¡Habla! | Per spelat språk: "Nivå N av 10" + tio staplar | ¡Habla!:s färdighet per språk (`steg()` 1–10) |
| Artkännedom | "Du kan N av 39 arter" + stapel | `artk-prog-v1` |

Helt ny elev: ett enda kort "Din profil fylls på när du spelar" med knappen **Börja spela**.

**Att tänka på:**
- Uppgifterna i `localStorage` finns bara på den enhet där eleven spelade. Ska de följa med kontot måste de sparas i databasen.
- Integritetstexten säger i dag "Vi sparar ditt alias och dina poäng, inget annat". Den måste skrivas om om mer börjar sparas. Syftet är att eleven ska se sina egna framsteg, inte uppföljning för lärare. Stäm av med skolan innan mer elevdata sparas.

---

## 12. Plugga

### Startvy
1. Rubrik "Plugga **begrepp**" + ingressen (se avsnitt 1).
2. **Repetera-ruta** överst när det finns missade begrepp: piller "Repetera", "Du har N begrepp att repetera", de tre första begreppen som rosa konturpiller + "+ N till", knapparna **Repetera nu** och **Rensa sparade missade begrepp**.
3. **1 Välj ämne** och **2 Välj tema** bredvid varandra (mobil: under varandra), med stora gula siffror (Inria Serif 40 px).
   - Egna rullgardinslistor: en knapp 68 px hög med färgad ruta (ämnets första bokstav / temats nummer), namn och antal ("2 teman", "14 begrepp") och en pil som vänds när listan är öppen.
   - Öppen lista: sökruta överst ("Sök ämne…"), rader 48 px med färgruta, namn, antal och gul bock på det valda, max 320 px hög och rullbar. "Inget matchar din sökning." när inget hittas.
   - "Repetera missade begrepp (N)" ligger först i ämneslistan (rosa). När det är valt döljs Tema och övningarna blir steg 2.
   - Tillgänglighet: `aria-haspopup="listbox"`, `aria-expanded`, `role="option"` / `aria-selected`, piltangenter och Escape.
4. **3 Välj övning** i två grupper:
   - **Själv:** Flerval, Artkort, Skriv begreppet, Memory, Provläge.
   - **Tillsammans:** Beskriv och gissa, Klassrumsquiz, Duell, Rita och gissa (de tre sista med etiketten "Flera enheter").
   - Varje övning: kort `#22253B` med färgad ikonruta 52 px, namn 17 px, text 14 px. Hover som spelkorten.
5. **Flerval visar:** två knappar sida vid sida (förklaringen, välj begreppet / begreppet, välj förklaringen).

### Övningsvy (Flerval – mall för de andra övningarna)
- Överst: "Plugga · Ämne · Övning" och temats namn som rubrik.
- Panel: "Fråga N av 10" + tio staplar (klara gula), pillerna **Rätt N** (mint) och **Fel N** (rosa).
- "Vilket begrepp betyder…" (`#C9E0EE`) och frågan i Inria Serif 34 px.
- Fyra svarsknappar, två och två på dator (en kolumn på mobil), 64 px höga, med nummer 1–4 i en rund bricka.
- Rätt svar: mint bakgrund, bock, litet hopp (scale 1,03, 360 ms). Fel svar: rosa, kryss, skakning (±5 px, 320 ms), och det rätta svaret visas i mint.
- "Avbryt och gå tillbaka" under panelen. Flödet mellan frågorna är som i dag.

---

## 13. För lärare

- Rubrik "För **lärare**" + ingressen som i dag.
- Två spalter: meny **"På sidan"** till vänster (Dela en bana, Skapa bana med AI, Ladda upp egna banor, Spela med hela klassen, Alla banor, Monterläget, Vad kan spelen?; aktiv rad med gul markering till vänster) och avsnitten till höger. Mobil: menyn överst.
- Varje avsnitt är en panel `#22253B` med en färgad ikonruta 48 px, rubrik 28 px och ingress.
- **Dela en bana:** Spel, Bana (mörka fält), Nivå som tre knappar (Lätt / Normal / Hardcore), kryssrutan, länk + **Kopiera**, QR-kod (vit ruta 200 px) + **Visa QR-koden stort**.
- **Ladda upp egna banor:**
  1. **Banskaparen först**, i en blå ruta (`#26304F`): gul ikonruta 56 px, piller "Snabbast", rubriken "Skapa banan med Banskaparen" (30 px), en mening om vad den är, tre bockar (skriver begrepp och förklaringar / gör förklaringar till dina egna ord / granskar din lista), stora knapparna **Öppna Banskaparen** och **Klistra in från Banskaparen**, varningen i gult. Till höger en ruta **"Så gör du"** med tre numrerade steg. Den högra rutan ska senare bytas mot själva AI-chatten.
  2. Avdelaren "Eller skriv in banan själv".
  3. Formuläret: Namn på banan, Kurs, Typ av bana (två knappar), Begreppen (textruta + hjälptext), filuppladdning (streckad ruta), "Vem ska se banan?" som två valbara kort, **Spara banan**.
  4. **Dina banor** till höger: namn, kurs · antal · synlighet, knapparna Dela, Ändra, Ta bort.
- **Spela med hela klassen:** fyra numrerade stegkort, notisen om fliken (gul text), **Skapa ett klassrum**.
- **Alla banor:** grupperade per kurs i tre spalter, rader klickbara, "AI-genererad" som piller.
- **Monterläget:** tre steg, tangenter visas som små tangenter (F, Ctrl+Shift+B), **Öppna monterläget**.
- **Vad kan spelen?:** mörk tabell, "Ja …" och "Monterläget" i mint, rullar i sidled på smal skärm.

---

## 14. Knappar

| Variant | Utseende | Används till |
|---|---|---|
| Primär | `#C9E0EE`, mörk text, 4 px hörn, hover ett steg ljusare `#DDEBF4` | Börja spela, Spela, Kopiera, Spara |
| Kontur | Kant och text `#C9E0EE`, hover lätt ljus bakgrund | Se alla spel, Logga ut, Pausa |
| Sekundär | `#26304F`, text `#C9E0EE` | Repetera i Plugga, Dela |
| Spöke | Bara text | Skanna igen, Rensa, Ta bort |
| På gul yta | Marinblå `#363B68`, vit text | Spela nu (Veckans spel) |

Storlekar 36 / 44 / 52 px höga. Pil åt höger på knappar som tar en vidare.

---

## 15. Rörelse

All rörelse är lugn: 120–400 ms, `cubic-bezier(.2,0,0,1)`, ingen studs. **Allt stängs av vid `prefers-reduced-motion: reduce`** (sidan visas färdig, topplistan står still).

| Var | Vad |
|---|---|
| Spelkort, hover/fokus | Lyfter 6 px och lutar 1,5° (varannat kort åt vänster, varannat åt höger), kant ljusnar, skugga. Vågen växer (scaleY 1,7, 400 ms), ikonen blir 10 % större och lutar åt motsatt håll, pilen i Spela flyttas 3 px |
| Spelkort, sidladdning | Tonar in nerifrån (16 px, 400 ms), 50 ms mellan korten |
| Övningskort i Plugga | Samma som spelkorten men 4 px lyft och 1,2° |
| Topplistan | Se avsnitt 9 |
| Mitt konto | Se avsnitt 11 |
| Flerval | Se avsnitt 12 |
| Rullgardinslistor | Pilen vänds 180° (200 ms) |
| Knappar | Färgbyte vid hover (120 ms) |

---

## 16. Inte med i den här omgången

- **Temaväxlaren** (Som datorn / Ljust / Mörkt) som kommunens designsystem kräver är inte inlagd. Sajten är mörk.
- **Övningarna** Artkort, Skriv begreppet, Memory, Provläge, Beskriv och gissa, Klassrumsquiz, Duell och Rita och gissa ska följa övningsvyn för Flerval.
- **Spelens eget utseende** görs om senare. När det finns riktiga bilder från spelen ersätter de ikonerna i bildfältet.
- **Mobilversion av För lärare** följer samma regler (en kolumn, menyn överst).
- **Belöningarna** i Utmärkelser bestäms senare.

---

## 17. Så är det byggt (december 2026)

Allt i den här filen är byggt på grenen `ny-design-startsida`: Start, Alla spel, Mitt konto, Plugga, För lärare och spelsidan. Det här är det som skiljer sig från eller bygger vidare på designfilen:

| Del | Hur det blev |
|---|---|
| Stilmall | `assets/css/kvall.css`, bara för sidor med `<body class="kvall">`. Gamla `arcade.css` ligger kvar för spelen |
| Spelkort | `spelkortHTML()` i `arcade.js`. Korten läser `bg`, `ink`, `icon`, `short_desc` och `kurs` från `TOOLS` |
| Alla spel | Filtren Ämne och Program är sökbara rullgardinslistor (`skapaRullgardin()`), som i Plugga. Sökträffar visas på korten och länkar till rätt bana. "Rensa filter" finns kvar |
| Topplistan | Raderna byter med en glidning, pausknappen heter "Pausa"/"Fortsätt". Gul blixt för nya rader finns inte, eftersom sajten saknar realtidslyssnare |
| Mitt konto | Elevskanning och profil. Bästa resultat och plats hämtas från topplistorna via aliaset. Missade begrepp, ¡Habla!-nivå, Artkännedom och medaljer läses från webbläsaren, så profilen följer inte med till en annan dator. Bara Artkännedom-medaljerna finns som utmärkelser |
| Plugga | Rullgardinslistor för ämne och tema, repetera-ruta, övningskort med lutning, nytt Flerval. Övriga övningar har bara ny färg och ram (se ATT-GORA.md). `?ovning=<id>` markerar en övning och visar en instruktionsruta |
| För lärare | Meny "På sidan", Banskaparen först, "AI-genererad" utan emoji. Klassrumslägen som kort (Begreppsslukaren, Klassrumsquiz, Rita och gissa) i listan `KLASSLAGEN` i `larare.html`. Duell finns inte där, eftersom den är elev mot elev |
| Spelsidan | `spela.html` har ny ram och ny topplista. Spelet i ramen har eget utseende |
| Rörelse | Allt stängs av vid `prefers-reduced-motion` |

**Test efter ändringar:** öppna varje sida på dator och i mobilbredd (390 px), kontrollera att konsolen är tom och att sidan inte rullar i sidled.
