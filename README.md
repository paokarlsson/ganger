# Ganger

En liten Angular-app för att öva multiplikationstabellen. På startskärmen väljer
man ett av tre spel, och där syns också hur många av tabellens 55 tal som redan
besvaras så snabbt att de räknas som automatiserade – så snart det finns någon
övning att räkna på.

- **Para ihop** – para ihop varje fråga i vänsterspalten med sitt svar i den
  högra. Omgångarna dras ur den gemensamma talkatalogen, och varje par som löses
  skrivs till en observationslogg; se nedan.
- **Svep** – ett påstående som `7 × 8 = 54` visas på ett kort. Svep (eller dra
  med musen, eller tryck på piltangenterna) åt höger om det stämmer och åt
  vänster om det inte gör det. Välj en omgång på 10 till 40 kort, eller ∞ för
  att fortsätta tills du trycker på **Klar**. Varje omgång börjar med fem kort
  ur ankarbandet (×1, ×10) som mäter hur snabbt just den här spelaren sveper;
  allt därefter bedöms mot den takten, så att nivån betyder samma sak för en
  snabb spelare som för en långsam. Takten måste mätas på ankarbandet och ingen
  annanstans: tar man medianen av alla kort i stället stiger tröskeln med nivån
  och börjar jaga sin egen svans. Nivån avgör vilka tal du får, och elden visar
  hur det går just nu – den växer med raden av snabba rätta svar och slocknar
  vid en miss, för det är vad det betyder att vara het. Det finns också en
  värmekarta, som nås från menyn när det finns något att visa. Den fyller halva
  ett rutnät på 10 × 10, eftersom 7 × 8 och 8 × 7 är ett och samma tal här och
  sveparna bara sparas under den ena av de två ordningarna, och den räknar till
  55 i stället för 100 av samma skäl. Färgerna mäts mot sveptakten, aldrig mot
  *Mästaren*s kalibrering – de två tiderna går inte att jämföra. Påståendena
  genereras när appen körs, av `swipe-difficulty.ts`; den kurerade samling de
  bygger på ligger bredvid den filen som
  [`ranked-questions.reference.json`](src/app/swipe-view/ranked-questions.reference.json).
  Bara testerna importerar den, inte appen, så den följer inte med i bygget.
- **Mästaren** – skriv svaret mot klockan. Välj en nivå (en tabell i taget, alla
  blandade, eller *Auto*, som följer hur omgången går) och en omgångslängd. En
  kort kalibrering mäter hur snabbt spelaren svarar på de lättaste frågorna;
  allt därefter bedöms mot den tiden. Ett fel svar kostar fyra sekunder.
  Värmekartan visar medeltiden per tal i tabellen, och hur många av de 55 talen
  som besvaras så snabbt att de räknas som automatiserade.

Svepspelet flyttades hit från det separata repot `ganger-swipe`, som inte längre
utvecklas. *Mästaren* portades från en fristående HTML-prototyp.

Alla fyra ytor delar en och samma stilmall, som ligger i `src/styles/`:
`_tokens.scss` innehåller paletterna, typsnitten, hörnradierna och avstånden som
CSS-variabler, `_base.scss` nollställningen och `_ui.scss` en liten uppsättning
globala `ui-`-klasser – kort, rubrik, knapp, växel, prick, modal och
värmekartans rutnät – som komponenterna använder i stället för att styla samma
kontroll en gång per spel. En komponents egen stilmall behåller bara det som är
spelets eget: svepkortet, parningsbrädet och varje värmekartsskärms egen layout
runt det delade rutnätet. Prefixet `ui-` i en mall är signalen att utseendet
kommer från den delade stilmallen. Den mörka paletten var från början
*Mästaren*s, och ytan på *Svep*s kort har en egen token, med avsikt ljusare än
palettens framhävning – kortet är ett föremål på ett bord, inte en rubrik, och
behåller därför sin färg i båda lägena.

`_tokens.scss` innehåller två paletter, en mörk och en ljus, som SCSS-mixins.
Båda är *Sockervadd*: en plommonfärgad botten, hallon för det som lyfter, och en
grön som dragits mot mint så att den hör ihop med hallonet i stället för att
bara stå bredvid det. Så länge inget val görs i appen bestämmer systemet, genom
`prefers-color-scheme`; `data-mode="light"` eller `"dark"` på `<html>` väger
tyngre, och ingenting i appen skriver det attributet i dag – det är skarven en
växel i appen skulle använda.

