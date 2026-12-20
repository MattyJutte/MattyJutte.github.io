# Privacy, toegankelijkheid en juridische aandachtspunten

Controle: 20 december 2026. Scope: de code en statische build van dit portfolio,
plus een openbaar bezoek aan `https://www.mattyjutte.nl/`. Nederland/EU is het
uitgangspunt. TypeFlow en andere gelinkte websites zijn geen onderdeel van deze
controle. Dit is een praktische beoordeling, geen volledige juridische audit of
WCAG-conformiteitsverklaring.

## Bevestigd door de eigenaar

- Persoonlijk portfolio, zonder verkoop, betaalde diensten of inschrijfformulieren.
- Portretfoto en TypeFlow-afbeelding zijn eigen werk of worden met toestemming gebruikt.
- Afgehandelde contactmails over dit portfolio worden uiterlijk een jaar na afronding verwijderd. Dit doet de eigenaar zelf in de mailbox; de website automatiseert dat niet.
- Oude cv-versie en downloadmetadata mochten uit de openbare map worden verwijderd. De huidige `public/cv.pdf` blijft beschikbaar.

## De twintig punten

| #   | Punt                          | Beoordeling en actie                                                                                                                                                                                                                                                               |
| --- | ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Privacybeleid                 | NL/EN-pagina `/privacy/` toegevoegd: beheerder/contact, gegevens, doelen, grondslagen, hosting/mailproviders, bewaartermijn contactmails, browseropslag, rechten en klachten. Hostinginstellingen en contractuele afspraken blijven een apart controlepunt hieronder.              |
| 2   | Algemene voorwaarden          | Niet toegevoegd: geen verkoop of dienstverlening via deze site. Algemene voorwaarden zijn niet voor iedere zakelijke site verplicht.                                                                                                                                               |
| 3   | Cookiebeleid                  | Opgenomen in dezelfde pagina. Verschil tussen cookies en de drie lokale opslagsleutels, hun functies, duur en wissen uitgelegd.                                                                                                                                                    |
| 4   | Toestemming cookies           | Geen banner toegevoegd. Geen trackingcookies of externe trackers aangetroffen in de code/onderzochte flows; opslag betreft gekozen functies. Herbeoordelen bij nieuwe analytics, advertenties of embeds.                                                                           |
| 5   | Terugbetalingsbeleid          | Niet van toepassing: geen betalingen, bestellingen of abonnementen.                                                                                                                                                                                                                |
| 6   | Toestemming formulieren       | Geen contact- of inschrijfformulier. `mailto:` opent de eigen mailapp. Geen overbodig verplicht toestemmingsvakje toegevoegd. Contactafhandeling is beschreven op basis van gerechtvaardigd belang.                                                                                |
| 7   | Alleen noodzakelijke gegevens | Geen account, formulierbackend of bezoekers-ID. Contacttekst vraagt alleen noodzakelijke informatie. Oude cv en downloadmetadata verwijderd. Wissen van alleen portfolio-opslag toegevoegd; andere browsergegevens blijven behouden.                                               |
| 8   | Analytics/tracking            | Geen analytics-SDK, trackingpixel of externe analytics-aanroep in de bekeken code/flows. Live homepage gaf uitsluitend verzoeken naar het eigen domein, nul cookies en geen localStorage vóór interactie. Hostinglogs zijn niet inzichtelijk.                                      |
| 9   | Ingesloten derden             | Geen iframes, video-, kaart- of socialmediawidgets. Fonts en afbeeldingen zijn lokaal. Externe links blijven gewone links. Metadata op `no-referrer` gezet om de verwijzende pagina niet mee te sturen.                                                                            |
| 10  | Toegankelijkheid              | Browsercontroles op semantiek, labels, focus, talen, mobiel, dialogen en interactieve onderdelen. Pauze-/rustopties behouden. Privacytekst ook zonder JavaScript leesbaar. Geen claim van volledige WCAG-conformiteit.                                                             |
| 11  | Alt-teksten                   | Beide inhoudelijke afbeeldingen hebben beschrijvende NL/EN-altteksten. Decoratieve iconen/canvas zijn verborgen voor hulpsoftware; minigolf heeft een toegankelijke beschrijving. Bestaande passende teksten behouden.                                                             |
| 12  | Kleurcontrast                 | 20 basistekst-/achtergrondparen per thema voldoen aan minimaal 4,5:1; primaire knoppen apart gecontroleerd. Nieuwe privacy-pagina heeft geen automatische contrastbevindingen. Achtergrondverlopen op de homepage blijven een beperking van de controle.                           |
| 13  | Toetsenbord bij formulieren   | Geen verzendformulieren. Sliders, selecties en spellen zijn gecontroleerd via de bestaande toetsenbordroutes. Nieuwe bevestigings-/wisknoppen werken met het toetsenbord en herstellen focus.                                                                                      |
| 14  | Knoplabels                    | Bestaande zichtbare labels en aria-labels gecontroleerd. Nieuwe knoppen beschrijven hun actie, hebben een bevestiging en melden succes/mislukking via een statusmelding.                                                                                                           |
| 15  | Nepreviews                    | Geen reviews, testimonials of reviewscore aangetroffen. Niets verwijderd.                                                                                                                                                                                                          |
| 16  | Claims                        | Geen verkoopgaranties, keurmerken of fictieve reviews aangetroffen. Persoonlijke opleidings-/werkgegevens en de technische TypeFlow-beschrijving zijn inhoud van de eigenaar; hun juistheid is niet onafhankelijk bewezen met deze repository.                                     |
| 17  | Bedrijfsgegevens              | Geen bedrijf/online verkoop volgens eigenaar. Naam en contactadres staan op de site en privacy-pagina. Geen KvK-/btw-nummer of privéwoonadres verzonnen/toegevoegd. Bij zakelijke dienstverlening opnieuw beoordelen.                                                              |
| 18  | Auteursrechten afbeeldingen   | Gebruiksrechten bevestigd door eigenaar; geen onafhankelijke licentie-audit van de foto's. Originele Geist- en Lucide/Feather-licentieteksten toegevoegd in `/licenses/` en gelinkt. Bewaar fotografentoestemming waar van toepassing.                                             |
| 19  | Lokale wetgeving              | Nederlandse/EU-privacy- en cookie-uitgangspunten beoordeeld aan officiële bronnen. De lijst is geen algemene wettelijke verplichting voor iedere website. EAA-regels voor e-handelsdiensten zijn niet automatisch van toepassing op dit persoonlijke portfolio zonder transacties. |
| 20  | Overige risico's              | Geen betaal-/contractstromen. Onbedoeld openbare oude cv/downloadmetadata verwijderd; de actuele cv blijft bewust openbaar. Hosting-/mailafspraken, volledige toegankelijkheid en toekomstige functies blijven aandachtspunten.                                                    |

