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
  const time = document.getElementById('reportDateValue');
  async function loadReportDate() {
    try {
      const url = new URL(link.href);
      if (url.origin !== window.location.origin) return;
      const response = await fetch(url.href, {
        credentials: 'omit',
        cache: 'no-cache',
        redirect: 'error'
      });
      if (!response.ok) return;
      const template = document.createElement('template');
      template.innerHTML = await response.text();
      const input = template.content.querySelector('input#date[type="date"]');
      const value = input && input.getAttribute('value');
      if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return;
      const date = new Date(value + 'T00:00:00Z');
      if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value) return;
      time.dateTime = value;
      time.textContent = new Intl.DateTimeFormat('en-GB', {
        day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
      }).format(date);
      label.hidden = false;
    } catch (_) {
      // If the public reports page is unavailable, omit the date.
    }
  }
  loadReportDate();
})();
