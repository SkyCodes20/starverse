// Set the width before the launcher or any page content can paint.
try {
  const pageKey = location.hash.slice(1).split('/')[0] || 'home';
  if (localStorage.getItem('starverse.wide.' + pageKey) === '1')
    document.currentScript.parentElement.classList.add('expanded');
} catch {}