## Nog door de eigenaar te controleren

1. **Hosting en e-mail:** controleer de feitelijk gebruikte Vercel-/GitHub-/Google-diensten, hostinglog-retentie, accountinstellingen, toepasselijke rollen en verwerkingsafspraken en internationale doorgifte. De publieke Vercel-DPA noemt specifieke abonnementen; er is niet aangenomen dat die zonder meer op jouw account van toepassing is. De privacytekst noemt bekende providers en retentiecriteria, zonder een verzonnen aantal logdagen of afgesloten overeenkomst. Maak de tekst concreter zodra de instellingen bekend zijn. De volledige informatieplicht is hiermee nog niet onafhankelijk afgevinkt.
2. **Mailboxbeheer:** verwijder afgeronde portfoliomails binnen een jaar, inclusief relevante bijlagen. De knop op de website verwijdert alleen browseropslag.
3. **Beeldrechten en inhoud:** bewaar toestemming/licentiebewijs en houd beschikbaarheid, stagegegevens en projectbeschrijvingen actueel. De screenshot van TypeFlow zegt niets over de juridische inrichting van TypeFlow zelf.
4. **Oude publicaties:** weghalen uit `public/` en de nieuwe build verwijdert een oude cv niet uit Git-geschiedenis, bestaande deployments of caches. Er is geen Git-geschiedenis herschreven.
5. **Nieuwe functies:** herbeoordeel bij accounts, formulieren, analytics, embeds of verkoop. Een banner vervangt niet het blokkeren van toestemmingsplichtige techniek vóór toestemming.

## Verificatie en grenzen

