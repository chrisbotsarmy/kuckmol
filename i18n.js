/* Kuck mol! - textes de l'interface en 4 langues (fr, en, de, lb) */
window.KM = window.KM || {};
KM.LANGS = ['lb', 'fr', 'de', 'en'];   /* ordre d'affichage ; la première est la langue par défaut du site */
KM.LANG_LABELS = { fr: 'Français', en: 'English', de: 'Deutsch', lb: 'Lëtzebuergesch' };

KM.T = {
  /* Référencement : titres et descriptions par langue (repris par build.js) */
  meta_title_home: { fr: 'Kuck mol! - Télé et radio luxembourgeoises en direct', en: 'Kuck mol! - Luxembourgish TV and radio, live and free', de: 'Kuck mol! - Luxemburger TV und Radio live, kostenlos', lb: 'Kuck mol! - Lëtzebuerger Tele a Radio, live a gratis' },
  meta_desc_home:  { fr: 'RTL Tele Lëtzebuerg, RTL Radio, Eldoradio, 100,7 : la télé et la radio du Luxembourg en direct, gratuitement. Idéal pour apprendre le luxembourgeois.', en: 'RTL Tele Lëtzebuerg, RTL Radio, Eldoradio, 100,7: TV and radio from Luxembourg, live and free. Ideal for learning Luxembourgish every day.', de: 'RTL Tele Lëtzebuerg, RTL Radio, Eldoradio, 100,7: Fernsehen und Radio aus Luxemburg, live und kostenlos. Ideal, um Luxemburgisch zu lernen.', lb: 'RTL Tele Lëtzebuerg, RTL Radio, Eldoradio, 100,7: Tele a Radio vu Lëtzebuerg, live a gratis. Ideal fir Lëtzebuergesch ze léieren.' },
  og_desc_home:    { fr: 'Toutes les chaînes et radios du Luxembourg en direct, gratuitement. Pour apprendre le luxembourgeois en l\'écoutant chaque jour.', en: 'Every TV channel and radio station from Luxembourg, live and free. Learn Luxembourgish by hearing it every day.', de: 'Alle Fernseh- und Radiosender aus Luxemburg, live und kostenlos. Luxemburgisch lernen, indem man es jeden Tag hört.', lb: 'All d\'Tele- a Radiosender vu Lëtzebuerg, live a gratis. Lëtzebuergesch léieren, andeems een et all Dag héiert.' },
  meta_desc_res:   { fr: 'Cours gratuits (LLO.lu, INLL), Sproochentest, dictionnaire LOD, podcasts, YouTube, applis : toutes les ressources pour apprendre le luxembourgeois.', en: 'Free courses (LLO.lu, INLL), Sproochentest, the LOD dictionary, podcasts, YouTube and apps: every resource you need to learn Luxembourgish.', de: 'Kostenlose Kurse (LLO.lu, INLL), Sproochentest, Wörterbuch LOD, Podcasts, YouTube und Apps: alle Ressourcen, um Luxemburgisch zu lernen.', lb: 'Gratis Couren (LLO.lu, INLL), Sproochentest, Dictionnaire LOD, Podcasten, YouTube an Appen: all d\'Ressourcë fir Lëtzebuergesch ze léieren.' },


  /* En-tête et pied de page */
  nav_tv:        { fr: 'Télé et radio', en: 'TV and radio', de: 'TV und Radio', lb: 'Tele a Radio' },
  nav_learn:     { fr: 'Apprendre', en: 'Learn', de: 'Lernen', lb: 'Léieren' },
  nav_blog:      { fr: 'Blog', en: 'Blog', de: 'Blog', lb: 'Blog' },
  nav_haut:      { fr: 'Aujourd\'hui', en: 'Today', de: 'Heute', lb: 'Haut' },
  nav_challenge: { fr: 'Challenge 2027', en: 'Challenge 2027', de: 'Challenge 2027', lb: 'Challenge 2027' },
  menu_label:    { fr: 'Menu', en: 'Menu', de: 'Menü', lb: 'Menü' },
  blog_h1:       { fr: 'Le blog', en: 'The blog', de: 'Der Blog', lb: 'De Blog' },
  blog_lead:     { fr: 'Des conseils pour apprendre le luxembourgeois, les coulisses du projet et ce qui se passe au Luxembourg.', en: 'Tips for learning Luxembourgish, news from the project and what is going on in Luxembourg.', de: 'Tipps zum Luxemburgischlernen, Neues aus dem Projekt und aus Luxemburg.', lb: 'Tipps fir Lëtzebuergesch ze léieren, Neiegkeeten aus dem Projet an aus Lëtzebuerg.' },
  blog_title_doc:{ fr: 'Blog : apprendre le luxembourgeois au quotidien', en: 'Blog: learning Luxembourgish day by day', de: 'Blog: Luxemburgisch lernen im Alltag', lb: 'Blog: Lëtzebuergesch léieren am Alldag' },
  meta_desc_blog:{ fr: 'Le blog de Kuck mol! : conseils et méthodes pour apprendre le luxembourgeois avec la télé et la radio, coulisses du projet et actualité du Luxembourg.', en: 'The Kuck mol! blog: tips and methods for learning Luxembourgish with TV and radio, news from the project and from Luxembourg.', de: 'Der Blog von Kuck mol!: Tipps und Methoden, um mit TV und Radio Luxemburgisch zu lernen, Neues aus dem Projekt und aus Luxemburg.', lb: 'De Blog vu Kuck mol!: Tipps a Methode fir mat Tele a Radio Lëtzebuergesch ze léieren, Neiegkeeten aus dem Projet an aus Lëtzebuerg.' },
  blog_read:     { fr: 'min de lecture', en: 'min read', de: 'Min. Lesezeit', lb: 'Min. Liesezäit' },
  blog_more:     { fr: 'À lire aussi', en: 'Read next', de: 'Auch interessant', lb: 'Och interessant' },
  blog_readmore: { fr: 'Lire l\'article', en: 'Read the article', de: 'Artikel lesen', lb: 'Artikel liesen' },
  cat_apprendre: { fr: 'Apprendre', en: 'Learning', de: 'Lernen', lb: 'Léieren' },
  cat_projet:    { fr: 'Le projet', en: 'The project', de: 'Das Projekt', lb: 'De Projet' },
  cat_actu:      { fr: 'Luxembourg', en: 'Luxembourg', de: 'Luxemburg', lb: 'Lëtzebuerg' },
  lang_label:    { fr: 'Langue du site', en: 'Site language', de: 'Sprache der Seite', lb: 'Sprooch vum Site' },
  tagline:       { fr: 'Télé et radio en luxembourgeois', en: 'TV and radio in Luxembourgish', de: 'TV und Radio auf Luxemburgisch', lb: 'Tele a Radio op Lëtzebuergesch' },
  foot_about:    { fr: 'Un projet bénévole pour toutes celles et tous ceux qui apprennent le luxembourgeois.', en: 'A volunteer project for everyone learning Luxembourgish.', de: 'Ein ehrenamtliches Projekt für alle, die Luxemburgisch lernen.', lb: 'E benevolle Projet fir all déi, déi Lëtzebuergesch léieren.' },
  foot_contact:  { fr: 'Une question ?', en: 'A question?', de: 'Eine Frage?', lb: 'Eng Fro?' },
  foot_free: { fr: 'Site 100 % gratuit et bénévole : aucune publicité, aucun abonnement, aucun revenu.', en: '100% free, volunteer-run site: no advertising, no subscription, no revenue.', de: '100 % kostenlose, ehrenamtliche Seite: keine Werbung, kein Abo, keine Einnahmen.', lb: '100 % gratis a benevole Site: keng Reklamm, keen Abonnement, keng Recetten.' },
  foot_legal: { fr: 'Kuck mol! ne diffuse aucune vidéo : le site renvoie uniquement vers les flux que les chaînes et les radios diffusent elles-mêmes gratuitement sur Internet. Site indépendant, sans lien avec les chaînes et organismes cités.', en: 'Kuck mol! hosts no video: it only links to the streams that channels and stations broadcast freely on the internet themselves. Independent site, not affiliated with the channels and organisations listed.', de: 'Kuck mol! verbreitet keine Videos: Die Seite verlinkt nur auf Streams, die die Sender selbst kostenlos im Internet ausstrahlen. Unabhängige Seite, ohne Verbindung zu den genannten Sendern und Einrichtungen.', lb: 'Kuck mol! verbreet keng Videoen: De Site verlinkt just op Streams, déi d\'Sender selwer gratis um Internet ausstralen. Onofhängege Site, ouni Verbindung mat de genannte Sender an Organisatiounen.' },
  legal_title: { fr: 'Mentions légales et confidentialité', en: 'Legal notice and privacy', de: 'Rechtliche Hinweise und Datenschutz', lb: 'Rechtlech Hiweiser an Dateschutz' },
  meta_desc_legal: { fr: 'Qui édite Kuck mol!, quels flux sont repris, comment demander un retrait et ce que le site fait (et ne fait pas) de vos données.', en: 'Who runs Kuck mol!, which streams are listed, how to request a removal and what the site does (and does not do) with your data.', de: 'Wer Kuck mol! betreibt, welche Streams aufgeführt sind, wie Sie eine Entfernung beantragen und was die Seite mit Ihren Daten macht (und nicht macht).', lb: 'Wie Kuck mol! mécht, wéi eng Streame gewise ginn, wéi een eng Läschung ufroe kann a wat de Site mat Ären Date mécht (an net mécht).' },
  legal_lead: { fr: 'Un site simple, gratuit et transparent. Voici comment il fonctionne.', en: 'A simple, free and transparent site. Here is how it works.', de: 'Eine einfache, kostenlose und transparente Seite. So funktioniert sie.', lb: 'En einfachen, gratis an transparente Site. Sou funktionéiert en.' },
  legal_h_who: { fr: 'Qui édite ce site', en: 'Who runs this site', de: 'Wer diese Seite betreibt', lb: 'Wie mécht dëse Site' },
  legal_who: { fr: 'Kuck mol! est un projet personnel et bénévole, édité à titre privé depuis le Luxembourg. Il n\'a aucun but lucratif : pas de publicité, pas d\'abonnement, pas de revenu. Contact :', en: 'Kuck mol! is a personal, volunteer project run privately from Luxembourg. It is non-profit: no advertising, no subscription, no revenue. Contact:', de: 'Kuck mol! ist ein persönliches, ehrenamtliches Projekt, das privat von Luxemburg aus betrieben wird. Es verfolgt keinen Gewinnzweck: keine Werbung, kein Abo, keine Einnahmen. Kontakt:', lb: 'Kuck mol! ass e perséinlechen a benevolle Projet, dee privat vu Lëtzebuerg aus gemaach gëtt. Et gëtt kee Gewënn gemaach: keng Reklamm, keen Abonnement, keng Recetten. Kontakt:' },
  legal_h_streams: { fr: 'Les chaînes et les radios', en: 'The channels and stations', de: 'Die Sender', lb: 'D\'Senderen' },
  legal_streams: { fr: 'Kuck mol! n\'héberge et ne rediffuse aucun programme. Le site renvoie uniquement vers les flux que les chaînes et les radios diffusent elles-mêmes, gratuitement et publiquement, sur Internet. Les chaînes payantes ou réservées aux abonnés n\'y figurent pas. Et il y a déjà largement de quoi faire : le Luxembourg offre gratuitement un large choix de télés et de radios pour entendre la langue tous les jours.', en: 'Kuck mol! neither hosts nor rebroadcasts any programme. The site only links to the streams that channels and radio stations broadcast themselves, freely and publicly, on the internet. Pay channels and subscriber-only channels are not listed. And there is already plenty to enjoy: Luxembourg offers a wide choice of free TV and radio for hearing the language every day.', de: 'Kuck mol! speichert und verbreitet keine Sendungen. Die Seite verlinkt nur auf Streams, die Fernseh- und Radiosender selbst kostenlos und öffentlich im Internet ausstrahlen. Bezahlsender und Sender nur für Abonnenten sind nicht aufgeführt. Und das Angebot ist schon groß: Luxemburg bietet kostenlos eine breite Auswahl an Fernsehen und Radio, um die Sprache jeden Tag zu hören.', lb: 'Kuck mol! späichert a verbreet keng Sendungen. De Site verlinkt just op Streams, déi d\'Tele- an d\'Radiosender selwer gratis an ëffentlech um Internet ausstralen. Bezuelsender a Sender just fir Abonnente sinn net dobäi. An et gëtt scho vill ze entdecken: Lëtzebuerg bitt gratis eng grouss Auswiel u Tele a Radio, fir d\'Sprooch all Dag ze héieren.' },
  legal_h_marks: { fr: 'Noms et logos', en: 'Names and logos', de: 'Namen und Logos', lb: 'Nimm a Logoen' },
  legal_marks: { fr: 'Les noms et les logos des chaînes et des radios appartiennent à leurs propriétaires. Ils servent uniquement à identifier chaque chaîne. Kuck mol! est un site indépendant, sans lien avec les chaînes et organismes cités.', en: 'The names and logos of the channels and stations belong to their owners. They are used only to identify each channel. Kuck mol! is an independent site, not affiliated with the channels and organisations listed.', de: 'Die Namen und Logos der Sender gehören ihren Inhabern. Sie dienen nur dazu, die einzelnen Sender zu erkennen. Kuck mol! ist eine unabhängige Seite, ohne Verbindung zu den genannten Sendern und Einrichtungen.', lb: 'D\'Nimm an d\'Logoe vun de Sender gehéieren hire Besëtzer. Si déngen just dozou, all Sender z\'erkennen. Kuck mol! ass en onofhängege Site, ouni Verbindung mat de genannte Sender an Organisatiounen.' },
  legal_h_removal: { fr: 'Demander une modification ou un retrait', en: 'Requesting a change or a removal', de: 'Änderung oder Entfernung beantragen', lb: 'Eng Ännerung oder eng Läschung ufroen' },
  legal_removal: { fr: 'Vous représentez une chaîne ou une radio et vous souhaitez une correction ou le retrait de votre flux ? Écrivez-nous, la demande sera traitée rapidement :', en: 'Do you represent a channel or a station and want a correction or your stream removed? Write to us and the request will be handled quickly:', de: 'Sie vertreten einen Sender und wünschen eine Korrektur oder die Entfernung Ihres Streams? Schreiben Sie uns, die Anfrage wird schnell bearbeitet:', lb: 'Dir vertriet e Sender a wëllt eng Korrektur oder datt Äre Stream ewechgeholl gëtt? Schreift eis, d\'Ufro gëtt séier behandelt:' },
  legal_h_data: { fr: 'Vos données', en: 'Your data', de: 'Ihre Daten', lb: 'Är Daten' },
  legal_data: { fr: 'Le site ne demande ni compte ni inscription et ne dépose aucun cookie : il n\'y a donc aucun bandeau à accepter. Pour savoir combien de personnes viennent et quelles pages sont lues, il utilise Umami, un outil de mesure sans cookie. Les visites sont comptées de façon anonyme : pas de profil, pas de suivi d\'un site à l\'autre, pas de publicité. Votre adresse IP sert uniquement à en déduire le pays et n\'est pas enregistrée. Seules des statistiques globales sont conservées, dans l\'Union européenne : pages vues, site de provenance, pays, type d\'appareil et de navigateur. Elles servent à une seule chose : savoir ce qui est utile, pour améliorer le site.', en: 'The site asks for no account and no sign-up, and sets no cookies: so there is no banner to accept. To know how many people visit and which pages are read, it uses Umami, a cookie-free analytics tool. Visits are counted anonymously: no profile, no tracking from one site to another, no advertising. Your IP address is only used to work out the country and is not stored. Only overall statistics are kept, in the European Union: pages viewed, referring site, country, type of device and browser. They serve one purpose: knowing what is useful, to improve the site.', de: 'Die Seite verlangt weder Konto noch Anmeldung und setzt keine Cookies: Es gibt also kein Banner zum Bestätigen. Um zu wissen, wie viele Menschen kommen und welche Seiten gelesen werden, nutzt sie Umami, ein Analysewerkzeug ohne Cookies. Die Besuche werden anonym gezählt: kein Profil, kein Tracking von einer Website zur anderen, keine Werbung. Ihre IP-Adresse dient nur dazu, das Land zu ermitteln, und wird nicht gespeichert. Aufbewahrt werden nur Gesamtstatistiken, in der Europäischen Union: aufgerufene Seiten, Herkunftsseite, Land, Geräte- und Browsertyp. Sie dienen einem einzigen Zweck: zu wissen, was nützlich ist, um die Seite zu verbessern.', lb: 'De Site freet kee Kont a keng Umeldung a setzt keng Cookien: Et gëtt also kee Banner fir z\'akzeptéieren. Fir ze wëssen, wéi vill Leit kommen a wéi eng Säite gelies ginn, benotzt en Umami, en Analyse-Outil ouni Cookien. D\'Visitte ginn anonym gezielt: kee Profil, keen Tracking vun engem Site op deen aneren, keng Reklamm. Är IP-Adress déngt just dozou, d\'Land erauszefannen, a gëtt net gespäichert. Et gi just global Statistike behalen, an der Europäescher Unioun: opgeruffe Säiten, Site vun deem ee kënnt, Land, Zort Apparat a Browser. Si hunn just een Zweck: ze wëssen, wat nëtzlech ass, fir de Site besser ze maachen.' },
  legal_h_store: { fr: 'Cookies et stockage dans votre navigateur', en: 'Cookies and storage in your browser', de: 'Cookies und Speicher in Ihrem Browser', lb: 'Cookien a Späicher an Ärem Browser' },
  legal_store: { fr: 'Voici la liste complète de ce que le site enregistre sur votre appareil.', en: 'Here is the complete list of what the site stores on your device.', de: 'Hier ist die vollständige Liste dessen, was die Seite auf Ihrem Gerät speichert.', lb: 'Hei ass déi komplett Lëscht vun deem, wat de Site op Ärem Apparat späichert.' },
  legal_th_name: { fr: 'Nom', en: 'Name', de: 'Name', lb: 'Numm' },
  legal_th_type: { fr: 'Type', en: 'Type', de: 'Art', lb: 'Zort' },
  legal_th_role: { fr: 'À quoi ça sert', en: 'What it is for', de: 'Wozu es dient', lb: 'Fir wat et do ass' },
  legal_th_time: { fr: 'Durée', en: 'Duration', de: 'Dauer', lb: 'Dauer' },
  legal_td_c_name: { fr: 'Aucun', en: 'None', de: 'Keine', lb: 'Keng' },
  legal_td_c_type: { fr: 'Cookie', en: 'Cookie', de: 'Cookie', lb: 'Cookie' },
  legal_td_c_role: { fr: 'Le site ne dépose aucun cookie : ni mesure, ni publicité, ni réseaux sociaux.', en: 'The site sets no cookies: no analytics, no advertising, no social networks.', de: 'Die Seite setzt keine Cookies: weder Analyse noch Werbung noch soziale Netzwerke.', lb: 'De Site setzt keng Cookien: keng Analyse, keng Reklamm, keng sozial Netzwierker.' },
  legal_td_none: { fr: 'Sans objet', en: 'Not applicable', de: 'Entfällt', lb: 'Fält ewech' },
  legal_td_l_type: { fr: 'Stockage local du navigateur', en: 'Browser local storage', de: 'Lokaler Speicher des Browsers', lb: 'Lokale Späicher vum Browser' },
  legal_td_l_role: { fr: 'Retenir la langue que vous avez choisie. Cette information reste dans votre navigateur et n\'est envoyée nulle part.', en: 'Remembering the language you chose. This information stays in your browser and is not sent anywhere.', de: 'Die gewählte Sprache merken. Diese Information bleibt in Ihrem Browser und wird nirgendwohin gesendet.', lb: 'Sech d\'Sprooch mierken, déi Dir gewielt hutt. Dës Informatioun bleift an Ärem Browser a gëtt néierens higeschéckt.' },
  legal_td_l_time: { fr: 'Jusqu\'à ce que vous l\'effaciez dans votre navigateur', en: 'Until you clear it in your browser', de: 'Bis Sie sie in Ihrem Browser löschen', lb: 'Bis Dir se an Ärem Browser läscht' },
  legal_h_tech: { fr: 'Services techniques', en: 'Technical services', de: 'Technische Dienste', lb: 'Technesch Servicer' },
  legal_tech: { fr: 'Le site est hébergé par GitHub Pages (GitHub, Inc.), qui traite des données techniques de connexion, dont votre adresse IP. Les polices et le lecteur vidéo sont hébergés sur le site lui-même. La mesure d\'audience est fournie par Umami (Umami Software, Inc.), avec des données hébergées dans l\'Union européenne. L\'aperçu en direct de la page d\'accueil et les chaînes ou radios que vous lancez se chargent directement depuis le serveur du diffuseur, qui reçoit alors votre adresse IP.', en: 'The site is hosted on GitHub Pages (GitHub, Inc.), which processes technical connection data, including your IP address. The fonts and the video player are hosted on the site itself. Analytics are provided by Umami (Umami Software, Inc.), with data hosted in the European Union. The live preview on the home page and the channels or stations you start load directly from the broadcaster\'s server, which then receives your IP address.', de: 'Die Seite wird bei GitHub Pages (GitHub, Inc.) gehostet; dort werden technische Verbindungsdaten verarbeitet, darunter Ihre IP-Adresse. Schriften und Videoplayer liegen auf der Seite selbst. Die Besuchsstatistik liefert Umami (Umami Software, Inc.), mit in der Europäischen Union gespeicherten Daten. Die Live-Vorschau auf der Startseite und die Sender, die Sie starten, werden direkt vom Server des Senders geladen, der dabei Ihre IP-Adresse erhält.', lb: 'De Site läit bei GitHub Pages (GitHub, Inc.); do ginn technesch Verbindungsdate verschafft, dorënner Är IP-Adress. D\'Schrëften an de Videoplayer leien um Site selwer. D\'Statistik vun de Visitte kënnt vun Umami (Umami Software, Inc.), mat Daten, déi an der Europäescher Unioun leien. D\'Live-Virschau op der Haaptsäit an d\'Sender, déi Dir start, ginn direkt vum Server vum Sender gelueden, deen dobäi Är IP-Adress kritt.' },
  legal_h_rights: { fr: 'Vos droits', en: 'Your rights', de: 'Ihre Rechte', lb: 'Är Rechter' },
  legal_rights: { fr: 'Vous pouvez demander l\'accès à vos données, leur rectification ou leur effacement, et vous opposer à leur traitement, en écrivant à l\'adresse ci-dessus. Vous pouvez aussi introduire une réclamation auprès de la Commission nationale pour la protection des données (CNPD), au Luxembourg.', en: 'You can ask to access, correct or erase your data, and object to its processing, by writing to the address above. You can also lodge a complaint with the National Commission for Data Protection (CNPD) in Luxembourg.', de: 'Sie können Auskunft über Ihre Daten, deren Berichtigung oder Löschung verlangen und der Verarbeitung widersprechen, indem Sie an die oben genannte Adresse schreiben. Sie können auch Beschwerde bei der Nationalen Kommission für den Datenschutz (CNPD) in Luxemburg einlegen.', lb: 'Dir kënnt Zougang zu Ären Daten, eng Korrektur oder eng Läschung ufroen an Iech géint d\'Verschaffung wieren, andeems Dir un d\'Adress hei uewe schreift. Dir kënnt och eng Reklamatioun bei der Nationaler Kommissioun fir den Dateschutz (CNPD) zu Lëtzebuerg maachen.' },
  legal_h_credits: { fr: 'Photos', en: 'Photos', de: 'Fotos', lb: 'Fotoen' },
  legal_credits: { fr: 'Les photos du site viennent de Wikimedia Commons et sont utilisées sous licence Creative Commons. Les auteurs et les licences sont indiqués en bas des pages concernées.', en: 'The photos on the site come from Wikimedia Commons and are used under Creative Commons licences. The authors and licences are shown at the bottom of the pages concerned.', de: 'Die Fotos der Seite stammen von Wikimedia Commons und werden unter Creative-Commons-Lizenzen verwendet. Urheber und Lizenzen stehen unten auf den jeweiligen Seiten.', lb: 'D\'Fotoe vum Site kommen vu Wikimedia Commons a gi mat Creative-Commons-Lizenze benotzt. D\'Auteuren an d\'Lizenze stinn ënnen op de jeeweilege Säiten.' },
  faq_q7: { fr: 'Pourquoi toutes les chaînes ne sont-elles pas là ?', en: 'Why are some channels missing?', de: 'Warum fehlen manche Sender?', lb: 'Firwat feelen e puer Sender?' },
  faq_a7: { fr: 'Kuck mol! ne reprend que les chaînes et les radios qui diffusent elles-mêmes gratuitement sur Internet. Les chaînes payantes ou réservées aux abonnés n\'y figurent pas. Et c\'est déjà beaucoup : le Luxembourg offre gratuitement un large choix de télés et de radios, largement de quoi apprendre la langue.', en: 'Kuck mol! only lists the channels and stations that broadcast freely on the internet themselves. Pay channels and subscriber-only channels are not included. And that is already a lot: Luxembourg offers a wide choice of free TV and radio, more than enough to learn the language.', de: 'Kuck mol! führt nur Sender auf, die selbst kostenlos im Internet ausstrahlen. Bezahlsender und Sender nur für Abonnenten sind nicht dabei. Und das ist schon viel: Luxemburg bietet kostenlos eine breite Auswahl an Fernsehen und Radio, mehr als genug, um die Sprache zu lernen.', lb: 'Kuck mol! weist just d\'Sender, déi selwer gratis um Internet ausstralen. Bezuelsender a Sender just fir Abonnente sinn net dobäi. An dat ass scho vill: Lëtzebuerg bitt gratis eng grouss Auswiel u Tele a Radio, méi wéi genuch fir d\'Sprooch ze léieren.' },
  /* Accueil : entrée de dictionnaire */
  entry_pos:     { fr: 'interjection', en: 'interjection', de: 'Interjektion', lb: 'Interjektioun' },
  entry_s1:      { fr: 'Regarde voir !', en: 'Have a look!', de: 'Schau mal!', lb: 'Ausrop, fir een op eppes opmierksam ze maachen.' },
  entry_s2:      { fr: 'La télé et la radio luxembourgeoises en direct, gratuites, pour apprendre la langue en l\'écoutant tous les jours.', en: 'Luxembourgish TV and radio, live and free, to learn the language by hearing it every day.', de: 'Luxemburgisches Fernsehen und Radio, live und kostenlos, um die Sprache jeden Tag zu hören und zu lernen.', lb: 'Lëtzebuerger Tele a Radio, live a gratis, fir d\'Sprooch ze léieren, andeems een se all Dag héiert.' },
  hero_watch:    { fr: 'Regarder RTL Tele Lëtzebuerg', en: 'Watch RTL Tele Lëtzebuerg', de: 'RTL Tele Lëtzebuerg ansehen', lb: 'RTL Tele Lëtzebuerg kucken' },
  hero_phone:    { fr: 'Sur mon téléphone', en: 'On my phone', de: 'Auf meinem Handy', lb: 'Op mengem Handy' },
  live:          { fr: 'En direct', en: 'Live', de: 'Live', lb: 'Live' },
  player_hint:   { fr: 'Touchez pour lancer le direct', en: 'Tap to start the live stream', de: 'Tippen, um den Livestream zu starten', lb: 'Dréck, fir de Live ze starten' },
  player_close:  { fr: 'Fermer', en: 'Close', de: 'Schließen', lb: 'Zoumaachen' },
  player_error:  { fr: 'Cette chaîne ne démarre pas dans le navigateur. Essayez-la dans VLC avec le lien de la playlist, ou choisissez-en une autre.', en: 'This channel won\'t start in the browser. Try it in VLC with the playlist link, or pick another one.', de: 'Dieser Sender startet nicht im Browser. Versuchen Sie ihn in VLC mit dem Playlist-Link oder wählen Sie einen anderen.', lb: 'Dëse Sender start net am Browser. Probéier en am VLC mam Link vun der Playlist, oder huel en aneren.' },
  now_playing:   { fr: 'En cours', en: 'Now playing', de: 'Läuft gerade', lb: 'Leeft elo' },

  /* Guide des chaînes */
  guide_title:   { fr: 'Les chaînes', en: 'Channels', de: 'Sender', lb: 'D\'Sender' },
  guide_sub:     { fr: 'Touchez une chaîne pour la lancer. En premier : tout ce qui parle luxembourgeois.', en: 'Tap a channel to start it. First up: everything in Luxembourgish.', de: 'Tippen Sie auf einen Sender, um ihn zu starten. Ganz oben: alles auf Luxemburgisch.', lb: 'Dréck op e Sender, fir en ze starten. Uewen: alles op Lëtzebuergesch.' },
  grp_tv_lb:     { fr: 'Télé en luxembourgeois', en: 'TV in Luxembourgish', de: 'TV auf Luxemburgisch', lb: 'Tele op Lëtzebuergesch' },
  grp_radio_lb:  { fr: 'Radio en luxembourgeois', en: 'Radio in Luxembourgish', de: 'Radio auf Luxemburgisch', lb: 'Radio op Lëtzebuergesch' },
  grp_tv_other: { fr: 'Autres chaînes gratuites du Luxembourg', en: 'Other free channels from Luxembourg', de: 'Weitere kostenlose Sender aus Luxemburg', lb: 'Aner gratis Sender vu Lëtzebuerg' },
  grp_radio_other:{ fr: 'Autres radios du Luxembourg', en: 'Other radio stations in Luxembourg', de: 'Weitere Radiosender in Luxemburg', lb: 'Aner Radioen zu Lëtzebuerg' },
  kind_tv:       { fr: 'Télé', en: 'TV', de: 'TV', lb: 'Tele' },
  kind_radio:    { fr: 'Radio', en: 'Radio', de: 'Radio', lb: 'Radio' },
  vlc_only:      { fr: 'dans VLC uniquement', en: 'VLC only', de: 'nur in VLC', lb: 'just am VLC' },
  loading:       { fr: 'Chargement...', en: 'Loading...', de: 'Wird geladen...', lb: 'Gëtt gelueden...' },
  load_error:    { fr: 'La liste n\'a pas pu être chargée. Rechargez la page ou téléchargez la playlist.', en: 'The list could not be loaded. Reload the page or download the playlist.', de: 'Die Liste konnte nicht geladen werden. Laden Sie die Seite neu oder die Playlist herunter.', lb: 'D\'Lëscht konnt net gelueden ginn. Lued d\'Säit nei oder lued d\'Playlist erof.' },
  updated:       { fr: 'Liste mise à jour le', en: 'List updated on', de: 'Liste aktualisiert am', lb: 'Lëscht aktualiséiert den' },

  /* Téléphone et VLC */
  phone_title:   { fr: 'Sur votre téléphone ou ordinateur', en: 'On your phone or computer', de: 'Auf Ihrem Handy oder Computer', lb: 'Op Ärem Handy oder Computer' },
  phone_sub:     { fr: 'Avec l\'application gratuite VLC, le cône orange. Collez le lien une fois : la liste se met à jour toute seule.', en: 'With the free VLC app, the orange cone. Paste the link once and the list updates itself.', de: 'Mit der kostenlosen App VLC, dem orangen Hütchen. Einmal den Link einfügen, die Liste aktualisiert sich von selbst.', lb: 'Mat der gratis App VLC, dem orangen Hittchen. Pech de Link eemol an, d\'Lëscht aktualiséiert sech eleng.' },
  playlist_link: { fr: 'Lien de la playlist', en: 'Playlist link', de: 'Playlist-Link', lb: 'Link vun der Playlist' },
  copy:          { fr: 'Copier le lien', en: 'Copy link', de: 'Link kopieren', lb: 'Link kopéieren' },
  copied:        { fr: 'Lien copié', en: 'Link copied', de: 'Link kopiert', lb: 'Link kopéiert' },
  download:      { fr: 'Télécharger le fichier', en: 'Download the file', de: 'Datei herunterladen', lb: 'Fichier eroflueden' },
  dev_iphone:    { fr: 'iPhone et iPad', en: 'iPhone and iPad', de: 'iPhone und iPad', lb: 'iPhone an iPad' },
  dev_android:   { fr: 'Android', en: 'Android', de: 'Android', lb: 'Android' },
  dev_pc:        { fr: 'Ordinateur', en: 'Computer', de: 'Computer', lb: 'Computer' },
  store_ios:     { fr: 'Ouvrir l\'App Store', en: 'Open the App Store', de: 'App Store öffnen', lb: 'App Store opmaachen' },
  store_android: { fr: 'Ouvrir le Play Store', en: 'Open the Play Store', de: 'Play Store öffnen', lb: 'Play Store opmaachen' },
  store_pc:      { fr: 'Site officiel de VLC', en: 'Official VLC website', de: 'Offizielle VLC-Website', lb: 'Offiziellen VLC-Site' },
  ios_1: { fr: 'Installez « VLC media player » depuis l\'App Store. C\'est gratuit.', en: 'Install "VLC media player" from the App Store. It\'s free.', de: 'Installieren Sie „VLC media player“ aus dem App Store. Kostenlos.', lb: 'Installéier „VLC media player“ aus dem App Store. Et ass gratis.' },
  ios_2: { fr: 'Copiez le lien de la playlist avec le bouton ci-dessus.', en: 'Copy the playlist link with the button above.', de: 'Kopieren Sie den Playlist-Link mit dem Button oben.', lb: 'Kopéier de Link vun der Playlist mam Knäppchen uewendriwwer.' },
  ios_3: { fr: 'Dans VLC, ouvrez l\'onglet « Réseau », puis « Ouvrir un flux réseau ».', en: 'In VLC, open the "Network" tab, then "Open Network Stream".', de: 'Öffnen Sie in VLC den Tab „Netzwerk“, dann „Netzwerkstream öffnen“.', lb: 'Maach am VLC den Tab „Netzwierk“ op, duerno „Netzwierkstream opmaachen“.' },
  ios_4: { fr: 'Collez le lien et validez : la première chaîne démarre. Les boutons ⏭ et ⏮ changent de chaîne.', en: 'Paste the link and confirm: the first channel starts. The ⏭ and ⏮ buttons switch channels.', de: 'Link einfügen und bestätigen: Der erste Sender startet. Mit ⏭ und ⏮ wechseln Sie den Sender.', lb: 'Pech de Link an a bestäteg: Den éischte Sender start. Mat ⏭ an ⏮ wiessels de de Sender.' },
  and_1: { fr: 'Installez « VLC for Android » depuis le Play Store. C\'est gratuit.', en: 'Install "VLC for Android" from the Play Store. It\'s free.', de: 'Installieren Sie „VLC for Android“ aus dem Play Store. Kostenlos.', lb: 'Installéier „VLC for Android“ aus dem Play Store. Et ass gratis.' },
  and_2: { fr: 'Copiez le lien de la playlist avec le bouton ci-dessus.', en: 'Copy the playlist link with the button above.', de: 'Kopieren Sie den Playlist-Link mit dem Button oben.', lb: 'Kopéier de Link vun der Playlist mam Knäppchen uewendriwwer.' },
  and_3: { fr: 'Dans VLC, ouvrez l\'onglet « Plus », puis « Nouveau flux ».', en: 'In VLC, open the "More" tab, then "New stream".', de: 'Öffnen Sie in VLC den Tab „Mehr“, dann „Neuer Stream“.', lb: 'Maach am VLC den Tab „Méi“ op, duerno „Neie Stream“.' },
  and_4: { fr: 'Collez le lien et validez : la première chaîne démarre. Les boutons ⏭ et ⏮ changent de chaîne.', en: 'Paste the link and confirm: the first channel starts. The ⏭ and ⏮ buttons switch channels.', de: 'Link einfügen und bestätigen: Der erste Sender startet. Mit ⏭ und ⏮ wechseln Sie den Sender.', lb: 'Pech de Link an a bestäteg: Den éischte Sender start. Mat ⏭ an ⏮ wiessels de de Sender.' },
  pc_1:  { fr: 'Installez VLC depuis le site officiel (Windows et Mac).', en: 'Install VLC from the official website (Windows and Mac).', de: 'Installieren Sie VLC von der offiziellen Website (Windows und Mac).', lb: 'Installéier VLC vum offizielle Site (Windows a Mac).' },
  pc_2:  { fr: 'Copiez le lien de la playlist avec le bouton ci-dessus.', en: 'Copy the playlist link with the button above.', de: 'Kopieren Sie den Playlist-Link mit dem Button oben.', lb: 'Kopéier de Link vun der Playlist mam Knäppchen uewendriwwer.' },
  pc_3:  { fr: 'Dans VLC : menu Média, puis « Ouvrir un flux réseau » (Ctrl+N, ou Cmd+N sur Mac).', en: 'In VLC: Media menu, then "Open Network Stream" (Ctrl+N, or Cmd+N on Mac).', de: 'In VLC: Menü Medien, dann „Netzwerkstream öffnen“ (Strg+N, auf dem Mac Cmd+N).', lb: 'Am VLC: Menü Medien, duerno „Netzwierkstream opmaachen“ (Ctrl+N, um Mac Cmd+N).' },
  pc_4:  { fr: 'Collez le lien, cliquez sur Lire, puis Ctrl+L (Cmd+L) pour voir toutes les chaînes.', en: 'Paste the link, click Play, then Ctrl+L (Cmd+L) to see every channel.', de: 'Link einfügen, auf Wiedergabe klicken, dann Strg+L (Cmd+L) für alle Sender.', lb: 'Pech de Link an, klick op Ofspillen, duerno Ctrl+L (Cmd+L) fir all d\'Sender ze gesinn.' },

  /* Accueil : apprendre */
  learn_title:   { fr: 'Aller plus loin', en: 'Go further', de: 'Weiter lernen', lb: 'Méi wäit goen' },
  learn_sub:     { fr: 'Cours officiels, dictionnaires, podcasts, comptes à suivre : tout ce qu\'il faut pour apprendre, trié et vérifié.', en: 'Official courses, dictionaries, podcasts, accounts to follow: everything you need to learn, sorted and checked.', de: 'Offizielle Kurse, Wörterbücher, Podcasts, Accounts zum Folgen: alles zum Lernen, sortiert und geprüft.', lb: 'Offiziell Couren, Dictionnairen, Podcasten, Konte fir ze verfollegen: alles fir ze léieren, sortéiert a gepréift.' },
  learn_cta:     { fr: 'Voir toutes les ressources', en: 'See all resources', de: 'Alle Ressourcen ansehen', lb: 'All Ressourcen ukucken' },

  /* FAQ */
  faq_q5: { fr: 'Pourquoi VLC ?', en: 'Why VLC?', de: 'Warum VLC?', lb: 'Firwat VLC?' },
  faq_a5: { fr: 'VLC est gratuit, sans publicité et open source : son code est public, et il est développé par VideoLAN, une association à but non lucratif. Il lit presque tous les formats et il existe sur ordinateur, téléphone et tablette. C\'est devenu un standard pour regarder la télé et écouter la radio en direct.', en: 'VLC is free, ad-free and open source: its code is public and it is developed by VideoLAN, a non-profit organisation. It plays almost every format and runs on computers, phones and tablets. It has become a standard for watching live TV and listening to live radio.', de: 'VLC ist kostenlos, werbefrei und Open Source: Der Code ist öffentlich, entwickelt wird VLC von VideoLAN, einer gemeinnützigen Organisation. VLC spielt fast alle Formate ab und läuft auf Computer, Handy und Tablet. Für Live-TV und Live-Radio ist es zum Standard geworden.', lb: 'VLC ass gratis, ouni Reklamm an Open Source: De Code ass ëffentlech, an et gëtt vu VideoLAN entwéckelt, enger Associatioun ouni Gewënnzweck. VLC spillt bal all Formater of a leeft um Computer, um Handy an um Tablet. Fir Tele a Radio live ass et e Standard ginn.' },
  faq_q6: { fr: 'Où télécharger VLC ?', en: 'Where can I download VLC?', de: 'Wo kann ich VLC herunterladen?', lb: 'Wou kann ech VLC eroflueden?' },
  faq_a6: { fr: 'Toujours depuis les sources officielles, c\'est gratuit :', en: 'Always from the official sources, and it is free:', de: 'Immer aus den offiziellen Quellen, und kostenlos:', lb: 'Ëmmer vun den offizielle Quellen, an et ass gratis:' },
  vlc_dl_pc:      { fr: 'Ordinateur (Windows, Mac, Linux) : site officiel de VLC', en: 'Computer (Windows, Mac, Linux): official VLC website', de: 'Computer (Windows, Mac, Linux): offizielle VLC-Website', lb: 'Computer (Windows, Mac, Linux): offizielle VLC-Site' },
  vlc_dl_ios:     { fr: 'iPhone et iPad : App Store', en: 'iPhone and iPad: App Store', de: 'iPhone und iPad: App Store', lb: 'iPhone an iPad: App Store' },
  vlc_dl_android: { fr: 'Android : Play Store', en: 'Android: Play Store', de: 'Android: Play Store', lb: 'Android: Play Store' },
  faq_title:     { fr: 'Questions fréquentes', en: 'Frequently asked questions', de: 'Häufige Fragen', lb: 'Dacks gestallte Froen' },
  faq_q1: { fr: 'C\'est gratuit ? C\'est légal ?', en: 'Is it free? Is it legal?', de: 'Ist das kostenlos? Ist das legal?', lb: 'Ass dat gratis? Ass dat legal?' },
  faq_a1: { fr: 'Oui. Kuck mol! ne diffuse aucune vidéo : la liste contient seulement des liens vers les flux que les chaînes et les radios mettent elles-mêmes en accès libre sur Internet.', en: 'Yes. Kuck mol! hosts no video: the list only contains links to streams the channels and radio stations make freely available online themselves.', de: 'Ja. Kuck mol! verbreitet keine Videos: Die Liste enthält nur Links zu Streams, die Sender und Radios selbst frei im Internet anbieten.', lb: 'Jo. Kuck mol! verbreet keng Videoen: D\'Lëscht huet just Linken op Streams, déi d\'Sender an d\'Radioe selwer fräi um Internet ubidden.' },
  faq_q2: { fr: 'Une chaîne ne marche pas', en: 'A channel doesn\'t work', de: 'Ein Sender funktioniert nicht', lb: 'E Sender funktionéiert net' },
  faq_a2: { fr: 'Une chaîne peut être coupée un moment ou changer d\'adresse. Passez à la suivante. Certaines chaînes ne démarrent que dans VLC.', en: 'A channel can be off air for a while or change address. Move on to the next one. Some channels only start in VLC.', de: 'Ein Sender kann zeitweise aus sein oder seine Adresse ändern. Nehmen Sie den nächsten. Manche Sender starten nur in VLC.', lb: 'E Sender ka mol eng Zäit ewech sinn oder seng Adress änneren. Huel deen nächsten. Verschidde Sender starten nëmmen am VLC.' },
  faq_q3: { fr: 'Que veulent dire LB, FR, DE, EN ?', en: 'What do LB, FR, DE, EN mean?', de: 'Was bedeuten LB, FR, DE, EN?', lb: 'Wat bedeiten LB, FR, DE, EN?' },
  faq_a3: { fr: 'La langue de la chaîne : LB luxembourgeois, FR français, DE allemand, EN anglais.', en: 'The channel\'s language: LB Luxembourgish, FR French, DE German, EN English.', de: 'Die Sprache des Senders: LB Luxemburgisch, FR Französisch, DE Deutsch, EN Englisch.', lb: 'D\'Sprooch vum Sender: LB Lëtzebuergesch, FR Franséisch, DE Däitsch, EN Englesch.' },
  faq_q4: { fr: 'Comment progresser avec ?', en: 'How do I make progress with it?', de: 'Wie lerne ich damit am besten?', lb: 'Wéi léieren ech domat am beschten?' },
  faq_a4: { fr: 'Commencez par la radio en fond sonore, dans le bus ou en cuisinant. Puis regardez le journal de RTL Tele Lëtzebuerg : les images aident à comprendre.', en: 'Start with the radio in the background, on the bus or while cooking. Then watch the RTL Tele Lëtzebuerg news: the pictures help you understand.', de: 'Fangen Sie mit Radio im Hintergrund an, im Bus oder beim Kochen. Dann die Nachrichten auf RTL Tele Lëtzebuerg: Die Bilder helfen beim Verstehen.', lb: 'Fänk mam Radio am Hannergrond un, am Bus oder beim Kachen. Duerno de Journal op RTL Tele Lëtzebuerg: D\'Biller hëllefen beim Verstoen.' },

  /* Refonte : scène, rangées, bandeau */
  hero_title:  { fr: 'La télé et la radio luxembourgeoises, en direct.', en: 'Luxembourgish TV and radio, live.', de: 'Luxemburgisches Fernsehen und Radio, live.', lb: 'Lëtzebuerger Tele a Radio, live.' },
  hero_lede:   { fr: 'Kuck mol! rassemble sur une seule page les chaînes de télé et les radios du Luxembourg qui diffusent gratuitement en direct sur Internet : RTL Tele Lëtzebuerg, RTL Zwee, eldo.TV, RTL Radio, Radio 100,7, Eldoradio et des chaînes locales. C\'est gratuit, sans inscription ni publicité, sur téléphone, ordinateur et télé. Pour apprendre la langue en l\'écoutant chaque jour.', en: 'Kuck mol! brings together on one page the TV channels and radio stations from Luxembourg that stream free and live online: RTL Tele Lëtzebuerg, RTL Zwee, eldo.TV, RTL Radio, Radio 100,7, Eldoradio and local channels. Free, no sign-up and no ads, on your phone, computer and TV. Learn the language by hearing it every day.', de: 'Kuck mol! bündelt auf einer Seite die Fernseh- und Radiosender aus Luxemburg, die kostenlos live im Internet senden: RTL Tele Lëtzebuerg, RTL Zwee, eldo.TV, RTL Radio, Radio 100,7, Eldoradio und lokale Sender. Kostenlos, ohne Anmeldung und ohne Werbung, auf Handy, Computer und Fernseher. Die Sprache lernen, indem man sie jeden Tag hört.', lb: 'Kuck mol! bréngt op enger eenzeger Säit d\'Tele- a Radiosender vu Lëtzebuerg zesummen, déi gratis live um Internet ausstralen: RTL Tele Lëtzebuerg, RTL Zwee, eldo.TV, RTL Radio, Radio 100,7, Eldoradio a lokal Sender. Et ass gratis, ouni Umeldung an ouni Reklamm, um Handy, Computer an Tele. D\'Sprooch léieren, andeems een se all Dag héiert.' },
  hero_sound:  { fr: 'Regarder avec le son', en: 'Watch with sound', de: 'Mit Ton ansehen', lb: 'Mam Toun kucken' },
  hero_radio:  { fr: 'Écouter la radio', en: 'Listen to the radio', de: 'Radio hören', lb: 'Radio lauschteren' },
  on_air:      { fr: 'En direct sur', en: 'Live on', de: 'Live auf', lb: 'Live op' },
  mute:        { fr: 'Couper le son', en: 'Mute', de: 'Ton aus', lb: 'Toun aus' },
  unmute:      { fr: 'Activer le son', en: 'Unmute', de: 'Ton an', lb: 'Toun un' },
  fullscreen:  { fr: 'Plein écran', en: 'Full screen', de: 'Vollbild', lb: 'Vollbild' },
  playing:     { fr: 'En cours', en: 'Playing', de: 'Läuft', lb: 'Leeft' },
  pause:       { fr: 'Pause', en: 'Pause', de: 'Pause', lb: 'Paus' },
  play:        { fr: 'Lecture', en: 'Play', de: 'Abspielen', lb: 'Ofspillen' },
  sec_tv_sub:  { fr: 'Le journal, les magazines et le sport de RTL, les télés locales. Touchez une chaîne : elle démarre en haut de la page.', en: 'RTL news, magazines and sport, plus local channels. Tap a channel and it starts at the top of the page.', de: 'Nachrichten, Magazine und Sport von RTL, dazu lokale Sender. Tippen Sie auf einen Sender: Er startet oben auf der Seite.', lb: 'Den Journal, d\'Magazinner an de Sport vum RTL, dozou lokal Sender. Dréck op e Sender: hie start uewen op der Säit.' },
  sec_radio_sub:{ fr: 'Idéal en fond sonore : la radio continue pendant que vous parcourez le site.', en: 'Perfect in the background: the radio keeps playing while you browse.', de: 'Ideal im Hintergrund: Das Radio läuft weiter, während Sie surfen.', lb: 'Ideal am Hannergrond: de Radio leeft weider, wärend s de surfs.' },
  sec_other_sub: { fr: 'En anglais, pour suivre la vie du pays.', en: 'In English, to follow life in the country.', de: 'Auf Englisch, um das Leben im Land zu verfolgen.', lb: 'Op Englesch, fir d\'Liewen am Land ze verfollegen.' },
  band_title:  { fr: 'La méthode la plus simple : écouter tous les jours.', en: 'The simplest method: listen every day.', de: 'Die einfachste Methode: jeden Tag zuhören.', lb: 'Déi einfachst Method: all Dag nolauschteren.' },
  band_text:   { fr: 'La radio le matin, le journal de RTL le soir. Les images aident à comprendre, et l\'oreille s\'habitue aux sons, à la mélodie et aux expressions de tous les jours.', en: 'Radio in the morning, the RTL news in the evening. The pictures help you follow, and your ear gets used to the sounds, the melody and everyday expressions.', de: 'Morgens Radio, abends die RTL-Nachrichten. Die Bilder helfen beim Verstehen, und das Ohr gewöhnt sich an Klang, Melodie und Alltagsausdrücke.', lb: 'Moies Radio, owes de Journal vum RTL. D\'Biller hëllefen beim Verstoen, an d\'Ouer gewinnt sech un d\'Kläng, d\'Melodie an d\'Ausdréck vum Alldag.' },
  band_caption:{ fr: 'Villa Louvigny, ancien siège de Radio Luxembourg', en: 'Villa Louvigny, former home of Radio Luxembourg', de: 'Villa Louvigny, früherer Sitz von Radio Luxemburg', lb: 'Villa Louvigny, fréiere Sëtz vu Radio Lëtzebuerg' },
  learn_c1t:   { fr: 'Les cours officiels', en: 'Official courses', de: 'Offizielle Kurse', lb: 'Offiziell Couren' },
  learn_c1d:   { fr: 'LLO.lu, l\'INLL, les cours près de chez vous et le congé linguistique.', en: 'LLO.lu, the INLL, courses near you and language leave.', de: 'LLO.lu, das INLL, Kurse in Ihrer Nähe und Sprachurlaub.', lb: 'LLO.lu, den INLL, Couren no bei Iech an de Sproochenurlaub.' },
  learn_c2t:   { fr: 'Parler avec les gens', en: 'Speak with people', de: 'Mit Menschen sprechen', lb: 'Mat de Leit schwätzen' },
  learn_c2d:   { fr: 'Tables de conversation, tandems et associations pour pratiquer.', en: 'Conversation tables, tandems and associations to practise.', de: 'Gesprächsrunden, Tandems und Vereine zum Üben.', lb: 'Gespréichsronnen, Tandemen a Veräiner fir ze üben.' },
  learn_c3t:   { fr: 'Podcasts, musique, réseaux', en: 'Podcasts, music, social media', de: 'Podcasts, Musik, soziale Medien', lb: 'Podcasts, Musek, sozial Medien' },
  learn_c3d:   { fr: 'Max Feller et les comptes TikTok à suivre, les podcasts, la musique en luxembourgeois.', en: 'Max Feller and the TikTok accounts to follow, podcasts, music in Luxembourgish.', de: 'Max Feller und weitere TikTok-Accounts, Podcasts, Musik auf Luxemburgisch.', lb: 'De Max Feller an aner TikTok-Konten, Podcasten, Musek op Lëtzebuergesch.' },
  learn_more:  { fr: 'Les 76 ressources', en: 'All 76 resources', de: 'Alle 76 Ressourcen', lb: 'All 76 Ressourcen' },
  res_h1:      { fr: 'Apprendre le luxembourgeois', en: 'Learn Luxembourgish', de: 'Luxemburgisch lernen', lb: 'Lëtzebuergesch léieren' },
  credits:     { fr: 'Photos : Wikimedia Commons', en: 'Photos: Wikimedia Commons', de: 'Fotos: Wikimedia Commons', lb: 'Fotoen: Wikimedia Commons' },
  rail_label:  { fr: 'Chaînes en luxembourgeois', en: 'Channels in Luxembourgish', de: 'Sender auf Luxemburgisch', lb: 'Sender op Lëtzebuergesch' },
  open_site:   { fr: 'Ouvrir', en: 'Open', de: 'Öffnen', lb: 'Opmaachen' },

  /* Page ressources */
  res_title_doc: { fr: 'Apprendre le luxembourgeois : toutes les ressources', en: 'Learn Luxembourgish: every resource', de: 'Luxemburgisch lernen: alle Ressourcen', lb: 'Lëtzebuergesch léieren: all Ressourcen' },
  res_pos:       { fr: 'verbe', en: 'verb', de: 'Verb', lb: 'Verb' },
  res_s1:        { fr: 'apprendre', en: 'to learn', de: 'lernen', lb: 'sech eppes bäibréngen' },
  res_s2:        { fr: 'enseigner (le même mot sert pour les deux)', en: 'to teach (one word does both jobs)', de: 'lehren (ein Wort für beides)', lb: 'engem aneren eppes bäibréngen' },
  res_lead:      { fr: 'Cours officiels, aides de l\'État, dictionnaires, podcasts, vidéos, comptes à suivre et applis : la liste complète, triée et vérifiée.', en: 'Official courses, state support, dictionaries, podcasts, videos, accounts to follow and apps: the complete list, sorted and checked.', de: 'Offizielle Kurse, staatliche Förderung, Wörterbücher, Podcasts, Videos, Accounts zum Folgen und Apps: die komplette Liste, sortiert und geprüft.', lb: 'Offiziell Couren, Hëllefe vum Staat, Dictionnairen, Podcasten, Videoen, Konte fir ze verfollegen an Appen: déi komplett Lëscht, sortéiert a gepréift.' },
  start_title:   { fr: 'Par où commencer', en: 'Where to start', de: 'Wo anfangen', lb: 'Wou ufänken' },
  start_1t: { fr: 'Suivre un cours', en: 'Take a course', de: 'Einen Kurs machen', lb: 'E Cours maachen' },
  start_1d: { fr: 'LLO.lu, le cours en ligne gratuit de l\'État, niveau par niveau.', en: 'LLO.lu, the free state-run online course, level by level.', de: 'LLO.lu, der kostenlose staatliche Onlinekurs, Niveau für Niveau.', lb: 'LLO.lu, de gratis Online-Cours vum Staat, Niveau fir Niveau.' },
  start_2t: { fr: 'Écouter tous les jours', en: 'Listen every day', de: 'Jeden Tag zuhören', lb: 'All Dag nolauschteren' },
  start_2d: { fr: 'La radio en fond sonore, le journal de RTL le soir, ici sur Kuck mol!.', en: 'Radio in the background, the RTL news in the evening, right here on Kuck mol!.', de: 'Radio im Hintergrund, abends die RTL-Nachrichten, hier auf Kuck mol!.', lb: 'Radio am Hannergrond, owes de Journal op RTL, hei op Kuck mol!.' },
  start_3t: { fr: 'Chercher chaque mot', en: 'Look up every word', de: 'Jedes Wort nachschlagen', lb: 'All Wuert nokucken' },
  start_3d: { fr: 'LOD.lu, le dictionnaire officiel, avec la prononciation.', en: 'LOD.lu, the official dictionary, with pronunciation.', de: 'LOD.lu, das offizielle Wörterbuch, mit Aussprache.', lb: 'LOD.lu, den offiziellen Dictionnaire, mat der Aussprooch.' },
  fav_label:     { fr: 'Notre coup de cœur', en: 'Our favourite', de: 'Unser Favorit', lb: 'Eise Favorit' },
  fav_cta:       { fr: 'Voir sur TikTok', en: 'Watch on TikTok', de: 'Auf TikTok ansehen', lb: 'Op TikTok kucken' },
  search_ph:     { fr: 'Rechercher une ressource', en: 'Search resources', de: 'Ressource suchen', lb: 'Ressource sichen' },
  filter_free:   { fr: 'Gratuit seulement', en: 'Free only', de: 'Nur kostenlos', lb: 'Just gratis' },
  filter_expl:   { fr: 'Expliqué en', en: 'Explained in', de: 'Erklärt auf', lb: 'Erkläert op' },
  filter_all:    { fr: 'Toutes', en: 'Any', de: 'Alle', lb: 'All' },
  results_none:  { fr: 'Aucune ressource ne correspond. Effacez la recherche ou retirez un filtre.', en: 'No resource matches. Clear the search or remove a filter.', de: 'Keine Ressource passt. Suche löschen oder einen Filter entfernen.', lb: 'Keng Ressource passt. Läsch d\'Sich oder huel e Filter ewech.' },
  results_count: { fr: 'ressources', en: 'resources', de: 'Ressourcen', lb: 'Ressourcen' },
  results_one: { fr: 'ressource', en: 'resource', de: 'Ressource', lb: 'Ressource' },
  index_label:   { fr: 'Rubriques', en: 'Sections', de: 'Rubriken', lb: 'Rubriken' },
  p_free:      { fr: 'Gratuit', en: 'Free', de: 'Kostenlos', lb: 'Gratis' },
  p_paid:      { fr: 'Payant', en: 'Paid', de: 'Kostenpflichtig', lb: 'Bezuelt' },
  p_freemium:  { fr: 'Gratuit + options', en: 'Free + paid options', de: 'Gratis + Optionen', lb: 'Gratis + Optiounen' },
  p_aid:       { fr: 'Aide financière', en: 'Financial support', de: 'Förderung', lb: 'Finanziell Hëllef' },
  p_official:  { fr: 'Officiel', en: 'Official', de: 'Offiziell', lb: 'Offiziell' },
  p_tiktok:    { fr: 'TikTok', en: 'TikTok', de: 'TikTok', lb: 'TikTok' },
  p_instagram: { fr: 'Instagram', en: 'Instagram', de: 'Instagram', lb: 'Instagram' },
  res_missing: { fr: 'Il manque une ressource ? La liste est relue et complétée régulièrement.', en: 'Missing a resource? The list is reviewed and expanded regularly.', de: 'Fehlt eine Ressource? Die Liste wird regelmäßig geprüft und ergänzt.', lb: 'Feelt eng Ressource? D\'Lëscht gëtt reegelméisseg nogekuckt a completéiert.' },
  res_back_tv: { fr: 'Et pour l\'oreille : la télé et la radio en direct', en: 'And for your ear: live TV and radio', de: 'Und fürs Ohr: TV und Radio live', lb: 'A fir d\'Ouer: Tele a Radio live' }
};

