/* SIDENOR | STEEL IN MOTION - V10 company content + cinematic intro + artillery shell bodies.
   Sources: sidenor.gr (company, facilities, products, markets, history) and tathemeliodi.sidenor.gr ("Τα θεμελιώδη" campaign).
   Edit texts here (el / en). Figures are as published on those sites - check before each event. */
(function () {
  const D = window.SHOWROOM, t = (el, en) => ({ el, en });
  D.introOnStart = true;      // play the cinematic intro on start
  D.introOnIdle = true;       // ...and every time the kiosk returns to the attract screen

  // DEFENCE: shell bodies story (illustrative, empty steel bodies only)
  D.products.push({ id: 'DEF_SHELL', group: 'defence', industry: t('Άμυνα · Βλήματα', 'Defence · Shells'), name: t('Σώματα βλημάτων πυροβολικού', 'Artillery Shell Bodies'),
    intro: t('Ράβδοι SBQ θερμής έλασης και peeled από άνθρακα και χαμηλά κραματωμένους χάλυβες για σφυρηλάτηση και κατεργασία χαλύβδινων σωμάτων βλημάτων.', 'Hot rolled and peeled carbon and low-alloy SBQ bars for forging and machining steel shell bodies.'),
    stages: [
      { t: t('Ράβδοι SBQ', 'SBQ bars'), d: t('Ράβδοι θερμής έλασης & peeled, σε δέσμες.', 'Hot rolled & peeled bars, bundled.') },
      { t: t('Κοπή τεμαχίων', 'Cut billets'), d: t('Οι ράβδοι κόβονται σε τεμάχια για σφυρηλασία.', 'Bars are cut into billets for forging.') },
      { t: t('Σώμα βλήματος', 'Shell body'), d: t('Σφυρήλατο και κατεργασμένο χαλύβδινο σώμα - απεικόνιση χωρίς γόμωση και πυροκροτητή.', 'Forged and machined steel body - shown inert, without filling or fuze.') },
      { t: t('Αποθήκευση', 'Storage'), d: t('Τα σώματα αποθηκεύονται σε ράφια, όπως στη φωτογραφία του φυλλαδίου.', 'Bodies stored on racks, as in the brochure photo.') } ],
    photos: ['def_shell_bodies.jpg'] });
  // group map as a one-stage story
  D.products.push({ id: 'MAP', group: 'about', industry: t('Η SIDENOR', 'About SIDENOR'), name: t('6 εργοστάσια σε Ελλάδα & Βαλκάνια', '6 plants in Greece & the Balkans'),
    intro: t('Χαλυβουργεία σε Θεσσαλονίκη, Αλμυρό και Πέρνικ, έλαση στο Νίκολιτς, συγκολλήσεις στη Θεσσαλονίκη και παραγωγή στη Λεμεσό - με έδρα το Μαρούσι.', 'Steelworks in Thessaloniki, Almyros and Pernik, rolling in Nikolic, welding consumables in Thessaloniki and production in Limassol - head office in Marousi.'),
    stages: [{ t: t('Ο όμιλος στον χάρτη', 'The group on the map'), d: t('Αγγίξτε και περιστρέψτε τον χάρτη.', 'Touch and rotate the map.') }], photos: [] });

  D.about = {
    tagline: t('Χάλυβας που χτίζει το μέλλον', 'Steel building the future'),
    lead: t('Ο Όμιλος SIDENOR παράγει, επεξεργάζεται και εμπορεύεται προϊόντα χάλυβα - ο μεγαλύτερος Έλληνας παραγωγός, με ηγετική θέση στην Ελλάδα και τη Νοτιοανατολική Ευρώπη.', 'SIDENOR Group produces, processes and trades steel products - the largest Greek producer, with a leading position in Greece and South-East Europe.'),
    stats: [
      { v: 'Νο1', en: 'No.1', t: t('παραγωγός χάλυβα στα Βαλκάνια', 'steel producer in the Balkans') },
      { v: '100%', t: t('του χάλυβα από scrap', 'of steel made from scrap') },
      { v: '91%', t: t('ανακύκλωση αποβλήτων εργοστασίων', 'factory waste recycled') },
      { v: '3.600.000 t', en: '3,600,000 t', t: t('δυναμικότητα σε 6 εργοστάσια', 'capacity across 6 plants') },
      { v: '20.000', en: '20,000', t: t('θέσεις εργασίας άμεσα & έμμεσα', 'jobs, direct & indirect') },
      { v: '€250 εκ.', en: '€250 m', t: t('επενδύσεις 2015-2025', 'investments 2015-2025') } ],
    plants: [
      [t('ΣΙΔΕΝΟΡ Βιομηχανική Χάλυβα', 'SIDENOR Industrial Steel'), t('Θεσσαλονίκη, Ελλάδα', 'Thessaloniki, Greece'), t('Χαλυβουργείο - τήξη scrap σε ημιέτοιμα', 'Steelworks - scrap melted into semis')],
      [t('ΣΟΒΕΛ', 'SOVEL'), t('Αλμυρός Μαγνησίας, Ελλάδα', 'Almyros, Magnesia, Greece'), t('Χαλυβουργείο - τήξη scrap σε ημιέτοιμα', 'Steelworks - scrap melted into semis')],
      [t('STOMANA INDUSTRY', 'STOMANA INDUSTRY'), t('Πέρνικ, Βουλγαρία', 'Pernik, Bulgaria'), t('Χαλυβουργείο - λαμαρίνες Quarto & SBQ', 'Steelworks - quarto plates & SBQ')],
      [t('DOJRAN STEEL', 'DOJRAN STEEL'), t('Νίκολιτς, Βόρεια Μακεδονία', 'Nikolic, North Macedonia'), t('Έλαση - δομικοί χάλυβες (ανακαίνιση 2017)', 'Rolling mill - section steel (renewed 2017)')],
      [t('ΕΡΛΙΚΟΝ', 'ERLIKON'), t('Θεσσαλονίκη, Ελλάδα', 'Thessaloniki, Greece'), t('Ηλεκτρόδια, σύρματα & flux συγκόλλησης', 'Welding electrodes, wire & flux')],
      [t('DOMOPLEX', 'DOMOPLEX'), t('Λεμεσός, Κύπρος', 'Limassol, Cyprus'), t('Εγκατάσταση του ομίλου', 'Group facility')] ],
    products: [
      [t('Σύστημα οπλισμένου σκυροδέματος SD', 'SD reinforced concrete system'), t('Νευροχάλυβας SD (ευθύγραμμος, κουλούρες, ειδικά μήκη), πλέγματα, κολωνοπλέγματα, SIDEFIT, κλωβοί SIDEFOR, ίνες INOMIX, δικτυώματα', 'SD rebar (straight, coils, special lengths), mesh, column mesh, SIDEFIT, SIDEFOR cages, INOMIX fibres, lattice girders')],
      [t('Ειδικοί χάλυβες', 'Special steels'), t('SBQ θερμής έλασης, bright, Q&T', 'SBQ hot rolled, bright, Q&T')],
      [t('Δομικοί χάλυβες', 'Section steel'), t('Λάμες, τετράγωνα, στρογγυλά, γωνίες, UPN, IPE', 'Flats, squares, rounds, angles, UPN, IPE')],
      [t('Λαμαρίνες θερμής έλασης', 'Hot rolled plates'), t('Quarto, ναυπηγικές, δοχεία πίεσης, corten', 'Quarto, shipbuilding, pressure vessel, corten')],
      [t('Χονδρόσυρμα', 'Wire rod'), '-'], [t('Σφαίρες λειοτρίβησης', 'Grinding balls'), '-'],
      [t('Σωλήνες', 'Pipes'), t('Κοιλοδοκοί, υδρευτικοί, κατασκευαστικοί', 'Hollow sections, water supply, construction')],
      [t('Συρματουργήματα', 'Wire products'), t('Γαλβανισμένα πλέγματα, εξάγωνο πλέγμα, γαλβανισμένο & μαύρο σύρμα', 'Galvanised mesh, hexagonal mesh, galvanised & black wire')],
      [t('Συγκολλήσεις', 'Welding'), t('Επενδυμένα ηλεκτρόδια, σύρματα και flux', 'Coated electrodes, wires and flux')],
      [t('Λοιπά', 'Other'), t('Υνιά, συνδέσεις σιδηροτροχιών, λάμες βορίου', 'Ploughshares, rail connections, boron flats')] ],
    markets: [t('Κτίρια & κατασκευές', 'Buildings & construction'), t('Μηχανολογικές εφαρμογές', 'Mechanical & industrial'), t('Μεταφορές', 'Transport'), t('Ναυπηγική', 'Shipbuilding'), t('Ορυχεία', 'Mining'), t('Ενέργεια', 'Energy'), t('Αμυντική βιομηχανία', 'Defence industry')],
    fundamentals: { title: t('Τα θεμελιώδη.', 'The fundamentals.'), sub: t('Εκεί που στηρίζεται κάθε έργο.', 'Where every project stands.'), items: [
      [t('Στη μελέτη', 'In design'), t('Κάθε σχέδιο χρειάζεται γερές βάσεις: υλικά με εγγυημένη, σταθερή απόδοση και πλήρη τεχνική τεκμηρίωση.', 'Every design needs solid foundations: materials with guaranteed, stable performance and full technical documentation.')],
      [t('Στην επιλογή', 'In selection'), t('Συνεργασία που βασίζεται στην εμπιστοσύνη: μεγάλη γκάμα, αξιόπιστες παραδόσεις, άμεση τεχνική υποστήριξη.', 'Collaboration built on trust: a broad range, reliable deliveries, prompt technical support.')],
      [t('Στην εφαρμογή', 'On site'), t('Ποιότητα σε κάθε λεπτομέρεια: προϊόντα που βοηθούν να τηρείται πιστά η μελέτη και ο κανονισμός.', 'Quality in every detail: products that help the design and the code be followed faithfully.')],
      [t('Στην παραγωγή', 'In production'), t('Η αξιοπιστία χτίζεται στην παραγωγή: επενδύσεις σε τεχνολογία και ποιοτικός έλεγχος σε κάθε στάδιο.', 'Reliability is built in production: investment in technology and quality control at every stage.')],
      [t('Υποστήριξη 360°', '360° support'), t('Δίπλα σας σε κάθε βήμα, σε κάθε έργο - με την ΠΡΑΚΣΥΣ και ένα εκτεταμένο δίκτυο συνεργατών.', 'Beside you at every step of every project - with PRAKSYS and an extensive partner network.')] ],
      b500c: t('Χάλυβας οπλισμού B500C - ελληνικός, εγγυημένης και πιστοποιημένης ποιότητας. Προκατασκευασμένος οπλισμός: λιγότερα λάθη, ταχύτερη κατασκευή, χαμηλότερο κόστος εργασίας, χωρίς ελάχιστη ποσότητα.', 'B500C reinforcing steel - Greek, guaranteed and certified quality. Prefabricated reinforcement: fewer errors, faster construction, lower labour cost, no minimum order.') },
    history: [
      ['•', t('Ίδρυση ως Βιοχάλκο-Sanitas: σωλήνες ύδρευσης, θερμαντικά σώματα, λέβητες.', 'Founded as Viohalco-Sanitas: water pipes, radiators, boilers.')],
      ['•', t('ΣΟΒΕΛ: ξεκινά το χαλυβουργείο Αλμυρού· νευροχάλυβας SD υψηλής ολκιμότητας.', 'SOVEL: Almyros steelworks starts; high-ductility SD rebar launched.')],
      ['•', t('Πρώτη ελληνική χαλυβουργία με ISO 14001 (Θεσσαλονίκη, Αλμυρός).', 'First Greek steel company certified to ISO 14001 (Thessaloniki, Almyros).')],
      ['•', t('Νέο έλαστρο Stomana: 1.000.000 t/έτος επιμήκη προϊόντα.', 'New Stomana rolling mill: 1,000,000 t/yr long products.')],
      ['2015', t('Απαέρωση κενού (vacuum degassing) στη Stomana Industry.', 'Vacuum degassing starts at Stomana Industry.')],
      ['2016', t('Νέος επαγωγικός φούρνος επαναθέρμανσης στη Θεσσαλονίκη· βραβεία Environmental Awards.', 'New induction reheating furnace in Thessaloniki; Environmental Awards gold & silver.')],
      ['2017', t('Πλήρης ανακαίνιση ελάστρου Dojran Steel.', 'Dojran Steel rolling mill fully renewed.')],
      ['2019', t('Νέα γραμμή βαφής & επαναφοράς (Q&T) ειδικών χαλύβων στη Stomana.', 'New quenching & tempering line for special steels at Stomana.')],
      ['2021', t('Πρώτη εταιρεία στην Ελλάδα με Περιβαλλοντικές Δηλώσεις Προϊόντος (EPD).', 'First company in Greece to publish Environmental Product Declarations (EPD).')] ],
    tech: [[t('ΠΡΑΚΣΥΣ', 'PRAKSYS'), t('Τεχνολογίες χάλυβα για κατασκευές και τεχνική υποστήριξη έργων.', 'Steel technologies for construction and project technical support.')], [t('ΕΛΚΕΜΕ', 'ELKEME'), t('Ελληνικό Κέντρο Έρευνας Μετάλλων.', 'Hellenic Research Centre for Metals.')], ['DAIDO', t('Συνεργασία Ε&Α με την Daido Steel.', 'R&D collaboration with Daido Steel.')]],
    ui: { el: { banner: 'Η SIDENOR', bannerLead: 'Νο1 στα Βαλκάνια · 6 εργοστάσια · 100% scrap - ο όμιλος με μια ματιά.', tabs: ['Επισκόπηση', 'Εργοστάσια', 'Προϊόντα & αγορές', 'Τα θεμελιώδη', 'Ιστορία & βιωσιμότητα'], map: 'Δείτε τον χάρτη σε 3D', markets: 'Αγορές', products: 'Προϊόντα', tech: 'Τεχνολογία & Ε&Α', history: 'Σταθμοί', intro: 'Εισαγωγή', skip: 'Αγγίξτε για παράλειψη' },
          en: { banner: 'ABOUT SIDENOR', bannerLead: 'No.1 in the Balkans · 6 plants · 100% scrap - the group at a glance.', tabs: ['Overview', 'Plants', 'Products & markets', 'The fundamentals', 'History & sustainability'], map: 'See the map in 3D', markets: 'Markets', products: 'Products', tech: 'Technology & R&D', history: 'Milestones', intro: 'Intro', skip: 'Touch to skip' } }
  };

  // cinematic intro: [story, stage, theme, seconds, camera {az0,az1,el0,el1,z0,z1}, big, small]
  D.intro = [
    ['PRODUCTION', 1, 'showroom', 4.5, { az0: .2, az1: .9, el0: .28, el1: .14, z0: 1.05, z1: .55 }, t('Από το scrap', 'From scrap'), t('σε νέο χάλυβα, κάθε μέρα', 'to new steel, every day')],
    ['PRODUCTION', 2, 'showroom', 4, { az0: -.4, az1: .3, el0: .35, el1: .2, z0: .9, z1: .6 }, t('100%', '100%'), t('του χάλυβα από ανακυκλωμένο scrap', 'of our steel made from recycled scrap')],
    ['PRODUCTION', 3, 'showroom', 4, { az0: 1.2, az1: .5, el0: .2, el1: .3, z0: .7, z1: .9 }, t('3.600.000 t', '3,600,000 t'), t('δυναμικότητα σε 6 εργοστάσια', 'capacity across 6 plants')],
    ['MAP', 0, 'showroom', 5, { az0: -.2, az1: .45, el0: 1.0, el1: .62, z0: 1.0, z1: .72 }, t('Νο1', 'No.1'), t('παραγωγός χάλυβα στα Βαλκάνια', 'steel producer in the Balkans')],
    ['REBAR', 3, 'showroom', 4, { az0: .9, az1: .2, el0: .15, el1: .35, z0: .75, z1: .95 }, t('Τα θεμελιώδη.', 'The fundamentals.'), t('Εκεί που στηρίζεται κάθε έργο.', 'Where every project stands.')],
    ['SP_WIND', 3, 'showroom', 4, { az0: .8, az1: 1.5, el0: .1, el1: .25, z0: .9, z1: .75 }, t('Ενέργεια', 'Energy'), t('λαμαρίνες για ανεμογεννήτριες', 'plates for wind turbines')],
    ['ROUND_BARS', 3, 'showroom', 4, { az0: .2, az1: .75, el0: .25, el1: .35, z0: .75, z1: .85 }, t('35%', '35%'), t('των SBQ κινεί τα υδραυλικά του κόσμου', 'of SBQ sales move the world\'s hydraulics')],
    ['DEF_NAVAL', 3, 'defence', 4, { az0: 1.4, az1: .7, el0: .1, el1: .2, z0: .85, z1: .7 }, t('Άμυνα & ασφάλεια', 'Defence & security'), t('αντοχή και ακρίβεια', 'strength and precision')] ];
})();
