// The choice 'auto' follows the browser's ordered list, including regional tags.
export const languages = ['de', 'en', 'nl'];
export function detectLanguage(preferences) {
  for (const tag of preferences) {
    const code = String(tag).toLowerCase().split(/[-_]/)[0];
    if (languages.includes(code)) return code;
  }
  return 'en';
}

const storageKey = 'victory-boogie-woogie.language';
export function readPreference() {
  try {
    const value = localStorage.getItem(storageKey);
    if (languages.includes(value)) return value;
  } catch { /* The browser may block access to site data. */ }
  return 'auto';
}
export function savePreference(value) {
  try {
    if (languages.includes(value)) localStorage.setItem(storageKey, value);
    else localStorage.removeItem(storageKey);
  } catch { /* The active page still keeps the user's selection. */ }
}

export const messages = {
  de: {
    legal:'Rechtliches', imprint:'Impressum', privacy:'Datenschutz', privacyTitle:'Datenschutzerklärung',
    rememberLanguage:'Sprachauswahl speichern',
    provider:'Anbieterin gemäß § 5 DDG', controller:'Verantwortliche', sources:'Werk und Musik',
    authority:'Berliner Beauftragte für Datenschutz und Informationsfreiheit',
    music:'Hintergrundmusik', toggleMusic:'Musik starten oder pausieren',
    firstTrack:'Version 1', secondTrack:'Version 2', play:'Abspielen', pause:'Pause',
    volume:'Lautstärke', mute:'Stummschalten', unmute:'Ton einschalten', position:'Wiedergabeposition',
    deviceVolume:'Lautstärke am Gerät regeln', audioError:'Die Musik konnte nicht abgespielt werden. Bitte erneut versuchen.',
    artist:'Piet Mondrian', language:'Sprache', auto:'Automatisch',
    stage:'Victory Boogie Woogie erkunden', world:'Dreidimensionale Interpretation des Gemäldes',
    alt:'Piet Mondrian, Victory Boogie Woogie, 1942 bis 1944. Rautenförmiges Gemälde mit roten, gelben, blauen, schwarzen, grauen und weißen Farbflächen.',
    nav:'Informationen und Anzeige', info:'Zum Werk', help:'Steuerung', full:'Vollbild', exitFull:'Vollbild beenden',
    viewRelief:'Relief ansehen', art:'Draufsicht', reset:'Ausgangspunkt', enter:'Gemälde betreten',
    modes:'3D-Ansicht', orbit:'Relief', walk:'Gehen', fly:'Fliegen',
    zoom:'Bildgröße', minus:'Verkleinern', plus:'Vergrößern', actual:'Originalgröße', actualTip:'Originalgröße in Bildschirmpixeln', fit:'Ganzes Bild',
    height:'Höhe', amount:'Höhe des Reliefs', rise:'Aufsteigen', sink:'Sinken', close:'Schließen',
    history:'In New York experimentierte Mondrian bis kurz vor seinem Tod mit der Verteilung der Farben. An vielen Stellen klebte er kleine Streifen über bereits bemalte Flächen. Das Werk blieb unvollendet.',
    photograph:'Die Draufsicht zeigt die unveränderte Museumsaufnahme mit 4.724 × 4.724 Pixeln. Mit „1:1“ kannst du die Klebestreifen bis ins Detail betrachten.',
    interpretation:'Im Relief wachsen die Farbflächen aus dem Bild. Ihre Höhen sind frei interpretiert. Boden und Dächer zeigen dieselbe Aufnahme.',
    credit:'Aufnahme des Gemeentemuseums Den Haag', museum:'Museum', source:'Bildquelle', app:'Webapp',
    scope:'Die Lizenz gilt für die eigenen Beiträge zur Webapp. Gemälde, Aufnahme, Three.js und DM Sans sind davon ausgenommen.',
    artHelp:'Mit dem Mausrad oder zwei Fingern zoomen. Zum Verschieben ziehen. „1:1“ zeigt die Originalgröße.',
    orbitHelp:'Zum Drehen ziehen. Mit dem Mausrad oder zwei Fingern zoomen. Die Höhe der Flächen lässt sich in allen 3D-Ansichten verändern.',
    motion:'Gehen und Fliegen', motionHelp:'Mit [W] [A] [S] [D], den Pfeiltasten oder dem virtuellen Stick bewegen. Mit gedrückter Maustaste oder einem Finger umsehen. Mit [Shift] schneller bewegen.',
    altitude:'Flughöhe', altitudeHelp:'Mit [E] steigen, mit [Q] sinken. Die Leertaste wechselt zwischen Gehen und Fliegen.',
    views:'Ansichten', hide:'Bedienung ein- oder ausblenden', back:'Zurück zum Gemälde',
    hint_orbit:'Ziehen zum Drehen · Scrollen zum Zoomen', hint_walk:'W A S D zum Gehen · Ziehen zum Umsehen', hint_fly:'W A S D zum Fliegen · E und Q für die Höhe',
    touch_orbit:'Zum Drehen wischen · Mit zwei Fingern zoomen', touch_walk:'Mit dem Stick gehen · Zum Umsehen wischen', touch_fly:'Mit dem Stick fliegen · Rechts die Höhe ändern',
    loading:'Relief wird aufgebaut …', failed:'Das Gemälde konnte nicht in 3D geladen werden. Bitte die Seite neu laden.',
    webgl:'WebGL 2 ist nicht verfügbar. Bitte die Hardwarebeschleunigung im Browser prüfen.',
    noFull:'Vollbild ist in diesem Browserfenster nicht verfügbar.', lost:'3D-Anzeige unterbrochen. Bitte die Seite neu laden.',
    noImage:'Die Bilddatei konnte nicht geladen werden.'
  },
  en: {
    legal:'Legal information', imprint:'Legal notice', privacy:'Privacy', privacyTitle:'Privacy policy',
    rememberLanguage:'Remember language choice',
    provider:'Service provider under section 5 of the German Digital Services Act (DDG)', controller:'Data controller', sources:'Artwork and music',
    authority:'Berlin Commissioner for Data Protection and Freedom of Information',
    music:'Background music', toggleMusic:'Play or pause music',
    firstTrack:'Version 1', secondTrack:'Version 2', play:'Play', pause:'Pause',
    volume:'Volume', mute:'Mute', unmute:'Unmute', position:'Playback position',
    deviceVolume:'Use the volume controls on your device', audioError:'Could not play the music. Please try again.',
    artist:'Piet Mondrian', language:'Language', auto:'Automatic',
    stage:'Explore Victory Boogie Woogie', world:'Three-dimensional interpretation of the painting',
    alt:'Piet Mondrian, Victory Boogie Woogie, 1942 to 1944. A diamond-shaped painting with areas of red, yellow, blue, black, grey and white.',
    nav:'Information and display', info:'About the work', help:'Controls', full:'Full screen', exitFull:'Exit full screen',
    viewRelief:'View relief', art:'Top view', reset:'Starting point', enter:'Enter the painting',
    modes:'3D view', orbit:'Relief', walk:'Walk', fly:'Fly',
    zoom:'Image size', minus:'Zoom out', plus:'Zoom in', actual:'Actual size', actualTip:'One screen pixel per image pixel', fit:'Fit to window',
    height:'Height', amount:'Relief height', rise:'Ascend', sink:'Descend', close:'Close',
    history:'In New York, Mondrian kept experimenting with the arrangement of colours until shortly before his death. In many places he laid small strips of tape over areas he had already painted. The work remained unfinished.',
    photograph:'The top view shows the unaltered museum photograph at 4,724 × 4,724 pixels. Select “1:1” to examine the strips of tape in detail.',
    interpretation:'In the relief, areas of colour rise from the painting. Their heights are an artistic interpretation. The ground and rooftops show the same photograph.',
    credit:'Photograph by the Gemeentemuseum Den Haag', museum:'Museum', source:'Image source', app:'Web app',
    scope:'The licence covers original contributions to the web app. It excludes the painting, photograph, Three.js and DM Sans.',
    artHelp:'Use the mouse wheel or pinch with two fingers to zoom. Drag to pan. Select “1:1” to see the image at actual size.',
    orbitHelp:'Drag to rotate. Use the mouse wheel or pinch to zoom. You can adjust the height of the shapes in any 3D view.',
    motion:'Walking and flying', motionHelp:'Move with [W] [A] [S] [D], the arrow keys or the virtual joystick. Drag with the mouse or swipe to look around. Hold [Shift] to move faster.',
    altitude:'Flight altitude', altitudeHelp:'Press [E] to ascend or [Q] to descend. Press the space bar to switch between walking and flying.',
    views:'Views', hide:'Show or hide controls', back:'Return to the painting',
    hint_orbit:'Drag to rotate · Scroll to zoom', hint_walk:'W A S D to walk · Drag to look around', hint_fly:'W A S D to fly · E and Q to change altitude',
    touch_orbit:'Swipe to rotate · Pinch to zoom', touch_walk:'Use the stick to walk · Swipe to look around', touch_fly:'Use the stick to fly · Adjust altitude on the right',
    loading:'Building the relief …', failed:'Could not load the 3D view. Please reload the page.',
    webgl:'WebGL 2 is unavailable. Check your browser’s hardware acceleration settings.',
    noFull:'Full screen is unavailable in this window.', lost:'The 3D view was interrupted. Please reload the page.',
    noImage:'Could not load the image.'
  },
  nl: {
    legal:'Juridische informatie', imprint:'Colofon', privacy:'Privacy', privacyTitle:'Privacyverklaring',
    rememberLanguage:'Taalkeuze onthouden',
    provider:'Aanbieder volgens § 5 van de Duitse wet inzake digitale diensten (DDG)', controller:'Verwerkingsverantwoordelijke', sources:'Kunstwerk en muziek',
    authority:'Berlijnse toezichthouder voor gegevensbescherming en vrijheid van informatie',
    music:'Achtergrondmuziek', toggleMusic:'Muziek afspelen of pauzeren',
    firstTrack:'Versie 1', secondTrack:'Versie 2', play:'Afspelen', pause:'Pauzeren',
    volume:'Volume', mute:'Geluid uit', unmute:'Geluid aan', position:'Afspeelpositie',
    deviceVolume:'Regel het volume op je apparaat', audioError:'De muziek kon niet worden afgespeeld. Probeer het opnieuw.',
    artist:'Piet Mondriaan', language:'Taal', auto:'Automatisch',
    stage:'Verken Victory Boogie Woogie', world:'Driedimensionale interpretatie van het schilderij',
    alt:'Piet Mondriaan, Victory Boogie Woogie, 1942 tot 1944. Een ruitvormig schilderij met rode, gele, blauwe, zwarte, grijze en witte vlakken.',
    nav:'Informatie en weergave', info:'Over het werk', help:'Bediening', full:'Volledig scherm', exitFull:'Volledig scherm verlaten',
    viewRelief:'Bekijk reliëf', art:'Bovenaanzicht', reset:'Beginpunt', enter:'Stap in het schilderij',
    modes:'3D-weergave', orbit:'Reliëf', walk:'Wandelen', fly:'Vliegen',
    zoom:'Beeldgrootte', minus:'Uitzoomen', plus:'Inzoomen', actual:'Ware grootte', actualTip:'Eén schermpixel per beeldpixel', fit:'Hele afbeelding',
    height:'Hoogte', amount:'Hoogte van het reliëf', rise:'Stijgen', sink:'Dalen', close:'Sluiten',
    history:'In New York bleef Mondriaan tot kort voor zijn dood experimenteren met de verdeling van de kleuren. Op veel plekken plakte hij kleine strookjes tape over vlakken die hij al had beschilderd. Het werk bleef onvoltooid.',
    photograph:'Het bovenaanzicht toont de ongewijzigde museumfoto van 4.724 × 4.724 pixels. Kies ‘1:1’ om de strookjes tape van dichtbij te bekijken.',
    interpretation:'In het reliëf komen de kleurvlakken omhoog uit het schilderij. De hoogten zijn vrij geïnterpreteerd. Op de grond en de daken zie je dezelfde foto.',
    credit:'Foto van het Gemeentemuseum Den Haag', museum:'Museum', source:'Bron van de foto', app:'Webapp',
    scope:'De licentie geldt voor de eigen bijdragen aan de webapp. Het schilderij, de foto, Three.js en DM Sans vallen erbuiten.',
    artHelp:'Zoom met het muiswiel of met twee vingers. Sleep om het beeld te verschuiven. Kies ‘1:1’ voor de ware grootte.',
    orbitHelp:'Sleep om te draaien. Zoom met het muiswiel of met twee vingers. In alle 3D-weergaven kun je de hoogte van de vlakken aanpassen.',
    motion:'Wandelen en vliegen', motionHelp:'Beweeg met [W] [A] [S] [D], de pijltjestoetsen of de virtuele joystick. Sleep met de muis of veeg om rond te kijken. Houd [Shift] ingedrukt om sneller te bewegen.',
    altitude:'Vlieghoogte', altitudeHelp:'Druk op [E] om te stijgen of op [Q] om te dalen. Met de spatiebalk wissel je tussen wandelen en vliegen.',
    views:'Weergaven', hide:'Bediening tonen of verbergen', back:'Terug naar het schilderij',
    hint_orbit:'Sleep om te draaien · Scrol om te zoomen', hint_walk:'W A S D om te wandelen · Sleep om rond te kijken', hint_fly:'W A S D om te vliegen · E en Q voor de hoogte',
    touch_orbit:'Veeg om te draaien · Zoom met twee vingers', touch_walk:'Wandel met de stick · Veeg om rond te kijken', touch_fly:'Vlieg met de stick · Pas rechts de hoogte aan',
    loading:'Het reliëf wordt opgebouwd …', failed:'De 3D-weergave kon niet worden geladen. Laad de pagina opnieuw.',
    webgl:'WebGL 2 is niet beschikbaar. Controleer de hardwareversnelling in je browser.',
    noFull:'Volledig scherm is niet beschikbaar in dit venster.', lost:'De 3D-weergave is onderbroken. Laad de pagina opnieuw.',
    noImage:'De afbeelding kon niet worden geladen.'
  }
};
