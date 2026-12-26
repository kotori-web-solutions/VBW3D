// The same operator details are used in both dialogs and in all translations.
const copy = {
  de: {
    country: 'Deutschland', street: 'Straße und Hausnummer', postalCode: 'PLZ',
    email: 'E-Mail-Adresse', phone: 'Telefon oder weitere Kontaktmöglichkeit',
    register: 'Register und Registernummer', vatId: 'USt-IdNr.', businessId: 'W-IdNr.',
    draft: 'Entwurf · Die Angaben in eckigen Klammern fehlen noch.',
    invalid: 'Entwurf · Bitte das JSON im Abschnitt „legal-details“ prüfen.',
    hosting: 'Hosting und Serverprotokolle',
    request: 'Beim Aufruf dieser Webapp erhält der Webserver deine IP-Adresse, den Zeitpunkt der Anfrage, die angeforderten Dateien und die von deinem Browser übermittelten Angaben, etwa zu Browsertyp und Sprache. Die Verbindungsdaten sind nötig, um die Dateien an dein Gerät zu senden.',
    host: 'Hosting durch {provider}. Serverstandort ist {location}.',
    provider: 'Name und Anschrift des Hosting-Anbieters', location: 'Ort und Land',
    fields: { ip:'IP-Adresse', time:'Datum und Uhrzeit', request:'angeforderte Ressource und HTTP-Methode', status:'HTTP-Status', bytes:'übertragene Datenmenge', referrer:'verweisende Seite', userAgent:'Browser- und Systemangaben' },
    logFields: 'protokollierte Daten', days: 'Speicherdauer in Tagen',
    logs: 'Zur Fehleranalyse und zur Abwehr von Angriffen speichert der Server {fields} für {duration}. Danach werden die Protokolle gelöscht.',
    noLogs: 'Der Webserver speichert keine Zugriffsprotokolle. Er verarbeitet die Verbindungsdaten nur für die Dauer der Anfrage.',
    basis: 'Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. f DSGVO. Das berechtigte Interesse besteht darin, die Webapp zuverlässig und sicher bereitzustellen.',
    transfer: 'Angaben zu Übermittlungen außerhalb des EWR und gegebenenfalls zu den Garantien',
    noTransfer: 'Beim Hosting werden keine personenbezogenen Daten außerhalb des Europäischen Wirtschaftsraums (EWR) übermittelt.',
    usage: 'Was im Browser passiert',
    app: 'Die Webapp benötigt kein Konto. Sie setzt keine Cookies und nutzt weder Werbung noch Analysedienste. Sie erstellt keine Profile und trifft keine automatisierten Entscheidungen über dich. Bewegung, Perspektive und Wiedergabe steuert dein Browser. Die App speichert diese Einstellungen nicht dauerhaft. Bild, Schrift, Programmcode und Musik kommen vom selben Webserver. Die Musik lädt erst, wenn du die Wiedergabe startest.',
    language: 'Sprache und Browserspeicher',
    auto: 'Bei „Automatisch“ wählt die App die erste unterstützte Sprache aus den Spracheinstellungen deines Browsers. Dabei speichert sie keine Auswahl.',
    preference: 'Wählst du selbst eine Sprache, speichert die App im Browser (localStorage) unter „victory-boogie-woogie.language“ nur „de“, „en“ oder „nl“. Der Eintrag bleibt auf deinem Gerät, bis du „Automatisch“ wählst oder die Websitedaten löschst. Wenn du die Speicherung blockierst, gilt die Auswahl für die geöffnete Seite.',
    purpose: 'Das Speichern und Auslesen dient ausschließlich dazu, deine ausdrücklich gewählte Sprache beizubehalten (§ 25 Abs. 2 Nr. 2 TDDDG). Soweit dabei personenbezogene Daten verarbeitet werden, ist das berechtigte Interesse an der Anzeige in deiner Sprache die Grundlage nach Art. 6 Abs. 1 Buchst. f DSGVO.',
    contact: 'Wenn du Kontakt aufnimmst',
    correspondence: 'Deine Kontaktdaten und deine Nachricht dienen der Bearbeitung deiner Anfrage. Bei E-Mails wirken die beteiligten E-Mail-Dienstleister mit. Grundlage ist das berechtigte Interesse an der Beantwortung von Anfragen (Art. 6 Abs. 1 Buchst. f DSGVO), bei vertraglichen oder vorvertraglichen Anfragen Art. 6 Abs. 1 Buchst. b DSGVO. Nach Abschluss der Anfrage werden die Daten gelöscht, sobald keine gesetzlichen Aufbewahrungspflichten mehr bestehen.',
    links: 'Externe Links',
    external: 'Erst wenn du einen externen Link öffnest, erhält die Zielseite deine IP-Adresse und Browserangaben. Für die Verarbeitung dort ist die jeweilige Anbieterin oder der jeweilige Anbieter verantwortlich.',
    rights: 'Deine Rechte',
    exercise: 'Du kannst dich an die oben genannte Verantwortliche wenden. Unter den gesetzlichen Voraussetzungen hast du Anspruch auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit (Art. 15–18 und 20 DSGVO).',
    objection: 'Dein Widerspruchsrecht',
    object: 'Wenn die Verarbeitung auf berechtigten Interessen beruht, kannst du ihr jederzeit aus Gründen deiner besonderen Situation widersprechen (Art. 21 DSGVO). Die Verarbeitung endet dann. Ausnahmen gelten für zwingende schutzwürdige Gründe, die deine Interessen und Rechte überwiegen, und für die Durchsetzung oder Verteidigung von Rechtsansprüchen.',
    authority: 'Beschwerde',
    complaint: 'Du kannst dich bei einer Datenschutzaufsichtsbehörde beschweren, etwa an deinem Wohnort, deinem Arbeitsplatz oder am Ort des vermuteten Verstoßes (Art. 77 DSGVO). In Berlin erreichst du die Aufsicht hier.'
  },
  en: {
    country: 'Germany', street: 'Street and house number', postalCode: 'Postcode',
    email: 'Email address', phone: 'Phone number or other contact option',
    register: 'Register and registration number', vatId: 'VAT ID', businessId: 'German business ID (W-IdNr.)',
    draft: 'Draft · The information in square brackets is still missing.',
    invalid: 'Draft · Please check the JSON in “legal-details”.',
    hosting: 'Hosting and server logs',
    request: 'When you open this web app, the web server receives your IP address, the time of the request, the files requested and details sent by your browser, such as browser type and language. The connection data is necessary to deliver the files to your device.',
    host: 'The hosting provider is {provider}. The server is located in {location}.',
    provider: 'Hosting provider’s name and address', location: 'City and country',
    fields: { ip:'IP address', time:'date and time', request:'requested resource and HTTP method', status:'HTTP status', bytes:'amount of data transferred', referrer:'referring page', userAgent:'browser and system details' },
    logFields: 'data recorded in access logs', days: 'retention period in days',
    logs: 'To diagnose errors and prevent attacks, the server logs {fields} for {duration}. The logs are then deleted.',
    noLogs: 'The web server keeps no access logs. It processes connection data only for the duration of the request.',
    basis: 'The legal basis is our legitimate interest in providing a reliable and secure web app under Article 6(1)(f) of the General Data Protection Regulation (GDPR).',
    transfer: 'Details of transfers outside the EEA and any applicable safeguards',
    noTransfer: 'Hosting does not involve transfers of personal data outside the European Economic Area (EEA).',
    usage: 'What happens in your browser',
    app: 'You do not need an account. The app uses no cookies, advertising or analytics. It does not create profiles or make automated decisions about you. Your browser handles movement, viewing angles and playback. The app does not save these settings for future visits. The image, font, code and music all come from the same web server. The music only loads when you start playback.',
    language: 'Language and browser storage',
    auto: 'In “Automatic” mode, the app selects the first supported language in your browser preferences without saving a selection.',
    preference: 'When you choose a language, the app saves only “de”, “en” or “nl” in your browser (localStorage) under “victory-boogie-woogie.language”. This entry stays on your device until you select “Automatic” or clear the site data. If storage is blocked, the choice applies to the current page only.',
    purpose: 'The app stores and reads this value solely to remember the language you explicitly selected (section 25(2), point 2 of Germany’s TDDDG). Where this involves personal data, the legal basis is our legitimate interest in displaying the app in your language under Article 6(1)(f) GDPR.',
    contact: 'When you contact us',
    correspondence: 'We use your contact details and message to answer your enquiry. Email providers process messages sent by email. Our legal basis is our legitimate interest in responding to enquiries (Article 6(1)(f) GDPR). Article 6(1)(b) GDPR applies to contracts and steps you request before entering into a contract. We delete the data once the enquiry is resolved and any statutory retention periods have expired.',
    links: 'External links',
    external: 'An external website receives your IP address and browser details only when you follow its link. The operator of each linked website is responsible for how it handles your data.',
    rights: 'Your rights',
    exercise: 'You can contact the controller listed above. Subject to the statutory conditions, you can request access, correction, erasure, restriction of processing and data portability (Articles 15–18 and 20 GDPR).',
    objection: 'Your right to object',
    object: 'You can object at any time to processing based on legitimate interests for reasons relating to your particular situation (Article 21 GDPR). Processing will stop unless there are compelling overriding grounds or the data is needed for legal claims.',
    authority: 'Making a complaint',
    complaint: 'You can complain to a data protection authority, for instance where you live or work or where the alleged infringement occurred (Article 77 GDPR). You can contact the Berlin authority using the link below.'
  },
  nl: {
    country: 'Duitsland', street: 'Straat en huisnummer', postalCode: 'Postcode',
    email: 'E-mailadres', phone: 'Telefoonnummer of andere contactmogelijkheid',
    register: 'Register en inschrijfnummer', vatId: 'Btw-identificatienummer', businessId: 'Duits bedrijfsidentificatienummer (W-IdNr.)',
    draft: 'Concept · De gegevens tussen vierkante haken ontbreken nog.',
    invalid: 'Concept · Controleer de JSON in ‘legal-details’.',
    hosting: 'Hosting en serverlogboeken',
    request: 'Wanneer je deze webapp opent, ontvangt de webserver je IP-adres, het tijdstip, de opgevraagde bestanden en gegevens die je browser meestuurt, zoals het browsertype en de taal. De verbindingsgegevens zijn nodig om de bestanden naar je apparaat te sturen.',
    host: 'De hostingprovider is {provider}. De server staat in {location}.',
    provider: 'Naam en adres van de hostingprovider', location: 'Plaats en land',
    fields: { ip:'IP-adres', time:'datum en tijd', request:'opgevraagd bestand en HTTP-methode', status:'HTTP-status', bytes:'hoeveelheid verzonden gegevens', referrer:'verwijzende pagina', userAgent:'browser- en systeemgegevens' },
    logFields: 'gegevens in de toegangslogboeken', days: 'bewaartermijn in dagen',
    logs: 'Om fouten op te sporen en aanvallen af te weren, bewaart de server {fields} gedurende {duration}. Daarna worden de logboeken verwijderd.',
    noLogs: 'De webserver houdt geen toegangslogboeken bij. De server verwerkt de verbindingsgegevens alleen zolang het verzoek duurt.',
    basis: 'De rechtsgrond is ons gerechtvaardigde belang om de webapp betrouwbaar en veilig aan te bieden (artikel 6, lid 1, onder f, van de Algemene verordening gegevensbescherming of AVG).',
    transfer: 'Informatie over doorgifte buiten de EER en eventuele waarborgen',
    noTransfer: 'Bij de hosting worden geen persoonsgegevens doorgegeven aan landen buiten de Europese Economische Ruimte (EER).',
    usage: 'Wat er in je browser gebeurt',
    app: 'Je hebt geen account nodig. De app gebruikt geen cookies, advertenties of analysediensten. De app maakt geen profielen en neemt geen geautomatiseerde besluiten over jou. Je browser regelt de beweging, de kijkhoek en het afspelen. De app bewaart deze instellingen niet voor een volgend bezoek. De afbeelding, het lettertype, de code en de muziek komen van dezelfde webserver. De muziek wordt pas geladen wanneer je het afspelen start.',
    language: 'Taal en browseropslag',
    auto: 'Bij ‘Automatisch’ kiest de app de eerste ondersteunde taal uit de taalvoorkeuren van je browser. De app slaat deze keuze niet op.',
    preference: 'Kies je zelf een taal, dan bewaart de app in je browser (localStorage) onder ‘victory-boogie-woogie.language’ alleen ‘de’, ‘en’ of ‘nl’. De waarde blijft op je apparaat staan tot je ‘Automatisch’ kiest of de sitegegevens wist. Als je de opslag blokkeert, geldt je keuze alleen voor de geopende pagina.',
    purpose: 'De app slaat deze waarde uitsluitend op en leest hem alleen uit om de taal te onthouden die je uitdrukkelijk hebt gekozen (§ 25, lid 2, punt 2 van de Duitse TDDDG). Voor zover daarbij persoonsgegevens worden verwerkt, is de rechtsgrond ons gerechtvaardigde belang om de app in jouw taal te tonen (artikel 6, lid 1, onder f, AVG).',
    contact: 'Als je contact opneemt',
    correspondence: 'We gebruiken je contactgegevens en je bericht om je vraag te beantwoorden. Bij e-mail verwerken ook de betrokken e-mailproviders je bericht. De rechtsgrond is ons gerechtvaardigde belang om vragen te beantwoorden (artikel 6, lid 1, onder f, AVG). Voor overeenkomsten en stappen die je vóór het sluiten van een overeenkomst aanvraagt, geldt artikel 6, lid 1, onder b, AVG. We verwijderen de gegevens zodra je vraag is afgehandeld en eventuele wettelijke bewaartermijnen zijn verstreken.',
    links: 'Externe links',
    external: 'Een externe website ontvangt je IP-adres en browsergegevens pas als je de link opent. De beheerder van de betreffende website is verantwoordelijk voor de verwerking van je gegevens daar.',
    rights: 'Je rechten',
    exercise: 'Je kunt contact opnemen met de hierboven genoemde verwerkingsverantwoordelijke. Onder de wettelijke voorwaarden heb je recht op inzage, rectificatie, wissing, beperking van de verwerking en overdraagbaarheid van gegevens (artikelen 15–18 en 20 AVG).',
    objection: 'Je recht van bezwaar',
    object: 'Je kunt op elk moment om redenen die verband houden met je specifieke situatie bezwaar maken tegen verwerking op grond van gerechtvaardigde belangen (artikel 21 AVG). De verwerking stopt dan, tenzij er dwingende gronden zijn die zwaarder wegen of de gegevens nodig zijn voor een rechtsvordering.',
    authority: 'Een klacht indienen',
    complaint: 'Je kunt een klacht indienen bij een toezichthouder voor gegevensbescherming, bijvoorbeeld waar je woont of werkt of waar de vermoedelijke inbreuk plaatsvond (artikel 77 AVG). Via de onderstaande link bereik je de toezichthouder in Berlijn.'
  }
};

