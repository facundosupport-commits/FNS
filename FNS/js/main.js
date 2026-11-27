(() => {
  const C = window.FNS_CONFIG || {}, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wa = t => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(t || C.whatsappMessage || '')}`;
  $('#wa').href = wa(); $('[data-soc=wa]').href = wa();
  ['instagram', 'linkedin'].forEach(k => { const a = $(`[data-soc=${k}]`); if (C[k]) { a.href = C[k]; a.hidden = false; } });
  if (C.email) { const a = $('[data-soc=email]'); a.href = 'mailto:' + C.email; a.hidden = false; }
  $('#yr').textContent = new Date().getFullYear();
  const hd = $('#hd'), st = $('#steps'), pr = $('#prog');
  function prog() { const r = st.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight * .7 - r.top) / r.height)); pr.style.setProperty('--p', p); }
  const onScroll = () => { hd.classList.toggle('on', scrollY > 24); prog(); };
  const b = $('#burger'), nav = $('#nav'), setMenu = o => { nav.classList.toggle('open', o); b.setAttribute('aria-expanded', o); b.setAttribute('aria-label', o ? 'Cerrar menú' : 'Abrir menú'); };
  b.onclick = () => setMenu(!nav.classList.contains('open'));
  nav.onclick = e => e.target.tagName === 'A' && setMenu(false);
  addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));
  const h1 = $('#h1'); h1.innerHTML = h1.textContent.split(' ').map((w, i) => `<span class="w" style="--i:${i}"><span>${w}</span></span>`).join(' ');
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
  $$('[data-r]').forEach((el, i) => { el.style.setProperty('--d', (i % 4) * 60 + 'ms'); io.observe(el); });
  const ui = $('#ui');
  if (!reduce && matchMedia('(hover:hover) and (pointer:fine)').matches) addEventListener('pointermove', e => { ui.style.setProperty('--mx', (e.clientX / innerWidth - .5).toFixed(3)); ui.style.setProperty('--my', (e.clientY / innerHeight - .5).toFixed(3)); }, { passive: true });
  $$('[data-s]').forEach(a => a.addEventListener('click', () => { $('#servicio').value = a.dataset.s; }));
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
})();