/* Mesure d'audience sans cookie (Umami). Identifiant du site (Website ID) fourni par Umami. Vide = aucune mesure. */
KM.STATS_ID = '072e0dca-c37f-4c6a-a442-c09c1c9225fe';

/* Chaque langue a sa page : / (luxembourgeois, langue par défaut), /fr/, /de/, /en/. La langue vient de la page elle-même. */
KM.lang = (function(){
  var h = (document.documentElement.lang || '').slice(0, 2).toLowerCase();
  return KM.LANGS.indexOf(h) > -1 ? h : KM.LANGS[0];
})();

/* Adresse de la page courante dans une autre langue */
KM.url = function(l){
  /* chaque page annonce ses équivalents (balises hreflang) : c'est la référence, y compris pour le blog */
  var eq = document.querySelector && document.querySelector('link[rel="alternate"][hreflang="' + l + '"]');
  if (eq && eq.getAttribute('href')) { try { return new URL(eq.getAttribute('href'), location.href).pathname; } catch (e) {} }
  var page = /ressources\.html$/.test(location.pathname) ? 'ressources.html' : '';
  return (l === KM.LANGS[0] ? '/' : '/' + l + '/') + page;
};

/* Anciens liens en ?lang=xx, et choix de langue déjà enregistré : on envoie vers la bonne page */
(function(){
  var p = null, s = null, q = new URLSearchParams(location.search);
  if (q.has('lang')) p = q.get('lang');
  try { s = localStorage.getItem('km_lang'); } catch (e) {}
  var racine = !/^\/(fr|de|en)\//.test(location.pathname);
  var cible = (p && KM.LANGS.indexOf(p) > -1) ? p : (racine && !document.referrer && s && KM.LANGS.indexOf(s) > -1 ? s : null);
  if (cible && cible !== KM.lang) location.replace(KM.url(cible) + location.hash);
  else if (p) { q.delete('lang'); var r = q.toString(); history.replaceState(null, '', location.pathname + (r ? '?' + r : '') + location.hash); }
})();

