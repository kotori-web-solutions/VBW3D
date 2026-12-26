# Victory Boogie Woogie · v1.0

[Deutsch](README.md) · [English](README.en.md) · **Nederlands**

Wandel door een driedimensionaal reliëf van het schilderij van Piet Mondriaan of bekijk de museumfoto op volledige resolutie. Voor de 3D-weergaven heb je een browser met WebGL 2 nodig.

## Taal

De app kiest de eerste ondersteunde taal uit de voorkeurslijst van je browser. Je kunt kiezen uit Duits, Engels en Nederlands. Staat geen van deze talen in de lijst, dan start de app in het Engels. Via het taalmenu rechtsboven kun je altijd van taal wisselen. Je browser onthoudt je keuze als de website gegevens mag opslaan. Kies **Automatisch** om weer de instellingen van je browser te volgen.

## Publicatie

De webapp wordt uitsluitend geleverd als de inhoud van `dist/`. Upload die inhoud naar de webserver en behoud de mappenstructuur. Zet de startpagina `index.html`, het stijlblad `style.css` en de mappen `assets/` en `js/` op hetzelfde niveau.

## Colofon en privacy

Via **Colofon** en **Privacy** onder de bediening lees je beide teksten in de gekozen taal. Rechtstreekse links eindigen op `#impressum` en `#datenschutz`. Met **Esc** keer je terug naar de huidige weergave.

Vul vóór publicatie het JSON-blok `legal-details` bovenaan in [dist/index.html](dist/index.html) in. Alle drie de talen gebruiken dezelfde gegevens. Ontbrekende gegevens staan tussen vierkante haken. De conceptmelding verdwijnt zodra de betreffende velden zijn ingevuld.

| Veld | Inhoud |
| --- | --- |
| `street`, `postalCode` | Straat, huisnummer en postcode van het bedrijfsadres in Berlijn |
| `email`, `phone`, `otherContact` | E-mailadres en telefoonnummer of een andere contactmogelijkheid als tekst |
| `register`, `vatId`, `businessId` | Register en inschrijfnummer, btw-identificatienummer en Duits bedrijfsidentificatienummer, indien van toepassing. Lege velden blijven verborgen. |
| `hosting.provider`, `hosting.serverLocation` | Naam en adres van de hostingprovider en de locatie van de server |
| `hosting.logFields` | Vermeld alleen de gegevens die de server werkelijk vastlegt, bijvoorbeeld `["ip", "time", "request", "status"]`. Andere geldige waarden zijn `"bytes"`, `"referrer"` en `"userAgent"`. |
| `hosting.retentionDays` | Bewaartermijn in hele dagen als getal. Gebruik `0` als er geen toegangslogboeken zijn en `null` als de termijn onbekend is. |
| `hosting.thirdCountryTransfer` | Gebruik `false` als vaststaat dat er geen doorgifte buiten de EER plaatsvindt. Beschrijf anders de bestemmingslanden en waarborgen in de taalvelden zoals bij `notes`. Gebruik `null` als dit nog onbekend is. |
| `hosting.notes` | Optionele toelichting voor `de`, `en` en `nl`, bijvoorbeeld over het inkorten van IP-adressen |

Controleer vóór publicatie of de teksten overeenkomen met de feitelijke werkwijze bij hosting, logboeken en contactverzoeken. Je vindt de teksten in [dist/js/legal.js](dist/js/legal.js).

## Achtergrondmuziek

Klik op de muzieknoot rechtsboven en kies een van de twee versies van **Boogie Woogie in the Sun** van **maruberlin**. Klik nogmaals op de versie die speelt om te pauzeren. Met **M** kun je de muziek ook starten of pauzeren als de speler gesloten is.

De twee versies wisselen elkaar automatisch af. De muziek speelt door als je van weergave wisselt. In de speler kun je vooruit- en terugspoelen, het volume regelen of het geluid uitzetten. Op sommige mobiele apparaten regel je het volume op het apparaat zelf.

## Bediening

| Functie | Bediening |
| --- | --- |
| Bovenaanzicht | 1 of Esc |
| Zoomen en verschuiven | Zoom met het muiswiel, met twee vingers of met de plus- en mintoets. Sleep om het beeld te verschuiven. |
| Ware grootte | Kies 1:1 om elke beeldpixel op één fysieke schermpixel weer te geven. Kies opnieuw 1:1 om het hele beeld te zien. |
| Reliëf | Druk op 2. Sleep om te draaien en zoom met het muiswiel of met twee vingers. |
| Wandelen | Druk op 3. Beweeg met WASD, de pijltjestoetsen of de virtuele joystick. Sleep om rond te kijken. |
| Vliegen | Druk op 4. Stijg met E en daal met Q. Gebruik op een aanraakscherm de twee hoogteknoppen. |
| Wisselen tussen wandelen en vliegen | Spatiebalk |
| Sneller bewegen | Houd Shift ingedrukt. |
| Hoogte van de kleurvlakken | Gebruik de schuifregelaar in een van de 3D-weergaven. |
| Terug naar het beginpunt | R |
| Volledig scherm | V, als de browser dit ondersteunt |
| Bediening tonen of verbergen | H |
| Bediening | ? |