Färgerna skrivs i `oklch()` i stället för hex, och det är inte kosmetiskt. Det
första talet, L, är den ljushet ögat faktiskt ser, och det betyder samma sak för
varje kulör – så att lägga accenterna på samma L är det som får dem att väga
lika mycket på skärmen. Skrivna i hex gjorde de inte det: det gamla guldet
`#ffd700` låg på L 0,89 och det gamla röda `#ea6253` på L 0,67, så guldet
skrek över allt annat vad det än försökte säga. Stegen är hela regeln, och den
som avviker från den behöver ett skäl:

- **Bottnar** på L 0,15 / 0,21 / 0,25 / 0,31 i mörkt läge, med kroma nära noll
  och samma kulör hela vägen. En botten ska bära färg, inte vara färg. De gamla
  bottnarna drev 15° i kulör mellan golvet och korten och nästan fördubblade
  kroman på vägen upp, och det var därför marinblått lästes som en egen färg.
- **Accenter** på L 0,84 för den som lyfter, 0,80 för grönt och orange och 0,72
  för rött, som inte kan bli ljusare utan att bli rosa. I ljust läge ligger alla
  på L 0,505 – det ljusaste de kan vara och ändå klara 4,5:1 mot `--bg-floor`.
- **Knappens steg**: grönt 0,80 i vila, `--green-deep` 0,72 nedtryckt och
  `--green-shadow` 0,60 för kanten under. Ett jämnt steg i L per tillstånd, så
  att de tre läses som en färg på tre djup; i hex var stegen ojämna.
- **Det enda undantaget** är accenten som lyfter. Alla kulörer kan inte vara
  både så ljusa och så färgstarka – sRGB tar slut – så ljusheten sänks tills
  kroman kommer upp, men aldrig under 0,72. Hallonet ligger på 0,82, där dess
  kroma når 0,137.

Den primära knappen är det enda stället där appen fortfarande vill kännas
fysisk, och det är värt att behålla i ett spel för barn – det som var daterat
var hur den gjorde det. Den lodräta glansgradienten är borta; ett ljus ovanifrån
är ett arv från knappar som ville se ut som glas. Kvar är en platt fyllning, en
kant under som är knappens tjocklek och en mjuk skugga under kanten som är luften
ner till kortet – med bara kanten blev den en pappersfigur i stället för ett
föremål. Hovring beräknas i stället för att lagras: ett steg i ljushet bort från
bottnen, uppåt mot en mörk och nedåt mot en ljus, skrivet med `oklch(from …)` så
att bara ljusheten rör sig. Att blanda mot `--tone` hade dragit med sig kulören
och gjort det gröna turkost.

Ljust läge är inte mörkt läge spegelvänt. Dess botten är varm (kulör 340) i
stället för blågrå: papper som drar åt rosa läses som papper, medan det gamla
`#f7f8fc` lästes som en inaktiverad kontroll. Bläcket stannar på den mörka
palettens kulör, och det är paret varm botten och svalare bläck som bär läget.

Tre tokens är det som låter en uppsättning regler fungera i båda lägena:

- `--tone` är *motsatsen till bottnen* – nästan vitt mot den mörka paletten,
  bläck mot den ljusa. Kanter, svaga fyllningar och mönstret på startskärmen
  blandas fram ur den med `color-mix()`, så att en yta som lyfte från en mörk
  botten också lyfter från en ljus. `--line-strong-alpha` hör ihop med den och
  är högre i ljust läge: bläck mot ett vitt kort klarar inte 3:1 förrän vid 58 %,
  medan den ljusa tonen mot en mörk botten är där redan vid 45 %.
- `--on-highlight` och `--on-green` är texten på de två färger som används som
  fyllning – den aktiva växeln och den primära knappen. De brukade läsa
  `--bg-floor`, vilket bara håller så länge golvet är mörkt.
- `--card-ink` är texten på *Svep*s kort, som är ljust i båda lägena och därför
  inte kan ärva appens textfärg. Värmekartans rutor lånar den av samma skäl.

