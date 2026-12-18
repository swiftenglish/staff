(() => {
  'use strict';
  const query = document.getElementById('googleQuery');
  query.addEventListener('input', () => query.setCustomValidity(''));
  query.form.addEventListener('submit', event => {
    query.value = query.value.trim();
    if (!query.value) {
      event.preventDefault();
      query.setCustomValidity('Enter a search term.');
      query.reportValidity();
    }
  });

  // The reports app owns the default date. Read only its public HTML;
  // never inject that HTML into the portal or call its authenticated API.
  const link = document.getElementById('reportsLink');
  const label = document.getElementById('reportDate');
  const fallback = label.textContent;
  const deadlineMs = 5000;
  // Do not compete with the critical page assets. Never wait indefinitely for load.
  function waitForCriticalAssets() {
    if (document.readyState === 'complete') return Promise.resolve();
    return new Promise(resolve => {
      let timer;
      function ready() {
        window.removeEventListener('load', ready);
        clearTimeout(timer);
        resolve();
      }
      window.addEventListener('load', ready, { once: true });
      timer = setTimeout(ready, 800);
    });
  }
  async function loadReportDate() {
    let timer;
    let controller;
    try {
      const url = new URL(link.href);
      if (url.origin !== window.location.origin) return;
      label.textContent = 'Checking default date…';
      await waitForCriticalAssets();
      if (typeof AbortController === 'function') controller = new AbortController();
      const deadline = new Promise((_, reject) => {
        timer = setTimeout(() => {
          if (controller) controller.abort();
          reject(new Error('Report date request timed out'));
        }, deadlineMs);
      });
      // Bound the entire request, including reading the body.
      const request = async () => {
        const response = await fetch(url.href, {
          credentials: 'omit',
          cache: 'no-cache',
          redirect: 'error',
          priority: 'low',
          ...(controller ? { signal: controller.signal } : {})
        });
        if (!response.ok) throw new Error('Report date unavailable');
        return response.text();
      };
      const source = await Promise.race([request(), deadline]);
      const template = document.createElement('template');
      template.innerHTML = source;
      const input = template.content.querySelector('input#date[type="date"]');
      const value = input && input.getAttribute('value');
      if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error('Invalid report date');
      const date = new Date(value + 'T00:00:00Z');
      if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value) throw new Error('Invalid report date');
      const time = document.createElement('time');
      time.dateTime = value;
      time.textContent = new Intl.DateTimeFormat('en-GB', {
        day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
      }).format(date);
      label.textContent = 'Default date: ';
      label.appendChild(time);
    } catch (_) {
      label.textContent = fallback;
    } finally {
      if (timer !== undefined) clearTimeout(timer);
    }
  }
  loadReportDate();
})();
