const feedback=document.querySelector('#feedback'), feedbackPreview=document.querySelector('#feedback-preview');
feedback?.addEventListener('submit',e=>{e.preventDefault();const text=document.querySelector('#feedback-text').value.trim();feedbackPreview.textContent=text?'Предпросмотр (не отправлен):\n'+text:''});
feedback?.addEventListener('reset',()=>{feedbackPreview.textContent=''});
const demo=document.querySelector('#booking-demo'), demoOut=document.querySelector('#booking-preview'), demoPay=document.querySelector('#booking-payment');
demo?.addEventListener('submit',e=>{e.preventDefault();const topic=document.querySelector('#booking-topic').value;const time=document.querySelector('#booking-time').value;demoOut.textContent='Предпросмотр: '+topic+' · '+time.toLowerCase()+'. В рабочей версии здесь откроется защищённая страница оплаты после подтверждения времени и стоимости.';demoPay.hidden=false});
demoPay?.addEventListener('click',()=>{demoOut.textContent='Тест пройден. Заявка не отправлена, данные карты не запрашивались, списаний нет.';demoPay.hidden=true});

// Keep the main disclosures usable with pointer and keyboard.
document.querySelectorAll('.full-nav').forEach(nav => {
  const row = nav.querySelector('.full-nav-row');
  const scrollbar = nav.querySelector('.menu-scrollbar');
  const slider = scrollbar?.querySelector('input');
  if (row && slider) {
    row.classList.add('enhanced');
    const sync = () => {
      const max = row.scrollWidth - row.clientWidth;
      scrollbar.hidden = max < 2;
      slider.max = Math.max(1, max);
      slider.value = Math.round(row.scrollLeft);
      slider.style.setProperty('--scroll-thumb', Math.max(8, 100 * row.clientWidth / Math.max(1,row.scrollWidth)) + '%');
      const opened = nav.querySelector('details[open]');
      if (!opened) return;
      const anchor = opened.querySelector('summary').getBoundingClientRect();
      const bounds = row.getBoundingClientRect();
      if (anchor.right <= bounds.left || anchor.left >= bounds.right) {
        opened.open = false;
        return;
      }
      const root = nav.getBoundingClientRect();
      const panel = opened.querySelector('.main-panel');
      const left = Math.max(12, Math.min(Math.max(anchor.left,bounds.left) - root.left, root.width - panel.offsetWidth - 12));
      panel.style.setProperty('--panel-left', left + 'px');
    };
    slider.addEventListener('input', () => { row.scrollLeft = Number(slider.value); });
    row.addEventListener('scroll', sync, {passive:true});
    nav.addEventListener('toggle', sync, true);
    new ResizeObserver(sync).observe(row);
    document.fonts?.ready.then(sync);
    sync();
  }
  function dismiss(focus) {
    const opened = nav.querySelector('details[open]');
    if (!opened) return;
    opened.open = false;
    if (focus) opened.querySelector('summary').focus();
  }
  document.addEventListener('click', event => { if (!nav.contains(event.target)) dismiss(false); });
  nav.addEventListener('keydown', event => { if (event.key === 'Escape') dismiss(true); });
});

(() => {
  const main = document.querySelector('main#main');
  if (!main || !document.querySelector('header .full-nav') || !document.querySelector('footer')) return;
  const makeHomeLink = (position) => {
    const row = document.createElement('div');
    row.className = 'return-home-strip return-home-strip--' + position;
    const wrap = document.createElement('div');
    wrap.className = 'wrap';
    const link = document.createElement('a');
    link.className = 'return-home-link';
    link.setAttribute('href','/leichonok-advokata/veronika-dva/');
    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden','true');
    arrow.textContent = '←';
    link.append(arrow, 'На главную');
    wrap.append(link);
    row.append(wrap);
    return row;
  };
  main.prepend(makeHomeLink('top'));
  main.append(makeHomeLink('bottom'));
})();
