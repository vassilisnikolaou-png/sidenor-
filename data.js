/* SIDENOR | STEEL IN MOTION - V07 content file.
   Edit texts here (Greek "el" / English "en"). Keep the quotes and commas.
   photos: files inside media/photos/  |  video (optional): media/video/<ID>.mp4 rendered from Blender.
   All 3D scenes are illustrative - not engineering drawings or specifications. */
window.SHOWROOM = {
  defaultLang: 'el',          // 'el' or 'en' - language after every idle reset
  idleSeconds: 75,            // return to the attract screen after this many seconds without touch
  storySeconds: 8,            // seconds per stage when "Play story" runs
  attractSeconds: 8,          // seconds per product on the attract screen

  ui: {
    el: {
      kicker: 'SIDENOR · ΔΙΑΔΡΑΣΤΙΚΟ SHOWROOM', title: 'STEEL IN MOTION.', subtitle: 'Από το υλικό στη δυνατότητα.',
      touch: 'Αγγίξτε για να εξερευνήσετε', homeTitle: 'Επιλέξτε προϊόν', homeLead: 'Δείτε πώς ο χάλυβας της SIDENOR γίνεται πλοίο, κτίριο, μηχάνημα ή εργαλείο - σε τέσσερα στάδια, σε ζωντανό 3D.',
      all: 'Όλοι οι κλάδοι', stages: 'στάδια', stage: 'Στάδιο', of: 'από', play: 'Αναπαραγωγή ιστορίας', pause: 'Παύση',
      explode: 'Ανάπτυξη', xray: 'Ακτίνες Χ', reset: 'Επαναφορά', rotate: 'Περιστροφή', zoomIn: 'Μεγέθυνση', zoomOut: 'Σμίκρυνση',
      photos: 'Φωτογραφίες προϊόντος', film: 'Ταινία (Blender)', focus: 'Ο χάλυβας SIDENOR σε αυτό το στάδιο επισημαίνεται με παλμό.',
      hint: 'Σύρετε για περιστροφή · τσιμπήστε για ζουμ', home: 'Αρχική', prev: 'Προηγούμενο', next: 'Επόμενο', close: 'Κλείσιμο',
      disclaimer: 'Ενδεικτικές απεικονίσεις εφαρμογών - όχι τεχνικές προδιαγραφές.', blender: 'Γεωμετρία από Blender', builtin: 'Ζωντανό 3D',
      from: 'ΠΡΟΪΟΝ → ΕΦΑΡΜΟΓΗ', noPhotos: 'Φωτογραφίες σύντομα.', labels: 'Ετικέτες', civil: 'Προϊόντα'
    },
    en: {
      kicker: 'SIDENOR · INTERACTIVE SHOWROOM', title: 'STEEL IN MOTION.', subtitle: 'From material to possibility.',
      touch: 'Touch to explore', homeTitle: 'Choose a product', homeLead: 'See how SIDENOR steel becomes a ship, a building, a machine or a tool - in four stages, in live 3D.',
      all: 'All industries', stages: 'stages', stage: 'Stage', of: 'of', play: 'Play story', pause: 'Pause',
      explode: 'Explode', xray: 'X-Ray', reset: 'Reset', rotate: 'Rotate', zoomIn: 'Zoom in', zoomOut: 'Zoom out',
      photos: 'Product photos', film: 'Film (Blender)', focus: 'SIDENOR steel in this stage is highlighted with a pulse.',
      hint: 'Drag to rotate · pinch to zoom', home: 'Home', prev: 'Previous', next: 'Next', close: 'Close',
      disclaimer: 'Illustrative applications - not engineering specifications.', blender: 'Blender geometry', builtin: 'Live 3D',
      from: 'PRODUCT → APPLICATION', noPhotos: 'Photos coming soon.', labels: 'Labels', civil: 'Products'
    }
  },

  products: [
    { id: 'PRODUCTION', industry: { el: 'Παραγωγή', en: 'Production' },
      name: { el: 'Παραγωγή χάλυβα', en: 'Steel Production' },
      intro: { el: 'Ο κύκλος ξεκινά από το scrap: ανακυκλωμένος χάλυβας λιώνει σε κάμινο ηλεκτρικού τόξου, χυτεύεται και ελάσσεται σε νέα προϊόντα.', en: 'The cycle starts with scrap: recycled steel is melted in an electric arc furnace, cast and rolled into new products.' },
      stages: [
        { t: { el: 'Scrap', en: 'Scrap' }, d: { el: 'Επιλεγμένο σκραπ χάλυβα - η πρώτη ύλη μιας κυκλικής παραγωγής.', en: 'Selected steel scrap - the raw material of circular production.' } },
        { t: { el: 'Κάμινος ηλεκτρικού τόξου', en: 'Electric arc furnace' }, d: { el: 'Τα ηλεκτρόδια γραφίτη δημιουργούν τόξο που λιώνει το φορτίο σε υγρό χάλυβα.', en: 'Graphite electrodes strike an arc that melts the charge into liquid steel.' } },
        { t: { el: 'Συνεχής χύτευση', en: 'Continuous casting' }, d: { el: 'Από τον κάδο στο tundish και στις γραμμές χύτευσης - ο χάλυβας στερεοποιείται σε ημιέτοιμα.', en: 'From ladle to tundish to the strands - steel solidifies into semi-finished sections.' } },
        { t: { el: 'Έλαση', en: 'Rolling' }, d: { el: 'Διαδοχικά κλωβία ελάστρων μειώνουν τη διατομή μέχρι το τελικό προϊόν.', en: 'Successive roll stands reduce the section down to the final product.' } } ], photos: [] },

    { id: 'REBAR', industry: { el: 'Κατασκευές', en: 'Construction' },
      name: { el: 'Χάλυβας οπλισμού SD', en: 'SD Rebar' },
      intro: { el: 'Ο νευροχάλυβας οπλισμού είναι ο «σκελετός» του οπλισμένου σκυροδέματος - από τον κλωβό μέχρι ολόκληρο το κτίριο.', en: 'Ribbed reinforcing steel is the skeleton of reinforced concrete - from a single cage to the whole building.' },
      stages: [
        { t: { el: 'Νευροχάλυβας', en: 'Rebar' }, d: { el: 'Οι νευρώσεις εξασφαλίζουν τη συνάφεια χάλυβα-σκυροδέματος.', en: 'Transverse ribs create the bond between steel and concrete.' } },
        { t: { el: 'Κλωβός οπλισμού', en: 'Reinforcement cage' }, d: { el: 'Διαμήκεις ράβδοι και συνδετήρες σχηματίζουν τον κλωβό δοκού.', en: 'Longitudinal bars and stirrups form a beam cage.' } },
        { t: { el: 'Φέρων οργανισμός', en: 'Structural frame' }, d: { el: 'Υποστυλώματα, δοκοί και πλάκα συνδέονται σε ενιαίο σκελετό.', en: 'Columns, beams and slab connect into one frame.' } },
        { t: { el: 'Κτίριο', en: 'Building' }, d: { el: 'Ο οπλισμός «εξαφανίζεται» μέσα στο σκυρόδεμα - με Ακτίνες Χ τον βλέπετε ξανά.', en: 'The reinforcement disappears into the concrete - X-Ray brings it back.' } } ],
      photos: ['sd_rebar.jpg'] },

    { id: 'MESH', industry: { el: 'Κατασκευές', en: 'Construction' },
      name: { el: 'Δομικά πλέγματα', en: 'Steel Mesh' },
      intro: { el: 'Ηλεκτροσυγκολλημένα πλέγματα για πλάκες, δάπεδα και επενδύσεις - ταχύτητα και ακρίβεια στο εργοτάξιο.', en: 'Welded mesh for slabs, floors and linings - speed and accuracy on site.' },
      stages: [
        { t: { el: 'Φύλλα πλέγματος', en: 'Mesh sheets' }, d: { el: 'Τυποποιημένα φύλλα, έτοιμα για μεταφορά και τοποθέτηση.', en: 'Standard sheets, ready to ship and place.' } },
        { t: { el: 'Ηλεκτροσυγκόλληση', en: 'Welded grid' }, d: { el: 'Κάθε κόμβος συγκολλάται - το πλέγμα δουλεύει ως ενιαίο σύνολο.', en: 'Every node is welded so the grid works as one.' } },
        { t: { el: 'Οπλισμός πλάκας', en: 'Slab reinforcement' }, d: { el: 'Κάτω και άνω πλέγμα πάνω σε αποστάτες, πριν τη σκυροδέτηση.', en: 'Bottom and top mesh on spacers, ready for the pour.' } },
        { t: { el: 'Βιομηχανικό δάπεδο', en: 'Industrial floor' }, d: { el: 'Το πλέγμα μέσα στην πλάκα παραλαμβάνει φορτία ραφιών και κυκλοφορίας.', en: 'Mesh inside the slab carries racking and traffic loads.' } } ],
      photos: ['steel_mesh.jpg'] },

    { id: 'SYSTEMS', industry: { el: 'Κατασκευές', en: 'Construction' },
      name: { el: 'Κολωνοπλέγματα SIDEFIT', en: 'Column Mesh / SIDEFIT' },
      intro: { el: 'Προκατασκευασμένα στοιχεία οπλισμού υποστυλωμάτων που μειώνουν χρόνο και σφάλματα στο εργοτάξιο.', en: 'Prefabricated column reinforcement that cuts time and errors on site.' },
      stages: [
        { t: { el: 'Κολωνόπλεγμα', en: 'Column mesh' }, d: { el: 'Έτοιμα πάνελ από ράβδους και συνδετήρες.', en: 'Ready-made panels of bars and links.' } },
        { t: { el: 'Διάταξη πάνελ', en: 'Panel arrangement' }, d: { el: 'Τα πάνελ «κλείνουν» γύρω από τη διατομή του υποστυλώματος.', en: 'Panels close around the column section.' } },
        { t: { el: 'Κλωβός υποστυλώματος', en: 'Column cage' }, d: { el: 'Ένας πλήρης κλωβός, έτοιμος για ανύψωση και τοποθέτηση.', en: 'A complete cage, ready to lift into place.' } },
        { t: { el: 'Υποστύλωμα', en: 'Concrete column' }, d: { el: 'Μετά την αφαίρεση του καλουπιού, ο κλωβός εργάζεται μέσα στο σκυρόδεμα.', en: 'Formwork struck - the cage now works inside the concrete.' } } ],
      photos: ['column_mesh_sidefit.jpg'] },

    { id: 'BLACK_WIRE', industry: { el: 'Κατασκευές', en: 'Construction' },
      name: { el: 'Σύρμα πρόσδεσης', en: 'Black Wire' },
      intro: { el: 'Ανοπτημένο μαύρο σύρμα για τη δέση του οπλισμού - μικρό προϊόν, κρίσιμος ρόλος.', en: 'Black annealed wire for tying reinforcement - a small product with a critical role.' },
      stages: [
        { t: { el: 'Κουλούρα σύρματος', en: 'Wire coil' }, d: { el: 'Συμπαγείς κουλούρες, δεμένες για ασφαλή μεταφορά.', en: 'Compact coils, strapped for safe transport.' } },
        { t: { el: 'Τροφοδοσία', en: 'Wire feed' }, d: { el: 'Το σύρμα ξετυλίγεται ομαλά προς το εργαλείο δεσίματος.', en: 'Wire pays off smoothly to the tying tool.' } },
        { t: { el: 'Δέσιμο οπλισμού', en: 'Rebar tying' }, d: { el: 'Η δέση κρατά τις ράβδους στη θέση τους κατά τη σκυροδέτηση.', en: 'Each tie holds the bars in place during the pour.' } },
        { t: { el: 'Εσχάρα οπλισμού', en: 'Assembly' }, d: { el: 'Εκατοντάδες δέσεις μετατρέπουν ράβδους σε σταθερή εσχάρα.', en: 'Hundreds of ties turn loose bars into a stable mat.' } } ],
      photos: ['black_wire.jpg'] },

    { id: 'ROUND_BARS', industry: { el: 'Βαρέα μηχανήματα', en: 'Heavy machinery' },
      name: { el: 'Ειδικοί χάλυβες SBQ', en: 'Special Bar Quality Steels' },
      intro: { el: 'Στρογγυλές ράβδοι ειδικών χαλύβων για μηχανουργική κατεργασία - από τη ράβδο στο υδραυλικό έμβολο.', en: 'Special-quality round bars for machining - from bar to hydraulic piston rod.' },
      stages: [
        { t: { el: 'Στρογγυλή ράβδος', en: 'Round bar' }, d: { el: 'Ράβδοι με κωδικό χρώματος στο άκρο για ιχνηλασιμότητα.', en: 'Bars with end colour codes for traceability.' } },
        { t: { el: 'Κατεργασμένο στέλεχος', en: 'Machined rod' }, d: { el: 'Τόρνευση, σπείρωμα, επιχρωμίωση - η ράβδος γίνεται εξάρτημα.', en: 'Turned, threaded and chromed - the bar becomes a component.' } },
        { t: { el: 'Υδραυλικός κύλινδρος', en: 'Hydraulic cylinder' }, d: { el: 'Το στέλεχος του εμβόλου δέχεται την πίεση του λαδιού - δείτε μέσα με Ακτίνες Χ.', en: 'The piston rod takes the oil pressure - look inside with X-Ray.' } },
        { t: { el: 'Εκσκαφέας', en: 'Excavator' }, d: { el: 'Οι υδραυλικοί κύλινδροι κινούν μπούμα, βραχίονα και κουβά.', en: 'Hydraulic cylinders drive boom, arm and bucket.' } } ],
      photos: ['special_steels_1.jpg', 'special_steels_2.jpg'] },

    { id: 'BLOOMS', industry: { el: 'Παραγωγή', en: 'Production' },
      name: { el: 'Blooms χάλυβα', en: 'Steel Blooms' },
      intro: { el: 'Ημιέτοιμα μεγάλης διατομής που επαναθερμαίνονται και ελάσσονται σε ράβδους.', en: 'Large-section semi-finished steel, reheated and rolled into bars.' },
      stages: [
        { t: { el: 'Bloom', en: 'Bloom' }, d: { el: 'Το ημιέτοιμο προϊόν της χύτευσης.', en: 'The semi-finished product of casting.' } },
        { t: { el: 'Επαναθέρμανση', en: 'Reheating' }, d: { el: 'Ο φούρνος φέρνει τα blooms σε θερμοκρασία έλασης.', en: 'The furnace brings blooms to rolling temperature.' } },
        { t: { el: 'Έλαση', en: 'Rolling' }, d: { el: 'Τα έλαστρα μειώνουν σταδιακά τη διατομή.', en: 'Rolls reduce the section step by step.' } },
        { t: { el: 'Στρογγυλές ράβδοι', en: 'Round bars' }, d: { el: 'Δέσμες ράβδων, έτοιμες για τον πελάτη.', en: 'Bundled bars, ready for the customer.' } } ],
      photos: ['blooms.jpg'] },

    { id: 'PLATES', industry: { el: 'Ναυπηγική', en: 'Shipbuilding' },
      name: { el: 'Λαμαρίνες θερμής έλασης Quarto', en: 'Hot Rolled Quarto Plates' },
      intro: { el: 'Χοντρές λαμαρίνες για ναυπηγική και μεταλλικές κατασκευές - από το φύλλο στη γάστρα.', en: 'Heavy plates for shipbuilding and steel structures - from sheet to hull.' },
      stages: [
        { t: { el: 'Λαμαρίνα', en: 'Steel plate' }, d: { el: 'Επίπεδες λαμαρίνες με σήμανση παρτίδας.', en: 'Flat plates with batch marking.' } },
        { t: { el: 'Διαμόρφωση', en: 'Forming' }, d: { el: 'Η κυλινδρική πρέσα δίνει στη λαμαρίνα την καμπυλότητα της γάστρας.', en: 'The plate rolls give the plate its hull curvature.' } },
        { t: { el: 'Συναρμολόγηση γάστρας', en: 'Hull assembly' }, d: { el: 'Νομείς και ελάσματα σχηματίζουν τμήμα γάστρας.', en: 'Frames and shell plating form a hull block.' } },
        { t: { el: 'Φορτηγό πλοίο', en: 'Cargo ship' }, d: { el: 'Χιλιάδες τόνοι λαμαρίνας γίνονται ένα πλοίο που διασχίζει ωκεανούς.', en: 'Thousands of tonnes of plate become an ocean-going ship.' } } ], photos: [] },

    { id: 'BORON', industry: { el: 'Γεωργία', en: 'Agriculture' },
      name: { el: 'Λάμες βορίου', en: 'Boron Flats' },
      intro: { el: 'Λάμες χάλυβα με βόριο για εξαρτήματα που πρέπει να αντέχουν στη φθορά - όπως τα υνιά.', en: 'Boron steel flats for wear-resistant parts - such as plough shares.' },
      stages: [
        { t: { el: 'Λάμα', en: 'Flat bar' }, d: { el: 'Λάμες θερμής έλασης σε δέσμες.', en: 'Hot-rolled flats in bundles.' } },
        { t: { el: 'Κοπή', en: 'Blank' }, d: { el: 'Κοπή και διάτρηση σε τεμάχια.', en: 'Cutting and punching into blanks.' } },
        { t: { el: 'Εξάρτημα', en: 'Component' }, d: { el: 'Διαμόρφωση και βαφή - το τεμάχιο γίνεται υνί.', en: 'Shaped and hardened - the blank becomes a share.' } },
        { t: { el: 'Γεωργικό εργαλείο', en: 'Agricultural tool' }, d: { el: 'Το άροτρο δουλεύει στο χώμα με εξαρτήματα από χάλυβα βορίου.', en: 'The plough works the soil on boron-steel parts.' } } ],
      photos: ['boron_flats.jpg'] },

    { id: 'MINING', industry: { el: 'Ορυχεία', en: 'Mining' },
      name: { el: 'Σφαίρες λειοτρίβησης', en: 'Grinding Balls' },
      intro: { el: 'Χαλύβδινες σφαίρες που αλέθουν το μετάλλευμα μέσα σε περιστρεφόμενους μύλους.', en: 'Steel balls that grind ore inside rotating mills.' },
      stages: [
        { t: { el: 'Σφαίρες χάλυβα', en: 'Steel balls' }, d: { el: 'Διαφορετικές διάμετροι για διαφορετικά στάδια άλεσης.', en: 'Different diameters for different grinding stages.' } },
        { t: { el: 'Φόρτωση', en: 'Loading' }, d: { el: 'Οι σφαίρες φορτώνονται στον μύλο ως μέσο άλεσης.', en: 'Balls are charged into the mill as grinding media.' } },
        { t: { el: 'Περιστροφή μύλου', en: 'Mill rotation' }, d: { el: 'Οι ανυψωτήρες σηκώνουν τις σφαίρες που πέφτουν πάνω στο μετάλλευμα - τομή του μύλου.', en: 'Lifters raise the balls, which cascade onto the ore - section view.' } },
        { t: { el: 'Άλεση', en: 'Grinding' }, d: { el: 'Το μετάλλευμα θρυμματίζεται και εξέρχεται για εμπλουτισμό.', en: 'Ore is crushed and discharged for processing.' } } ],
      photos: ['grinding_balls.jpg'] },

    { id: 'WELDING', industry: { el: 'Μεταποίηση', en: 'Manufacturing' },
      name: { el: 'Αναλώσιμα συγκόλλησης', en: 'Welding Consumables' },
      intro: { el: 'Σύρματα και ηλεκτρόδια που ενώνουν χάλυβα με χάλυβα - η «ραφή» κάθε μεταλλικής κατασκευής.', en: 'Wires and electrodes that join steel to steel - the seam of every steel structure.' },
      stages: [
        { t: { el: 'Αναλώσιμα', en: 'Consumables' }, d: { el: 'Καρούλι σύρματος και επενδεδυμένα ηλεκτρόδια.', en: 'Wire spool and coated electrodes.' } },
        { t: { el: 'Προετοιμασία αρμού', en: 'Joint preparation' }, d: { el: 'Λοξότμηση V για πλήρη διείσδυση.', en: 'V-bevel for full penetration.' } },
        { t: { el: 'Συγκόλληση', en: 'Joining' }, d: { el: 'Το τόξο λιώνει σύρμα και βασικό μέταλλο σε ενιαία ραφή.', en: 'The arc fuses wire and base metal into one bead.' } },
        { t: { el: 'Μεταλλικό πλαίσιο', en: 'Welded frame' }, d: { el: 'Συγκολλημένοι κόμβοι δίνουν ακαμψία στο πλαίσιο.', en: 'Welded joints give the frame its rigidity.' } } ], photos: [] }
  ]
};
