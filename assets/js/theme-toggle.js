(function () {
  'use strict';

  var STORAGE_KEY = 'nekosecurity-theme';
  var root = document.documentElement;

  function storedTheme() {
    try {
      var t = localStorage.getItem(STORAGE_KEY);
      return t === 'dark' || t === 'light' ? t : null;
    } catch (e) {
      return null;
    }
  }

  function systemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  function currentTheme() {
    var t = root.dataset.theme;
    return t === 'dark' || t === 'light' ? t : systemTheme();
  }

  function applyTheme(theme, store) {
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    if (store) {
      try { localStorage.setItem(STORAGE_KEY, theme); } catch (e) {}
    }
    if (button) {
      button.textContent = theme === 'dark' ? 'Light' : 'Dark';
      button.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
      );
      button.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    }
  }

  var header = document.querySelector('header .container') ||
    document.querySelector('.page-header') ||
    document.querySelector('.site-header .wrapper') ||
    document.querySelector('.site-header');
  if (!header) return;

  var button = document.createElement('button');
  button.type = 'button';
  button.className = 'theme-toggle';
  button.addEventListener('click', function () {
    applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
  });
  header.appendChild(button);

  applyTheme(currentTheme(), false);

  // Follow OS theme changes only until the user makes an explicit choice.
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  var onSystemChange = function (e) {
    if (!storedTheme()) applyTheme(e.matches ? 'dark' : 'light', false);
  };
  if (mq.addEventListener) mq.addEventListener('change', onSystemChange);
  else if (mq.addListener) mq.addListener(onSystemChange);
})();
