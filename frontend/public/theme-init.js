(function () {
  try {
    var saved = localStorage.getItem('wc-theme');
    if (saved === 'dark' || saved === 'light') {
      document.documentElement.setAttribute('data-theme', saved);
    }
  } catch (e) {
    /* private mode, blocked storage: fall through to system preference */
  }
})();
