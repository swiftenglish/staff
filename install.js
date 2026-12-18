(() => {
  'use strict';
  const panel = document.getElementById('installPanel');
  const button = document.getElementById('installApp');
  const help = document.getElementById('installHelp');
  const standalone = window.matchMedia('(display-mode: standalone)');
  const ua = navigator.userAgent || '';
  const ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
  const embedded = /WhatsApp|Instagram|FBAN|FBAV|;\s*wv\)/i.test(ua);
  const android = /Android/i.test(ua);
  let pending = null;
  let installed = false;
  let busy = false;
  function render() {
    panel.hidden = installed || standalone.matches || navigator.standalone === true;
    button.hidden = !pending;
    button.disabled = busy;
    help.hidden = !!pending;
    if (ios && embedded) help.textContent = 'Open this page in Safari outside this app. Then tap Share, Add to Home Screen, and enable Open as Web App if offered.';
    else if (ios) help.textContent = 'In Safari, tap Share, then Add to Home Screen. Enable Open as Web App if offered. If you are using another browser, open this page in Safari.';
    else if (embedded) help.textContent = 'Open in Chrome or Edge, then select Install app or Add to Home screen.';
    else if (android) help.textContent = 'In Chrome, open the ⋮ menu, then select Add to Home screen and Install if offered.';
    else help.textContent = 'Use your browser’s install option if available. In Chrome or Edge, look in the address bar or app menu.';
  }
  window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); if (installed || standalone.matches || navigator.standalone === true) return; pending = event; render(); });
  window.addEventListener('appinstalled', () => { installed = true; pending = null; render(); });
  if (standalone.addEventListener) standalone.addEventListener('change', render);
  else if (standalone.addListener) standalone.addListener(render);
  button.addEventListener('click', async () => {
    if (!pending || busy || installed) return;
    const event = pending;
    busy = true;
    render();
    try {
      await event.prompt();
      const choice = await event.userChoice;
      if (choice.outcome === 'accepted') installed = true;
    } catch (_) { /* Manual instructions remain available. */ }
    finally { if (pending === event) pending = null; busy = false; render(); }
  });
  render();
})();