Als je in de systeeminstellingen kiest voor minder beweging, wisselt de app direct van weergave zonder overgangsanimatie.

## Referentiebeeld

[Piet Mondriaan, Victory Boogie Woogie, 1942–1944](https://www.kunstmuseum.nl/nl/collectie/victory-boogie-woogie), Kunstmuseum Den Haag, inventarisnummer 0810747. [Foto van het Gemeentemuseum Den Haag op Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Piet_Mondriaan_Victory_Boogie_Woogie.jpg) · [JPEG op volledige resolutie](https://upload.wikimedia.org/wikipedia/commons/8/87/Piet_Mondriaan_Victory_Boogie_Woogie.jpg).

Het ongewijzigde JPEG-bestand meet 4.724 × 4.724 pixels, is 13.191.652 bytes groot en bevat een ingesloten Adobe RGB-profiel. De SHA-256-controlesom is `4f595ebcf5571ea68427e7945680d258373643c386b05bcb67563f3b493c5a5d`.

Het bovenaanzicht toont het bestand rechtstreeks, inclusief de randen en de schaduw op de foto. De app past in deze weergave geen kleurcorrectie, filters of geometrische reconstructie toe. De browser schaalt het beeld zodat het in het venster past. Kies 1:1 om afzonderlijke pixels te bekijken. De pixelvergelijking houdt geen rekening met verschillen tussen de foto en het fysieke schilderij of met verschillen in kleurweergave tussen beeldschermen.

## Hoe het reliëf ontstaat

`tools/extract.cjs` herkent aaneengesloten kleurvlakken in een werkkopie van de foto. Bij het bepalen van de contouren strijkt het programma kleine onregelmatigheden glad. De 384 grondvlakken in `dist/js/footprints.js` bepalen de vorm van de 3D-objecten en de grenzen waar je tegenaan kunt lopen. De contouren zijn benaderingen en de hoogten zijn een artistieke interpretatie.

Voor de bodem en de bovenkanten van de vormen gebruikt `dist/js/scene.js` de bijbehorende beeldcoördinaten van de foto. De verticale zijvlakken zijn nieuw. Er zijn geen straten toegevoegd en geen enkele kleur is voorbehouden aan paden.

## Tests en optionele hulpmiddelen

Voor de browsertests moet de omgevingsvariabele `APP` het HTTP- of HTTPS-adres van de gepubliceerde webapp bevatten. De tests en de hulpmiddelen voor beeldanalyse gebruiken de ontwikkelpakketten uit `package.json` en zijn getest met Node.js 24.

- `npm test` controleert de controlesom van de JPEG, de grondvlakken, botsingen, beweging en camera.
- `npm run test:languages` controleert in Microsoft Edge de automatische taalkeuze, het wisselen van taal, het onthouden van de voorkeur en de indeling op verschillende schermformaten.
- `npm run test:legal` controleert beide teksten, rechtstreekse links, tijdelijke aanduidingen en ingevulde gegevens in alle drie de talen met dezelfde instellingen als de taaltest.
- `npm run test:pixels` vereist Microsoft Edge. Een aparte pagina toont alleen de referentiefoto. Bij gelijke schaal en positie vergelijkt de test de RGBA-pixels van beide schermafbeeldingen bij het openen, na terugkeer uit de 3D-weergave en op volledige resolutie. De test gebruikt softwarematige rasterisatie om afrondingsverschillen tussen grafische stuurprogramma’s uit te sluiten. Bij elke afwijking mislukt de test.
- `npm run test:music` controleert in Microsoft Edge beide mp3-bestanden, afspelen, pauzeren, volume, spoelen en automatisch herhalen.
- `npm run extract` bouwt de grondvlakken opnieuw op. Het JPEG-bestand blijft ongewijzigd.

## Licentie

© 2026 kotori web solutions Maren Arnhold, Berlin · [CC BY-NC 4.0 Internationaal](https://creativecommons.org/licenses/by-nc/4.0/deed.nl)

De [projectlicentie](LICENSE.md) geldt voor de eigen bijdragen aan de webapp en de documentatie. Het schilderij, de museumfoto, Three.js en DM Sans vallen erbuiten.

De licenties voor [Three.js](dist/assets/three.LICENSE.txt) en [DM Sans](dist/assets/dm-sans.LICENSE.txt) staan in `dist/assets/`.
