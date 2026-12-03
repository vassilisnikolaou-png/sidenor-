/* SIDENOR | STEEL IN MOTION - V08 DEFENCE & SECURITY content.
   Source: SIDENOR / Stomana Industry / Erlikon defence brochure (DEFEA 2025). Edit texts here (el / en).
   3D scenes are illustrative and non-technical; no weapon systems are modelled. */
(function () {
  const D = window.SHOWROOM;
  const defence = [
    { id: 'DEF_NAVAL', group: 'defence', industry: { el: 'Άμυνα · Ναυπηγική', en: 'Defence · Naval' },
      name: { el: 'Ναυτικά σκάφη', en: 'Naval Vessels' },
      intro: { el: 'Λαμαρίνες θερμής έλασης Quarto σε ναυπηγικούς χάλυβες κανονικής και υψηλής αντοχής, για ναυτικά και υπεράκτια έργα, κατασκευή γάστρας και επισκευές πλοίων.', en: 'Hot rolled quarto plates in normal and high-strength shipbuilding grades, for naval and offshore projects, hull construction and ship repairs.' },
      stages: [
        { t: { el: 'Ναυπηγικές λαμαρίνες', en: 'Shipbuilding plates' }, d: { el: 'Grades A/B και υψηλής αντοχής AH32, DH32, AH36, DH36 (LR, BV, VL, ABS, RINA).', en: 'Grades A/B and high-strength AH32, DH32, AH36, DH36 (LR, BV, VL, ABS, RINA).' } },
        { t: { el: 'Κοπή & διαμόρφωση', en: 'Cutting & forming' }, d: { el: 'Κοπή πλάσματος και κάμψη στην καμπυλότητα της γάστρας.', en: 'Plasma cutting and rolling to the hull curvature.' } },
        { t: { el: 'Block γάστρας', en: 'Hull block' }, d: { el: 'Νομείς και ελάσματα συγκολλούνται σε τμήματα (blocks).', en: 'Frames and shell plating are welded into blocks.' } },
        { t: { el: 'Ναυτικό σκάφος', en: 'Naval vessel' }, d: { el: 'Τα blocks ενώνονται στη γάστρα ενός σκάφους ανοιχτής θάλασσας.', en: 'Blocks are joined into the hull of an ocean-going vessel.' } } ],
      photos: ['def_naval_vessel.jpg'] },
    { id: 'DEF_ARMOUR', group: 'defence', industry: { el: 'Άμυνα · Οχήματα', en: 'Defence · Vehicles' },
      name: { el: 'Θωρακισμένα οχήματα', en: 'Armoured Vehicles' },
      intro: { el: 'Λαμαρίνες για τη γάστρα και χάλυβες SBQ για άξονες, ημιαξόνια και αναρτήσεις - από το φύλλο χάλυβα στο τακτικό όχημα.', en: 'Plates for the hull and SBQ steels for axles, shafts and suspension - from steel sheet to tactical vehicle.' },
      stages: [
        { t: { el: 'Κομμένα πάνελ', en: 'Cut panels' }, d: { el: 'Τα πάνελ της γάστρας κόβονται από λαμαρίνα θερμής έλασης.', en: 'Hull panels are cut from hot rolled plate.' } },
        { t: { el: 'Συγκολλημένη γάστρα', en: 'Welded hull' }, d: { el: 'Τα πάνελ συγκολλούνται σε ενιαία μονοκόκ γάστρα.', en: 'Panels are welded into a single monocoque hull.' } },
        { t: { el: 'Σύστημα κίνησης', en: 'Drivetrain' }, d: { el: 'Άξονες, ημιαξόνια και αποσβεστήρες από χάλυβες SBQ - δείτε κάτω από τη γάστρα.', en: 'Axles, shafts and dampers from SBQ steels - seen beneath the hull.' } },
        { t: { el: 'Τακτικό όχημα 6×6', en: '6×6 tactical vehicle' }, d: { el: 'Το ολοκληρωμένο όχημα, έτοιμο για το πεδίο.', en: 'The complete vehicle, ready for the field.' } } ],
      photos: ['def_tactical_truck.jpg', 'def_hydraulics_underbody.jpg'] },
    { id: 'DEF_MOBILE', group: 'defence', industry: { el: 'Άμυνα · Υδραυλικά', en: 'Defence · Hydraulics' },
      name: { el: 'Βαριές κινητές πλατφόρμες', en: 'Heavy Mobile Platforms' },
      intro: { el: 'Χάλυβες SBQ βαφής & επαναφοράς για υδραυλικά εξαρτήματα: σταθεροποιητές, ανυψωτές και κυλίνδρους βαρέων οχημάτων.', en: 'Quenched & tempered SBQ steels for hydraulic components: outriggers, erectors and cylinders of heavy vehicles.' },
      stages: [
        { t: { el: 'Ράβδοι bright Q&T', en: 'Bright Q&T bars' }, d: { el: 'Πεπλατυσμένες & γυαλισμένες ράβδοι Ø 40–120 mm, μήκος 6 m.', en: 'Peeled & polished bars Ø 40–120 mm, length 6 m.' } },
        { t: { el: 'Υδραυλικός κύλινδρος', en: 'Hydraulic cylinder' }, d: { el: 'Το στέλεχος του εμβόλου δέχεται πίεση και κάμψη - δείτε μέσα με Ακτίνες Χ.', en: 'The piston rod takes pressure and bending - look inside with X-Ray.' } },
        { t: { el: 'Σταθεροποιητής', en: 'Outrigger' }, d: { el: 'Ο κύλινδρος ανοίγει το σκέλος και σηκώνει το όχημα στο έδαφος.', en: 'The cylinder deploys the leg and levels the vehicle on the ground.' } },
        { t: { el: 'Πλατφόρμα 8×8', en: '8×8 platform' }, d: { el: 'Σταθεροποιητές και υδραυλικός ανυψωτής σε λειτουργία (γενική απεικόνιση φορτίου).', en: 'Outriggers and hydraulic erector in action (generic payload shown).' } } ],
      photos: ['def_outriggers.jpg', 'def_launcher_hydraulics.jpg'] },
    { id: 'DEF_WELD', group: 'defence', industry: { el: 'Άμυνα · Συγκολλήσεις', en: 'Defence · Welding' },
      name: { el: 'Αμυντικές κατασκευές - Erlikon', en: 'Defence Fabrication - Erlikon' },
      intro: { el: 'Πλήρης γκάμα ηλεκτροδίων, συρμάτων και flux της Erlikon για άμυνα, ναυπηγική, ενέργεια και χημική βιομηχανία.', en: "Erlikon's complete range of electrodes, wire and flux for defence, shipbuilding, energy and the chemical industry." },
      stages: [
        { t: { el: 'Αναλώσιμα Erlikon', en: 'Erlikon consumables' }, d: { el: 'Επενδυμένα ηλεκτρόδια και σύρμα MIG/MAG Carbofil.', en: 'Coated electrodes and Carbofil MIG/MAG wire.' } },
        { t: { el: 'Μηχανοποιημένη συγκόλληση', en: 'Mechanised welding' }, d: { el: 'Ο φορέας κινείται στη ράγα και γεμίζει τον αρμό σε σταθερή ταχύτητα.', en: 'The carriage travels on its rail, filling the joint at constant speed.' } },
        { t: { el: 'Συγκόλληση πολλαπλών περασμάτων', en: 'Multi-pass joint' }, d: { el: 'Τομή αρμού: ρίζα, πληρωτικά περάσματα, τελικό πέρασμα.', en: 'Joint section: root, fill passes, cap pass.' } },
        { t: { el: 'Συγκολλημένη δομή', en: 'Welded structure' }, d: { el: 'Κάθε ραφή της γάστρας είναι ένα σημείο εμπιστοσύνης.', en: 'Every seam of the hull is a point of trust.' } } ],
      photos: ['def_electrodes.jpg', 'def_wire_spools.jpg'] }
  ];
  D.products.push(...defence);

  const t2 = (el, en) => ({ el, en });
  D.defence = {
    tagline: t2('Σχεδιασμένοι για αντοχή και ακρίβεια, στην υπηρεσία της άμυνας και της ασφάλειας', 'Engineered for Strength and Precision, Supporting Defense and Security'),
    companies: ['SIDENOR', 'STOMANA INDUSTRY', 'ERLIKON'],
    stats: [
      { v: '50+', t: t2('χώρες εξαγωγών', 'countries served') },
      { v: '98%+', t: t2('ανακυκλωμένη πρώτη ύλη', 'recycled raw materials') },
      { v: 'EPD', t: t2('Περιβαλλοντική Δήλωση Προϊόντος', 'Environmental Product Declaration') },
      { v: '3.1 / 3.2', t: t2('πιστοποίηση κατά EN 10204', 'certification to EN 10204') } ],
    intro: [
      t2('Η SIDENOR, η Stomana Industry και οι θυγατρικές τους παρέχουν προϊόντα χάλυβα υψηλής ποιότητας για τους πιο απαιτητικούς κλάδους - κατασκευές, άμυνα, σφυρηλασία, ναυπηγική, μηχανολογία, ενέργεια, οδικά και σιδηροδρομικά έργα, αυτοκινητοβιομηχανία και ορυχεία - σε περισσότερες από 50 χώρες.',
         'SIDENOR, Stomana Industry and their subsidiaries supply high-quality steel products for the most demanding industries - construction, defence, forging, shipbuilding, machinery, energy, road and rail, automotive and mining - in more than 50 countries.'),
      t2('Ως από τους μεγαλύτερους ανακυκλωτές, οι εταιρείες βασίζονται στη δευτερογενή ανακύκλωση χάλυβα για πάνω από το 98% των πρώτων υλών τους και διαθέτουν Περιβαλλοντική Δήλωση Προϊόντος (EPD) για επιλεγμένα προϊόντα.',
         'Among the largest recyclers, the companies rely on secondary steel recycling for over 98% of their raw materials and offer an Environmental Product Declaration (EPD) for selected products.'),
      t2('Το ολοκληρωμένο εργοστάσιο της Stomana Industry παράγει λαμαρίνες θερμής έλασης Quarto και ειδικούς χάλυβες SBQ (θερμής έλασης και bright). Το εργοστάσιο της Erlikon παράγει πλήρη γκάμα ηλεκτροδίων, συρμάτων και flux.',
         'The integrated Stomana Industry plant produces hot rolled quarto plates and special bar quality steels (hot rolled and bright). The Erlikon plant produces a complete range of welding electrodes, wire and flux.') ],
    applications: [
      t2('Κατασκευές', 'Construction'), t2('Ενέργεια', 'Energy and power'), t2('Χημική βιομηχανία', 'Chemical industry'), t2('Ναυπηγική', 'Shipbuilding'),
      t2('Θωρακισμένα οχήματα', 'Armored vehicles'), t2('Βλήματα πυροβολικού', 'Artillery shells'), t2('Γεωργικά μηχανήματα', 'Agricultural machining'), t2('Σφυρηλασία', 'Forging industry'),
      t2('Αυτοκινητοβιομηχανία', 'Automotive'), t2('Οδικά & σιδηροδρομικά', 'Roads and rail'), t2('Μηχανολογικός εξοπλισμός', 'Machine building'), t2('Υδραυλικά εξαρτήματα', 'Hydraulic components'),
      t2('Μηχανήματα έργων', 'Yellow goods'), t2('Υποδομές', 'Infrastructure'), t2('Δοχεία πίεσης', 'Pressure vessels'), t2('Συγκολλήσεις', 'Welding') ],
    appPhotos: ['def_tactical_truck.jpg', 'def_naval_vessel.jpg', 'def_hydraulics_underbody.jpg', 'def_shell_bodies.jpg', 'def_outriggers.jpg', 'def_launcher_hydraulics.jpg'],
    // production routes: each node can open a 3D story [id, stage]
    routes: [
      { name: t2('Λαμαρίνες θερμής έλασης Quarto', 'Hot rolled quarto plates'), nodes: [
        [t2('Κάμινος ηλεκτρικού τόξου', 'Electric Arc Furnace'), 'PRODUCTION', 1], [t2('Κάμινος κάδου', 'Ladle Furnace'), 'PRODUCTION', 1], [t2('Συνεχής χύτευση', 'Continuous Casting'), 'PRODUCTION', 2],
        [t2('Πλάκες (slabs)', 'Slabs'), 'PLATES', 0], [t2('Έλαστρο', 'Rolling Mill'), 'PRODUCTION', 3], [t2('Λαμαρίνες', 'Steel plates'), 'DEF_NAVAL', 0]] },
      { name: t2('Ειδικοί χάλυβες SBQ', 'Special quality steel bars'), nodes: [
        [t2('Κάμινος ηλεκτρικού τόξου', 'Electric Arc Furnace'), 'PRODUCTION', 1], [t2('Κάμινος κάδου', 'Ladle Furnace'), 'PRODUCTION', 1], [t2('Απαέρωση κενού', 'Vacuum Degasser'), 'PRODUCTION', 1],
        [t2('Συνεχής χύτευση', 'Continuous Casting'), 'PRODUCTION', 2], [t2('Blooms', 'Blooms'), 'BLOOMS', 0], [t2('Έλαστρο', 'Rolling Mill'), 'BLOOMS', 2], [t2('Στρογγυλές ράβδοι', 'Rounds'), 'ROUND_BARS', 0]] } ],
    routeStart: t2('Επιλογή από αυλή scrap', 'Selection from scrap yard'), routeEnd: t2('Downstream επεξεργασία → Μεταφορά προϊόντων', 'Downstream → Transportation of products'),
    specs: {
      plates: { title: t2('Λαμαρίνες θερμής έλασης', 'Hot Rolled Plates'), rows: [
        [t2('Κατάσταση παράδοσης', 'Delivery condition'), t2('Ως ελάθηκε ή ανοπτημένη (normalized)', 'As Rolled or Normalized')],
        [t2('Διαστάσεις (mm)', 'Dimensions (mm)'), t2('Πάχος 8–40 · Πλάτος έως 2.500 · Μήκος έως 12.000 · ειδικές διαστάσεις κατόπιν αιτήματος', 'Thickness 8–40 · Width up to 2,500 · Length up to 12,000 · custom dimensions on request')],
        [t2('Ανοχές', 'Tolerances'), t2('Πάχος Class A/B/C/D, επιπεδότητα Class N/S κατά EN 10029', 'Thickness Class A/B/C/D, flatness Class N/S acc. to EN 10029')],
        [t2('Ποιότητα επιφάνειας', 'Surface quality'), t2('Class A/B, subclass 1-3 κατά EN 10163-2', 'Class A/B, subclass 1-3 acc. to EN 10163-2')],
        [t2('Συσκευασία / σήμανση', 'Packing / marking'), t2('Χύμα ή σε δέσμες · σήμανση με βαφή, χάραξη και ετικέτα με χώρα προέλευσης, αριθμό λαμαρίνας, CE', 'Loose or in bundles · paint marking, hard stamping and label incl. country of origin, plate number, CE mark')],
        [t2('Πιστοποίηση', 'Certification'), t2('3.1 κατά EN 10204 · 3.2 κατόπιν αιτήματος', '3.1 acc. to EN 10204 · 3.2 on request')] ],
        grades: [
          [t2('Δομικοί χάλυβες EN 10025-2 (+AR/+N)', 'Structural steels EN 10025-2 (+AR/+N)'), 'S185 · S235JR · S235J0 · S235J2 · S275JR · S275J0 · S275J2 · S275K2 · S355JR · S355J0 · S355J2 · S355K2'],
          [t2('Δομικοί χάλυβες ASTM', 'ASTM structural steels'), 'A36 · A283 Gr C · A283 Gr D · A572 Gr 50 (type 2) · A573 Gr 70 · A709 Gr 50'],
          [t2('Δοχεία πίεσης EN 10028-2 / -3', 'Pressure vessels EN 10028-2 / -3'), 'P235GH · P265GH · P295GH · P355GH · 16Mo3 +AR · P275NH · P355NH · P355N'],
          [t2('Δοχεία πίεσης ASTM A516', 'Pressure vessels ASTM A516'), 'Grade 55 · 60 · 65 · 70'],
          [t2('Λεπτόκοκκοι συγκολλήσιμοι EN 10025-3', 'Weldable fine grain EN 10025-3'), 'S355N'],
          [t2('Ανθεκτικοί στη διάβρωση EN 10025-5 / ASTM A588', 'Corrosion resistant EN 10025-5 / ASTM A588'), 'S235J0W · S235J2W · S355J0W · S355J2W · A588 Grade A'],
          [t2('Βαφής & επαναφοράς EN 10083-2 / EN ISO 683-1', 'Quenching & tempering EN 10083-2 / EN ISO 683-1'), 'C40+AR · C45+AR · C45E+AR'],
          [t2('Ναυπηγικοί κανονικής αντοχής (LR, BV, VL, ABS, RINA)', 'Normal strength naval (LR, BV, VL, ABS, RINA)'), 'Grade A · Grade B'],
          [t2('Ναυπηγικοί υψηλής αντοχής (LR, VL)', 'High strength naval (LR, VL)'), 'AH32 · DH32 · AH36 · DH36'] ], story: 'DEF_NAVAL' },
      sbq: { title: t2('Ειδικοί χάλυβες SBQ', 'Special Bar Quality Steels'), cols: [t2('Θερμής έλασης', 'Hot-rolled'), t2('Bright (πεπλατυσμένες)', 'Bright (peeled)'), t2('Βαφής & επαναφοράς', 'Quenched & tempered')], rows: [
        [t2('Πρότυπο', 'Standard'), 'EN 10060', 'EN 10277', 'EN 10060 / EN 10277'],
        [t2('Διαστάσεις (mm)', 'Sizes (mm)'), 'Ø 22–120 · L 6000', 'Ø 30–115 · L 6000', 'Ø 40–120 · L 6000'],
        [t2('Ποιότητα επιφάνειας', 'Surface quality'), 'Class A/B/C · ISO 9443', 'Class 3 · EN 10277', t2('θερμής έλασης ή bright', 'hot-rolled or bright')],
        [t2('Συσκευασία', 'Packing'), t2('2,0–2,5 t/δέσμη', '2.0–2.5 t/bundle'), t2('1,0–1,5 t/δέσμη, προστασία υγρασίας', '1.0–1.5 t/bundle, humidity wrap'), t2('θερμής έλασης ή bright', 'hot-rolled or bright')],
        [t2('Πιστοποίηση', 'Certification'), '3.1 EN 10204', '3.1 EN 10204', '3.1 EN 10204'] ],
        note: t2('Μη τυποποιημένα μήκη και πιστοποίηση 3.2 κατόπιν αιτήματος.', 'Non-standard lengths and 3.2 certification on request.'),
        grades: [
          [t2('Μη κραματωμένοι Q&T · EN ISO 683-1', 'Non-alloy Q&T · EN ISO 683-1'), 'C45E/R · C35E · C40E · C50E · C60E'],
          [t2('Κραματωμένοι Q&T · EN ISO 683-2', 'Alloy Q&T · EN ISO 683-2'), '27MnCrB5 · 33MnCrB5-2 · 34CrNiMo6 · 41Cr4 · 42CrMoS4'],
          [t2('Ενανθράκωσης · EN ISO 683-3', 'Case-hardening · EN ISO 683-3'), '16/20MnCrS5 · 20MnCrS5+HH · 20NiCrMo2-2'],
          [t2('Ελεύθερης κοπής · EN ISO 683-4', 'Free-cutting · EN ISO 683-4'), '11SMn30'],
          [t2('Άλλες ποιότητες', 'Other grades'), 'Cf53 (DIN 17212) · 38MnVS6 (EN 10267) · 20MnV6 · 28Mn6 (EN 10083) · 55XG · S235JR / S355J2 (EN 10025-2) · SAE1018 / SAE1045 (ASTM)'] ], story: 'DEF_MOBILE' },
      welding: { title: t2('Αναλώσιμα συγκόλλησης Erlikon', 'Erlikon Welding Consumables'), groups: [
        [t2('Ρουτιλίου, οξειδίου, κυτταρίνης - μη/χαμηλά κραματωμένοι', 'Rutile, oxide & cellulosic - un/low-alloyed'), [['Fincord M', 'EN ISO 2560-A: E 35 A R 12 · EN 499: E 35 A R 12 · AWS A5.1: E6013'], ['Overcord-S', 'AWS A5.1: E6013'], ['REX', 'AWS A5.1: E6012'], ['Navacito', 'AWS A5.1: E6013'], ['Zelcord', 'AWS A5.1: E6010'], ['Ferrocito-R', 'AWS A5.1: E7024']]],
        [t2('Βασικής επένδυσης - δομικοί & ειδικοί χάλυβες', 'Basic coating - structural & special steels'), [['Supercito', 'EN ISO 2560-A: E 42 5 B 42 H10 · EN 499: E 42 5 B 42 H10 · AWS A5.1: E7018 H8'], ['Tenacito', 'AWS A5.1: E7018-1'], ['Univers', 'AWS A5.1: E7016']]],
        [t2('Σκληρές επενδύσεις (hardfacing)', 'Hardfacing'), [['Citodur 600 A', 'DIN 8555: E 6-UM 60'], ['Citomangan', 'DIN 8555: E 7-UM 200KP'], ['Citorail', 'DIN 8555: E 1-UM 300KP'], ['Citodur 350', 'DIN 8555: E 1-UM 350KP'], ['Citodur 38', 'DIN 8555: E 10-UM 60GR']]],
        [t2('Ανοξείδωτοι & πυρίμαχοι χάλυβες', 'Stainless & heat-resisting steels'), [['Belinox', 'AWS A5.4: E308L-16'], ['Inox 25/20', 'AWS A5.4: E310L-16'], ['Inox 29/9', 'AWS A5.4: E312L-16'], ['Belinox 316', 'AWS A5.4: E316L-16'], ['Citochromax N', 'AWS A5.4: E307L-15'], ['Inox 25/14', 'AWS A5.4: E309L-16']]],
        [t2('Χυτοσίδηρος', 'Cast iron'), [['Citofonte Monel', 'AWS A5.15: E NiCu B'], ['Superfonte Ni', 'AWS A5.15: E Ni C1'], ['Superfonte NiFe', 'AWS A5.15: E NiFe C1']]],
        [t2('Αλουμίνιο & κράματα', 'Aluminium & alloys'), [['Alcord 5 Si', 'AWS A5.3: E4043'], ['Alcord 5 Si', 'AWS A5.3: E4047']]],
        [t2('Σύρμα MIG/MAG', 'MIG-MAG wire'), [['Carbofil', 'EN ISO 14341-A: G 42 4 M G3Si1 · DIN EN 440: G 42 4 M G3Si1 · AWS/ASME SFA A5.18: ER70S-6']]],
        [t2('Κοπή', 'Cutting'), [['Citocut', '-']]] ], story: 'DEF_WELD' }
    },
    ui: {
      el: { hub: 'ΑΜΥΝΑ & ΑΣΦΑΛΕΙΑ', hubLead: 'Χάλυβες και αναλώσιμα για ναυτικά σκάφη, θωρακισμένα οχήματα, βαριές πλατφόρμες και αμυντικές κατασκευές.', enter: 'Είσοδος', tabs: ['Επισκόπηση', 'Εφαρμογές', 'Παραγωγή', 'Λαμαρίνες', 'SBQ', 'Συγκολλήσεις'], stories: '3D ιστορίες', open3d: 'Άνοιγμα σε 3D', grades: 'Πρότυπα & ποιότητες', specs: 'Προδιαγραφές', processLead: 'Αγγίξτε ένα στάδιο για να το δείτε σε 3D.', labels: 'Ετικέτες' },
      en: { hub: 'DEFENCE & SECURITY', hubLead: 'Steels and consumables for naval vessels, armoured vehicles, heavy platforms and defence fabrication.', enter: 'Enter', tabs: ['Overview', 'Applications', 'Production', 'Plates', 'SBQ', 'Welding'], stories: '3D stories', open3d: 'Open in 3D', grades: 'Standards & grades', specs: 'Specifications', processLead: 'Touch a step to see it in 3D.', labels: 'Labels' }
    }
  };
})();
