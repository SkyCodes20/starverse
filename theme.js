// Run before the page is painted to prevent a flash of the wrong theme.
(function () {
  const preference = window.matchMedia('(prefers-color-scheme: dark)');
  let saved;
  try { saved = localStorage.getItem('universe-theme'); } catch {}
  const valid = saved === 'light' || saved === 'dark';
  document.documentElement.dataset.theme = valid ? saved : (preference.matches ? 'dark' : 'light');
  window.universeTheme = {
    get() { return document.documentElement.dataset.theme; },
    set(theme, persist = true) {
      if (!['light', 'dark'].includes(theme)) return;
      document.documentElement.dataset.theme = theme;
      if (persist) { try { localStorage.setItem('universe-theme', theme); } catch {} }
      window.dispatchEvent(new Event('universe-theme-change'));
    }
  };
  preference.addEventListener('change', event => {
    let explicit = false;
    try { explicit = !!localStorage.getItem('universe-theme'); } catch {}
    if (!explicit) window.universeTheme.set(event.matches ? 'dark' : 'light', false);
  });
})();
