/* SIDENOR | STEEL IN MOTION - V12 settings: presentation tour, auto-story, appearance. */
(function () {
  const D = window.SHOWROOM, t = (el, en) => ({ el, en });
  D.autoStory = true;            // a product opens and plays its 4-stage story by itself (any touch stops it)
  D.defaultAppearance = 'dark';  // 'dark' or 'light' - the visitor can switch with the sun/moon button
  // Presentation mode (for management / shareholders): plays these stories one after another.
  // Remote clicker / keyboard: → or PageDown = next, ← or PageUp = previous, Space = pause, Esc = exit.
  D.tour = ['PRODUCTION', 'REBAR', 'SYSTEMS', 'ROUND_BARS', 'SBQ_CRANK', 'PLATES', 'SP_WIND', 'DEF_NAVAL', 'CIRCULAR', 'SAFETY'];
  Object.assign(D.ui.el, { tour: 'Παρουσίαση', tourHint: 'Αυτόματη ξενάγηση για παρουσιάσεις · κλίκερ: ← →', paused: 'Παύση', resume: 'Συνέχεια', light: 'Φωτεινό', dark: 'Σκούρο' });
  Object.assign(D.ui.en, { tour: 'Presentation', tourHint: 'Guided tour for presentations · clicker: ← →', paused: 'Pause', resume: 'Resume', light: 'Light', dark: 'Dark' });
})();