function node(tag, value) {
  const el = document.createElement(tag);
  el.textContent = value;
  return el;
}

function link(href, value) {
  const el = node('a',value);
  el.href = href;
  return el;
}

const clean = value => typeof value === 'string' ? value.trim() : '';

function hostingInfo(host, t, lang) {
  const provider = clean(host.provider);
  const location = clean(host.serverLocation);
  const details = t.host.replace('{provider}',()=>provider || '['+t.provider+']')
    .replace('{location}',()=>location || '['+t.location+']');
  const transfer = host.thirdCountryTransfer === false ? t.noTransfer : clean(host.thirdCountryTransfer?.[lang]);
  const names = Array.isArray(host.logFields) ? host.logFields.map(key=>Object.hasOwn(t.fields,key) && t.fields[key]) : [];
  const days = host.retentionDays;
  const noLogs = days === 0;
  const fields = names.length && names.every(Boolean) ? new Intl.ListFormat(lang).format(names) : '';
  const duration = Number.isSafeInteger(days) && days > 0 ?
    new Intl.NumberFormat(lang,{style:'unit',unit:'day',unitDisplay:'long'}).format(days) : '';
  const logs = noLogs ? t.noLogs : t.logs.replace('{fields}',fields || '['+t.logFields+']')
    .replace('{duration}',duration || '['+t.days+']');
  return {
    complete: provider && location && transfer && (noLogs || (fields && duration)),
    paragraphs: [t.request, details, logs, t.basis, transfer || '['+t.transfer+']', clean(host.notes?.[lang])]
  };
}