KM.t = function(key){ var e = KM.T[key]; return e ? (e[KM.lang] || e.fr) : key; };
KM.pick = function(obj){ return obj ? (obj[KM.lang] || obj.fr) : ''; };

KM.apply = function(root){
  (root || document).querySelectorAll('[data-i18n]').forEach(function(el){ el.textContent = KM.t(el.getAttribute('data-i18n')); });
  (root || document).querySelectorAll('[data-i18n-attr]').forEach(function(el){
    el.getAttribute('data-i18n-attr').split(';').forEach(function(pair){
      var kv = pair.split(':'); el.setAttribute(kv[0], KM.t(kv[1]));
    });
  });
  document.querySelectorAll('.langues a').forEach(function(a){
    if (a.dataset.lang === KM.lang) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  });
};

document.addEventListener('DOMContentLoaded', function(){
  /* Le choix de langue est retenu pour la prochaine visite */
  document.querySelectorAll('.langues a').forEach(function(a){
    a.addEventListener('click', function(){
      try { localStorage.setItem('km_lang', a.dataset.lang); } catch (e) {}
      a.href = a.getAttribute('href').split('#')[0] + location.hash;
    });
  });
  KM.apply();

  /* Menu sur mobile : le bouton à trois barres ouvre et ferme la liste des pages */
  var nav = document.getElementById('nav'), burger = document.querySelector('.burger');
  if (nav && burger) {
    var ouvrir = function(oui){ nav.classList.toggle('ouvert', oui); burger.setAttribute('aria-expanded', oui ? 'true' : 'false'); };
    burger.addEventListener('click', function(e){ e.stopPropagation(); ouvrir(!nav.classList.contains('ouvert')); });
    document.addEventListener('click', function(e){ if (nav.classList.contains('ouvert') && !e.target.closest('#menu')) ouvrir(false); });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && nav.classList.contains('ouvert')) { ouvrir(false); burger.focus(); } });
    document.querySelectorAll('#menu a').forEach(function(a){ a.addEventListener('click', function(){ ouvrir(false); }); });
  }
});