Färger som en token behöver men som ingen palett ska behöva ange två gånger –
de gröna och röda tonerna, framhävningens ton och kant – härleds ur accenten med
`color-mix()` i `:root`. Ingenting utanför `_tokens.scss` skriver en egen färg:
modalens skrim, eldens sken i *Svep* och de otestade rutorna i värmekartan
gjorde det förut, och alla tre gick sönder i det ena eller andra läget – en ruta
med 10 % vitt syns inte på ett vitt kort.

Flera tokenvärden bestäms av WCAG 2.2 AA snarare än av smak, så att ändra dem
är inte gratis: `--accent-red` stannar på L 0,72 eftersom den under det hamnar
under 4,5:1 mot `--bg-card-raised`, den ljusaste bottnen; `--line-strong` är så
stark som den är eftersom en kontrolls kant behöver 3:1 mot *båda* grannarna,
ytan utanför och kontrollens egen fyllning; och den primära knappen har mörk
text i den mörka paletten eftersom vitt på den `--accent-green` ger 2:1 – vilket
är just därför färgen under texten är en egen token, `--on-green`, som blir ljus
där den ljusa palettens gröna är mörk nog att bära den. Den svagaste av knappens
sex kombinationer, tre tillstånd i två paletter, ger 5,1:1. Text på en röd eller
grön ton är ljus, aldrig röd eller grön – en färg mot sin egen ton når inte
4,5:1.

Värmekartan färgar en tid på en enda skala, och den skalan sveper över kulören i
OKLCH vid en fast ljushet. Förut svepte den i HSL vid en fast *HSL*-ljushet på
45 %, vilket inte alls är samma sak: 45 % betyder inte samma ljusstyrka för ögat
vid gult som vid rött, så den bärnstensgula änden bländade, den röda änden blev
mörk och den vita siffran i rutan låg på 2,2:1 mot bärnstenen där den behöver
4,5:1. Med en och samma OKLCH-ljushet väger skalan lika mycket i varje steg, och
rutorna bär `--card-ink` med 6,7:1 eller bättre längs hela skalan. Grönt är inte
en punkt på skalan utan en dom – snabbt nog – och står därför för sig självt,
både i funktionen och i teckenförklaringen. En ruta utan mätning är ingetdera:
den tar bottnens egen fyllning och ett dämpat streck.

Där färg bär betydelse står den aldrig ensam: *Para ihop* markerar brickor med
✓ och ✗, *Svep* stämplar kortet RÄTT eller FEL och skriver ut namnet på eldens
nivå bredvid, och *Mästaren*s prickrader har en `aria-label` som säger samma sak
i ord. Elden i *Svep* växer inuti en ruta som är lika stor på varje nivå, så att
ett kort aldrig knuffas undan under tummen mitt i ett svep.

Alla tre spelen sparar det de vet om spelaren i `localStorage`, så det finns i
den webbläsare där övningen gjordes. Det är ett enda dokument under en enda
nyckel, `ganger-progress`, och `src/app/services/progress-store.ts` är den enda
filen som vet det. Allt annat ber repositoryt om ett dokument och får ett
tillbaka; att byta `localStorage` mot en databas senare är en ny implementation
av `ProgressRepository` och inget annat. Gränssnittet är asynkront fast
`localStorage` inte är det – ett löfte kan uppfyllas synkront, men en synkron
signatur kan inte göras asynkron i efterhand utan att varje anropare skrivs om.
Dokumentet läses en gång vid start, innan den första vyn ritas
(`provideAppInitializer` i `app.config.ts`), och allt därefter läser den
inlästa kopian i minnet, eftersom mallarna läser den vid varje
ändringsdetektering och inte kan vänta på ett löfte.

Dokumentet har en `schemaVersion` så att nästa formändring har något att hänga
sin migrering på. Version 1 – fem separata nycklar, `mult-heatmap`,
`mult-calibration`, `swipe-level`, `swipe-baseline` och `swipe-best-streak` –
läses en gång, konverteras och raderas; eftersom den saknar eget versionsnummer
känns den i stället igen på formen på nycklarna.

