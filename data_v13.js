/* SIDENOR | STEEL IN MOTION - V13 structure
   Home follows the official presentation: Steel Segment | Viohalco -> Steel facilities -> Industries -> Applications
   -> Sustainability -> Megatrends -> Health & Safety.  Actions in 'nav' items:
   'p:ID:stage' open 3D · 'grid:Industry' product grid filtered · 'stomana' · 'defence' · 'hub:key' · 'about:n' */
(function () {
  const D = window.SHOWROOM, t = (el, en) => ({ el, en }), A = D.about;
  // Steel Segment | Viohalco (the former "About" screen)
  A.ui.el.banner = 'Τομέας Χάλυβα | Viohalco'; A.ui.en.banner = 'Steel Segment | Viohalco';
  A.ui.el.tabs = ['Επισκόπηση', 'Οικονομικά', 'Τα θεμελιώδη', 'Ιστορία & τεχνολογία'];
  A.ui.en.tabs = ['Overview', 'Financials', 'The fundamentals', 'History & technology'];
  A.tabKeys = [0, 5, 3, 4];
  A.ui.el.kick = 'VIOHALCO · ΤΟΜΕΑΣ ΧΑΛΥΒΑ'; A.ui.en.kick = 'VIOHALCO · STEEL SEGMENT';
  const map = D.products.find(p => p.id === 'MAP'); if (map) map.industry = t('Τομέας Χάλυβα', 'Steel Segment');

  D.menu = [
    ['facilities', t('Εγκαταστάσεις', 'Steel facilities'), t('5 εργοστάσια · 3 χώρες · 3,6 εκ. t', '5 plants · 3 countries · 3.6 Mt'), 'posters/PRODUCTION.jpg'],
    ['industries', t('Κλάδοι', 'Industries'), t('6 αγορές · 50+ χώρες', '6 markets · 50+ countries'), 'posters/DEF_NAVAL.jpg'],
    ['applications', t('Εφαρμογές', 'Applications'), t('3D εφαρμογές · STOMANA · Άμυνα', '3D applications · STOMANA · Defence'), 'posters/SBQ_CRANK.jpg'],
    ['sustain', t('Βιωσιμότητα', 'Sustainability'), t('98% ανακυκλωμένο · 91% απόβλητα εκτός διάθεσης', '98% recycled · 91% waste diverted'), 'posters/CIRCULAR.jpg'],
    ['megatrends', t('Μεγατάσεις', 'Megatrends'), t('Κυκλική οικονομία · net zero · Industry 4.0', 'Circular economy · net zero · Industry 4.0'), 'posters/MELT.jpg'],
    ['safety', t('Υγεία & Ασφάλεια', 'Health & Safety'), t('Η ασφάλεια πρώτα · DANY', 'Safety first · DANY'), 'posters/SAFETY.jpg'] ];

  const H = D.hubs;
  H.facilities = { color: '#eaff3d', bg: 'posters/PRODUCTION.jpg', title: t('Εγκαταστάσεις χάλυβα', 'Steel facilities'), tagline: t('5 εργοστάσια σε 3 χώρες.', '5 plants in 3 countries.'),
    lead: t('Χαλυβουργεία σε Θεσσαλονίκη, Αλμυρό και Πέρνικ, έλαση στο Νίκολιτς και προϊόντα συγκόλλησης Erlikon - με 3 λιμάνια και 11 σημεία διανομής.', 'Melt shops in Thessaloniki, Almyros and Pernik, rolling in Nicolic and Erlikon welding products - with 3 ports and 11 distribution points.'),
    tabs: [
      { t: t('Εργοστάσια', 'Plants'), blocks: [
        { type: 'stats', items: [['3.600.000 t', t('ετήσια δυναμικότητα υγρού χάλυβα', 'annual liquid steel capacity')], ['5 / 3', t('εργοστάσια / χώρες', 'plants / countries')], ['3 + 11', t('λιμάνια & σημεία διανομής', 'ports & distribution points')], ['60 + 70', t('χρόνια εμπειρίας ΣΙΔΕΝΟΡ / STOMANA', 'years of experience SIDENOR / STOMANA')]] },
        { type: 'go3d', items: [['MAP', 0, t('Δείτε τον χάρτη σε 3D', 'See the map in 3D')]] },
        { type: 'plants' }, { type: 'source' } ] },
      { t: t('Χαλυβουργία', 'Steelmaking'), blocks: [
        { type: 'text', items: [t('Scrap → κάμινος ηλεκτρικού τόξου → κάμινος κάδου → συνεχής χύτευση → έλαση. Ψηφιακή παραλαβή και αξιολόγηση scrap, υβριδική λειτουργία με θερμή/ψυχρή φόρτωση και επαγωγικούς φούρνους.', 'Scrap → electric arc furnace → ladle furnace → continuous casting → rolling. Digital scrap reception and evaluation, hybrid hot/cold charging with induction furnaces.')] },
        { type: 'go3d', items: [['MELT', 0, t('Από το scrap στον υγρό χάλυβα', 'From scrap to liquid steel')], ['PRODUCTION', 0, t('Η ροή παραγωγής σε 3D', 'The production flow in 3D')], ['BLOOMS', 0, t('Ημιέτοιμα σε 3D', 'Semi-finished in 3D')]] },
        { type: 'videos', tag: 'production' } ] } ] };

  const M = A.marketsOfficial, img = id => 'posters/' + id + '.jpg';
  H.industries = { color: '#c8b98a', bg: 'posters/DEF_NAVAL.jpg', title: t('Κλάδοι', 'Industries'), tagline: t('Χάλυβας για κάθε κλάδο.', 'Steel for every industry.'),
    lead: t('Πωλήσεις σε περισσότερες από 50 χώρες - από κτίρια και υποδομές έως άμυνα, ενέργεια, ορυχεία, μηχανολογία και μεταφορές.', 'Sales in more than 50 countries - from buildings and infrastructure to defence, energy, mining, mechanical engineering and transportation.'),
    tabs: [{ t: t('Αγορές', 'Markets'), blocks: [
      { type: 'nav', items: [
        [M[0][0], M[0][1], img('REBAR'), 'grid:Construction'], [M[1][0], M[1][1], img('DEF_NAVAL'), 'defence'], [M[2][0], M[2][1], img('MINING'), 'p:MINING:0'],
        [M[3][0], M[3][1], img('SP_WIND'), 'p:SP_WIND:0'], [M[4][0], M[4][1], img('SBQ_CRANK'), 'p:SBQ_CRANK:0'], [M[5][0], M[5][1], img('PLATES'), 'p:PLATES:0']] },
      { type: 'source' } ] }] };

  H.applications = { color: '#0a8fc4', bg: 'posters/SBQ_CRANK.jpg', title: t('Εφαρμογές', 'Applications'), tagline: t('Από το υλικό στην εφαρμογή.', 'From material to application.'),
    lead: t('Κάθε προϊόν σε τέσσερα στάδια, ζωντανά σε 3D: πρώτη ύλη, μορφοποίηση, εξάρτημα, εφαρμογή.', 'Every product in four stages, live in 3D: raw material, forming, component, application.'),
    tabs: [{ t: t('Όλες οι εφαρμογές', 'All applications'), blocks: [
      { type: 'nav', items: [[t('Εφαρμογές STOMANA', 'STOMANA applications'), t('SQ · SP - SBQ, λαμαρίνες, πελάτες', 'SQ · SP - SBQ, plates, customers'), img('SBQ_CRANK'), 'stomana'],
        [t('Άμυνα & Ασφάλεια', 'Defence & Security'), t('Ναυτικά · οχήματα · υδραυλικά · βλήματα', 'Naval · vehicles · hydraulics · shells'), img('DEF_ARMOUR'), 'defence'],
        [t('Βίντεο', 'Videos'), t('Consteel · DANY', 'Consteel · DANY'), 'video_posters/consteel_technology.jpg', 'hub:videos']] },
      { type: 'products' } ] }] };

  const MT = A.megatrends, txt = i => ({ type: 'list', items: MT[i][1] });
  H.megatrends = { color: '#00b3c7', bg: 'posters/MELT.jpg', title: t('Μεγατάσεις', 'Megatrends'), tagline: t('Αξιοποιώντας τις μεγατάσεις.', 'Leveraging the megatrends.'),
    lead: t('Κυκλική οικονομία, μετάβαση στο net zero και τεχνολογική πρόοδος - οι τρεις τάσεις που διαμορφώνουν τη στρατηγική του τομέα χάλυβα.', 'Circular economy, the transition to net zero and technological advancement - the three trends shaping the steel segment strategy.'),
    tabs: [
      { t: t('Επισκόπηση', 'Overview'), blocks: [{ type: 'cards', items: MT.map(([h, l]) => [h, { el: l.map(x => x.el).join(' · '), en: l.map(x => x.en).join(' · ') }]) }, { type: 'source' }] },
      { t: MT[0][0], blocks: [txt(0), { type: 'stats', items: [['98%', t('ανακυκλωμένο περιεχόμενο', 'recycled content')], ['91%', t('απόβλητα εκτός διάθεσης', 'waste diverted from disposal')]] }, { type: 'go3d', items: [['CIRCULAR', 0, t('Κυκλική οικονομία σε 3D', 'Circular economy in 3D')], ['MELT', 0, t('Scrap → υγρός χάλυβας', 'Scrap → liquid steel')]] }] },
      { t: MT[1][0], blocks: [txt(1), { type: 'go3d', items: [['SYSTEMS', 0, t('Sidefor σε 3D', 'Sidefor in 3D')], ['REBAR', 0, t('Οπλισμός σε 3D', 'Rebar in 3D')]] }, { type: 'videos', tag: 'sustainability' }] },
      { t: MT[2][0], blocks: [txt(2), { type: 'go3d', items: [['SAFETY', 0, t('DANY σε 3D', 'DANY in 3D')]] }, { type: 'videos', tag: 'innovation' }] } ] };
})();

/* QR codes - put the GitHub Pages address of the showroom in 'url' (or set it from the admin panel: long-press the logo). */
(function () { const D = window.SHOWROOM, t = (el, en) => ({ el, en });
  D.qr = { url: '',
    links: [[t('Το showroom στο κινητό σας', 'This showroom on your phone'), 'showroom'], [t('sidenor.gr', 'sidenor.gr'), 'https://sidenor.gr/'], [t('Τα Θεμέλια Όλων', 'Ta Themelia Olon'), 'https://tathemeliodi.sidenor.gr/']],
    ui: { el: { title: 'Σκανάρετε με το κινητό', sub: 'Πάρτε τη SIDENOR μαζί σας.', attract: 'Σκανάρετε', attractSub: 'το showroom στο κινητό σας', site: 'επισκεφθείτε το sidenor.gr' },
          en: { title: 'Scan with your phone', sub: 'Take SIDENOR with you.', attract: 'Scan me', attractSub: 'this showroom on your phone', site: 'visit sidenor.gr' } } };
})();
