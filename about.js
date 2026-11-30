(() => {
  document.documentElement.classList.add('js');
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const bar = $('.progress'), head = $('header'), top = $('.to-top');
  const onScroll = () => {
    const h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
    head.classList.toggle('scrolled', scrollY > 10);
    top.classList.toggle('show', scrollY > 500);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  top.onclick = () => scrollTo({ top: 0 });

  // Hamburger menu (same behaviour as index)
  const toggle = $('.nav-toggle');
  const setOpen = o => { head.classList.toggle('open', o); toggle.setAttribute('aria-expanded', o); toggle.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); };
  toggle.onclick = () => setOpen(!head.classList.contains('open'));
  $$('nav a, .btn-header a', head).forEach(a => a.onclick = () => setOpen(false));
  addEventListener('keydown', e => e.key === 'Escape' && setOpen(false));
  document.addEventListener('click', e => { if (!head.contains(e.target)) setOpen(false); });
  addEventListener('resize', () => innerWidth > 900 && setOpen(false));

  // Scroll reveal
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .15 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 120 + 'ms'; io.observe(el); });

  // Customer tabs
  const msg = {
    'Individuals': 'food products, shopping items, storage or delivery.',
    'Shop owners': 'shopping items and products your customers take home.',
    'Restaurants': 'food products that stay protected and ready for delivery.',
    'Food businesses': 'fresh fruits and vegetables, kept fresh and ready to deliver.',
    'Companies': 'storage and delivery packaging across Cambodia.'
  };
  $$('.tabs button').forEach(b => b.onclick = () => {
    $$('.tabs button').forEach(x => x.setAttribute('aria-selected', x === b));
    $('.tab-out').innerHTML = `Packaging for <strong>${b.dataset.t.toLowerCase()}</strong>: ${msg[b.dataset.t]}`;
  });
})();