Nycklarna i dokumentet är maskinläsbara och stabila: `mul:7x8`, alltid med den
mindre faktorn först. Namnrymden lämnar plats för `add:7+8` och `div:56/7` utan
att dokumentet behöver göras om, och den kanoniska ordningen är det som gör
7 × 8 och 8 × 7 till *ett* tal i stället för två rader som måste slås ihop vid
varje läsning. Det är därför antalet bemästrade tal räknas av 55 och inte 100:
det är det tal *Svep* redan räknade till, och att räkna båda ordningarna vore att
räkna samma kunskap två gånger.

Det är också därför det nu finns en värmekarta i stället för två.
`src/app/heatmap/` ritar de 55 talen som en triangel – raden är den mindre
faktorn, kolumnen den större – så att varje tal syns exakt en gång, och kanalen
är en växel på kartan i stället för en andra karta. Färgen mäts alltid mot *den
kanalens egen* tröskel: ett svep är igenkänning och går systematiskt fortare än
ett skrivet svar, så en gemensam skala hade fått halva tabellen att se bemästrad
ut på fel grunder. Att ett tal är grönt under **Svept** och rött under
**Skrivet** är inget fel i kartan; det är skillnaden mellan att känna igen ett
svar och att kunna plocka fram det, och det är just den rörelsen hela designen
handlar om.

Bredvid den, under `ganger-observations`, ligger en ringbuffert med råa
händelser från *Para ihop* – vad som parades ihop, hur lång tid det tog och hur
många par som fortfarande låg kvar på brädet. Ingenting i spelet läser den, och
ingenting väljs utifrån den. Den är mätning, inte pedagogik, och den finns för
att besvara en fråga som inte går att besvara utan data: *säger tiderna i Para
ihop något om samma tal i Svep?* Gör de inte det är premissen att parning är
diagnostisk fel, och det är billigare att få veta det nu än när en motor redan
har byggts ovanpå måttet.

Den registrerar tre nollpunkter per par, inte en, eftersom det inte finns något
självklart svar på när en fråga *börjar* i ett spel där fem par ligger på bordet
samtidigt: sedan omgången delades ut, sedan det förra paret löstes och sedan det
första klicket i det här utbytet. Vilken av dem som säger något om spelaren är
en empirisk fråga, och att spara alla tre är billigare än att gissa fel. Den
registrerar också hur många par som fortfarande låg kvar, vilket är måttet på
hur mycket uteslutning som fanns att tillgå – med ett par kvar är svaret
gratis – så att en senare tröskel kan sättas på det talet i stället för på
känsla. En felparning registreras också, med *båda* talen och svaret som valdes,
eftersom att para 7 × 8 med 54 är samma slags information som distraktorerna
byggs av. Att ändra sig är inte en felparning: en felparning ligger kvar på
brädet tills nästa bricka väljs, och att välja en annan *fråga* suddar ut den i
stället för att para ihop den med svaret som blev över. Utan det skrev ett enda
felaktigt tryck tre felparningar och stämplade tre tal som *inte på första
försöket*, varav två aldrig hade parats fel med avsikt – brus som bara går åt
ena hållet, i just det mått loggen finns till för att ta.

Att läsa tillbaka den är vad knappen **Exportera data** på *Mästaren*s
värmekartsskärm är till för. Loggen ligger i `localStorage` på den enhet där
övningen gjordes, och den enheten är en surfplatta utan utvecklarverktyg – utan
en väg ut är loggen data som ingen kan läsa. Knappen lägger båda nycklarna i
urklippet, eller laddar ner dem som en fil där urklippet nekas; båda behövs,
eftersom korrelationen ovan jämför mot sveptider, som ligger i
framstegsdokumentet. Lägg resultatet i `tools/observations.json` och kör
`npm run report`: `observation-analysis.report.spec.ts` analyserar loggen med
`observation-analysis.ts` och skriver en rapport till
`tools/observations-report.txt`. Det är ett separat skript och inte en del av
`npm test`, så att CI kör tester och inte en rapportgenerator. Ingen av filerna
checkas in – ett barns svarstider hör inte hemma i ett publikt repo – och
ingenting i appen importerar analysen, så den hamnar aldrig i bundlen.

