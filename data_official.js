/* SIDENOR | STEEL IN MOTION - V13 OFFICIAL FIGURES
   Source: Viohalco Corporate Presentation 2026, Steel segment (pages 54-64).
   This file is loaded last and overrides earlier figures so the showroom matches the official presentation. */
(function () {
  const D = window.SHOWROOM, t = (el, en) => ({ el, en });
  const A = D.about;
  A.source = t('Πηγή: Viohalco Corporate Presentation 2026 - Τομέας Χάλυβα', 'Source: Viohalco Corporate Presentation 2026 - Steel segment');
  A.lead = t('Ηγετικός παραγωγός επιμήκων προϊόντων χάλυβα στη Νοτιοανατολική Ευρώπη, με πωλήσεις σε περισσότερες από 50 χώρες: κτίρια και υποδομές (δρόμοι, σταθμοί μετρό, γέφυρες, εμπορικά κέντρα, υδροηλεκτρικά φράγματα), μηχανολογία, ναυπηγική, αυτοκινητοβιομηχανία, οδικά & σιδηροδρομικά, ενέργεια και ορυχεία.',
    'Leading producer of long steel products in South-East Europe, with sales in more than 50 countries: buildings and infrastructure (roadworks, metro stations, bridges, shopping malls, hydroelectric dams), mechanical engineering, shipbuilding, automotive, road and rail, energy and mining.');
  A.stats = [
    { v: '3.600.000 t', en: '3,600,000 t', t: t('ετήσια δυναμικότητα υγρού χάλυβα', 'annual liquid steel capacity') },
    { v: '5', t: t('εργοστάσια σε 3 χώρες', 'manufacturing plants in 3 countries') },
    { v: '98%', t: t('ανακυκλωμένο περιεχόμενο στα προϊόντα', 'recycled content in products') },
    { v: '91%', t: t('των αποβλήτων εκτός διάθεσης (ταφής)', 'of waste diverted from disposal') },
    { v: '50+', t: t('χώρες με πωλήσεις', 'countries with sales') },
    { v: '3 + 11', t: t('λιμάνια & σημεία διανομής', 'ports & distribution points') } ];
  A.finance = { title: t('Τομέας Χάλυβα - οικονομικά', 'Steel segment - financials'),
    kpis: [['€1.000 εκ.', '€1,000m', t('Πωλήσεις 2025', 'Revenue 2025')], ['€77 εκ.', '€77m', t('a-EBITDA 2025', 'a-EBITDA 2025')], ['€41 εκ.', '€41m', t('Επενδύσεις 2025', 'Investments 2025')],
           ['€1.008 εκ.', '€1,008m', t('Πωλήσεις 2024', 'Revenue 2024')], ['€39 εκ.', '€39m', t('a-EBITDA 2024', 'a-EBITDA 2024')], ['€34 εκ.', '€34m', t('Επενδύσεις 2024', 'Investments 2024')]],
    revenue: [[2021, 1068], [2022, 1392], [2023, 1014], [2024, 1008], [2025, 1000]], revLabel: t('Πωλήσεις (εκ. €)', 'Revenue (EUR million)') };
  A.megatrends = [
    [t('Κυκλική οικονομία', 'Circular economy'), [t('Ανακύκλωση παραπροϊόντων και αποβλήτων ως πρώτη ύλη για άλλες βιομηχανίες', 'By-products and waste recycled as raw materials for other industries'), t('Προϊόντα με υψηλό (98%) ανακυκλωμένο περιεχόμενο', 'Products with high (98%) recycled content')]],
    [t('Μετάβαση στο net zero', 'Transition to net zero'), [t('Παραγωγή χαμηλής έντασης εκπομπών', 'Low carbon emissions intensity production'), t('Βιώσιμα κτίρια: χάλυβας οπλισμού και προκατασκευασμένα Sidefor', 'Sustainable buildings: reinforcing steel and Sidefor prefabricated solutions')]],
    [t('Τεχνολογική πρόοδος', 'Technological advancements'), [t('Ψηφιοποίηση στην παραγωγή και στην αξιολόγηση πρώτων υλών', 'Digitalisation in steel production and raw-material evaluation'), t('Industry 4.0 - αυτοματισμός και ρομποτική στη συντήρηση (π.χ. DANY)', 'Industry 4.0 - automation and robotics in maintenance (e.g. DANY)')]] ];
  A.plants = [
    [t('ΣΙΔΕΝΟΡ - Θεσσαλονίκη, Ελλάδα', 'SIDENOR - Thessaloniki, Greece'), t('Χαλυβουργείο & έλαση · 60 χρόνια εμπειρίας', 'Melt shop & rolling · 60 years of experience'), t('Χονδρόσυρμα, χάλυβας οπλισμού SD (ευθύγραμμος & κουλούρες), ημιέτοιμα, εμπορικές διατομές, γαλβανισμένα, ηλεκτρόδια και επιχαλκωμένα σύρματα συγκόλλησης (Erlikon). Ψηφιακό σύστημα παραλαβής scrap · υβριδική λειτουργία με θερμή/ψυχρή φόρτωση και επαγωγικούς φούρνους.', 'Wire rod, SD reinforcing steel (bars & coils), billets, merchant bars, galvanised wire, welding electrodes and copper-plated welding wire (Erlikon). Digital scrap reception · hybrid hot/cold charging with induction furnaces.'), t('Χαλυβουργείο 800.000 t/έτος · Έλαση 800.000 t/έτος', 'Melt shop 800,000 t/yr · Rolling 800,000 t/yr')],
    [t('ΣΟΒΕΛ - Αλμυρός, Ελλάδα', 'SOVEL - Almyros, Greece'), t('Χαλυβουργείο & έλαση', 'Melt shop & rolling'), t('Χάλυβας οπλισμού SD (ευθύγραμμος, σε μήκη, spooled), πλέγματα, συνδετηρόπλεγματα, Sidefit, κλωβοί Sidefor & Sidefor Plus. EPD για τα προϊόντα SD - η πρώτη ελληνική χαλυβουργία με EPD.', 'SD reinforcing steel (bars, cut-to-length, spooled coils), wire mesh, stirrup mesh, Sidefit, Sidefor & Sidefor Plus cages. EPD for SD products - the first Greek steel producer to offer EPD.'), t('Χαλυβουργείο 1.350.000 t/έτος · Έλαση 1.200.000 t/έτος', 'Melt shop 1,350,000 t/yr · Rolling 1,200,000 t/yr')],
    [t('STOMANA INDUSTRY - Πέρνικ, Βουλγαρία', 'STOMANA INDUSTRY - Pernik, Bulgaria'), t('Χαλυβουργείο, λαμαρίνες, επιμήκη · 70 χρόνια', 'Melt shop, plates, long products · 70 years'), t('2 κάμινοι ηλεκτρικού τόξου, 2 κάμινοι κάδου, απαέρωση κενού, γραμμή λείανσης ημιέτοιμων. Λαμαρίνες Quarto αποκλειστικά από ανακυκλωμένο scrap, SBQ, οπλισμός, σφαίρες λειοτρίβησης· bright, Q&T, λεπτότοιχοι σωλήνες, κοιλοδοκοί. EPD για όλα τα προϊόντα. Αγορές: Ευρώπη, Βαλκάνια, ΗΠΑ, MENA.', '2 electric arc furnaces, 2 ladle furnaces, vacuum degasser, billet grinding line. Quarto plates exclusively from recycled scrap, SBQ, rebar, grinding balls; bright, Q&T, thin-wall tubes, hollow sections. EPD for all products. Markets: Europe, Balkans, US, MENA.'), t('Χαλυβουργείο 1.400.000 t/έτος · Λαμαρίνες 400.000 t/έτος · Επιμήκη 1.000.000 t/έτος', 'Melt shop 1,400,000 t/yr · Plate mill 400,000 t/yr · Long products 1,000,000 t/yr')],
    [t('DOJRAN STEEL - Νίκολιτς, Β. Μακεδονία', 'DOJRAN STEEL - Nicolic, N. Macedonia'), t('Έλαση & συρματουργία', 'Rolling & wire products'), t('Εμπορικές διατομές, οπλισμός SD, πλέγματα, εξάγωνο πλέγμα (serasanetti), γαλβανισμένο πλέγμα, επενδυμένα ηλεκτρόδια. Πρώτη ύλη (ημιέτοιμα, σύρμα) από τη ΣΙΔΕΝΟΡ.', 'Merchant bars, SD rebar, wire mesh, hexagonal mesh (serasanetti), galvanised mesh, coated electrodes. Billets and wire supplied by SIDENOR.'), t('Έλαση 120.000 t/έτος', 'Long products mill 120,000 t/yr')],
    [t('ERLIKON - Θεσσαλονίκη, Ελλάδα', 'ERLIKON - Thessaloniki, Greece'), t('Συγκολλήσεις & συρματουργήματα', 'Welding & wire products'), t('Γαλβανισμένα, προϊόντα συγκόλλησης, ίνες χάλυβα και άλλα συρματουργήματα με το σήμα Erlikon.', 'Galvanised wire products, welding products, steel fibres and other wire products under the Erlikon brand.'), '']];
  A.marketsOfficial = [
    [t('Κατασκευές', 'Construction'), t('Ολοκληρωμένο σύστημα οπλισμού SD: οπλισμός, σε μήκη, κουλούρες, πλέγματα, Sidefit, Sidefor (Plus), εμπορικές διατομές, χονδρόσυρμα, συγκολλήσεις', 'SD integrated reinforcing system: rebar, cut-to-length, coils, meshes, Sidefit, Sidefor (Plus), merchant bars, wire rod, welding consumables')],
    [t('Άμυνα', 'Defence'), t('SBQ για πυρομαχικά και υδραυλικά· λαμαρίνες για μηχανολογικά μέρη, πολεμική ναυπηγική, εμπορικά πλοία και στρατιωτικά οχήματα', 'SBQ for ammunition and hydraulic components; plates for mechanical parts, military shipbuilding, merchant vessels and military vehicles')],
    [t('Ορυχεία', 'Mining'), t('Σφαίρες λειοτρίβησης για μύλους μεταλλεύματος', 'Steel grinding balls for ore mills')],
    [t('Ενέργεια', 'Energy'), t('Εμπορικές διατομές, SBQ, γαλβανισμένο σύρμα θωράκισης ηλεκτρικών καλωδίων, συγκολλήσεις', 'Merchant bars, SBQ, galvanised wire for cable armouring, welding consumables')],
    [t('Μηχανολογία', 'Mechanical engineering'), t('SBQ και λαμαρίνες για μηχανολογικά μέρη, υδραυλικά, σφυρηλασία και εμπορικά πλοία', 'SBQ and plates for mechanical parts, hydraulic systems, forging and merchant vessels')],
    [t('Μεταφορές', 'Transportation'), t('SBQ, λαμαρίνες, συγκολλήσεις για οχήματα, ναυπηγική, σφυρήλατα για αυτοκίνητα, βαρέα, σιδηροδρομικά και γεωργικά οχήματα', 'SBQ, plates, welding consumables for vehicles, shipbuilding, forgings for automotive, heavy, rail and agricultural vehicles')] ];
  A.ui.el.bannerLead = 'Ηγέτης στη ΝΑ Ευρώπη · 5 εργοστάσια σε 3 χώρες · 98% ανακυκλωμένο περιεχόμενο';
  A.ui.en.bannerLead = 'Leader in SE Europe · 5 plants in 3 countries · 98% recycled content';
  A.ui.el.tabs = ['Επισκόπηση', 'Εργοστάσια', 'Προϊόντα & αγορές', 'Τα θεμελιώδη', 'Ιστορία & βιωσιμότητα', 'Οικονομικά & στρατηγική'];
  A.ui.en.tabs = ['Overview', 'Plants', 'Products & markets', 'The fundamentals', 'History & sustainability', 'Financials & strategy'];
  A.ui.el.megatrends = 'Αξιοποιώντας τις μεγατάσεις'; A.ui.en.megatrends = 'Leveraging the megatrends';
  const map = D.products.find(p => p.id === 'MAP');
  map.name = t('5 εργοστάσια σε 3 χώρες', '5 plants in 3 countries');
  map.intro = t('Χαλυβουργεία σε Θεσσαλονίκη (800.000 t), Αλμυρό (1.350.000 t) και Πέρνικ (1.400.000 t), έλαση στο Νίκολιτς, συγκολλήσεις Erlikon στη Θεσσαλονίκη - 3.600.000 t υγρού χάλυβα τον χρόνο.', 'Melt shops in Thessaloniki (800,000 t), Almyros (1,350,000 t) and Pernik (1,400,000 t), rolling in Nicolic, Erlikon welding in Thessaloniki - 3,600,000 t of liquid steel a year.');
  // sustainability hub: official figures only
  const sus = D.hubs.sustain.tabs[0].blocks[0];
  sus.items = [['98%', t('ανακυκλωμένο περιεχόμενο στα προϊόντα', 'recycled content in products')], ['91%', t('των αποβλήτων εκτός διάθεσης', 'of waste diverted from disposal')], ['EPD', t('ΣΟΒΕΛ: πρώτη ελληνική χαλυβουργία με EPD · STOMANA: EPD για όλα τα προϊόντα', 'SOVEL: first Greek steel producer with EPD · STOMANA: EPD for all products')], ['ISO 14001', t('στα χαλυβουργεία του ομίλου', 'at the group\'s steelworks')], ['~15%', t('λιγότερη ενέργεια με Consteel (όπως στο βίντεο)', 'less energy with Consteel (as shown in the film)')]];
  D.hubs.sustain.lead = t('Ισχυρή συμβολή σε χαμηλό αποτύπωμα άνθρακα και κυκλική οικονομία, με 98% ανακυκλωμένο περιεχόμενο στα προϊόντα και 91% των αποβλήτων να εκτρέπεται από τη διάθεση.', 'Strong contribution to a low carbon footprint and the circular economy, with 98% recycled content in products and 91% of waste diverted from disposal.');
  D.hubs.sustain.tabs[4].blocks[0].items[3] = [t('EPD - Περιβαλλοντικές Δηλώσεις Προϊόντος', 'EPD - Environmental Product Declarations'), t('ΣΟΒΕΛ: η πρώτη ελληνική χαλυβουργία με EPD για προϊόντα SD (ράβδοι, κουλούρες, πλέγματα, κλωβοί). STOMANA: EPD για όλα τα προϊόντα.', 'SOVEL: first Greek steel producer with EPD for SD products (bars, coils, meshes, cages). STOMANA: EPD for all products.')];
  D.hubs.safety.tabs[2].blocks[0].items.push([t('Αυτοματισμός & ρομποτική', 'Automation & robotics'), t('Αυτοματισμός και ρομποτική στη συντήρηση της παραγωγής - μέρος της στρατηγικής Industry 4.0.', 'Automation and robotics in production maintenance - part of the Industry 4.0 strategy.')]);
  // home menu + intro wording
  D.menu[0][2] = t('5 εργοστάσια · 3 χώρες · 50+ αγορές', '5 plants · 3 countries · 50+ markets');
  D.menu[1][2] = t('98% ανακυκλωμένο · κυκλική οικονομία', '98% recycled · circular economy');
  const I = D.intro;
  I[0][6] = t('Η πρώτη ύλη μας - 98% ανακυκλωμένο περιεχόμενο.', 'Our raw material - 98% recycled content.');
  I[3][6] = t('υγρού χάλυβα τον χρόνο · 5 εργοστάσια σε 3 χώρες', 'liquid steel a year · 5 plants in 3 countries');
  I[4][5] = t('50+ χώρες', '50+ countries'); I[4][6] = t('ηγέτης στα επιμήκη προϊόντα της ΝΑ Ευρώπης', 'a leader in long steel products in SE Europe');
  I.splice(4, 0, ['SBQ_CRANK', 3, 'showroom', 3.4, { az0: .3, az1: .7, el0: .25, el1: .3, z0: .9, z1: .75 }, t('€1 δισ.', '€1 billion'), t('πωλήσεις τομέα χάλυβα 2025', 'steel segment revenue 2025')]);
  I[I.length - 1][6] = t('98% ανακυκλωμένο περιεχόμενο - κυκλική οικονομία', '98% recycled content - circular economy');
  // STOMANA facts
  D.stomana.stats.splice(1, 1, { v: '100%', t: t('λαμαρίνες αποκλειστικά από ανακυκλωμένο scrap', 'plates exclusively from recycled scrap') });
  D.stomana.stats.push({ v: '70', t: t('χρόνια εμπειρίας · EPD για όλα τα προϊόντα', 'years of experience · EPD for all products') });
  // defence official wording
  D.defence.intro.unshift(t('Αγορά Άμυνας: SBQ για πυρομαχικά και υδραυλικά εξαρτήματα· λαμαρίνες θερμής έλασης για μηχανολογικά μέρη, πολεμική ναυπηγική, εμπορικά πλοία και στρατιωτικά οχήματα.', 'Defence market: SBQ for ammunition and hydraulic components; hot rolled plates for mechanical parts, military shipbuilding, merchant vessels and military vehicles.'));
})();
