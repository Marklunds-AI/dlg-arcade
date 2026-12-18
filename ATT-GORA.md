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
- **Övningarna i Plugga** (Artkort, Skriv begreppet, Memory, Provläge, Beskriv och gissa, Klassrumsquiz, Duell, Rita och gissa) ska få samma övningsvy som Flerval.
- **Utmärkelser i Mitt konto:** vilka belöningar som finns bestäms senare. Idag bara Artkännedom-medaljerna.
- **Profildata i databasen.** Idag sparas allt utom topplistorna i webbläsaren. Kräver beslut och samråd med skolan, och ny integritetstext.
- **Nya klassrumslägen** läggs till i listan `KLASSLAGEN` i `larare.html`.