Bufferten rymmer 2000 händelser, och det talet är räknat baklänges från
rapporten snarare än valt för att det kändes rymligt. En omgång är fem par, och
bara de par som löses med minst tre kvar på brädet räknas som belägg – tre av
fem. Att få vart och ett av de 55 talen till ungefär fem sådana par kräver
omkring 460 lösta par, ett nittiotal omgångar, säg 600 händelser; slumpvalet är
ojämnt, så *de flesta* tal når dit bara om taket sätts klart över snittet. Det
tidigare taket på 200 rymde inte en fjärdedel av en enda mätning, vilket gjorde
det, och inte den handdrivna exporten, till den begränsande faktorn för steg 4.
Om skrivningen någon gång nekas – en full kvot är tänkbar vid den här storleken –
halverar loggen det den sparar och behåller de nyaste händelserna, i stället för
att i tysthet inte spara något alls.

*Para ihop* väljer fortfarande sina tal slumpvis, fast katalogen vet vilka som
är svåra. Det är avsiktligt: att kalibrera mot loggen kräver ett opartiskt urval
ur hela tabellen, och i samma stund som spelet börjar välja tal utifrån vad det
redan tror blir loggen ett eko av den tron i stället för en mätning av spelaren.

Allt rensas med knappen **Nollställ** på värmekartsskärmen och med *Ny spelare*
på startskärmen.

## Struktur

| Sökväg | Vad det är |
| --- | --- |
| `src/styles.scss` | Ingångspunkten; drar in de tre delarna nedan |
| `src/styles/_tokens.scss` | Färger, typsnitt, hörnradier och avstånd som CSS-variabler |
| `src/styles/_base.scss` | Nollställningen, den gemensamma spelytan och den enda regeln för minskad rörelse |
| `src/styles/_ui.scss` | De delade `ui-`-klasserna som de fyra ytorna bygger på |
| `src/app/app.component.*` | Skalet: startmenyn och valet av spel |
| `src/app/match-view/` | Spelet *Para ihop* |
| `src/app/swipe-view/` | Spelet *Svep* |
| `src/app/master-view/` | Spelet *Mästaren*, med nivåerna och omgångsbygget i `levels.ts` |
| `src/app/master-view/round-result.ts` | Resultatskärmen som en transformation: svar in, det som ska visas ut |
| `src/app/services/progress-store.ts` | Det sparade dokumentet, dess schemaversion och dess migreringar |
| `src/app/services/local-store.ts` | Den enda filen som rör `localStorage` direkt |
| `src/app/services/debounced-writer.ts` | Fördröjda skrivningar, som töms när fliken försvinner |
| `src/app/services/observation-log.ts` | Råa träningshändelser; skrivs, men läses ännu inte |
| `src/app/shared/` | `shuffle`, `clamp`, `median` och `mean`, som delas av allt ovan |
| `src/app/testing/` | Hjälpmedel enbart för testerna; importeras aldrig av appen |
| `src/app/training/training-engine.ts` | Vad spelet tror om spelaren, och vad det gör med det |
| `src/app/training/auto-difficulty.ts` | Hur *Mästaren*s autoläge rör sig mellan svårighetsgrupper |
| `src/app/heatmap/` | Den enda värmekartan, delad av båda spelen |
| `src/app/calibration/` | Hastighetskalibreringen: fem lätta tal, tidtagna. Säger till när den är klar |
| `src/app/training/observation-analysis.ts` | Läser observationsloggen; inte en del av appen |
| `src/app/services/progress-export.ts` | Får ut loggen och framstegen från enheten |
| `src/app/services/time-color.ts` | Skalan från grönt till rött som värmekartan och *Mästaren*s resultatskärm färgar en tid med |
| `docs/plan.md` | Vad som är bestämt, vad som är öppet och vilka konstanter som är gissningar |
| `src/icons/`, `src/favicon.ico` | Ikonen – ett *Svep*-kort med ett gångertecken – som SVG och de PNG- och ICO-filer som renderats från den |
| `src/manifest.webmanifest`, `src/sw.js` | Det som gör appen installerbar, och service workern som låter den starta utan nät |

