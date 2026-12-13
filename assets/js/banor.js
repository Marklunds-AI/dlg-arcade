/* DLG Arcade – banbanken.
   Alla begreppsbanor på ett ställe. Alla spel som använder dlg-spel.js får dem automatiskt.

   Ny bana: kopiera ett block nedan, ge det ett unikt id och fyll i begreppen.
   - id:      kort namn utan mellanslag, t.ex. "kasam"
   - namn:    det eleverna ser
   - kurs:    Hälsopedagogik, Fritidskunskap, Pedagogik, AI-kunskap ... (används för att gruppera)
   - begrepp: minst 4 st, varje med ord och def (definition)
   - sprak:   (valfritt) språkbanor för ¡Habla!, 'es-ES', 'fr-FR', 'de-DE' eller 'en-GB'.
              Då är ord = ordet på språket (substantiv med artikel) och def = svenska.
   - ai:      (valfritt) true = AI-genererad bana. Märks med 🤖 i spelen och på lärarsidan.
   - kalla:   (valfritt) varifrån innehållet kommer, t.ex. vilken ämnesplan (visas för AI-banor).
   - texter:  (valfritt, språkbanor) lucktexter för ¡Habla!. Ord inom [hakparenteser] blir luckor,
              \n blir radbrytning. Utan texter gör spelet luckövningar av glosorna.
*/
window.DLG_BANOR = [
  {
    id: "salutogent", namn: "Salutogent perspektiv", kurs: "Hälsopedagogik",
    begrepp: [
      { ord: "Salutogenes", def: "Hälsans ursprung (från latin och grekiska)" },
      { ord: "Salutogena perspektivet", def: "Ett sätt att se på hälsa där man fokuserar på de faktorer som skapar god hälsa." },
      { ord: "Faktorer", def: "Omständigheter som bidrar till ett visst resultat." },
      { ord: "Maskrosbarn", def: "Barn som klarar sig bra i livet trots svåra uppväxtförhållanden." },
      { ord: "KASAM", def: "Känsla av sammanhang" },
      { ord: "Begriplighet", def: "Att förstå eller kunna förstå något" },
      { ord: "Hanterbarhet", def: "Att hantera eller kunna hantera något" },
      { ord: "Meningsfullhet", def: "När man känner att något är viktigt eller att det ger mig något att hålla på med detta." },
      { ord: "Holistiskt arbetssätt", def: "Man ser helheten." },
      { ord: "Självkänsla", def: "Individens bedömning av sig själv. Är man tillräckligt bra? Duger man? Sett från sig själv." },
      { ord: "Självförtroende", def: "Individens tro på sin egna förmåga. Hur mycket klarar man av? Kommer man lyckas eller misslyckas? Vad tror man om sig själv." },
      { ord: "Coping", def: "Att hantera motgångar på olika sätt." },
      { ord: "Ansvarstagande", def: "Att själv förstå att de val och handlingar man gör kommer få konsekvenser och det behöver man själv stå för." },
      { ord: "Humor", def: "Förmåga att skämta och att förstå skämt" }
    ]
  },
  {
    id: "perspektiv-pa-halsa", namn: "Perspektiv på hälsa", kurs: "Hälsopedagogik",
    begrepp: [
      { ord: "Objektiv hälsa", def: "Hälsa bedömd utifrån fakta och saklighet." },
      { ord: "Subjektiv hälsa", def: "Hälsa bedömd utifrån värderingar och känslor." },
      { ord: "Psykosomatiskt", def: "Kroppsliga symtom med psykisk orsak." },
      { ord: "Helhetsperspektiv", def: "Man ser helheten, inte detaljer." },
      { ord: "Fysisk hälsa", def: "Hur kroppen mår och fungerar." },
      { ord: "Psykisk hälsa", def: "Inre välbefinnande, hur vi mår i tankar och känslor." },
      { ord: "Social hälsa", def: "Hur relationerna är till andra människor, om man ingår i ett sammanhang och om det sociala livet fungerar." },
      { ord: "Allmänt hälsotillstånd", def: "Hur man uppfattar den egna hälsan (pigg, trött, frisk)." },
      { ord: "Funktionsnedsättning/Funktionsvariation", def: "Rörelsehinder, mentala variationer eller syn- och hörselnedsättningar, t.ex. Cerebral Pares, blindhet, förlamning m.m." },
      { ord: "Nedstämdhet", def: "Att känna sig nere, inte på topp eller ledsen." },
      { ord: "WHO", def: "Världshälsoorganisationen." },
      { ord: "Fattigdom", def: "Att inte ha tillräckligt med pengar för att klara sig." },
      { ord: "Välfärd", def: "Att befolkningen i ett land har pengar nog för att leva bättre än vad man behöver." }
    ]
  },
  {
    id: "vad-ar-fritid", namn: "Vad är fritid?", kurs: "Fritidskunskap",
    begrepp: [
      { ord: "Tvångstid", def: "Tid man inte bestämmer över själv, när man måste göra ett \"måste\"." },
      { ord: "Ekonomisk tvångstid", def: "Tid man måste lägga på jobb och skola för att tjäna pengar eller i framtiden tjäna pengar." },
      { ord: "Fysiologisk tvångstid", def: "Tid man lägger för att sköta sin fysiska hälsa eller fylla fysiska behov, t.ex. sova, äta." },
      { ord: "Social tvångstid", def: "Tid man lägger på familj och vänner för att hålla relationen levande." },
      { ord: "Inre motivation", def: "Motivationen finns i personen, i tankar och känslor." },
      { ord: "Yttre motivation", def: "Motivation som kommer från någon eller något annat." },
      { ord: "Livsmakt", def: "Att känna att man har kontroll och kan påverka sitt eget liv." },
      { ord: "Kollektivt", def: "Gemensamt i gruppen eller ett land." },
      { ord: "Kommersiell", def: "Med vinstsyfte, ett syfte att tjäna pengar." },
      { ord: "Friluftsliv", def: "Typ av fritid när vi vistas i naturen, t.ex. vandra, campa." },
      { ord: "Objektivt", def: "Att bedöma, studera eller värdera något utan känslor." },
      { ord: "Verifierbar", def: "Kan bevisas med hjälp av vetenskap." },
      { ord: "Oorganiserad fritid", def: "Fritid som personen själv bestämmer över: vad, när, hur och med vem." },
      { ord: "Organiserad fritid", def: "Fritid som är organiserad med ledare, innehåll och bestämda tider." },
      { ord: "Subjektivt", def: "Att spekulera eller bedöma något utifrån känslor och egna tankar. Att tro, tycka och tänka." },
      { ord: "Fritid", def: "Den del av dygnet eller livet då man inte arbetar, studerar eller utför obligatoriska vardagssysslor." },
      { ord: "Fri tid", def: "Tid som för stunden är helt obokad och fri från alla typer av krav eller måsten." }
    ]
  },
  {
    id: "ai-grunder", namn: "AI – grundbegrepp", kurs: "AI-kunskap",
    begrepp: [
      { ord: "AI", def: "Artificiell intelligens: datorsystem som gör saker vi annars förknippar med mänsklig intelligens." },
      { ord: "Språkmodell", def: "En AI som har tränats på massor av text och räknar ut vilket ord som troligast kommer härnäst." },
      { ord: "Token", def: "En liten bit text, ofta ett ord eller en del av ett ord, som språkmodellen arbetar med." },
      { ord: "Träningsdata", def: "Den text, de bilder eller annan data som en AI har lärt sig mönster från." },
      { ord: "Prompt", def: "Instruktionen eller frågan man skriver till en AI." },
      { ord: "Hallucination", def: "När en AI hittar på något som låter trovärdigt men är fel." },
      { ord: "Bias", def: "Snedvridning: AI:n upprepar fördomar eller skevheter som fanns i träningsdatan." },
      { ord: "Källkritik", def: "Att granska varifrån information kommer och om den går att lita på." },
      { ord: "Generativ AI", def: "AI som skapar nytt innehåll, till exempel text, bilder eller ljud." },
      { ord: "Algoritm", def: "En steg-för-steg-instruktion som en dator följer för att lösa en uppgift." },
      { ord: "Maskininlärning", def: "När en dator lär sig mönster från exempel i stället för att få varje regel programmerad." },
      { ord: "Chattbot", def: "Ett program man kan skriva med som svarar i textform, till exempel ChatGPT eller Claude." }
    ]
  },
  {
    id: "es-saludos", namn: "Saludos y frases", kurs: "Spanska", sprak: "es-ES",
    texter: ["— [Hola], ¿cómo te llamas?\n— [Me llamo] Lucía. ¿Y tú?\n— Soy Erik. [Mucho gusto].\n— ¿De dónde eres?\n— [Soy de Suecia]. ¿[Cómo estás]?\n— [Muy bien], [gracias].\n— ¡[Hasta luego]!"],
    begrepp: [
      { ord: "hola", def: "hej" },
      { ord: "buenos días", def: "god morgon" },
      { ord: "buenas tardes", def: "god eftermiddag" },
      { ord: "buenas noches", def: "god kväll / god natt" },
      { ord: "adiós", def: "hej då" },
      { ord: "hasta luego", def: "vi ses" },
      { ord: "hasta mañana", def: "vi ses i morgon" },
      { ord: "por favor", def: "snälla / var så snäll" },
      { ord: "gracias", def: "tack" },
      { ord: "de nada", def: "ingen orsak" },
      { ord: "perdón", def: "förlåt" },
      { ord: "¿Cómo estás?", def: "Hur mår du?" },
      { ord: "muy bien", def: "mycket bra" },
      { ord: "¿Cómo te llamas?", def: "Vad heter du?" },
      { ord: "me llamo", def: "jag heter" },
      { ord: "mucho gusto", def: "trevligt att träffas" },
      { ord: "¿De dónde eres?", def: "Var kommer du ifrån?" },
      { ord: "soy de Suecia", def: "jag kommer från Sverige" }
    ]
  },
  {
    id: "es-familia", namn: "La familia", kurs: "Spanska", sprak: "es-ES",
    texter: ["Me llamo Ana y esta es mi [familia]. Mi [madre] se llama Carmen y mi [padre] se llama Luis. Tengo un [hermano] y una [hermana]. Los domingos comemos con mis [abuelos]. Mi [tía] tiene un [bebé] muy pequeño, así que tengo un [primo] nuevo."],
    begrepp: [
      { ord: "la familia", def: "familjen" },
      { ord: "la madre", def: "mamman" },
      { ord: "el padre", def: "pappan" },
      { ord: "los padres", def: "föräldrarna" },
      { ord: "el hermano", def: "brodern" },
      { ord: "la hermana", def: "systern" },
      { ord: "los hermanos", def: "syskonen" },
      { ord: "el abuelo", def: "farfar / morfar" },
      { ord: "la abuela", def: "farmor / mormor" },
      { ord: "los abuelos", def: "far- och morföräldrarna" },
      { ord: "el hijo", def: "sonen" },
      { ord: "la hija", def: "dottern" },
      { ord: "el tío", def: "farbrodern / morbrodern" },
      { ord: "la tía", def: "fastern / mostern" },
      { ord: "el primo", def: "kusinen (kille)" },
      { ord: "la prima", def: "kusinen (tjej)" },
      { ord: "el marido", def: "maken" },
      { ord: "la mujer", def: "frun / kvinnan" },
      { ord: "el bebé", def: "bebisen" }
    ]
  },
  {
    id: "es-comida", namn: "La comida", kurs: "Spanska", sprak: "es-ES",
    texter: ["Por la mañana tomo el [desayuno] en casa. Bebo un [café] con [leche] y como [pan] con [queso]. A veces también como una [manzana] o un [plátano]. Para la comida me gusta el [pollo] con [arroz], pero mi hermano prefiere el [pescado]."],
    begrepp: [
      { ord: "la comida", def: "maten" },
      { ord: "la manzana", def: "äpplet" },
      { ord: "el pan", def: "brödet" },
      { ord: "el agua", def: "vattnet" },
      { ord: "la leche", def: "mjölken" },
      { ord: "el queso", def: "osten" },
      { ord: "el huevo", def: "ägget" },
      { ord: "la carne", def: "köttet" },
      { ord: "el pollo", def: "kycklingen" },
      { ord: "el pescado", def: "fisken (som mat)" },
      { ord: "la fruta", def: "frukten" },
      { ord: "la verdura", def: "grönsaken" },
      { ord: "el arroz", def: "riset" },
      { ord: "la naranja", def: "apelsinen" },
      { ord: "el plátano", def: "bananen" },
      { ord: "el tomate", def: "tomaten" },
      { ord: "la patata", def: "potatisen" },
      { ord: "el café", def: "kaffet" },
      { ord: "el zumo", def: "juicen" },
      { ord: "el desayuno", def: "frukosten" }
    ]
  },
  {
    id: "es-colores-numeros", namn: "Colores y números 1–20", kurs: "Spanska", sprak: "es-ES",
    texter: ["Tengo [dos] gatos: uno es [negro] y el otro es [blanco]. La hierba es [verde] y el sol es [amarillo]. En mi clase hay [veinte] alumnos. Mi hermano tiene [quince] años y yo tengo [dieciséis]. Mi color favorito es el [azul]."],
    begrepp: [
      { ord: "rojo", def: "röd" },
      { ord: "azul", def: "blå" },
      { ord: "verde", def: "grön" },
      { ord: "amarillo", def: "gul" },
      { ord: "negro", def: "svart" },
      { ord: "blanco", def: "vit" },
      { ord: "uno", def: "ett (1)" },
      { ord: "dos", def: "två (2)" },
      { ord: "tres", def: "tre (3)" },
      { ord: "cuatro", def: "fyra (4)" },
      { ord: "cinco", def: "fem (5)" },
      { ord: "seis", def: "sex (6)" },
      { ord: "siete", def: "sju (7)" },
      { ord: "ocho", def: "åtta (8)" },
      { ord: "nueve", def: "nio (9)" },
      { ord: "diez", def: "tio (10)" },
      { ord: "once", def: "elva (11)" },
      { ord: "quince", def: "femton (15)" },
      { ord: "dieciséis", def: "sexton (16)" },
      { ord: "veinte", def: "tjugo (20)" }
    ]
  },
  {
    id: "es-verbos", namn: "Verbos comunes", kurs: "Spanska", sprak: "es-ES",
    texter: ["Me llamo Pablo y [vivo] en Madrid. Por la mañana [estudio] en el instituto y por la tarde [juego] al fútbol con mis amigos. Me gusta [leer] libros y [escuchar] música. Mi madre [trabaja] en un hospital. Por la noche [comemos] juntos y después [dormimos]."],
    begrepp: [
      { ord: "ser", def: "att vara (egenskap, vem man är)" },
      { ord: "estar", def: "att vara (tillstånd, plats)" },
      { ord: "tener", def: "att ha" },
      { ord: "hacer", def: "att göra" },
      { ord: "ir", def: "att gå / åka" },
      { ord: "hablar", def: "att prata" },
      { ord: "comer", def: "att äta" },
      { ord: "beber", def: "att dricka" },
      { ord: "vivir", def: "att bo / leva" },
      { ord: "escribir", def: "att skriva" },
      { ord: "leer", def: "att läsa" },
      { ord: "escuchar", def: "att lyssna" },
      { ord: "ver", def: "att se" },
      { ord: "querer", def: "att vilja" },
      { ord: "poder", def: "att kunna" },
      { ord: "saber", def: "att veta" },
      { ord: "dormir", def: "att sova" },
      { ord: "jugar", def: "att spela / leka" },
      { ord: "trabajar", def: "att arbeta" },
      { ord: "estudiar", def: "att studera" }
    ]
  },
  {
    id: "en-everyday", namn: "Everyday phrases", kurs: "Engelska", sprak: "en-GB",
    texter: ["— Hi, I'm Sam. [Nice to meet you].\n— Hi Sam! [How are you doing]?\n— Fine, thanks. Sorry, the music is so loud. [Could you repeat that]?\n— I said: do you want to come to the party on Friday?\n— Maybe, [it depends]. I have a test on Monday.\n— [No worries]. Text me later. [See you later]!\n— [Take care]!"],
    begrepp: [
      { ord: "How are you doing?", def: "Hur är det?" },
      { ord: "Nice to meet you.", def: "Trevligt att träffas." },
      { ord: "Excuse me.", def: "Ursäkta." },
      { ord: "I'm sorry.", def: "Förlåt." },
      { ord: "You're welcome.", def: "Varsågod / ingen orsak." },
      { ord: "Could you repeat that?", def: "Kan du upprepa det?" },
      { ord: "What do you mean?", def: "Vad menar du?" },
      { ord: "I don't understand.", def: "Jag förstår inte." },
      { ord: "See you later.", def: "Vi ses senare." },
      { ord: "Have a nice day!", def: "Ha en trevlig dag!" },
      { ord: "Never mind.", def: "Strunt samma." },
      { ord: "It depends.", def: "Det beror på." },
      { ord: "I agree.", def: "Jag håller med." },
      { ord: "I disagree.", def: "Jag håller inte med." },
      { ord: "That makes sense.", def: "Det låter rimligt." },
      { ord: "Hang on a second.", def: "Vänta lite." },
      { ord: "No worries.", def: "Ingen fara." },
      { ord: "Take care!", def: "Sköt om dig!" }
    ]
  },
  {
    id: "en-false-friends", namn: "False friends", kurs: "Engelska", sprak: "en-GB",
    texter: ["My cousin works as a [chef] in a restaurant in London. Every week she tries a new [recipe]. Last month she forgot her wallet and couldn't pay the [rent]. She was so [embarrassed]! [Actually], she is a very [sensible] person, so it was a surprise. She wants to write a [novel] about it, and [eventually] she wants to open her own restaurant."],
    begrepp: [
      { ord: "eventually", def: "till slut (inte eventuellt)" },
      { ord: "actually", def: "faktiskt / egentligen" },
      { ord: "sensible", def: "förnuftig" },
      { ord: "sensitive", def: "känslig" },
      { ord: "to become", def: "att bli" },
      { ord: "brave", def: "modig" },
      { ord: "fabric", def: "tyg" },
      { ord: "chef", def: "kock" },
      { ord: "novel", def: "roman" },
      { ord: "receipt", def: "kvitto" },
      { ord: "recipe", def: "recept (matlagning)" },
      { ord: "prescription", def: "recept (från läkaren)" },
      { ord: "sympathetic", def: "medkännande" },
      { ord: "embarrassed", def: "generad" },
      { ord: "eager", def: "ivrig" },
      { ord: "rent", def: "hyra" },
      { ord: "to bless", def: "att välsigna" },
      { ord: "mean", def: "elak" }
    ]
  },
  {
    id: "en-feelings", namn: "Feelings and personality", kurs: "Engelska", sprak: "en-GB",
    texter: ["Before the exam, Maya felt [anxious] and couldn't sleep. Her friend Leo is very [patient] and helped her study. On the day of the exam she felt more [confident]. When she got her result, she was [relieved] and [proud] of herself. She was also [grateful] to Leo, who is always so [generous] with his time. After all the studying she was [exhausted]."],
    begrepp: [
      { ord: "anxious", def: "orolig" },
      { ord: "confident", def: "självsäker" },
      { ord: "disappointed", def: "besviken" },
      { ord: "exhausted", def: "utmattad" },
      { ord: "grateful", def: "tacksam" },
      { ord: "jealous", def: "avundsjuk" },
      { ord: "lonely", def: "ensam" },
      { ord: "proud", def: "stolt" },
      { ord: "relieved", def: "lättad" },
      { ord: "scared", def: "rädd" },
      { ord: "upset", def: "upprörd" },
      { ord: "curious", def: "nyfiken" },
      { ord: "reliable", def: "pålitlig" },
      { ord: "generous", def: "generös" },
      { ord: "stubborn", def: "envis" },
      { ord: "shy", def: "blyg" },
      { ord: "honest", def: "ärlig" },
      { ord: "patient", def: "tålmodig" },
      { ord: "thoughtful", def: "omtänksam" },
      { ord: "embarrassed", def: "generad" }
    ]
  },
  {
    id: "en-health", namn: "Health and care", kurs: "Engelska", sprak: "en-GB",
    texter: ["Last week Jonas had a high [fever] and a lot of [pain] in his throat. He started to [cough] and it was hard to [breathe]. He made an [appointment] at the health centre. The [nurse] checked his [blood pressure] and asked about his symptoms. The doctor gave him some [medicine], and after a few days he started to [recover]."],
    begrepp: [
      { ord: "appointment", def: "besökstid (hos läkaren)" },
      { ord: "nurse", def: "sjuksköterska" },
      { ord: "patient", def: "patient" },
      { ord: "pain", def: "smärta" },
      { ord: "fever", def: "feber" },
      { ord: "injury", def: "skada" },
      { ord: "medicine", def: "medicin" },
      { ord: "symptom", def: "symtom" },
      { ord: "treatment", def: "behandling" },
      { ord: "to recover", def: "att återhämta sig" },
      { ord: "to breathe", def: "att andas" },
      { ord: "blood pressure", def: "blodtryck" },
      { ord: "wound", def: "sår" },
      { ord: "bandage", def: "förband" },
      { ord: "healthy", def: "frisk" },
      { ord: "ill", def: "sjuk" },
      { ord: "to cough", def: "att hosta" },
      { ord: "to sneeze", def: "att nysa" },
      { ord: "emergency room", def: "akuten" },
      { ord: "to take care of", def: "att ta hand om" }
    ]
  },
  {
    id: "en-work", namn: "Work and school", kurs: "Engelska", sprak: "en-GB",
    texter: ["Emma wants a summer job, so she writes an [application] to a café. She has some [experience] from working in a shop. A week later the [employer] invites her to an [interview]. They talk about her [skills] and the [salary]. Emma promises to meet every [deadline] and to work well with every [colleague]. The next day they decide to [hire] her!"],
    begrepp: [
      { ord: "application", def: "ansökan" },
      { ord: "to apply for", def: "att söka (jobb)" },
      { ord: "experience", def: "erfarenhet" },
      { ord: "employer", def: "arbetsgivare" },
      { ord: "employee", def: "anställd" },
      { ord: "salary", def: "lön" },
      { ord: "interview", def: "intervju" },
      { ord: "deadline", def: "sista dag för inlämning" },
      { ord: "skills", def: "färdigheter" },
      { ord: "colleague", def: "kollega" },
      { ord: "responsibility", def: "ansvar" },
      { ord: "schedule", def: "schema" },
      { ord: "to improve", def: "att förbättra" },
      { ord: "to achieve", def: "att uppnå" },
      { ord: "requirement", def: "krav" },
      { ord: "assignment", def: "uppgift" },
      { ord: "to graduate", def: "att ta examen" },
      { ord: "knowledge", def: "kunskap" },
      { ord: "to hire", def: "att anställa" },
      { ord: "to resign", def: "att säga upp sig" }
    ]
  },
  {
    id: "de-begruessung", namn: "Begrüßung und Sätze", kurs: "Tyska", sprak: "de-DE",
    texter: ["— [Hallo]! [Wie heißt du]?\n— [Ich heiße] Lena. Und du?\n— Ich bin Max. [Woher kommst du]?\n— [Ich komme aus Schweden]. [Wie geht's]?\n— [Danke], gut! [Bis später]!\n— [Tschüss]!"],
    begrepp: [
      { ord: "Hallo", def: "hej" },
      { ord: "Guten Morgen", def: "god morgon" },
      { ord: "Guten Tag", def: "god dag" },
      { ord: "Guten Abend", def: "god kväll" },
      { ord: "Gute Nacht", def: "god natt" },
      { ord: "Tschüss", def: "hej då" },
      { ord: "Auf Wiedersehen", def: "adjö" },
      { ord: "bis später", def: "vi ses senare" },
      { ord: "bis morgen", def: "vi ses i morgon" },
      { ord: "bitte", def: "snälla / varsågod" },
      { ord: "danke", def: "tack" },
      { ord: "Entschuldigung", def: "ursäkta / förlåt" },
      { ord: "Wie geht's?", def: "Hur är det?" },
      { ord: "Mir geht's gut.", def: "Jag mår bra." },
      { ord: "Wie heißt du?", def: "Vad heter du?" },
      { ord: "ich heiße", def: "jag heter" },
      { ord: "Woher kommst du?", def: "Var kommer du ifrån?" },
      { ord: "Ich komme aus Schweden.", def: "Jag kommer från Sverige." },
      { ord: "ja", def: "ja" },
      { ord: "nein", def: "nej" }
    ]
  },
  {
    id: "de-familie", namn: "Die Familie", kurs: "Tyska", sprak: "de-DE",
    texter: ["Das ist meine [Familie]. Meine [Mutter] heißt Anna und mein [Vater] heißt Peter. Ich habe einen [Bruder] und eine [Schwester]. Meine [Großmutter] wohnt bei uns. Wir haben auch einen [Hund] und eine [Katze]. Meine [Tante] hat ein kleines [Baby]."],
    begrepp: [
      { ord: "die Familie", def: "familjen" },
      { ord: "die Mutter", def: "mamman" },
      { ord: "der Vater", def: "pappan" },
      { ord: "die Eltern", def: "föräldrarna" },
      { ord: "der Bruder", def: "brodern" },
      { ord: "die Schwester", def: "systern" },
      { ord: "der Sohn", def: "sonen" },
      { ord: "die Tochter", def: "dottern" },
      { ord: "der Großvater", def: "farfar / morfar" },
      { ord: "die Großmutter", def: "farmor / mormor" },
      { ord: "der Onkel", def: "farbror / morbror" },
      { ord: "die Tante", def: "faster / moster" },
      { ord: "der Cousin", def: "kusinen (pojke)" },
      { ord: "die Cousine", def: "kusinen (flicka)" },
      { ord: "der Mann", def: "mannen / maken" },
      { ord: "die Frau", def: "kvinnan / frun" },
      { ord: "das Kind", def: "barnet" },
      { ord: "das Baby", def: "bebisen" },
      { ord: "der Hund", def: "hunden" },
      { ord: "die Katze", def: "katten" }
    ]
  },
  {
    id: "de-essen", namn: "Essen und Trinken", kurs: "Tyska", sprak: "de-DE",
    texter: ["Zum [Frühstück] esse ich [Brot] mit [Käse] und trinke ein Glas [Milch]. Mein Vater trinkt lieber [Kaffee]. In der Schule gibt es zum [Mittagessen] oft [Nudeln] oder [Suppe]. Am Nachmittag esse ich einen [Apfel]. Am Sonntag backt meine Oma einen [Kuchen]."],
    begrepp: [
      { ord: "das Brot", def: "brödet" },
      { ord: "der Käse", def: "osten" },
      { ord: "die Milch", def: "mjölken" },
      { ord: "das Wasser", def: "vattnet" },
      { ord: "der Apfel", def: "äpplet" },
      { ord: "die Banane", def: "bananen" },
      { ord: "das Fleisch", def: "köttet" },
      { ord: "das Hähnchen", def: "kycklingen" },
      { ord: "der Fisch", def: "fisken" },
      { ord: "das Ei", def: "ägget" },
      { ord: "der Reis", def: "riset" },
      { ord: "die Nudeln", def: "nudlarna" },
      { ord: "die Suppe", def: "soppan" },
      { ord: "der Kuchen", def: "kakan" },
      { ord: "der Kaffee", def: "kaffet" },
      { ord: "der Tee", def: "teet" },
      { ord: "der Saft", def: "juicen" },
      { ord: "das Frühstück", def: "frukosten" },
      { ord: "das Mittagessen", def: "lunchen" },
      { ord: "das Abendessen", def: "middagen" }
    ]
  },
  {
    id: "de-farben-zahlen", namn: "Farben und Zahlen", kurs: "Tyska", sprak: "de-DE",
    texter: ["Ich habe [zwei] Katzen. Eine ist [schwarz] und eine ist [weiß]. Das Gras ist [grün] und die Sonne ist [gelb]. In meiner Klasse sind [zwanzig] Schüler. Mein Bruder ist [zwölf] Jahre alt. Meine Lieblingsfarbe ist [blau]."],
    begrepp: [
      { ord: "rot", def: "röd" },
      { ord: "blau", def: "blå" },
      { ord: "grün", def: "grön" },
      { ord: "gelb", def: "gul" },
      { ord: "schwarz", def: "svart" },
      { ord: "weiß", def: "vit" },
      { ord: "braun", def: "brun" },
      { ord: "rosa", def: "rosa" },
      { ord: "eins", def: "ett" },
      { ord: "zwei", def: "två" },
      { ord: "drei", def: "tre" },
      { ord: "vier", def: "fyra" },
      { ord: "fünf", def: "fem" },
      { ord: "sechs", def: "sex" },
      { ord: "sieben", def: "sju" },
      { ord: "acht", def: "åtta" },
      { ord: "neun", def: "nio" },
      { ord: "zehn", def: "tio" },
      { ord: "zwölf", def: "tolv" },
      { ord: "zwanzig", def: "tjugo" }
    ]
  },
  {
    id: "de-verben", namn: "Wichtige Verben", kurs: "Tyska", sprak: "de-DE",
    texter: ["Ich heiße Jonas und ich [wohne] in Berlin. Am Morgen [gehe] ich in die Schule. Dort [lerne] ich Englisch und Spanisch. Nach der Schule [spiele] ich Fußball. Am Abend [lese] ich ein Buch oder [höre] Musik. Ich [kann] schon ein bisschen Schwedisch [sprechen]."],
    begrepp: [
      { ord: "sein", def: "att vara" },
      { ord: "haben", def: "att ha" },
      { ord: "gehen", def: "att gå" },
      { ord: "machen", def: "att göra" },
      { ord: "essen", def: "att äta" },
      { ord: "trinken", def: "att dricka" },
      { ord: "sprechen", def: "att prata" },
      { ord: "wohnen", def: "att bo" },
      { ord: "schreiben", def: "att skriva" },
      { ord: "lesen", def: "att läsa" },
      { ord: "hören", def: "att höra" },
      { ord: "sehen", def: "att se" },
      { ord: "wollen", def: "att vilja" },
      { ord: "können", def: "att kunna" },
      { ord: "wissen", def: "att veta" },
      { ord: "schlafen", def: "att sova" },
      { ord: "spielen", def: "att spela / leka" },
      { ord: "arbeiten", def: "att arbeta" },
      { ord: "lernen", def: "att lära sig" },
      { ord: "lieben", def: "att älska" }
    ]
  },
  {
    id: "fr-salutations", namn: "Salutations et phrases", kurs: "Franska", sprak: "fr-FR",
    texter: ["— [Bonjour] ! [Comment tu t'appelles] ?\n— [Je m'appelle] Léa. Et toi ?\n— Moi, c'est Hugo. [Enchanté] ! [Tu viens d'où] ?\n— [Je viens de Suède]. [Comment ça va] ?\n— [Ça va bien], [merci] ! [À bientôt] !"],
    begrepp: [
      { ord: "bonjour", def: "hej / god dag" },
      { ord: "bonsoir", def: "god kväll" },
      { ord: "salut", def: "hej (vardagligt)" },
      { ord: "au revoir", def: "hej då" },
      { ord: "à bientôt", def: "vi ses snart" },
      { ord: "à demain", def: "vi ses i morgon" },
      { ord: "s'il te plaît", def: "snälla (till en kompis)" },
      { ord: "merci", def: "tack" },
      { ord: "de rien", def: "ingen orsak" },
      { ord: "pardon", def: "förlåt" },
      { ord: "Comment ça va ?", def: "Hur mår du?" },
      { ord: "Ça va bien.", def: "Jag mår bra." },
      { ord: "Comment tu t'appelles ?", def: "Vad heter du?" },
      { ord: "je m'appelle", def: "jag heter" },
      { ord: "enchanté", def: "trevligt att träffas" },
      { ord: "Tu viens d'où ?", def: "Var kommer du ifrån?" },
      { ord: "je viens de Suède", def: "jag kommer från Sverige" },
      { ord: "oui", def: "ja" },
      { ord: "non", def: "nej" }
    ]
  },
  {
    id: "fr-famille", namn: "La famille", kurs: "Franska", sprak: "fr-FR",
    texter: ["Voici ma [famille]. Ma [mère] s'appelle Claire et mon [père] s'appelle Marc. J'ai un [frère] et une [sœur]. Ma [grand-mère] habite à Lyon. Nous avons aussi un [chien] et un [chat]. Ma [tante] a un petit [bébé]."],
    begrepp: [
      { ord: "la famille", def: "familjen" },
      { ord: "la mère", def: "mamman" },
      { ord: "le père", def: "pappan" },
      { ord: "les parents", def: "föräldrarna" },
      { ord: "le frère", def: "brodern" },
      { ord: "la sœur", def: "systern" },
      { ord: "le fils", def: "sonen" },
      { ord: "la fille", def: "dottern / flickan" },
      { ord: "le grand-père", def: "farfar / morfar" },
      { ord: "la grand-mère", def: "farmor / mormor" },
      { ord: "l'oncle", def: "farbror / morbror" },
      { ord: "la tante", def: "faster / moster" },
      { ord: "le cousin", def: "kusinen (pojke)" },
      { ord: "la cousine", def: "kusinen (flicka)" },
      { ord: "le mari", def: "maken" },
      { ord: "la femme", def: "kvinnan / frun" },
      { ord: "l'enfant", def: "barnet" },
      { ord: "le bébé", def: "bebisen" },
      { ord: "le chien", def: "hunden" },
      { ord: "le chat", def: "katten" }
    ]
  },
  {
    id: "fr-nourriture", namn: "La nourriture", kurs: "Franska", sprak: "fr-FR",
    texter: ["Au [petit-déjeuner], je mange du [pain] avec du [fromage] et je bois un verre de [lait]. Mon père préfère le [café]. À l'école, pour le [déjeuner], il y a souvent du [poulet] avec du [riz]. L'après-midi, je mange une [pomme]. Le dimanche, ma grand-mère fait un [gâteau]."],
    begrepp: [
      { ord: "le pain", def: "brödet" },
      { ord: "le fromage", def: "osten" },
      { ord: "le lait", def: "mjölken" },
      { ord: "l'eau", def: "vattnet" },
      { ord: "la pomme", def: "äpplet" },
      { ord: "la banane", def: "bananen" },
      { ord: "la viande", def: "köttet" },
      { ord: "le poulet", def: "kycklingen" },
      { ord: "le poisson", def: "fisken" },
      { ord: "les œufs", def: "äggen" },
      { ord: "le riz", def: "riset" },
      { ord: "les pâtes", def: "pastan" },
      { ord: "la soupe", def: "soppan" },
      { ord: "le gâteau", def: "kakan" },
      { ord: "le café", def: "kaffet" },
      { ord: "le thé", def: "teet" },
      { ord: "le jus", def: "juicen" },
      { ord: "le petit-déjeuner", def: "frukosten" },
      { ord: "le déjeuner", def: "lunchen" },
      { ord: "le dîner", def: "middagen" }
    ]
  },
  {
    id: "fr-couleurs-nombres", namn: "Couleurs et nombres", kurs: "Franska", sprak: "fr-FR",
    texter: ["J'ai [deux] chats : un chat [noir] et un chat [blanc]. Le ciel est [bleu] et le soleil est [jaune]. Dans ma classe, il y a [vingt] élèves. Mon frère a [douze] ans. Ma couleur préférée, c'est le [rouge]."],
    begrepp: [
      { ord: "rouge", def: "röd" },
      { ord: "bleu", def: "blå" },
      { ord: "vert", def: "grön" },
      { ord: "jaune", def: "gul" },
      { ord: "noir", def: "svart" },
      { ord: "blanc", def: "vit" },
      { ord: "marron", def: "brun" },
      { ord: "rose", def: "rosa" },
      { ord: "un", def: "ett" },
      { ord: "deux", def: "två" },
      { ord: "trois", def: "tre" },
      { ord: "quatre", def: "fyra" },
      { ord: "cinq", def: "fem" },
      { ord: "six", def: "sex" },
      { ord: "sept", def: "sju" },
      { ord: "huit", def: "åtta" },
      { ord: "neuf", def: "nio" },
      { ord: "dix", def: "tio" },
      { ord: "douze", def: "tolv" },
      { ord: "vingt", def: "tjugo" }
    ]
  },
  {
    id: "fr-verbes", namn: "Verbes courants", kurs: "Franska", sprak: "fr-FR",
    texter: ["Je m'appelle Hugo et j'habite à Paris. Le matin, je [vais] à l'école. J'aime [lire] et [écouter] de la musique. Après l'école, je [joue] au foot avec mes amis. Le soir, nous [mangeons] ensemble. Je [veux] [parler] espagnol, alors j'[étudie] beaucoup."],
    begrepp: [
      { ord: "être", def: "att vara" },
      { ord: "avoir", def: "att ha" },
      { ord: "aller", def: "att gå / åka" },
      { ord: "faire", def: "att göra" },
      { ord: "manger", def: "att äta" },
      { ord: "boire", def: "att dricka" },
      { ord: "parler", def: "att prata" },
      { ord: "habiter", def: "att bo" },
      { ord: "écrire", def: "att skriva" },
      { ord: "lire", def: "att läsa" },
      { ord: "écouter", def: "att lyssna" },
      { ord: "voir", def: "att se" },
      { ord: "vouloir", def: "att vilja" },
      { ord: "pouvoir", def: "att kunna" },
      { ord: "savoir", def: "att veta" },
      { ord: "dormir", def: "att sova" },
      { ord: "jouer", def: "att spela / leka" },
      { ord: "travailler", def: "att arbeta" },
      { ord: "étudier", def: "att studera" },
      { ord: "aimer", def: "att tycka om / älska" }
    ]
  },
  // ---------- AI-genererade banor (ai: true) ----------
  // Skapade av AI utifrån Skolverkets ämnesplaner. Spelen och lärarsidan märker dem med 🤖 AI-genererad.
  // Granska innehållet. Ta bort ai och (AI) i namnet när en lärare har gått igenom banan.
  {
    id: "ai-es-mi-dia", namn: "Mi día (AI)", kurs: "Spanska", sprak: "es-ES", ai: true,
    kalla: "Skolverkets ämnesplan i moderna språk, nybörjare nivå 1 (Gy25): vardagliga situationer",
    texter: [
      "# Un día normal\nMe [levanto] a las siete y me [ducho] rápido. Después [desayuno] pan con tomate. Voy al [instituto] en [autobús]. La primera [clase] empieza a las ocho y media. En el [recreo] hablo con mis amigos.",
      "# Por la tarde\nA las dos [almuerzo] en el comedor del instituto. Por la tarde hago los [deberes] y [a veces] juego al fútbol. [Ceno] con mi familia a las nueve. En España [siempre] cenamos bastante [tarde]. Me [acuesto] a las once."
    ],
    begrepp: [
      { ord: "levantarse", def: "att gå upp" },
      { ord: "ducharse", def: "att duscha" },
      { ord: "desayunar", def: "att äta frukost" },
      { ord: "el autobús", def: "bussen" },
      { ord: "el instituto", def: "gymnasiet" },
      { ord: "la clase", def: "lektionen" },
      { ord: "el recreo", def: "rasten" },
      { ord: "almorzar", def: "att äta lunch" },
      { ord: "los deberes", def: "läxorna" },
      { ord: "cenar", def: "att äta middag" },
      { ord: "acostarse", def: "att gå och lägga sig" },
      { ord: "temprano", def: "tidigt" },
      { ord: "tarde", def: "sent" },
      { ord: "siempre", def: "alltid" },
      { ord: "a veces", def: "ibland" }
    ]
  },
  {
    id: "ai-es-tiempo-libre", namn: "Tiempo libre y opiniones (AI)", kurs: "Spanska", sprak: "es-ES", ai: true,
    kalla: "Skolverkets ämnesplan i moderna språk, nybörjare nivå 1 (Gy25): intressen, åsikter och känslor",
    texter: [
      "# Mis intereses\nEn mi [tiempo libre] escucho mucha [música]. [Me encanta] el rock. También [me gusta] el [deporte]: los sábados voy a la piscina a [nadar]. [No me gusta] el fútbol porque es [aburrido] para mí.",
      "# ¿Qué hacemos?\n— ¿Vamos al cine esta noche?\n— No sé, estoy un poco [cansada]. [Prefiero] quedarme en casa y [ver series].\n— ¡Venga! La película es muy [divertida].\n— Vale, pero después vamos a [bailar]. ¡Así estoy [contenta]!"
    ],
    begrepp: [
      { ord: "el tiempo libre", def: "fritiden" },
      { ord: "me gusta", def: "jag tycker om" },
      { ord: "no me gusta", def: "jag tycker inte om" },
      { ord: "me encanta", def: "jag älskar" },
      { ord: "prefiero", def: "jag föredrar" },
      { ord: "la música", def: "musiken" },
      { ord: "el deporte", def: "sporten" },
      { ord: "nadar", def: "att simma" },
      { ord: "bailar", def: "att dansa" },
      { ord: "ver series", def: "att titta på serier" },
      { ord: "divertido", def: "rolig" },
      { ord: "aburrido", def: "tråkig" },
      { ord: "cansado", def: "trött" },
      { ord: "contento", def: "glad, nöjd" }
    ]
  },
  {
    id: "ai-fr-ma-journee", namn: "Ma journée (AI)", kurs: "Franska", sprak: "fr-FR", ai: true,
    kalla: "Skolverkets ämnesplan i moderna språk, nybörjare nivå 1 (Gy25): vardagliga situationer",
    texter: [
      "# Une journée normale\nJe me [lève] à sept heures et je me [douche]. Pour le [petit-déjeuner], je mange une tartine. Je vais au [lycée] en [bus]. Le premier [cours] commence à huit heures. Pendant la [récréation], je parle avec mes amis.",
      "# L'après-midi\nÀ midi, je mange à la [cantine]. L'après-midi, je fais mes [devoirs] et [parfois] je joue au foot. Le [dîner] est à sept heures et demie. Je me couche [toujours] à onze heures, pas trop [tard]."
    ],
    begrepp: [
      { ord: "se lever", def: "att gå upp" },
      { ord: "se doucher", def: "att duscha" },
      { ord: "le petit-déjeuner", def: "frukosten" },
      { ord: "le bus", def: "bussen" },
      { ord: "le lycée", def: "gymnasiet" },
      { ord: "le cours", def: "lektionen" },
      { ord: "la récréation", def: "rasten" },
      { ord: "la cantine", def: "skolmatsalen" },
      { ord: "les devoirs", def: "läxorna" },
      { ord: "le dîner", def: "middagen" },
      { ord: "se coucher", def: "att gå och lägga sig" },
      { ord: "tôt", def: "tidigt" },
      { ord: "tard", def: "sent" },
      { ord: "toujours", def: "alltid" },
      { ord: "parfois", def: "ibland" }
    ]
  },
  {
    id: "ai-fr-loisirs", namn: "Loisirs et opinions (AI)", kurs: "Franska", sprak: "fr-FR", ai: true,
    kalla: "Skolverkets ämnesplan i moderna språk, nybörjare nivå 1 (Gy25): intressen, åsikter och känslor",
    texter: [
      "# Mes loisirs\nPendant mes [loisirs], j'écoute beaucoup de [musique]. [J'adore] le rock. [J'aime] aussi le [sport] : le samedi, je vais à la piscine pour [nager]. [Je n'aime pas] le foot parce que c'est [ennuyeux] pour moi.",
      "# On fait quoi ?\n— On va au cinéma ce soir ?\n— Je ne sais pas, je suis un peu [fatiguée]. [Je préfère] rester à la maison et [regarder des séries].\n— Allez ! Le film est très [amusant].\n— D'accord, mais après, on va [danser]. Comme ça, je suis [contente] !"
    ],
    begrepp: [
      { ord: "les loisirs", def: "fritidsintressena" },
      { ord: "j'aime", def: "jag tycker om" },
      { ord: "je n'aime pas", def: "jag tycker inte om" },
      { ord: "j'adore", def: "jag älskar" },
      { ord: "je préfère", def: "jag föredrar" },
      { ord: "la musique", def: "musiken" },
      { ord: "le sport", def: "sporten" },
      { ord: "nager", def: "att simma" },
      { ord: "danser", def: "att dansa" },
      { ord: "regarder des séries", def: "att titta på serier" },
      { ord: "amusant", def: "rolig" },
      { ord: "ennuyeux", def: "tråkig" },
      { ord: "fatigué", def: "trött" },
      { ord: "content", def: "glad, nöjd" }
    ]
  },
  {
    id: "ai-de-mein-tag", namn: "Mein Tag (AI)", kurs: "Tyska", sprak: "de-DE", ai: true,
    kalla: "Skolverkets ämnesplan i moderna språk, nybörjare nivå 1 (Gy25): vardagliga situationer",
    texter: [
      "# Ein normaler Tag\nIch [stehe] um sieben Uhr auf und [dusche] schnell. Zum [Frühstück] esse ich ein Brötchen. Ich fahre mit dem [Bus] zur [Schule]. Die erste [Stunde] beginnt um acht Uhr. In der [Pause] rede ich mit meinen Freunden.",
      "# Am Nachmittag\nUm zwölf esse ich in der [Mensa]. Am Nachmittag mache ich meine [Hausaufgaben] und [manchmal] spiele ich Fußball. Das [Abendessen] gibt es um halb sieben. Ich gehe [immer] um elf Uhr ins Bett, nicht zu [spät]."
    ],
    begrepp: [
      { ord: "aufstehen", def: "att gå upp" },
      { ord: "duschen", def: "att duscha" },
      { ord: "das Frühstück", def: "frukosten" },
      { ord: "der Bus", def: "bussen" },
      { ord: "die Schule", def: "skolan" },
      { ord: "die Stunde", def: "lektionen" },
      { ord: "die Pause", def: "rasten" },
      { ord: "die Mensa", def: "skolmatsalen" },
      { ord: "die Hausaufgaben", def: "läxorna" },
      { ord: "das Abendessen", def: "middagen" },
      { ord: "ins Bett gehen", def: "att gå och lägga sig" },
      { ord: "früh", def: "tidigt" },
      { ord: "spät", def: "sent" },
      { ord: "immer", def: "alltid" },
      { ord: "manchmal", def: "ibland" }
    ]
  },
  {
    id: "ai-de-freizeit", namn: "Freizeit und Meinungen (AI)", kurs: "Tyska", sprak: "de-DE", ai: true,
    kalla: "Skolverkets ämnesplan i moderna språk, nybörjare nivå 1 (Gy25): intressen, åsikter och känslor",
    texter: [
      "# Meine Hobbys\nIn meiner [Freizeit] höre ich viel [Musik]. Rock finde ich [toll]. Ich mache auch [gern] [Sport]: Am Samstag gehe ich ins Schwimmbad und [schwimme]. Fußball mag ich nicht, das ist für mich [langweilig].",
      "# Was machen wir?\n— Gehen wir heute Abend ins Kino?\n— Ich weiß nicht, ich bin ein bisschen [müde]. Ich möchte [am liebsten] zu Hause bleiben und [Serien schauen].\n— Ach komm! Der Film ist echt [lustig].\n— Na gut, aber danach gehen wir [tanzen]. Dann bin ich [froh]!"
    ],
    begrepp: [
      { ord: "die Freizeit", def: "fritiden" },
      { ord: "gern", def: "gärna" },
      { ord: "am liebsten", def: "helst" },
      { ord: "ich finde", def: "jag tycker" },
      { ord: "die Musik", def: "musiken" },
      { ord: "der Sport", def: "sporten" },
      { ord: "schwimmen", def: "att simma" },
      { ord: "tanzen", def: "att dansa" },
      { ord: "Serien schauen", def: "att titta på serier" },
      { ord: "toll", def: "toppen" },
      { ord: "lustig", def: "rolig" },
      { ord: "langweilig", def: "tråkig" },
      { ord: "müde", def: "trött" },
      { ord: "froh", def: "glad" }
    ]
  },
  {
    id: "ai-en-work-future", namn: "Work and the future (AI)", kurs: "Engelska", sprak: "en-GB", ai: true,
    kalla: "Skolverkets ämnesplan i engelska, nivå 1 (Gy25): samhälls- och arbetsliv",
    texter: [
      "# My internship\nLast spring I did an [internship] at a preschool. It was my first real [workplace], and I had to [commute] for forty minutes every morning. My supervisor let me [be in charge of] the reading hour on Fridays. The [workload] was sometimes heavy, but it helped me choose my future [career].",
      "# Will robots take our jobs?\nMany people worry that [automation] will [replace] human workers. However, most experts believe that jobs will change rather than disappear, so we all need to [adapt]. Since the pandemic, [remote work] has become common, and many employees value a good [work-life balance]. Others prefer [part-time] jobs so that they can study at the same time."
    ],
    begrepp: [
      { ord: "career", def: "yrkesbana, karriär" },
      { ord: "workplace", def: "arbetsplats" },
      { ord: "internship", def: "praktik" },
      { ord: "to commute", def: "att pendla" },
      { ord: "full-time", def: "heltid" },
      { ord: "part-time", def: "deltid" },
      { ord: "qualifications", def: "meriter, behörighet" },
      { ord: "to be in charge of", def: "att ansvara för" },
      { ord: "workload", def: "arbetsbörda" },
      { ord: "remote work", def: "distansarbete" },
      { ord: "work-life balance", def: "balans mellan arbete och fritid" },
      { ord: "automation", def: "automatisering" },
      { ord: "to replace", def: "att ersätta" },
      { ord: "to adapt", def: "att anpassa sig" }
    ]
  },
  {
    id: "ai-en-news-media", namn: "News and media (AI)", kurs: "Engelska", sprak: "en-GB", ai: true,
    kalla: "Skolverkets ämnesplan i engelska, nivå 1 (Gy25): aktuella frågor och källkritik",
    texter: [
      "# Can you trust what you read?\nA shocking [headline] can make us click without thinking. Before you share a story on [social media], ask yourself where it comes from. Is the [source] [reliable], or could it be [biased]? A good habit is to [fact-check] the story on another news site. That way you avoid helping to [spread] fake news.",
      "# Who decides what you see?\nOn most apps, an [algorithm] decides which posts you see first. It learns from what you like, so you often meet the same [opinion] again and again. An [influencer] can reach a huge [audience] in seconds, while a [journalist] has to check facts and look for [evidence] before publishing."
    ],
    begrepp: [
      { ord: "headline", def: "rubrik" },
      { ord: "source", def: "källa" },
      { ord: "reliable", def: "pålitlig" },
      { ord: "biased", def: "partisk" },
      { ord: "fake news", def: "falska nyheter" },
      { ord: "to fact-check", def: "att faktagranska" },
      { ord: "social media", def: "sociala medier" },
      { ord: "algorithm", def: "algoritm" },
      { ord: "influencer", def: "influencer" },
      { ord: "to spread", def: "att sprida" },
      { ord: "opinion", def: "åsikt" },
      { ord: "evidence", def: "belägg, bevis" },
      { ord: "journalist", def: "journalist" },
      { ord: "audience", def: "publik, mottagare" }
    ]
  }
];
