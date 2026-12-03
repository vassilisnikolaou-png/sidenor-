/* SIDENOR | STEEL IN MOTION - V09 STOMANA applications (SQ special bar quality steels & SP steel plates).
   Source: "Stomana Plates & SBQs Applications" presentation. Edit texts here (el / en).
   showReferences: set to false to hide customer names (e.g. for public events) until approved by Sales. */
(function () {
  const D = window.SHOWROOM, t = (el, en) => ({ el, en });
  // new civil 3D stories
  D.products.splice(D.products.findIndex(p => p.id === 'BLOOMS'), 0,
    { id: 'SBQ_CRANK', industry: { el: 'Αυτοκίνηση & γεωργία', en: 'Automotive & agriculture' }, name: { el: 'Στροφαλοφόροι άξονες - 38MnVS6', en: 'Crankshafts - 38MnVS6' },
      intro: { el: 'Μικροκραματωμένος χάλυβας 38MnVS6 σε ράβδους Ø120 / Ø117 rough peeled γίνεται στροφαλοφόρος άξονας κινητήρα τρακτέρ.', en: 'Micro-alloyed 38MnVS6 bars Ø120 / Ø117 rough peeled become tractor engine crankshafts.' },
      stages: [
        { t: t('Ράβδος 38MnVS6', '38MnVS6 bar'), d: t('Ράβδος Ø120 mm, rough peeled.', 'Ø120 mm bar, rough peeled.') },
        { t: t('Σφυρηλάτηση', 'Forging'), d: t('Η πρέσα δίνει σχήμα στο πυρακτωμένο τεμάχιο.', 'The press shapes the glowing billet.') },
        { t: t('Κατεργασία', 'Machining'), d: t('Τόρνευση και λείανση στροφέων έδρασης και διωστήρων.', 'Turning and grinding of main and pin journals.') },
        { t: t('Κινητήρας σε λειτουργία', 'Engine running'), d: t('Ο στροφαλοφόρος γυρίζει, τα έμβολα ανεβοκατεβαίνουν - με πείρους από 16MnCr5 bright.', 'The crankshaft turns, the pistons move - on 16MnCr5 bright piston pins.') } ],
      photos: ['sq_crankshaft.jpg', 'sq_crankshafts_lot.jpg', 'sq_tractor.jpg', 'sq_piston_pins.jpg'] },
    { id: 'SP_WIND', industry: { el: 'Ενέργεια', en: 'Energy' }, name: { el: 'Λαμαρίνες για ανεμογεννήτριες', en: 'Plates for Wind Turbines' },
      intro: { el: 'Χοντρές λαμαρίνες Quarto κυλινδρώνονται σε δακτυλίους, συγκολλούνται σε τμήματα πύργου και στηρίζουν υπεράκτιες ανεμογεννήτριες.', en: 'Heavy quarto plates are rolled into cans, welded into tower sections and carry offshore wind turbines.' },
      stages: [
        { t: t('Λαμαρίνες Quarto', 'Quarto plates'), d: t('Λαμαρίνες από 100% ανακυκλωμένο scrap.', 'Plates made from 100% recycled scrap.') },
        { t: t('Κυλίνδρωση', 'Rolling'), d: t('Η λαμαρίνα κυλινδρώνεται σε δακτύλιο (can).', 'The plate is rolled into a can.') },
        { t: t('Τμήματα πύργου', 'Tower sections'), d: t('Περιφερειακές ραφές ενώνουν τα cans.', 'Circumferential welds join the cans.') },
        { t: t('Υπεράκτια ανεμογεννήτρια', 'Offshore wind turbine'), d: t('Ο πύργος σηκώνει νασέλ και ρότορα πάνω από τη θάλασσα.', 'The tower carries nacelle and rotor above the sea.') } ],
      photos: ['sp_wind.jpg', 'sp_transformer_tank.jpg', 'sp_transformer.jpg'] });
  const rb = D.products.find(p => p.id === 'ROUND_BARS');
  rb.name = { el: 'Ειδικοί χάλυβες SBQ - Υδραυλικά', en: 'SBQ Steels - Hydraulics' };
  rb.intro = { el: 'Τα στελέχη εμβόλων για κινητά υδραυλικά είναι η Νο1 εφαρμογή των SBQ (35% των πωλήσεων): γερανοί, κλαρκ, αντλίες σκυροδέματος, χωματουργικά, πλατφόρμες.', en: 'Piston rods for mobile hydraulics are the No.1 SBQ application (35% of sales): cranes, forklifts, concrete pumps, earth-moving machines, lifting platforms.' };
  rb.stages[3] = { t: { el: 'Εκσκαφέας σε λειτουργία', en: 'Excavator at work' }, d: { el: 'Κύκλος εκσκαφής: οι κύλινδροι κινούν μπούμα, βραχίονα και κουβά - δοκιμάστε τη λειτουργία Blueprint.', en: 'A full digging cycle: cylinders drive boom, arm and bucket - try Blueprint mode.' } };
  rb.photos = ['sq_hydraulics_slide.jpg', 'special_steels_1.jpg', 'special_steels_2.jpg'];
  D.ui.el.blueprint = 'Blueprint'; D.ui.en.blueprint = 'Blueprint';

  D.stomana = {
    showReferences: true,
    title: t('Εφαρμογές STOMANA', 'STOMANA Applications'), lead: t('Ειδικοί χάλυβες SBQ (SQ) και λαμαρίνες θερμής έλασης (SP) σε πραγματικές εφαρμογές πελατών.', 'Special bar quality steels (SQ) and hot rolled plates (SP) in real customer applications.'),
    stats: [{ v: '35%', t: t('των πωλήσεων SBQ: στελέχη εμβόλων για κινητά υδραυλικά', 'of SBQ sales: piston rods for mobile hydraulics') }, { v: '100%', t: t('των λαμαρινών από ανακυκλωμένο scrap', 'of hot rolled plates from recycled scrap') }, { v: '6–40 mm', t: t('πάχος ναυπηγικών λαμαρινών', 'shipbuilding plate thickness') }, { v: 'ABS · LR · ...', t: t('εγκρίσεις νηογνωμόνων', 'classification society approvals') }],
    ui: { el: { tabs: ['Επισκόπηση', 'Εφαρμογές SBQ (SQ)', 'Εφαρμογές λαμαρινών (SP)', 'Αναφορές'], banner: 'ΕΦΑΡΜΟΓΕΣ STOMANA', bannerLead: 'Από τη ράβδο στον εκσκαφέα, από τη λαμαρίνα στην ανεμογεννήτρια - πραγματικές εφαρμογές πελατών.', grades: 'Ποιότητες', sizes: 'Διαστάσεις', ref: 'Αναφορά', open3d: 'Δείτε σε 3D', stories: '3D ιστορίες', hydCust: 'Πελάτες - υδραυλικά', forgers: 'Αναφορές SBQ - σφυρηλάτες', yards: 'Ναυπηγεία - λαμαρίνες', country: 'Χώρα', markets: 'Αγορές λαμαρινών' },
          en: { tabs: ['Overview', 'SBQ applications (SQ)', 'Plate applications (SP)', 'References'], banner: 'STOMANA APPLICATIONS', bannerLead: 'From bar to excavator, from plate to wind turbine - real customer applications.', grades: 'Grades', sizes: 'Sizes', ref: 'Reference', open3d: 'See in 3D', stories: '3D stories', hydCust: 'Customers - hydraulics', forgers: 'SBQ references - forgers', yards: 'Shipyards - plates', country: 'Country', markets: 'Plate markets' } },
    sq: [
      { t: t('Υδραυλικά εξαρτήματα', 'Hydraulic components'), d: t('Στελέχη εμβόλων για κινητά υδραυλικά: γερανοί, κλαρκ, αντλίες σκυροδέματος, χωματουργικά, βαριά μηχανήματα, ανυψωτικές πλατφόρμες. 35% των πωλήσεων SBQ.', 'Piston rods for mobile hydraulics: cranes, forklifts, concrete pumps, earth-moving machines, heavy machinery, lifting platforms. 35% of SBQ sales.'), photos: ['sq_hydraulics_slide.jpg', 'special_steels_1.jpg'], story: ['ROUND_BARS', 3] },
      { t: t('Στροφαλοφόροι κινητήρων τρακτέρ', 'Tractor engine crankshafts'), d: t('Μικροκραματωμένος χάλυβας για σφυρήλατους στροφαλοφόρους.', 'Micro-alloyed steel for forged crankshafts.'), g: '38MnVS6', s: 'Ø120 · Ø117 rough peeled', ref: 'Massey Ferguson, Turkey', photos: ['sq_crankshaft.jpg', 'sq_tractor.jpg', 'sq_crankshafts_lot.jpg'], story: ['SBQ_CRANK', 2] },
      { t: t('Άξονες οχημάτων (χωρίς κινητήρα)', 'Axles for vehicles (without engine)'), d: t('Βραχίονες (drop arms) για άξονες ρυμουλκούμενων.', 'Drop arms for trailer axles.'), g: 'S355J2', ref: 'KNOTT Autoflex, Serbia & Hungary', photos: ['sq_trailer_axles.jpg', 'sq_axle_drop_arm.jpg'] },
      { t: t('Κέλυφος άξονα φορτηγού', 'Truck main motion axle housing'), d: t('Έδρανο και κέλυφος άξονα.', 'Shaft bearing and housing.'), g: 'S355J0', ref: 'SAF-Holland, Germany', photos: ['sq_axle_housing.jpg'] },
      { t: t('Πείροι εμβόλων κινητήρων', 'Piston pins for car engines'), d: t('Bright χάλυβας ενανθράκωσης για πείρους εμβόλων.', 'Bright case-hardening steel for piston pins.'), g: '16MnCr5 bright', s: 'Ø40–60', photos: ['sq_piston_pins.jpg', 'sq_piston_assembly.jpg'], story: ['SBQ_CRANK', 3] },
      { t: t('Γεωργικά σφυρήλατα', 'Agricultural forging parts'), d: t('Σφυρήλατα εξαρτήματα για γεωργικά μηχανήματα.', 'Forged parts for agricultural machinery.'), g: '27MnCrB6-2 · 33MnCrB6-2 · S355J2 · C45E/R · C50E', ref: 'Eurozappa (Italy, Croatia) · Preskov (Bulgaria)', photos: ['sq_agri_seeder.jpg', 'sq_agri_forgings.jpg', 'sq_agri_rings.jpg'], story: ['BORON', 3] },
      { t: t('Εργαλειοδέτες CNC (chuck mandrels)', 'Chuck mandrels (tools)'), d: t('Εργαλειοδέτες για κέντρα κατεργασίας CNC.', 'Tool holders for CNC machining centres.'), g: '16/20MnCrS5', photos: ['sq_chuck_mandrels.jpg', 'sq_chuck_mandrels_2.jpg'] },
      { t: t('Στερεωτικά σιδηροδρόμου', 'Railway fasteners'), d: t('Στερεωτικά για σιδηροδρομικά συστήματα.', 'Fasteners for railway systems.'), g: t('Δομικοί χάλυβες', 'Structural steel qualities'), ref: 'Voestalpine APCAROM', photos: [] },
      { t: t('Άξονες γραμμικής κίνησης', 'Shafts for linear motion'), d: t('Μετά από επαγωγική σκλήρυνση.', 'After induction hardening.'), g: 'Cf53', ref: t('Για Bosch-Rexroth (έμμεσα)', 'For Bosch-Rexroth (indirectly)'), photos: ['sq_linear_shafts.jpg', 'sq_linear_actuator.jpg'] } ],
    sp: [
      { t: t('Ναυπηγική', 'Shipbuilding'), d: t('Ναυπηγικές λαμαρίνες εγκεκριμένες από μεγάλους νηογνώμονες.', 'Shipbuilding plates approved by major classification societies.'), s: '6–40 mm', photos: ['sp_shipbuilding.jpg'], story: ['PLATES', 3] },
      { t: t('Μηχανήματα έργων - κουβάς', 'Yellow goods - bucket'), d: t('Κουβάς εκσκαφέα από λαμαρίνες.', 'Excavator bucket from plates.'), ref: 'SENNEBOGEN, Hungary', photos: ['sp_bucket.jpg', 'sp_bucket_parts.jpg'], story: ['ROUND_BARS', 3] },
      { t: t('Μηχανήματα έργων - βάση αναμοχλευτή', 'Yellow goods - ripper shank support'), d: t('Βάση αναμοχλευτή προωθητή.', 'Dozer ripper shank support.'), ref: 'PPS, Slovakia', photos: ['sp_ripper_shank.jpg'] },
      { t: t('Μεταφορές - βαγόνια', 'Transportation - wagons'), d: t('Σιδηροδρομικά βαγόνια.', 'Railway wagons.'), ref: 'KOLOWAG, Bulgaria', photos: ['sp_wagons.jpg', 'sp_transportation.jpg'] },
      { t: t('Μεταλλικές κατασκευές - δεξαμενές', 'Steel construction - tanks'), d: t('Κατασκευή χαλύβδινων δεξαμενών.', 'Steel tank construction.'), ref: 'HELLENIC PETROLEUM, Greece', photos: ['sp_tank.jpg', 'sp_tank_inside.jpg'] },
      { t: t('Μηχανολογικά εξαρτήματα', 'Machinery'), d: t('Φλαντζωτό εξάρτημα μηχανής και καμπύλη.', 'Flanged machine part and elbow.'), ref: 'SETRO, Romania', photos: ['sp_machine_part.jpg', 'sp_elbow.jpg', 'sp_machinery.jpg'] },
      { t: t('Καμπίνα δασικού μηχανήματος', 'Harvester cabin'), d: t('Δομή καμπίνας από λαμαρίνα.', 'Cabin structure from plate.'), photos: ['sp_harvester.jpg', 'sp_harvester_cabin.jpg'] },
      { t: t('Ανεμογεννήτριες & μετασχηματιστές', 'Wind turbines & transformers'), d: t('Δεξαμενή μετασχηματιστή ανεμογεννήτριας.', 'Wind turbine transformer tank.'), photos: ['sp_transformer_tank.jpg', 'sp_transformer.jpg', 'sp_wind.jpg'], story: ['SP_WIND', 3] },
      { t: t('Λέβητες, δοχεία πίεσης & corten', 'Boilers, pressure vessels & corten'), d: t('Δοχείο πίεσης και καλλιτεχνική κατασκευή από corten.', 'Pressure vessel and corten art.'), ref: 'EKME, Greece · FRANKSTAHL, Austria', photos: ['sp_pressure_vessel.jpg', 'sp_corten_art.jpg', 'sp_pressure_vessels.jpg'] } ],
    markets: [[t('Ναυπηγική', 'Shipbuilding'), 'sp_shipbuilding.jpg'], [t('Κατασκευές', 'Construction'), 'sp_construction.jpg'], [t('Υποδομές', 'Infrastructure'), 'sp_infrastructure.jpg'], [t('Μηχανολογία', 'Machinery'), 'sp_machinery.jpg'],
      [t('Μεταφορές', 'Transportation'), 'sp_transportation.jpg'], [t('Μηχανήματα έργων', 'Yellow goods'), 'sp_yellow_goods.jpg'], [t('Ανεμογεννήτριες', 'Wind turbines'), 'sp_wind.jpg'], [t('Δοχεία πίεσης', 'Pressure vessels'), 'sp_pressure_vessels.jpg']],
    hydCustomers: ['LIEBHERR-COMPONENTS GmbH', 'WEBER-HYDRAULIK GmbH', 'PUTZMEISTER CONCRETE PUMPS GmbH', 'NV DHOLLANDIA', 'SERTA S.A.S.', 'PALFINGER', 'CATERPILLAR, VOLVO (via Wipro India & Panni Italy)', 'LJM-LIND JENSENS MASKINFABRIK (for Vestas, Siemens - wind energy)'],
    forgers: [['Topsecan', 'Turkey'], ['LMK Celik / Global Key', 'Turkey'], ['AND Met', 'Turkey'], ['PENN GmbH', 'Austria'], ['RZT', 'Hungary'], ['Preskov', 'Bulgaria'], ['MING', 'Serbia'], ['Flanschtech', 'Czech Republic'], ['Zdas', 'Czech Republic'], ['HKS', 'Slovakia']],
    shipyards: [['Turkey', 'CEMRE, DESAN, GEMAK, Hat-San, Hercelik, RMK Marine, SEFINE, Turkoglu'], ['Israel', 'Israel Shipyards'], ['Bulgaria', 'MTG Dolphin'], ['Romania', 'Constanta Shipyard'], ['Greece', 'Spanopoulos Group, Chalkis Shipyard, Elefsis Shipyard, Neorion Shipyard'], ['USA (TX)', 'Arcosa Marine']]
  };
})();
