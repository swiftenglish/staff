(() => {
  'use strict';
  const key = 'swift-staff-theme';
  const valid = value => ['system', 'light', 'dark'].includes(value);
  let media;
  try { media = window.matchMedia('(prefers-color-scheme: dark)'); } catch (_) {}
  let preference = 'system';
  try {
    const saved = window.localStorage.getItem(key);
    if (valid(saved)) preference = saved;
  } catch (_) { /* A blocked storage API must not disable appearance controls. */ }
  let select;
  function apply() {
    const resolved = preference === 'system' ? (media && media.matches ? 'dark' : 'light') : preference;
    document.documentElement.setAttribute('data-theme', resolved);
    if (select) select.value = preference;
  }
  apply();
  function initialise() {
    select = document.getElementById('themeSelect');
    const control = document.getElementById('themeControl');
    if (!select || !control) return;
    apply();
    select.addEventListener('change', () => {
      if (!valid(select.value)) { apply(); return; }
      preference = select.value;
      apply();
      try { window.localStorage.setItem(key, preference); } catch (_) {}
    });
    control.hidden = false;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialise, {once: true});
  else initialise();
  if (media) {
    const change = () => { if (preference === 'system') apply(); };
    if (media.addEventListener) media.addEventListener('change', change);
    else if (media.addListener) media.addListener(change);
  }
  window.addEventListener('storage', event => {
    if (event.key !== key && event.key !== null) return;
    // Ignore sessionStorage and unrelated storage areas.
    try { if (event.storageArea && event.storageArea !== window.localStorage) return; } catch (_) { return; }
    preference = valid(event.newValue) ? event.newValue : 'system';
    apply();
  });
})();
