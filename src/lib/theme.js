// Light / dark theme. The choice is stored in localStorage; until someone picks one,
// the site follows the device setting. The theme lives on <html data-theme="...">.
export const THEME_KEY = 'avryx-theme';
export const THEME_COLORS = { light: '#EAF0F8', dark: '#07090D' }; // browser bar; matches --bg

export function getTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
}

// Calls back whenever the theme changes. Returns an unsubscribe function.
export function onThemeChange(callback) {
  const mo = new MutationObserver(callback);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => mo.disconnect();
}

// Runs in <head> before first paint, so the wrong theme never flashes.
export const themeScript = `(function(){var t;try{t=localStorage.getItem('${THEME_KEY}')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t;})();`;
