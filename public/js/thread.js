/* Draws a thread from a line in the brief to the client's words that prove it. */
window.Thread = function (box, svg) {
  const NS = 'http://www.w3.org/2000/svg'; let t;
  function clear() { svg.replaceChildren(); box.querySelectorAll('.on').forEach(e => e.classList.remove('on')); }
  function show(line, words) { clear(); if (!line || !words.length || getComputedStyle(svg).display === 'none') { if (line) line.classList.add('on'); words.forEach(w => w.classList.add('on')); return; }
    const b = box.getBoundingClientRect(), l = line.getBoundingClientRect(); line.classList.add('on');
    words.forEach(w => { w.classList.add('on'); const r = w.getClientRects()[0], left = r.left < l.left, x2 = (left ? l.left : l.right) - b.left, y2 = l.top + l.height / 2 - b.top, pad = (w.closest('.bub') || box).getBoundingClientRect(), edge = (left ? pad.right : pad.left) - b.left, m = (edge + x2) / 2, y = r.bottom - b.top + 1;
      const p = document.createElementNS(NS, 'path'); p.setAttribute('d', `M${(left ? r.left : r.right) - b.left} ${y}H${edge}C${m} ${y} ${m} ${y2} ${x2} ${y2}`); p.setAttribute('pathLength', 1); const c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', x2); c.setAttribute('cy', y2); c.setAttribute('r', 4.5); svg.append(p, c); void p.getBoundingClientRect(); p.classList.add('on'); setTimeout(() => c.classList.add('on'), 380); }); }
  return { show, clear, later: (f, ms) => { clearTimeout(t); t = setTimeout(f, ms); } };
};
