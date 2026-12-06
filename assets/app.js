{
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* Theme: light unless the visitor picks dark */
  const tb = $('#theme');
  if (tb) {
    const root = document.documentElement;
    const sync = () => tb.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
    sync();
    tb.addEventListener('click', () => {
      const dark = root.dataset.theme !== 'dark';
      if (dark) root.dataset.theme = 'dark'; else delete root.dataset.theme;
      try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
      sync();
    });
  }

  /* Work index: a preview beside the list follows hover and keyboard focus */
  const peek = $('.peek');
  if (peek) {
    const rows = $$('.rows a[data-img]');
    const imgs = new Map();
    rows.forEach(a => {
      const name = a.dataset.img;
      if (imgs.has(name)) return;
      const img = document.createElement('img');
      img.src = `assets/img/${name}.webp`;
      img.alt = '';
      img.loading = 'lazy';
      if (a.hasAttribute('data-fit')) img.className = 'fit';
      peek.append(img);
      imgs.set(name, img);
    });
    const show = a => {
      rows.forEach(r => r.classList.toggle('on', r === a));
      imgs.forEach((img, name) => img.classList.toggle('on', name === a.dataset.img));
    };
    rows.forEach(a => { a.addEventListener('mouseenter', () => show(a)); a.addEventListener('focus', () => show(a)); });
    if (rows[0]) show(rows[0]);
  }

  /* System map */
  const detail = $('#detail');
  const nodes = $$('.node');
  const wires = $$('.wire');
  const light = id => wires.forEach(w => w.classList.toggle('lit', !!id && w.dataset.ends.split(' ').includes(id)));
  const pick = n => {
    const t = document.getElementById('d-' + n.dataset.node);
    if (!t || !detail) return;
    nodes.forEach(x => { x.classList.toggle('on', x === n); x.setAttribute('aria-pressed', String(x === n)); });
    detail.innerHTML = t.innerHTML;
    light(n.dataset.node);
  };
  nodes.forEach(n => {
    n.setAttribute('aria-label', $('text', n).textContent);
    n.addEventListener('click', () => pick(n));
    n.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(n); } });
    n.addEventListener('mouseenter', () => light(n.dataset.node));
    n.addEventListener('mouseleave', () => light($('.node.on')?.dataset.node));
  });
  const first = nodes.find(n => n.dataset.node === 'workspace');
  if (first) pick(first);

  /* Freelance OS reel */
  const reel = $('#reel');
  if (reel) {
    const items = $$('.shot', reel);
    const count = $('#count');
    const current = () => Math.round(reel.scrollLeft / (items[1].offsetLeft - items[0].offsetLeft || 1));
    const go = i => { const k = Math.max(0, Math.min(items.length - 1, i)); reel.scrollTo({ left: items[k].offsetLeft - items[0].offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
    $('#prev').addEventListener('click', () => go(current() - 1));
    $('#next').addEventListener('click', () => go(current() + 1));
    reel.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(current() + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(current() - 1); } });
    reel.addEventListener('scroll', () => { count.textContent = `${current() + 1} of ${items.length}`; }, { passive: true });
  }

  /* Image viewer */
  const dlg = $('#viewer');
  const vImg = $('#v-img'), vCap = $('#v-cap'), vPos = $('#v-pos');
  let set = [], at = 0, from = null;
  const draw = () => {
    const img = $('img', set[at]);
    vImg.src = img.currentSrc || img.src; vImg.alt = img.alt;
    vCap.textContent = img.alt;
    vPos.textContent = set.length > 1 ? `${at + 1} of ${set.length}` : '';
    $('#v-prev').hidden = $('#v-next').hidden = set.length < 2;
  };
  $$('[data-view]').forEach(b => b.addEventListener('click', () => {
    set = $$(`[data-view="${b.dataset.view}"]`); at = set.indexOf(b); from = b;
    draw(); dlg.showModal();
  }));
  $('#v-prev').addEventListener('click', () => { at = (at - 1 + set.length) % set.length; draw(); });
  $('#v-next').addEventListener('click', () => { at = (at + 1) % set.length; draw(); });
  $('#v-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('keydown', e => { if (e.key === 'ArrowRight') $('#v-next').click(); if (e.key === 'ArrowLeft') $('#v-prev').click(); });
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => from?.focus());
}
