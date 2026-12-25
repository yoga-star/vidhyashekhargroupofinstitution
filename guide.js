/* Admission guide: each language is its own page. Changing language keeps the reader at the same section. */
(function () {
  const bar = document.getElementById('langBar'), root = document.documentElement;
  // links shared earlier used #kn, #te
  const old = { '#kn': 'admission-guide-kannada.html', '#hi': 'admission-guide-hindi.html', '#ml': 'admission-guide-malayalam.html', '#te': 'admission-guide-telugu.html' }[location.hash];
  if (old) { location.replace(old); return; }
  if (!bar) return;
  const parts = () => [...document.querySelectorAll('[data-part]')];
  function place() { const n = document.getElementById('navbar'); if (n) root.style.setProperty('--lang-top', Math.max(0, Math.floor(n.getBoundingClientRect().bottom) - 1) + 'px'); }
  const edge = () => bar.getBoundingClientRect().bottom;
  bar.querySelectorAll('[data-lang]').forEach(a => a.addEventListener('click', () => {
    try {
      sessionStorage.removeItem('guidePos');
      if (bar.getBoundingClientRect().top > 170) return;            // still at the top: open the new page at its top
      let hit = null; parts().forEach(s => { if (s.getBoundingClientRect().top <= edge() + 220) hit = s; });
      if (!hit) return;
      const r = hit.getBoundingClientRect();
      sessionStorage.setItem('guidePos', JSON.stringify({ part: hit.dataset.part, off: r.top, gone: Math.max(0, edge() - r.top) / r.height, open: [...document.querySelectorAll('.fee-col')].map(d => d.open) }));
    } catch (e) {}
  }));
  let pos = null; try { pos = JSON.parse(sessionStorage.getItem('guidePos')); sessionStorage.removeItem('guidePos'); } catch (e) {}
  place(); addEventListener('scroll', place, { passive: true }); addEventListener('resize', place); addEventListener('load', place);
  document.getElementById('navbar')?.addEventListener('transitionend', place);
  if (pos) {
    if (pos.open) document.querySelectorAll('.fee-col').forEach((d, i) => { d.open = !!pos.open[i]; });
    let moved = false; const stop = () => { moved = true; };
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(t => addEventListener(t, stop, { once: true, passive: true }));
    const go = () => { if (moved) return; const s = document.querySelector('[data-part="' + pos.part + '"]'); if (!s) return; const r = s.getBoundingClientRect(), want = pos.gone > 0 ? edge() - pos.gone * r.height : pos.off; scrollTo({ top: scrollY + r.top - want, behavior: 'instant' }); place(); };
    go(); requestAnimationFrame(go); addEventListener('load', go); document.fonts && document.fonts.ready.then(go);
  }
})();