Projektet skapades med [Angular CLI](https://github.com/angular/angular-cli) och
kör Angular 22. För att bygga det krävs Node 22.22.3 eller senare (24 LTS är vad
CI och [compose.yml](compose.yml) använder).

## Tre lager

Appen är uppdelad så att undervisningen inte sprids ut över händelsehanterare:

| Lager | Vad det bestämmer |
| --- | --- |
| De fyra vykomponenterna | Vad som syns på skärmen |
| `TrainingEngine` | Vad spelaren kan, och vad som borde komma härnäst |
| `ProgressRepository` | Var byten ligger |

En vy ställer en fråga till motorn – *hur mycket behöver det här talet övas*,
*vilken nivå ska den här omgången börja på*, *var det där svepet snabbt för den
här spelaren* – och läser aldrig själv av en tröskel eller en sparad tid för att
räkna ut svaret. Där en komponent förut höll svaret håller den nu bara
tillståndet för den omgång som pågår.

Motorn äger i sin tur ingen av de rena reglerna. De ligger kvar i egna moduler,
där de kan testas utan en spelare: `facts/fact-selector.ts` väljer ett tal,
`swipe-view/swipe-difficulty.ts` flyttar *Svep*s nivå och
`training/auto-difficulty.ts` flyttar *Mästaren*s svårighetsgrupp. Var och en
är en funktion från gammalt tillstånd plus en händelse till nytt tillstånd,
vilket är den form hela modellen är tänkt att ha:

    gammalt tillstånd + ny händelse = nytt tillstånd

Vart allt detta är på väg – de återstående stegen, frågorna som fortfarande är
öppna och konstanterna som sattes på känsla i stället för att mätas – står i
[`docs/plan.md`](docs/plan.md), tillsammans med resonemanget bakom vart och ett.
Konstanterna som listas där är märkta `ANTAGANDE:` där de definieras, så att
koden pekar tillbaka på planen.

`auto-difficulty.ts` är den nyaste av dem och bröts ut ur
`master-view.component.ts`, där samma regel bodde som tre muterbara fält och två
nästlade `if`-stegar. En detalj är värd att ha i minnet om den någon gång skrivs
om: högst upp på stegen fortsätter sviten att räknas trots att svårigheten inte
kan stiga längre, eftersom samma räknare är det som hejaropet i översta raden
visar – att nollställa den vid ett steg som inte gick att ta skulle släcka
hejaropet mitt i en svit.

## Utvecklingsserver

Kör `ng serve` för att starta en utvecklingsserver och gå till
`http://localhost:4200/`. Appen laddas om automatiskt när du ändrar någon av
källfilerna.

## Bygga

Kör `ng build` för att bygga projektet. Det byggda hamnar i `dist/browser/`.

## Driftsättning

Två mål delar samma bygge:

- **GitHub Pages** – `.github/workflows/pages.yml` bygger varje push till `main`
  med `--base-href /ganger/` och publicerar `dist/browser`. Ingenting checkas in
  i repot; källan för Pages måste vara satt till *GitHub Actions* under
  Settings → Pages.
- **Docker** – för datorer utan node installerat kör `docker compose up`
  utvecklingsservern (`ng serve`) i en `node`-container och gör den nåbar på
  [http://localhost:4200](http://localhost:4200). Containern kör som din
  användare på värden (se fältet `user` i [compose.yml](compose.yml)), så att
  `node_modules` och `.angular/cache`, som båda är bind-monterade, ägs av dig i
  stället för av root. `npm install` går snabbt och gör ingenting när
  beroendena redan är installerade.

## Installera som app

Appen kan installeras från webbläsaren (*Lägg till på hemskärmen* på en
surfplatta). `src/manifest.webmanifest` namnger den och pekar ut ikonerna, och
`src/sw.js` är en handskriven service worker som registreras från `main.ts`,
bara i produktionsbyggen: nätverk först och cache som reserv, så att appen alltid
är färsk när nätet finns och ändå startar utan nät. Allt i manifestet och i
service workern är relativt, och det är det som låter samma bygge köras under
`/ganger/` på Pages. Höj cachenamnet i `sw.js` (`CACHE`) när listan över filer
som cachas i förväg ändras, så att gamla cachar kastas.

## Köra enhetstester

Kör `ng test` för att köra enhetstesterna med [Vitest](https://vitest.dev), som
kör dem i jsdom.

## Mer hjälp

För mer hjälp med Angular CLI, använd `ng help` eller läs sidan
[Angular CLI Overview and Command Reference](https://angular.io/cli).