export function renderLegal(lang) {
  const t = copy[lang];
  // An editing mistake must not break the artwork or remove either notice.
  let data = {}, invalid = false;
  try {
    data = JSON.parse(document.getElementById('legal-details').textContent) || {};
  } catch {
    invalid = true;
  }
  const street = clean(data.street), postalCode = clean(data.postalCode);
  const email = clean(data.email), phone = clean(data.phone);
  const otherContact = clean(data.otherContact);
  const contactComplete = street && postalCode && email && (phone || otherContact);
  for (const address of document.querySelectorAll('.operator')) {
    address.replaceChildren(
      node('strong','kotori web solutions Maren Arnhold'), document.createElement('br'),
      street || '['+t.street+']', document.createElement('br'),
      (postalCode || '['+t.postalCode+']')+' Berlin, '+t.country, document.createElement('br'),
      email ? link('mailto:'+email,email) : '['+t.email+']', document.createElement('br'),
      phone ? link('tel:'+phone.replace(/[^+0-9]/g,''),phone) : otherContact || '['+t.phone+']'
    );
    if (phone && otherContact) address.append(document.createElement('br'),otherContact);
  }
  const imprint = document.getElementById('imprint-copy');
  const privacy = document.getElementById('privacy-copy');
  const hosting = hostingInfo(data.hosting || {},t,lang);
  for (const box of [imprint,privacy]) {
    box.replaceChildren();
    if (invalid || !contactComplete || (box === privacy && !hosting.complete)) {
      const notice = node('p',invalid ? t.invalid : t.draft);
      notice.className = 'draft';
      box.append(notice);
    }
  }
  for (const key of ['register','vatId','businessId']) {
    if (clean(data[key])) imprint.append(node('p',t[key]+' · '+data[key]));
  }
  function section(title,...paragraphs) {
    privacy.append(node('h3',title));
    for (const paragraph of paragraphs) if (paragraph) privacy.append(node('p',paragraph));
  }
  section(t.hosting,...hosting.paragraphs);
  section(t.usage,t.app);
  section(t.language,t.auto,t.preference,t.purpose);
  section(t.contact,t.correspondence);
  section(t.links,t.external);
  section(t.rights,t.exercise);
  section(t.objection,t.object);
  section(t.authority,t.complaint);
  document.querySelector('.legal-museum').href = document.getElementById('museum').href;
  document.querySelector('.legal-license').href = document.getElementById('license').href;
}