- `npm run lint`, `npm run typecheck`, `npm test` en `npm run build -- --webpack`: geslaagd. De productiebuild is vanwege sandboxbeperkingen buiten de beperkte sandbox uitgevoerd.
- **24 privacy-/toegankelijkheidschecks:** geslaagd. NL/EN, lichte/donkere weergave, 320px, lokale opslag wissen, behoud van andere opslag, focusherstel, geblokkeerde opslag, lezen zonder JavaScript, netwerk/cookies en contrast.
- **58 bestaande browserchecks:** geslaagd, inclusief interactieve spellen, toetsenbord, dialogfocus, touch, NL/EN en thema's. De test moest eerst het huidige Golf-tabblad openen; een boekjesselector is begrensd tot het dialoogvenster. Dit corrigeert verouderde testselecties, niet de werking van de site.
- **6 aanvullende controles:** geslaagd voor verborgen tabs, spelreset, focus bij paneelwissels, lage mobiele schermen en runtimefouten.
- De statische export bevat `/privacy/`, de huidige cv, de sitemapvermelding en beide originele licentieteksten. Oude cv en downloadmetadata ontbreken. De originele licenties zijn byte voor byte vergeleken met de export.
- Axe-core vond geen automatische overtredingen in de gecontroleerde schermen. Op de homepage bleven 75 contrastbeoordelingen per thema onvolledig door achtergrondverlopen; nul overtredingen betekent niet dat alle checks geslaagd zijn. De 40 basiskleurparen en primaire knoppen zijn aanvullend numeriek gemeten. Niet alle combinaties van transparantie, verloop, beweging en interactiestatus zijn afzonderlijk doorgemeten. De privacy-pagina had geen onvolledige axe-checks in de geteste toestanden.
- Chromium is gebruikt. Geen volledige schermlezeraudit, PDF-toegankelijkheidsaudit, Safari-/Firefoxcontrole of controle op fysieke telefoons uitgevoerd. Deze beperking is ook relevant voor de publiek aangeboden cv.
- Het openbare bezoek aan de live homepage leverde HTTP 200, alleen het eigen domein als verzoekherkomst, nul cookies en nul iframes op. Dat bewijst niet dat de hostingprovider geen beveiligings-/verkeersgegevens verwerkt.
- **Alle wijzigingen zijn lokaal voorbereid en gebouwd. Niet gepusht of gedeployd.**

### Browsercontrole opnieuw uitvoeren

Gebruik een afzonderlijke Playwright-installatie met Chromium. Axe-core is hier aanwezig via de ontwikkelafhankelijkheden; `AXE_SCRIPT` kan naar een eigen `axe.min.js` wijzen. Er zijn geen runtime-afhankelijkheden toegevoegd.

```bash
npm run build -- --webpack
npm run preview
# Pas poort en modulepad aan je lokale installatie aan:
PORTFOLIO_URL=http://localhost:3000 PLAYWRIGHT_MODULE=/absoluut/pad/playwright/index.mjs node tests/privacy.mjs
PORTFOLIO_URL=http://localhost:3000 PLAYWRIGHT_MODULE=/absoluut/pad/playwright/index.mjs node tests/browser.mjs
PORTFOLIO_URL=http://localhost:3000 PLAYWRIGHT_MODULE=/absoluut/pad/playwright/index.mjs node tests/lifecycle.mjs
```

Tijdelijke browserresultaten/screenshot: `/tmp/portfolio-compliance/` en `/tmp/portfolio-qa/`. Deze mappen zijn geen blijvende broncode-opslag.

## Bronnen

- [AP — recht op informatie](https://autoriteitpersoonsgegevens.nl/themas/basis-avg/privacyrechten-avg/recht-op-informatie): identiteit/contact, doelen/grondslagen, bewaartermijnen, ontvangers en rechten.
- [AP — heldere cookiebanners](https://autoriteitpersoonsgegevens.nl/themas/internet-slimme-apparaten/cookies/heldere-cookiebanners) en [cookiebeleid](https://autoriteitpersoonsgegevens.nl/themas/internet-slimme-apparaten/cookies/cookies-en-uw-organisatie-zorg-voor-een-goed-beleid): wanneer toestemming nodig is en informatie over opslag, doelen en duur.
- [Ondernemersplein — algemene voorwaarden](https://ondernemersplein.overheid.nl/bedrijfsvoering/juridische-zaken/algemene-voorwaarden-opstellen/) en [zakelijke website](https://ondernemersplein.overheid.nl/bedrijf-starten/voorbereiden/zakelijke-website/).
- [ACM — toepassingsgebied digitale toegankelijkheid](https://www.acm.nl/nl/publicaties/acm-roept-bedrijven-op-zich-voor-te-bereiden-op-regels-toegankelijkheid-websites-en-apps): e-handels- en elektronische communicatiediensten.
- [W3C — tekstcontrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) en [toetsenbordbediening](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html).
- [Vercel privacy](https://vercel.com/legal/privacy-notice) en [Vercel DPA](https://vercel.com/legal/dpa); [GitHub privacy](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement); [Google privacy](https://policies.google.com/privacy).
- Geist- en Lucide/Feather-voorwaarden: originele LICENSE-bestanden uit de geïnstalleerde pakketten, ongewijzigd gekopieerd naar `public/licenses/`.
