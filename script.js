(() => {
  document.documentElement.classList.add('js');

  // Reveal sections as they scroll into view.
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('in'));
  }

  // Patch-bay cables: run from the hero mark to each project socket.
  const bay = document.getElementById('bay');
  const svg = document.getElementById('cables');
  const mark = document.getElementById('src');
  if (!bay || !svg || !mark) return;

  const NS = 'http://www.w3.org/2000/svg';
  const cards = [...bay.querySelectorAll('.card[data-cable]')];

  function draw() {
    if (getComputedStyle(svg).display === 'none') return;
    const b = bay.getBoundingClientRect();
    const m = mark.getBoundingClientRect();
    const sx = m.left + m.width / 2 - b.left;
    const sy = m.top + m.height / 2 - b.top;
    svg.setAttribute('viewBox', `0 0 ${b.width} ${b.height}`);
    svg.innerHTML = `
      <defs>
        <linearGradient id="cg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#ff6a4e"/>
          <stop offset=".6" stop-color="#f21d33"/>
          <stop offset="1" stop-color="#8a0818"/>
        </linearGradient>
      </defs>`;
    cards.forEach((card) => {
      const c = card.getBoundingClientRect();
      const ex = c.left + c.width / 2 - b.left;
      const ey = c.top - b.top;
      const dy = Math.max(60, (ey - sy) * 0.55);
      const d = `M${sx},${sy} C${sx},${sy + dy} ${ex},${ey - dy} ${ex},${ey}`;
      [['soft', 6], ['', 2]].forEach(([cls, w]) => {
        const p = document.createElementNS(NS, 'path');
        p.setAttribute('d', d);
        p.setAttribute('class', cls);
        p.setAttribute('stroke-width', w);
        p.setAttribute('stroke', 'url(#cg)');
        p.setAttribute('fill', 'none');
        svg.appendChild(p);
      });
    });
  }

  let raf = 0;
  const schedule = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); };
  window.addEventListener('resize', schedule);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
  window.addEventListener('load', schedule);
  schedule();
})();
