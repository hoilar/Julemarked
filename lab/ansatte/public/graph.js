// Relasjonskartet: portrettkort for hver person, forbundet med relasjonene (venner, rivaler, kjenner hverandre).
// Kortene kan dras (posisjonen huskes i nettleseren, dobbeltklikk slipper kortet løs igjen). Nye personer og nye
// relasjoner legges inn med en liten kraftsimulering, og kortene glir dit de skal. Linjer som endrer seg, blinker.
// Uten avhengigheter, så det kan flyttes inn i spillklienten slik det er.

const NS = 'http://www.w3.org/2000/svg';
const COLOR = { venner: '#2f6b4f', rivaler: '#a3242c', kjenner: '#9a8f84' };
const LENGTH = { venner: 150, kjenner: 210, rivaler: 270 };

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const svgEl = (tag, attrs = {}) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  return e;
};

export function createGraph(el, { storageKey = 'ansatte-graf' } = {}) {
  el.classList.add('graph');
  el.innerHTML = '';
  const svg = svgEl('svg');
  el.append(svg);
  const legend = document.createElement('div');
  legend.className = 'legend';
  legend.innerHTML = `<i style="background:${COLOR.venner}"></i>Venner<i style="background:${COLOR.kjenner}"></i>Kjenner<i style="background:${COLOR.rivaler}"></i>Rivaler`;
  el.append(legend);
  const tip = document.createElement('div');
  tip.className = 'graph-tip';
  tip.hidden = true;
  el.append(tip);

  /** id → { x, y, pinned } */
  const pos = JSON.parse(localStorage.getItem(storageKey) || '{}');
  const save = () => localStorage.setItem(storageKey, JSON.stringify(pos));
  const nodeEls = new Map();
  const lastScore = new Map();
  let data = { nodes: [], edges: [] };
  let shape = '';

  const size = () => ({ w: el.clientWidth || 800, h: el.clientHeight || 500 });
  const key = (e) => `${e.a}-${e.b}`;

  function place(id, i) {
    if (pos[id]) return;
    const { w, h } = size();
    const a = i * 2.39996; // gyllen vinkel: spres jevnt rundt midten
    const r = 60 + 22 * Math.sqrt(i + 1);
    pos[id] = { x: w / 2 + Math.cos(a) * r, y: h / 2 + Math.sin(a) * r, pinned: false };
  }

  /** Kraftsimulering: alle frastøter hverandre, relasjonene trekker (vennene nærmest), og alt holdes inne. */
  function layout(steps = 250) {
    const { w, h } = size();
    const ids = data.nodes.map((n) => n.id);
    for (let s = 0; s < steps; s++) {
      const f = new Map(ids.map((id) => [id, { x: 0, y: 0 }]));
      for (let i = 0; i < ids.length; i++)
        for (let j = i + 1; j < ids.length; j++) {
          const a = pos[ids[i]];
          const b = pos[ids[j]];
          let dx = a.x - b.x;
          let dy = a.y - b.y;
          const d2 = Math.max(dx * dx + dy * dy, 100);
          const k = 16000 / d2;
          const d = Math.sqrt(d2);
          dx /= d;
          dy /= d;
          f.get(ids[i]).x += dx * k;
          f.get(ids[i]).y += dy * k;
          f.get(ids[j]).x -= dx * k;
          f.get(ids[j]).y -= dy * k;
        }
      for (const e of data.edges) {
        const a = pos[e.a];
        const b = pos[e.b];
        if (!a || !b) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.max(Math.hypot(dx, dy), 1);
        const k = (d - LENGTH[e.kind]) * 0.04;
        f.get(e.a).x += (dx / d) * k;
        f.get(e.a).y += (dy / d) * k;
        f.get(e.b).x -= (dx / d) * k;
        f.get(e.b).y -= (dy / d) * k;
      }
      const cool = 1 - s / steps;
      for (const id of ids) {
        const p = pos[id];
        if (p.pinned) continue;
        const v = f.get(id);
        v.x += (w / 2 - p.x) * 0.01;
        v.y += (h / 2 - p.y) * 0.01;
        p.x = Math.max(64, Math.min(w - 64, p.x + Math.max(-20, Math.min(20, v.x)) * cool));
        p.y = Math.max(52, Math.min(h - 52, p.y + Math.max(-20, Math.min(20, v.y)) * cool));
      }
    }
    save();
  }

  let drawn = '';
  function drawEdges() {
    // Tegn bare på nytt når noe er endret (ellers forsvinner linja du holder musa over hvert sekund).
    const sig = JSON.stringify(data.edges.map((e) => [e.a, e.b, e.score, e.kind, e.history.length, pos[e.a]?.x, pos[e.a]?.y, pos[e.b]?.x, pos[e.b]?.y]));
    if (sig === drawn) return;
    drawn = sig;
    svg.innerHTML = '';
    for (const e of data.edges) {
      const a = pos[e.a];
      const b = pos[e.b];
      if (!a || !b) continue;
      const width = 1.5 + Math.min(6, Math.abs(e.score) / 12);
      const line = svgEl('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke: COLOR[e.kind], 'stroke-width': width, 'stroke-linecap': 'round' });
      if (e.kind === 'kjenner') line.setAttribute('stroke-dasharray', '6 5');
      const prev = lastScore.get(key(e));
      if (prev !== undefined && prev !== e.score) {
        line.animate([{ strokeWidth: width + 8, opacity: 1 }, { strokeWidth: width, opacity: 1 }], { duration: 1400, easing: 'ease-out' });
      }
      lastScore.set(key(e), e.score);
      const hit = svgEl('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke: 'transparent', 'stroke-width': 14 });
      hit.style.cursor = 'help';
      hit.addEventListener('pointerenter', (ev) => showTip(ev, e));
      hit.addEventListener('pointermove', (ev) => moveTip(ev));
      hit.addEventListener('pointerleave', () => (tip.hidden = true));
      const label = svgEl('text', { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 - 4, 'text-anchor': 'middle', fill: COLOR[e.kind], class: 'edge-label' });
      label.textContent = `${e.label} ${e.score > 0 ? '+' : ''}${e.score}`;
      svg.append(line, hit, label);
    }
  }

  function showTip(ev, e) {
    const name = (id) => data.nodes.find((n) => n.id === id)?.name ?? '?';
    const rows = e.history.slice().reverse().map((h) => `<div>${esc(h.when)} · ${h.delta > 0 ? '+' : ''}${h.delta} ${esc(h.why)}</div>`).join('');
    tip.innerHTML = `<b>${esc(name(e.a))} og ${esc(name(e.b))}</b> · ${esc(e.label)} (${e.score})${rows || '<div>Ingen historikk ennå.</div>'}`;
    tip.hidden = false;
    moveTip(ev);
  }
  function moveTip(ev) {
    const r = el.getBoundingClientRect();
    tip.style.left = `${Math.min(ev.clientX - r.left + 12, r.width - 290)}px`;
    tip.style.top = `${ev.clientY - r.top + 12}px`;
  }

  function nodeEl(n) {
    let d = nodeEls.get(n.id);
    if (!d) {
      d = document.createElement('div');
      d.className = 'node';
      d.innerHTML = '<img alt=""><b></b><small class="owner"></small><small class="at"></small>';
      d.title = 'Klikk for kortet. Dra for å flytte. Dobbeltklikk for å slippe løs.';
      drag(d, n.id);
      el.append(d);
      nodeEls.set(n.id, d);
    }
    const img = d.querySelector('img');
    const src = `/portrait/${n.id}.svg?face=${n.face}`;
    if (img.getAttribute('src') !== src) img.setAttribute('src', src);
    d.querySelector('b').textContent = n.name;
    d.querySelector('.owner').textContent = n.ownerName;
    d.querySelector('.at').textContent = n.at ?? '';
    d.classList.toggle('mine', !!n.mine && n.ownerId !== null);
    d.classList.toggle('free', n.ownerId === null);
    d.style.left = `${pos[n.id].x}px`;
    d.style.top = `${pos[n.id].y}px`;
    return d;
  }

  function drag(d, id) {
    let start = null;
    d.addEventListener('pointerdown', (ev) => {
      start = { x: ev.clientX, y: ev.clientY, px: pos[id].x, py: pos[id].y };
      d.setPointerCapture(ev.pointerId);
      d.classList.add('dragging');
    });
    d.addEventListener('pointermove', (ev) => {
      if (!start) return;
      pos[id].x = start.px + ev.clientX - start.x;
      pos[id].y = start.py + ev.clientY - start.y;
      pos[id].pinned = true;
      d.style.left = `${pos[id].x}px`;
      d.style.top = `${pos[id].y}px`;
      drawEdges();
    });
    const end = (ev) => {
      if (!start) return;
      const moved = Math.hypot(ev.clientX - start.x, ev.clientY - start.y);
      start = null;
      d.classList.remove('dragging');
      save();
      // Et klikk (uten å dra) åpner kortet til personen.
      if (moved < 4 && ev.type === 'pointerup') el.dispatchEvent(new CustomEvent('person', { detail: id, bubbles: true }));
    };
    d.addEventListener('pointerup', end);
    d.addEventListener('pointercancel', end);
    d.addEventListener('dblclick', () => {
      pos[id].pinned = false;
      layout(120);
      render();
    });
  }

  function render() {
    for (const n of data.nodes) nodeEl(n);
    for (const [id, d] of nodeEls)
      if (!data.nodes.some((n) => n.id === id)) {
        d.remove();
        nodeEls.delete(id);
      }
    drawEdges();
    legend.hidden = data.nodes.length === 0;
  }

  return {
    update(graph) {
      data = graph;
      data.nodes.forEach((n, i) => place(n.id, i));
      // Ny layout bare når noen er kommet til, eller en relasjon er ny eller har skiftet type.
      const nextShape = data.nodes.map((n) => n.id).join(',') + '|' + data.edges.map((e) => `${key(e)}:${e.kind}`).join(',');
      if (nextShape !== shape) {
        shape = nextShape;
        layout();
      }
      render();
      if (!data.nodes.length && !el.querySelector('.empty')) {
        const p = document.createElement('p');
        p.className = 'empty muted';
        p.style.cssText = 'position:absolute;inset:0;display:grid;place-items:center;margin:0';
        p.textContent = 'Ingen ansatte ennå. Relasjonene dukker opp når de ansatte jobber samtidig.';
        el.append(p);
      } else if (data.nodes.length) el.querySelector('.empty')?.remove();
    },
    /** Glem alle plasseringene og legg ut kartet på nytt. */
    reset() {
      for (const k of Object.keys(pos)) delete pos[k];
      data.nodes.forEach((n, i) => place(n.id, i));
      layout();
      render();
    },
  };
}
