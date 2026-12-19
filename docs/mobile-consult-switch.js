(() => {
  const control = document.querySelector('.mobile-home-actions .primary-switch');
  const online = control?.querySelector('.online-choice');
  if (!online) return;
  let timer = null;
  online.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button > 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey ||
        !window.matchMedia('(max-width: 720px)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    event.preventDefault();
    if (timer !== null) return;
    control.classList.add('is-online-selected');
    timer = window.setTimeout(() => window.location.assign(online.href), 290);
  });
  window.addEventListener('pageshow', () => {
    if (timer !== null) window.clearTimeout(timer);
    timer = null;
    control.classList.remove('is-online-selected');
  });
})();
