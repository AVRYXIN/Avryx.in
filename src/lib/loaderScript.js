// Runs inline, straight after the loader markup. Plain JS in a string: it must work
// before any bundle has loaded.
//
// Percentage = required assets that are ready / required assets. Nothing is timed.
//   stylesheets, page scripts, the Geist font, the header logo, the hero still, the parsed HTML
// Below-the-fold photos are lazy and deliberately not counted.
//
// A failed asset never counts as ready, so 100% is only shown on full success. If
// something fails, or nothing progresses for STALL_MS, the page is revealed anyway.
export const loaderScript = `(function () {
  var STALL_MS = 8000, EXIT_MS = 600;
  var root = document.getElementById('loader'), html = document.documentElement;
  if (!root || getComputedStyle(root).position !== 'fixed') return; // CSS missing: just show the page

  var num = root.querySelector('.ld-num'), draws = root.querySelectorAll('.ld-draw');
  var total = 0, ready = 0, settled = 0, sealed = false, over = false, stall;

  function render() {
    var p = total ? ready / total : 0;
    var pct = p === 1 ? 100 : Math.min(99, Math.floor(p * 100));
    num.textContent = pct;
    root.setAttribute('aria-valuenow', pct);
    for (var i = 0; i < draws.length; i++) {
      var a = +draws[i].dataset.from, b = +draws[i].dataset.to;
      draws[i].style.strokeDashoffset = 1 - Math.min(1, Math.max(0, (p - a) / (b - a)));
    }
  }
  function release() {
    if (over) return;
    over = true;
    clearTimeout(stall);
    root.classList.add('is-leaving');
    html.classList.remove('is-loading');
    setTimeout(function () { root.hidden = true; }, EXIT_MS + 50);
  }
  function watch() { clearTimeout(stall); stall = setTimeout(release, STALL_MS); }

  // Registers one required asset; returns its one-shot done(ok) callback.
  function need() {
    var called = false;
    total++;
    return function (ok) {
      if (called || over) return;
      called = true;
      settled++;
      if (ok) ready++;
      if (!sealed) return;
      render();
      if (settled === total) release(); else watch();
    };
  }

  watch();
  root.hidden = false;
  html.classList.add('is-loading');

  // Stylesheets block this script, so by now each has either loaded or failed.
  document.querySelectorAll('link[rel="stylesheet"]').forEach(function (l) { need()(!!l.sheet); });

  // Page scripts: some may have finished (cache) before this runs, so check timings first.
  function fetched(url) {
    var e = performance.getEntriesByName(url, 'resource').filter(function (r) { return r.initiatorType === 'script'; }).pop();
    if (!e || !e.responseEnd) return null;
    return !(e.responseStatus >= 400);
  }
  document.querySelectorAll('script[src]').forEach(function (s) {
    if (s.noModule) return;
    var done = need(), was = fetched(s.src);
    if (was !== null) return done(was);
    s.addEventListener('load', function () { done(true); });
    s.addEventListener('error', function () { done(false); });
    window.addEventListener('load', function () { done(fetched(s.src) === true); });
  });

  // Headline and body font (one variable file covers every weight).
  var font = need();
  if (document.fonts && document.fonts.load) {
    document.fonts.load('600 1em "Geist Variable"', 'AVRYX').then(
      function (f) { font(f.length > 0); },
      function () { font(false); }
    );
  } else font(true);

  // Images on the first screen; they share requests with the page's own <img>/CSS. One retry.
  // The hero video is not counted: it fades in over its still whenever it is ready.
  function image(src) {
    var done = need();
    (function load(retry) {
      var img = new Image();
      img.onload = function () {
        if (!img.decode) return done(true);
        img.decode().then(function () { done(true); }, function () { done(false); });
      };
      img.onerror = function () { if (retry) load(false); else done(false); };
      img.src = src + (retry ? '' : '?retry');
    })(true);
  }
  image('/Images/logo-small.png');
  image('/Images/hero/ribbon-' + (html.dataset.theme === 'dark' ? 'dark' : 'light') + '.webp');

  // The homepage markup itself.
  var dom = need();
  if (document.readyState !== 'loading') dom(true);
  else document.addEventListener('DOMContentLoaded', function () { dom(true); });

  sealed = true; // full list known: from here the percentage can only go up
  render();
  if (settled === total) release();
})();`;
