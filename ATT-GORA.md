# Att göra senare

## Läget inför större utrullning (beslut efter ledningsmöte, december 2026)

Sajten ska rullas ut i större skala efter nyår och flytta till en **officiell domän och en databas som ägs av skolan eller kommunen**, med högre krav på GDPR och säker lagring. Det här är beslutat av Samuel, men inte genomfört. Detaljer (leverantör, region, tidplan) är okända än. Att tänka på:

- **Byt ut** `https://marklunds-ai.github.io/dlg-arcade/` och Supabase-adressen/nycklarna i koden när den nya miljön finns. Sök efter dem i `assets/js/`, `spel/` och README.
- **Elevprofilen i databasen** blir möjlig (idag sparas det mesta i webbläsaren). Då behövs ny integritetstext och ett beslut om vad som får sparas.
- **Flytta data** från nuvarande Supabase (topplistor, `ArcadeProfil`, lärarbanor) till nya databasen, med `supabase/`-skripten som underlag.
- **Avsändare:** kommunen/skolan står bakom domänen. Se över kontaktuppgifter i sidfoten, "Prototyp"-märkningen och texter om vem som äger sajten.
- Målet är oförändrat: nå elever med enkla verktyg för lärare.

## Beslutat och kvar att göra efter ledningsmötet

- **Inloggning:** fortsätter vara Google med skolkontot, samma system som idag. Lärare skiljs från elever på e-postformatet. **Elevinloggningen är inte testad** och ett elevkonto som stängs ute från lärarsidan är inte heller testat. Kräver ett testkonto för elever från IT.
- ~~Lägg typsnitt lokalt~~ **Klart 2026-12-18:** Artkännedom var det enda spelet som hämtade Google Fonts. Atkinson Hyperlegible och Zilla Slab ligger nu i `assets/fonts/`.
- ~~Lägg JavaScript-biblioteken lokalt~~ **Klart 2026-12-18:** supabase-js och pdf.js ligger i `assets/vendor/` (se `LÄS-MIG.md` där). Sajten anropar nu bara Supabase, Intric (Banskaparen) och Wikimedia (bilder i Artkännedom).
- **Testkonton i elevformat** är frågor 21–22 i frågedokumentet till IT.

## Övrigt

- **Mitt konto för lärare.** Loggar man in med ett lärarkonto ska sidan visa "Lärare identifierad" i stället för en elevprofil. Där ska läraren också kunna se sina egna banor (Dela, Ändra, Ta bort) och annat som hör till läraren. Kräver beslut om vad en lärare ska se och om integritetstexten.
- **Spelens eget utseende** görs om spel för spel (se DESIGN.md §16). Samuel går igenom alla spel och testar funktion och utseende.
- ~~Övningarna i Plugga~~ **Byggt lokalt 2026-12-18 (Plugga 2.0, ej committat):** alla nio övningar använder en gemensam ram (`ram()` i `plugga.html`, stilar sist i `kvall.css`) med Byt övning/Avsluta, framsteg, övningsyta och handlingsrad, plus en gemensam resultatvy. Rita och gissa har färger, penselstorlek, sudd och Ångra. **Saknas jämfört med DESIGN.html:** alias förifyllt från Mitt konto, att läraren tar bort ett namn i väntläget, "Beskriv och gissa med AI", och ritytan är kvadratisk (1:1) på alla enheter i stället för att fylla mobilens hela höjd. Elevernas mobilvyer är testade bara i ett fönster, inte på riktiga telefoner.
- **Belöningar, utmärkelser och achievements (idé 2026-12-18):** ett gemensamt system i hela DLG Arcade, både i spelen och i Plugga, som visas under Utmärkelser i Mitt konto (märken med ikon, namn och var de togs, och "Nytt sedan sist"). Idag finns bara Artkännedom-medaljerna. Att bestämma: vilka märken som finns (till exempel första omgången, tre rätt i följd, alla par i Memory, alla begrepp i ett tema, ett rekord i ett spel), om de är lätta att nå eller kräver ihärdighet, och att de belönar övning och inte tävling mellan elever. Märken som bygger på Plugga eller Memory kräver att något sparas (se punkten om profildata nedan och "Plugga på Mitt konto"). Hör ihop med det som redan står i DESIGN.html om Utmärkelser.
- **Plugga på Mitt konto (2026-12-18):** idag visar kontot bara missade begrepp från Plugga. Memory och övningarna sparar inget om att eleven har övat. Bestäm vad som ska synas (till exempel antal omgångar per övning, klara teman, bästa Memory-drag) och var det sparas. Kräver beslut om lagring och ny integritetstext, så det hänger ihop med profildata och belöningar.
- **Profildata i databasen.** Idag sparas allt utom topplistorna i webbläsaren. Kräver beslut och samråd med skolan, och ny integritetstext.
- **Nya klassrumslägen** läggs till i listan `KLASSLAGEN` i `larare.html`.
- **Alias i flerenhetslägena (beslut 2026-12-18):** inga lägen ska låta elever hitta på egna alias. Idag har Klassrumsquiz, Duell och Rita och gissa ett fritextfält ("Ditt namn eller alias"). Det ska bytas mot aliaset från Mitt konto, förifyllt och inte ändringsbart (samma genererade alias som i topplistorna). Då behövs inloggning för de lägena, vilket ska vägas mot att Klassrumsquiz idag går att använda utan konto.
- **Ta bort namn i väntläget:** läraren (Klassrumsquiz) eller den som skapar rummet (Duell, Rita och gissa) ska kunna ta bort en deltagare. Kräver ett nytt meddelande från värden ("nej" till ett id) och en knapp vid varje namnpiller.
