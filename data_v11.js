/* SIDENOR | STEEL IN MOTION - V11 content: videos, Sustainability, Health & Safety, new cinematic intro.
   Sources: sidenor.gr (Sustainability: recycling, environment & energy, health & safety), tathemeliodi.sidenor.gr, SIDENOR videos.
   VIDEOS: copy an .mp4 (H.264) into app/media/video and a .jpg poster into app/media/video_posters, then add a line below. */
(function () {
  const D = window.SHOWROOM, t = (el, en) => ({ el, en });

  D.videos = [
    { file: 'consteel_technology.mp4', poster: 'consteel_technology.jpg', title: t('Τεχνολογία Consteel', 'Consteel technology'), desc: t('Συνεχής τροφοδοσία και προθέρμανση του scrap στην κάμινο ηλεκτρικού τόξου.', 'Continuous charging and preheating of scrap into the electric arc furnace.'), tags: ['production', 'sustainability'], products: ['PRODUCTION', 'MELT'] },
    { file: 'dany_the_robot.mp4', poster: 'dany_the_robot.jpg', title: t('DANY - ο ρομποτικός επιθεωρητής', 'DANY - the inspection robot'), desc: t('10.000 επιθεωρήσεις τον μήνα · 1.400 ώρες λιγότερη επιβάρυνση των χειριστών τον χρόνο.', '10,000 inspections a month · 1,400 fewer operator hours a year.'), tags: ['safety', 'innovation'], products: ['SAFETY'] }
  ];

  // PRODUCTION now starts with the animated scrap charging & melting scene
  const pr = D.products.find(p => p.id === 'PRODUCTION');
  pr.stages[1] = { t: t('Φόρτωση & τήξη', 'Charging & melting'), d: t('Ο γερανός ρίχνει το scrap στη συνεχή τροφοδοσία, το τόξο το λιώνει και ο υγρός χάλυβας χύνεται στον κάδο.', 'The crane drops scrap onto the continuous feed, the arc melts it and liquid steel is tapped into the ladle.') };
  D.products.push(
    { id: 'MELT', group: 'info', industry: t('Παραγωγή', 'Production'), name: t('Από το scrap στον υγρό χάλυβα', 'From scrap to liquid steel'), intro: t('Φόρτωση, συνεχής τροφοδοσία Consteel, ηλεκτρικό τόξο, χύτευση στον κάδο.', 'Charging, Consteel continuous feed, electric arc, tapping into the ladle.'), stages: [{ t: t('Χαλυβουργείο σε λειτουργία', 'Melt shop in action'), d: t('Δείτε και την ταινία Consteel.', 'See also the Consteel film.') }], photos: [] },
    { id: 'CIRCULAR', group: 'info', industry: t('Βιωσιμότητα', 'Sustainability'), name: t('Κυκλική οικονομία του χάλυβα', 'Circular economy of steel'), intro: t('Scrap → τήξη → ημιέτοιμα → οπλισμός → κτίρια → ανακύκλωση → ξανά scrap.', 'Scrap → melting → billets → rebar → buildings → recycling → scrap again.'), stages: [{ t: t('Ο κύκλος που δεν τελειώνει', 'The never-ending loop'), d: t('Ο χάλυβας ανακυκλώνεται ξανά και ξανά χωρίς απώλεια ιδιοτήτων.', 'Steel is recycled again and again without losing its properties.') }], photos: [] },
    { id: 'SAFETY', group: 'info', industry: t('Υγεία & ασφάλεια', 'Health & safety'), name: t('DANY - ρομποτική επιθεώρηση', 'DANY - robotic inspection'), intro: t('Ο τετράποδος ρομποτικός επιθεωρητής περιπολεί, σαρώνει και ελέγχει - και οι άνθρωποι μένουν μακριά από τον κίνδυνο.', 'The four-legged inspection robot patrols, scans and checks - keeping people away from hazards.'), stages: [{ t: t('Περιπολία επιθεώρησης', 'Inspection patrol'), d: t('Τα σημεία ελέγχου ανάβουν καθώς περνά το DANY.', 'Inspection points light up as DANY passes.') }], photos: [] }
  );

  D.hubs = {
    sustain: { color: '#6fbe44', title: t('Βιωσιμότητα', 'Sustainability'), tagline: t('Χάλυβας από χάλυβα.', 'Steel from steel.'), lead: t('Ο μεγαλύτερος ανακυκλωτής scrap στην Ελλάδα και από τους μεγαλύτερους στα Βαλκάνια - κάθε τόνος χάλυβα ξεκινά από υλικό που αλλιώς θα πήγαινε χαμένο.', 'The largest scrap recycler in Greece and one of the largest in the Balkans - every tonne of steel starts from material that would otherwise be wasted.'), bg: 'consteel_technology.jpg',
      tabs: [
        { t: t('Επισκόπηση', 'Overview'), blocks: [
          { type: 'stats', items: [['100%', t('του χάλυβα από scrap', 'of steel made from scrap')], ['2.400.000 t', t('ετήσια δυναμικότητα ανακύκλωσης scrap', 'annual scrap recycling capacity')], ['91%', t('ανακύκλωση αποβλήτων εργοστασίων', 'factory waste recycled')], ['2021', t('πρώτη EPD στην Ελλάδα', 'first EPD in Greece')], ['ISO 14001', t('και στα 3 χαλυβουργεία', 'at all 3 steelworks')], ['~15%', t('λιγότερη ενέργεια με Consteel (όπως στο βίντεο)', 'less energy with Consteel (as shown in the film)')]] },
          { type: 'go3d', items: [['CIRCULAR', 0, t('Κυκλική οικονομία σε 3D', 'Circular economy in 3D')], ['MELT', 0, t('Από το scrap στον υγρό χάλυβα', 'From scrap to liquid steel')]] },
          { type: 'videos', tag: 'sustainability' } ] },
        { t: t('Κυκλική οικονομία', 'Circular economy'), blocks: [
          { type: 'text', items: [t('Η ανακύκλωση μειώνει την κατανάλωση φυσικών πόρων, αξιοποιώντας υλικά που ήδη υπάρχουν.', 'Recycling reduces the depletion of natural resources by reusing materials that already exist.'), t('Συλλέγει με περιβαλλοντικά ορθό τρόπο μεγάλους όγκους scrap που αλλιώς θα ρύπαιναν και θα δημιουργούσαν προβλήματα υγιεινής, ασφάλειας και αισθητικής.', 'It collects, in an environmentally sound way, large volumes of scrap that would otherwise pollute and create hygiene, safety and visual problems.'), t('Τρία χαλυβουργεία - ΣΙΔΕΝΟΡ (Θεσσαλονίκη), ΣΟΒΕΛ (Αλμυρός), STOMANA (Πέρνικ) - μετατρέπουν το scrap σε τελικά προϊόντα χάλυβα.', 'Three steelworks - SIDENOR (Thessaloniki), SOVEL (Almyros), STOMANA (Pernik) - turn scrap into finished steel products.')] },
          { type: 'go3d', items: [['CIRCULAR', 0, t('Δείτε τον κύκλο σε 3D', 'See the loop in 3D')]] } ] },
        { t: t('Ενέργεια & εκπομπές', 'Energy & emissions'), blocks: [
          { type: 'cards', items: [
            [t('Συνεχής τροφοδοσία Consteel', 'Consteel continuous charging'), t('Το scrap προθερμαίνεται και τροφοδοτείται συνεχώς στην κάμινο.', 'Scrap is preheated and fed continuously into the furnace.')],
            [t('Επαγωγικοί φούρνοι επαναθέρμανσης', 'Induction reheating furnaces'), t('Επαγωγική επαναθέρμανση ημιέτοιμων σε Αλμυρό και Θεσσαλονίκη για εξοικονόμηση ενέργειας.', 'Induction reheating of billets in Almyros and Thessaloniki to save energy.')],
            [t('ISO 50001', 'ISO 50001'), t('Σύστημα διαχείρισης ενέργειας στη ΣΟΒΕΛ.', 'Energy management system at SOVEL.')],
            [t('Φυσικό αέριο & παρακολούθηση', 'Natural gas & monitoring'), t('Κυρίως φυσικό αέριο, συνεχής παρακολούθηση εκπομπών καμινάδων, σκόνη εντός ορίων.', 'Mainly natural gas, continuous stack monitoring, dust within limits.')] ] },
          { type: 'videos', tag: 'production' } ] },
        { t: t('Νερό & απόβλητα', 'Water & waste'), blocks: [
          { type: 'cards', items: [
            [t('Κλειστό κύκλωμα νερού', 'Closed water loop'), t('Θεσσαλονίκη: ανακύκλωση του νερού ψύξης της σκωρίας της καμίνου.', 'Thessaloniki: recycling of the water used to cool EAF slag.')],
            [t('Αντίστροφη όσμωση', 'Reverse osmosis'), t('Αλμυρός: παραγωγή νερού από υφάλμυρο, μειώνοντας τη χρήση γλυκού νερού (από το 2008).', 'Almyros: water produced from brackish water, reducing fresh-water use (since 2008).')],
            [t('Ιεραρχία αποβλήτων', 'Waste hierarchy'), t('Αποφυγή → επαναχρησιμοποίηση → ανακύκλωση → ανάκτηση ενέργειας → υπεύθυνη διάθεση.', 'Avoid → reuse → recycle → energy recovery → responsible disposal.')],
            [t('91% ανακύκλωση', '91% recycled'), t('των αποβλήτων των εργοστασίων.', 'of factory waste.')] ] } ] },
        { t: t('Πιστοποιήσεις & EPD', 'Certificates & EPD'), blocks: [
          { type: 'cards', items: [
            [t('ISO 14001:2015', 'ISO 14001:2015'), t('ΣΙΔΕΝΟΡ, ΣΟΒΕΛ, STOMANA, DOJRAN STEEL.', 'SIDENOR, SOVEL, STOMANA, DOJRAN STEEL.')],
            [t('ISO 50001', 'ISO 50001'), t('ΣΟΒΕΛ.', 'SOVEL.')],
            [t('Suststeel', 'Suststeel'), t('Πιστοποιητικό συστήματος διαχείρισης βιωσιμότητας - ΣΙΔΕΝΟΡ & ΣΟΒΕΛ.', 'Sustainability management system certificate - SIDENOR & SOVEL.')],
            [t('EPD - Περιβαλλοντικές Δηλώσεις Προϊόντος', 'EPD - Environmental Product Declarations'), t('Η πρώτη εταιρεία στην Ελλάδα με EPD για τα προϊόντα της (2021).', 'The first company in Greece to publish EPDs for its products (2021).')],
            [t('Πρώτη στην Ελλάδα με ISO 14001', 'First in Greece with ISO 14001'), t('Η πρώτη ελληνική χαλυβουργία με πιστοποίηση περιβαλλοντικής διαχείρισης.', 'The first Greek steel company certified for environmental management.')],
            [t('Εκθέσεις', 'Reports'), t('Απολογισμοί Βιώσιμης Ανάπτυξης, TCFD, πολιτικές ESG - στο sidenor.gr.', 'Sustainability reports, TCFD, ESG policies - on sidenor.gr.')] ] } ] } ] },
    safety: { color: '#f2b200', title: t('Υγεία & Ασφάλεια', 'Health & Safety'), tagline: t('Η ασφάλεια πρώτα. Πάντα.', 'Safety first. Always.'), lead: t('«Η αριστεία στην ασφάλεια και την υγεία φέρνει και άριστα επιχειρηματικά αποτελέσματα.» Προϋπόθεση για συνεχή βελτίωση είναι η συμμετοχή όλων.', '"Excellence in safety and health brings excellent business results." Everyone\'s participation is the prerequisite for continuous improvement.'), bg: 'dany_the_robot.jpg',
      tabs: [
        { t: t('Επισκόπηση', 'Overview'), blocks: [
          { type: 'stats', items: [['1η', t('ελληνική χαλυβουργία με σύστημα Υ&Α σε όλες τις δραστηριότητες', 'Greek steel company with an H&S system across all activities')], ['ISO 45001', t('ΣΙΔΕΝΟΡ Θεσσαλονίκη · DOJRAN STEEL', 'SIDENOR Thessaloniki · DOJRAN STEEL')], ['10.000', t('επιθεωρήσεις / μήνα από το DANY', 'inspections / month by DANY')], ['1.400 h', t('λιγότερη επιβάρυνση χειριστών / έτος', 'fewer operator hours / year')]] },
          { type: 'go3d', items: [['SAFETY', 0, t('Το DANY σε 3D', 'DANY in 3D')]] },
          { type: 'videos', tag: 'safety' } ] },
        { t: t('Πολιτική', 'Policy'), blocks: [
          { type: 'list', items: [t('Η υγεία και η ασφάλεια είναι προτεραιότητα της Διοίκησης, με συνεργασία και συμμετοχή όλων.', 'Health and safety is a management priority, built on cooperation and everyone\'s participation.'), t('Συμμόρφωση με τη νομοθεσία και τα πρότυπα, με ανθρώπινους, τεχνολογικούς και οικονομικούς πόρους.', 'Compliance with law and standards, backed by human, technological and financial resources.'), t('Συνεχής αναγνώριση κινδύνων και εκτίμηση επικινδυνότητας.', 'Continuous hazard identification and risk assessment.'), t('Πρόληψη, συνεχής βελτίωση, ο άνθρωπος στο κέντρο - με συμμετοχή εργαζομένων και εργολάβων.', 'Prevention, continuous improvement, people at the centre - with employees and contractors.'), t('Κάθε συμβάν και παρ\' ολίγον ατύχημα καταγράφεται, διερευνάται και οδηγεί σε διορθωτικά μέτρα.', 'Every incident and near-miss is recorded, investigated and followed by corrective action.')] } ] },
        { t: t('Πρόληψη & υγεία', 'Prevention & health'), blocks: [
          { type: 'cards', items: [
            [t('Πρόληψη ατυχημάτων', 'Accident prevention'), t('Προγραμματισμένες επιθεωρήσεις, διερεύνηση συμβάντων, εκτίμηση κινδύνων, σύγχρονα ΜΑΠ, ασκήσεις έκτακτης ανάγκης.', 'Scheduled inspections, incident investigation, risk assessment, advanced PPE, emergency drills.')],
            [t('Επαγγελματική υγεία', 'Occupational health'), t('Παρακολούθηση βλαπτικών παραγόντων, ιατρικός έλεγχος για όλους, ιατρείο με ιατρό εργασίας.', 'Monitoring of harmful factors, health checks for everyone, clinic with occupational physician.')],
            [t('Τράπεζα αίματος & Α\' Βοήθειες', 'Blood bank & first aid'), t('Τράπεζα αίματος εργαζομένων και σεμινάρια πρώτων βοηθειών.', 'Employee blood bank and first-aid seminars.')],
            [t('Ρομποτική επιθεώρηση', 'Robotic inspection'), t('Το DANY αναλαμβάνει επαναλαμβανόμενους ελέγχους σε επικίνδυνα σημεία.', 'DANY takes over repetitive checks in hazardous areas.')] ] },
          { type: 'go3d', items: [['SAFETY', 0, t('Δείτε το DANY σε 3D', 'See DANY in 3D')]] } ] },
        { t: t('Εκπαίδευση', 'Training'), blocks: [
          { type: 'list', items: [t('Αιτίες ατυχημάτων, εργασία σε ύψος, πτώσεις & ολισθήσεις', 'Causes of accidents, work at height, falls & slips'), t('Ασκήσεις έκτακτης ανάγκης, πυρασφάλεια (Πυροσβεστική)', 'Emergency drills, fire safety (Fire Service)'), t('Ανυψώσεις & μετακίνηση φορτίων, γερανοί, κλαρκ', 'Lifting & load handling, cranes, forklifts'), t('Βιομηχανικά αέρια, οξυγονοκοπή, ηλεκτρικοί κίνδυνοι', 'Industrial gases, oxy-cutting, electrical hazards'), t('Πρώτες βοήθειες (ΕΚΑΒ, Ερυθρός Σταυρός)', 'First aid (EKAB, Red Cross)'), t('Πρόγραμμα 5S και συμπεριφορά στον χώρο εργασίας', '5S programme and workplace behaviour')] } ] } ] }
  };
  D.hubs.videos = { color: '#eaff3d', title: t('Βίντεο', 'Videos'), tagline: t('Η SIDENOR σε κίνηση.', 'SIDENOR in motion.'), lead: t('Ταινίες από την παραγωγή, την τεχνολογία και τους ανθρώπους μας.', 'Films from our production, technology and people.'), bg: 'consteel_technology.jpg', tabs: [{ t: t('Όλα τα βίντεο', 'All videos'), blocks: [{ type: 'videos' }] }] };

  D.menu = [
    ['about', t('Η SIDENOR', 'About SIDENOR'), t('Νο1 στα Βαλκάνια · 6 εργοστάσια', 'No.1 in the Balkans · 6 plants'), 'posters/MAP.jpg'],
    ['sustain', t('Βιωσιμότητα', 'Sustainability'), t('100% scrap · κυκλική οικονομία', '100% scrap · circular economy'), 'posters/CIRCULAR.jpg'],
    ['safety', t('Υγεία & Ασφάλεια', 'Health & Safety'), t('Η ασφάλεια πρώτα · DANY', 'Safety first · DANY'), 'posters/SAFETY.jpg'],
    ['stomana', t('Εφαρμογές STOMANA', 'STOMANA Applications'), t('SQ · SP · πελάτες', 'SQ · SP · customers'), 'posters/SBQ_CRANK.jpg'],
    ['defence', t('Άμυνα & Ασφάλεια', 'Defence & Security'), t('Ναυτικά · οχήματα · υδραυλικά', 'Naval · vehicles · hydraulics'), 'posters/DEF_ARMOUR.jpg'],
    ['videos', t('Βίντεο', 'Videos'), t('Consteel · DANY · παραγωγή', 'Consteel · DANY · production'), 'video_posters/consteel_technology.jpg']
  ];

  // new cinematic intro: [story, stage, theme, seconds, camera, big, small]
  D.intro = [
    ['MELT', 0, 'showroom', 4.2, { target: [-3.0, 1.4, 0], dist: 3.4, az0: 1.0, az1: .55, el0: .3, el1: .18, z0: 1.0, z1: .8 }, t('Scrap.', 'Scrap.'), t('Η πρώτη ύλη μας: 100% ανακυκλωμένη.', 'Our raw material: 100% recycled.')],
    ['MELT', 0, 'showroom', 4, { target: [.4, 1.9, 0], dist: 6.0, az0: -.35, az1: .3, el0: .42, el1: .3, z0: 1.0, z1: .78 }, t('Ηλεκτρικό τόξο.', 'Electric arc.'), t('Το scrap γίνεται υγρός χάλυβας.', 'Scrap becomes liquid steel.')],
    ['MELT', 0, 'showroom', 4, { target: [2.4, .95, 0], dist: 3.0, az0: .2, az1: .9, el0: .12, el1: .3, z0: 1.0, z1: .82 }, t('Υγρός χάλυβας.', 'Liquid steel.'), t('στον κάδο, έτοιμος για χύτευση', 'into the ladle, ready for casting')],
    ['PRODUCTION', 2, 'showroom', 3.6, { az0: -.4, az1: .3, el0: .35, el1: .2, z0: .9, z1: .6 }, t('3.600.000 t', '3,600,000 t'), t('δυναμικότητα σε 6 εργοστάσια', 'capacity across 6 plants')],
    ['MAP', 0, 'showroom', 5, { az0: -.15, az1: .3, el0: 1.05, el1: .75, z0: 1.05, z1: .72 }, t('Νο1', 'No.1'), t('παραγωγός χάλυβα στα Βαλκάνια', 'steel producer in the Balkans')],
    ['REBAR', 3, 'showroom', 3.6, { az0: .9, az1: .2, el0: .15, el1: .35, z0: .75, z1: .95 }, t('Τα θεμελιώδη.', 'The fundamentals.'), t('Εκεί που στηρίζεται κάθε έργο.', 'Where every project stands.')],
    ['ROUND_BARS', 3, 'showroom', 3.6, { az0: .2, az1: .75, el0: .25, el1: .35, z0: .75, z1: .85 }, t('35%', '35%'), t('των SBQ κινεί τα υδραυλικά του κόσμου', 'of SBQ sales move the world\'s hydraulics')],
    ['SP_WIND', 3, 'showroom', 3.6, { az0: .8, az1: 1.5, el0: .1, el1: .25, z0: .9, z1: .75 }, t('Ενέργεια.', 'Energy.'), t('λαμαρίνες για ανεμογεννήτριες', 'plates for wind turbines')],
    ['DEF_NAVAL', 3, 'defence', 3.6, { az0: 1.4, az1: .7, el0: .1, el1: .2, z0: .85, z1: .7 }, t('Άμυνα & ασφάλεια', 'Defence & security'), t('αντοχή και ακρίβεια', 'strength and precision')],
    ['CIRCULAR', 0, 'showroom', 3.8, { az0: .0, az1: .5, el0: .7, el1: .5, z0: .95, z1: .75 }, t('Χάλυβας από χάλυβα.', 'Steel from steel.'), t('ξανά και ξανά - κυκλική οικονομία', 'again and again - circular economy')] ];
})();
