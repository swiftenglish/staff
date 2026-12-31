(() => {
  'use strict';
  const links = Array.from(document.querySelectorAll('.mobile-nav a[href^="#"]'));
  function updateCurrent() {
    const target = ['#applications', '#web-search'].includes(location.hash) ? location.hash : '#workspace';
    links.forEach(link => {
      if (link.getAttribute('href') === target) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('hashchange', updateCurrent);
  updateCurrent();
})();
