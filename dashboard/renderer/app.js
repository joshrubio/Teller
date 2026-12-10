const $ = s => document.querySelector(s);
const state = { data: null, view: 'resumen', project: null, arc: null, chapter: null, tag: null, q: '', node: null, flash: new Set(), feed: [] };

function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (k === 'class') el.className = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) el.setAttribute(k, v);
  }
  for (const kid of kids.flat()) {
    if (kid == null || kid === false) continue;
    el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  return el;
}

const ICONS = {
  book: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14zM20 17v4H6.5A2.5 2.5 0 0 1 4 18.5',
  type: 'M4 7V4h16v3M9 20h6M12 4v16',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18',
  alert: 'M12 9v4M12 17h.01M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',
  layers: 'M12 2l10 5-10 5L2 7l10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
  columns: 'M3 4h7v16H3zM14 4h7v16h-7z',
  scale: 'M12 3v18M5 7l-3 7a4 4 0 0 0 6 0L5 7zM19 7l-3 7a4 4 0 0 0 6 0l-3-7zM6 7h12',
  unlink: 'M18.8 12.9l1.5-1.5a5 5 0 0 0-7-7l-1.5 1.5M5.2 11.1l-1.5 1.5a5 5 0 0 0 7 7l1.5-1.5M8 2v3M2 8h3M16 22v-3M22 16h-3',
  ruler: 'M21 8L8 21 3 16 16 3l5 5zM7 12l2 2M10 9l2 2M13 6l2 2',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  home: 'M3 11l9-8 9 8M5 10v10h14V10',
  timeline: 'M3 6h18M3 12h12M3 18h7',
  git: 'M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9a9 9 0 0 1-9 9',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4',
  folder: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z',
  'arrow-left': 'M19 12H5M12 19l-7-7 7-7',
  tag: 'M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8zM7 7h.01',
};
function icon(name, size) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('width', size || 20); svg.setAttribute('height', size || 20);
  svg.setAttribute('fill', 'none'); svg.setAttribute('stroke', 'currentColor'); svg.setAttribute('stroke-width', '1.8');
  svg.setAttribute('stroke-linecap', 'round'); svg.setAttribute('stroke-linejoin', 'round');
  for (const d of (ICONS[name] || ICONS.book).split(/(?=M)/)) { const p = document.createElementNS(ns, 'path'); p.setAttribute('d', d); svg.append(p); }
  return svg;
}
function tile(name, tone) { return h('span', { class: 'ico ' + (tone || '') }, icon(name, 20)); }
function ring(pct, size) {
  const ns = 'http://www.w3.org/2000/svg', r = 9, c = 2 * Math.PI * r;
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('width', size || 24); svg.setAttribute('height', size || 24);
  const mk = (cls, extra) => { const e = document.createElementNS(ns, 'circle'); e.setAttribute('cx', 12); e.setAttribute('cy', 12); e.setAttribute('r', r); e.setAttribute('fill', 'none'); e.setAttribute('stroke-width', 3); e.setAttribute('class', cls); for (const [k, v] of Object.entries(extra || {})) e.setAttribute(k, v); return e; };
  svg.append(mk('ring-bg'), mk('ring-fg', { 'stroke-dasharray': `${(c * Math.min(100, pct)) / 100} ${c}`, transform: 'rotate(-90 12 12)', 'stroke-linecap': 'round' }));
  return svg;
}

const fmt = n => n.toLocaleString('es');
const proj = () => state.data.projects.find(p => p.id === state.project);

/* ---------- terminal ---------- */
let term, fit, termStarted = false;
function initTerm() {
  term = new Terminal({ fontSize: 13, fontFamily: 'Consolas, monospace', theme: { background: '#0f1519' }, cursorBlink: true });
  fit = new FitAddon.FitAddon();
  term.loadAddon(fit);
  term.open($('#term'));
  term.onData(d => window.teller.term.input(d));
  window.teller.term.onData(d => term.write(d));
  window.teller.term.onExit(() => { termStarted = false; term.write('\r\n[terminal cerrada]\r\n'); });
  new ResizeObserver(() => doFit()).observe($('#term'));
}
function doFit() {
  if (!term || $('#dock').classList.contains('hidden')) return;
  try { fit.fit(); window.teller.term.resize(term.cols, term.rows); } catch { /* sin tamaño aún */ }
}
function setDock(open) {
  $('#dock').classList.toggle('hidden', !open);
  $('#dock-resize').classList.toggle('hidden', !open);
  $('#btn-term').classList.toggle('on', open);
  localStorage.setItem('dock', open ? '1' : '0');
  if (open) ensureTerm(); else doFit();
}
function ensureTerm() {
  $('#dock').classList.remove('hidden');
  $('#dock-resize').classList.remove('hidden');
  $('#btn-term').classList.add('on');
  if (!termStarted) { termStarted = true; doFit(); window.teller.term.start(term.cols, term.rows); }
  doFit();
}
function sendText(text, enter) {
  const wasStarted = termStarted;
  ensureTerm();
  setTimeout(() => { window.teller.term.input(text + (enter ? '\r' : '')); term.focus(); }, wasStarted ? 0 : 900);
}
function prompt(text) { sendText(text, false); }

/* ---------- datos ---------- */
function chapterStatus(c) {
  if (c.discarded) return 'disc';
  if (c.es && c.en) return 'both';
  if (c.es) return 'es';
  if (c.en) return 'en';
  return 'none';
}
function rangeChapters(p, from, to) {
  return p.chapters.filter(c => c.n >= from && (to == null || c.n <= to));
}
function arcStats(p, arc) {
  const chs = rangeChapters(p, arc.from, arc.to);
  const written = chs.filter(c => c.es || c.en);
  const total = arc.to != null ? arc.to - arc.from + 1 : Math.max(chs.length, written.length);
  return {
    chs, total,
    written: written.length,
    words: written.reduce((a, c) => a + ((c.es || c.en).words || 0), 0),
    both: chs.filter(c => c.es && c.en).length,
  };
}

async function refresh(changed) {
  if (changed && changed.some(f => /(Capitulo|Chapter) \d+/i.test(f))) audit.done = 0;
  if (changed && cmp.key && changed.some(f => /(Capitulo|Chapter) \d+/i.test(f))) cmp.key = null;
  if (changed && vstate.key && changed.includes(vstate.key)) vstate.key = null;
  state.data = await window.teller.scan();
  if (!state.project || !proj()) state.project = state.data.projects.find(p => p.structure)?.id || state.data.projects[0]?.id;
  fillProjectSelect();
  $('#scanned').textContent = 'Leído ' + new Date(state.data.scannedAt).toLocaleTimeString('es');
  if (changed) {
    state.flash = new Set();
    for (const f of changed) {
      const m = /(?:Chapter|Cap[ií]tulo) (\d+)\.md$/i.exec(f);
      if (m) state.flash.add(Number(m[1]));
    }
  }
  render();
}

function fillProjectSelect() {
  const sel = $('#project');
  sel.replaceChildren(...state.data.projects.map(p => h('option', { value: p.id, selected: p.id === state.project }, p.title)));
}

/* ---------- vistas ---------- */
const nav = { stack: [], last: null, restoring: false };
const snap = () => ({ view: state.view, project: state.project, arc: state.arc, chapter: state.chapter, vChapter: state.vChapter, vLang: state.vLang, vMode: state.vMode, node: state.node, tag: state.tag });
const snapKey = s => JSON.stringify(s);
function goBack() {
  const prev = nav.stack.pop();
  if (!prev) return;
  nav.restoring = true;
  Object.assign(state, prev);
  render();
  nav.restoring = false;
}
function render() {
  const cur = snap();
  if (!nav.restoring && nav.last && snapKey(nav.last) !== snapKey(cur)) {
    nav.stack.push(nav.last);
    if (nav.stack.length > 60) nav.stack.shift();
  }
  nav.last = cur;
  renderNow();
}
function renderNow() {
  document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('on', b.dataset.view === state.view));
  const v = $('#view');
  const scroll = v.scrollTop;
  const fn = { resumen: viewResumen, obra: viewObra, sistema: viewSistema, nodos: viewNodos, versiones: viewVersiones, auditoria: viewAuditoria }[state.view];
  const back = h('button', { class: 'back', disabled: nav.stack.length ? null : 'disabled', title: 'Volver (Alt+←)', onclick: goBack }, icon('arrow-left', 16), 'Atrás');
  v.replaceChildren(h('div', { class: 'topbar' }, back), fn());
  v.scrollTop = scroll;
}

function viewResumen() {
  const p = proj();
  const written = p.chapters.filter(c => c.es || c.en);
  const words = written.reduce((a, c) => a + ((c.es || c.en).words || 0), 0);
  const both = p.chapters.filter(c => c.es && c.en).length;
  const onlyEs = p.chapters.filter(c => c.es && !c.en).length;
  const last = [...written].sort((a, b) => Math.max(b.es?.mtime || 0, b.en?.mtime || 0) - Math.max(a.es?.mtime || 0, a.en?.mtime || 0)).slice(0, 6);
  const books = p.structure?.books || [];
  return h('div', {},
    h('h1', {}, p.title),
    h('div', { class: 'sub' }, p.parent ? 'Obra hija de ' + p.parent : 'Proyecto principal'),
    h('div', { class: 'cards' },
      card(fmt(written.length), 'capítulos escritos', 'book'),
      card(fmt(words), 'palabras (ES si existe, si no EN)', 'type'),
      card(both + ' / ' + written.length, 'con ES y EN', 'globe', 'en'),
      card(onlyEs, 'solo en español, sin traducir', 'alert', 'warn'),
      card(p.nodes.length, 'nodos de canon', 'layers'),
    ),
    h('h2', {}, 'Estado del proyecto'),
    h('div', { class: 'status-text' }, p.stateStatus || '(sin línea Status en state.md)'),
    h('div', { class: 'sub', style: 'margin-top:6px' }, 'state.md actualizado ' + (p.updated || '—')),
    books.length ? h('h2', {}, 'Libros') : null,
    h('div', { class: 'cards' }, books.map(b => {
      const bs = { from: b.from, to: b.to };
      const st = arcStats(p, bs);
      const pct = Math.round(100 * st.written / Math.max(1, b.to != null ? b.to - b.from + 1 : st.written));
      return h('div', { class: 'card book-card', style: 'cursor:pointer', onclick: () => { state.view = 'obra'; state.arc = b.arcs[b.arcs.length - 1].id; render(); } },
        h('div', { class: 'bk-top' }, tile('book', b.status === 'complete' ? '' : 'warn'), b.to != null ? h('span', { class: 'ringwrap' }, ring(pct, 44), h('b', {}, pct)) : null),
        h('div', { class: 'big' }, b.title.es),
        h('div', { class: 'lbl' }, `Cap ${b.from}–${b.to ?? '…'} · ${b.arcs.length} arcos`),
        h('div', { class: 'lbl' }, `${st.written} escritos · ${fmt(st.words)} palabras`),
        h('span', { class: 'pill ' + (b.status === 'complete' ? 'ok' : 'warn') }, b.status === 'complete' ? 'completo' : 'en progreso'));
    })),
    last.length ? h('h2', {}, 'Últimos capítulos tocados') : null,
    h('div', { class: 'chips' }, last.map(c => chip(c))),
  );
}
function card(big, lbl, ic, tone) { return h('div', { class: 'card' }, tile(ic || 'book', tone), h('div', { class: 'big' }, big), h('div', { class: 'lbl' }, lbl)); }

function chip(c) {
  const cls = ['chip', chapterStatus(c)];
  if (state.chapter === c.n) cls.push('sel');
  if (state.flash.has(c.n)) cls.push('flash');
  return h('button', { class: cls.join(' '), title: `Cap ${c.n} — ${c.title || '(sin título)'}`, onclick: () => { state.view = 'obra'; state.chapter = c.n; const a = findArc(c.n); if (a) state.arc = a.id; render(); } }, c.n);
}
function findArc(n) {
  for (const b of proj().structure?.books || []) for (const a of b.arcs) if (n >= a.from && (a.to == null || n <= a.to)) return a;
  return null;
}

function viewObra() {
  const p = proj();
  if (!p.structure || p.structure.error) {
    return h('div', {}, h('h1', {}, 'Obra'), h('div', { class: 'sub' }, p.structure?.error || 'Este proyecto no tiene plot/structure.yml, así que no hay libros ni arcos que mostrar.'),
      h('div', { class: 'chips' }, p.chapters.map(c => chip(c))));
  }
  const books = p.structure.books;
  if (!state.arc) state.arc = books[books.length - 1].arcs[0].id;
  const arcSel = books.flatMap(b => b.arcs).find(a => a.id === state.arc);
  const bookSel = books.find(b => b.arcs.includes(arcSel));
  const ch = state.chapter != null ? p.chapters.find(c => c.n === state.chapter) : null;

  const left = h('div', {},
    books.map(b => {
      const bt = Math.max(...b.arcs.map(a => (a.to ?? Math.max(a.from, ...p.chapters.map(c => c.n))))) - b.from + 1;
      return h('div', { class: 'book' },
        h('div', { class: 'book-head' }, h('h3', {}, b.title.es), h('span', { class: 'pill ' + (b.status === 'complete' ? 'ok' : 'warn') }, b.status === 'complete' ? 'completo' : 'en progreso'),
          h('span', { class: 'sub', style: 'margin:0' }, `Cap ${b.from}–${b.to ?? '…'}`)),
        h('div', { class: 'bar' }, b.arcs.map(a => {
          const st = arcStats(p, a);
          const span = (a.to ?? (a.from + Math.max(st.written, 1) - 1)) - a.from + 1;
          return h('div', { class: 'seg' + (a.id === state.arc ? ' on' : ''), style: `flex:${span} 1 0`, onclick: () => { state.arc = a.id; state.chapter = null; render(); } },
            h('div', { class: 'seg-in' }, h('div', {}, h('div', { class: 't' }, a.title.es), h('div', { class: 'r' }, `${a.from}–${a.to ?? '…'} · ${st.written}/${st.total}`)), a.to != null ? ring(Math.round(100 * st.written / Math.max(st.total, 1)), 26) : null));
        })));
    }),
    h('div', { class: 'legend' },
      legend('both', 'ES + EN'), legend('es', 'solo ES'), legend('en', 'solo EN'), legend('none', 'sin escribir'), legend('disc', 'descartado')),
    arcPanel(p, bookSel, arcSel),
  );
  return h('div', {}, h('h1', {}, 'Obra'), h('div', { class: 'sub' }, 'Libros, arcos y tramos desde plot/structure.yml. Haz clic en un arco y luego en un capítulo.'),
    h('div', { class: 'split' }, left, ch ? chapterDetail(p, ch) : h('div', { class: 'detail' }, h('div', { class: 'kv' }, 'Selecciona un capítulo para ver su detalle.'))));
}
function legend(cls, text) {
  const colors = { both: '#dff5ec', es: '#fdf0d6', en: '#e1eefb', none: 'transparent', disc: '#ccc' };
  return h('span', {}, h('i', { style: `background:${colors[cls]}${cls === 'none' ? ';border-style:dashed' : ''}` }), text);
}

function arcPanel(p, book, arc) {
  const st = arcStats(p, arc);
  const upto = arc.to ?? Math.max(arc.from, ...st.chs.map(c => c.n));
  const nums = []; for (let n = arc.from; n <= upto; n++) nums.push(n);
  return h('div', { class: 'arc-panel' },
    h('div', { class: 'arc-top' }, h('h4', {}, arc.title.es), arc.title.en !== arc.title.es ? h('span', { class: 'kv' }, arc.title.en) : null,
      h('span', { class: 'pill' }, `${st.written}/${st.total} escritos`), h('span', { class: 'pill' }, fmt(st.words) + ' palabras'), h('span', { class: 'pill' }, `${st.both} con EN`)),
    arc.stretches ? h('div', { class: 'stretch' }, arc.stretches.map(s => h('span', {}, `${s.title} ${s.from}–${s.to ?? '…'}`))) : null,
    h('div', { class: 'chips' }, nums.map(n => chip(p.chapters.find(c => c.n === n) || { n, title: '', es: null, en: null }))),
    h('div', { class: 'actions' },
      h('button', { onclick: () => prompt(`planifiquemos el arco ${arc.title.es}`) }, 'Planificar arco'),
      arc.detail ? h('button', { onclick: () => window.teller.reveal('projects/' + p.id + '/' + arc.detail) }, 'Abrir ' + arc.detail.split('/').pop()) : null),
  );
}

function chapterDetail(p, c) {
  const arc = findArc(c.n);
  const written = c.es || c.en;
  const wc = x => x ? `${fmt(x.words)} palabras · ${new Date(x.mtime).toLocaleString('es')}` : '—';
  return h('div', { class: 'detail' },
    h('h4', {}, `Cap ${c.n}${c.title ? ' — ' + c.title : ''}`),
    c.titleEn && c.titleEn !== c.title ? h('div', { class: 'kv' }, c.titleEn) : null,
    h('div', { class: 'kv' }, 'Arco: ' + (arc ? arc.title.es : '—')),
    c.pov ? h('div', { class: 'kv' }, 'POV: ' + c.pov) : null,
    c.line ? h('div', { class: 'kv' }, 'Línea: ' + c.line) : null,
    h('div', { class: 'kv' }, 'ES: ' + wc(c.es)),
    h('div', { class: 'kv' }, 'EN: ' + wc(c.en)),
    c.backup ? h('div', { class: 'kv' }, 'Tiene copia en canon-backup') : null,
    c.chars ? h('div', { class: 'kv' }, 'Personajes: ' + c.chars) : null,
    c.summary ? h('div', { class: 'summary' }, c.summary) : null,
    h('div', { class: 'actions' },
      written ? [
        h('button', { onclick: () => prompt(`edita el cap ${c.n}`) }, 'Editar'),
        h('button', { onclick: () => prompt(`verifica continuidad del cap ${c.n}`) }, 'Continuidad'),
        h('button', { onclick: () => prompt(`poda el cap ${c.n}`) }, 'Podar'),
        h('button', { onclick: () => prompt(`afina el cap ${c.n}`) }, 'Afinar'),
        h('button', { onclick: () => { state.view = 'versiones'; state.vChapter = c.n; state.vLang = c.es ? 'es' : 'en'; state.vSel = null; render(); } }, 'Versiones'),
        c.es ? h('button', { onclick: () => window.teller.reveal(c.es.file) }, 'Ver ES') : null,
        c.en ? h('button', { onclick: () => window.teller.reveal(c.en.file) }, 'Ver EN') : null,
      ] : [
        h('button', { onclick: () => prompt(`planifiquemos el cap ${c.n}`) }, 'Planificar'),
        h('button', { onclick: () => prompt(`escribe el cap ${c.n}`) }, 'Escribir'),
      ]),
    h('div', { class: 'kv', style: 'margin-top:8px' }, 'Los botones escriben el comando en la terminal; pulsas Enter para enviarlo.'),
  );
}

const vstate = { key: null, data: null, sel: null, diff: null, loading: false };
function viewVersiones() {
  const p = proj();
  const written = p.chapters.filter(c => c.es || c.en);
  if (state.vChapter == null) state.vChapter = written[written.length - 1]?.n;
  if (!state.vLang) state.vLang = 'es';
  const c = p.chapters.find(x => x.n === state.vChapter);
  const groups = new Map();
  for (const ch of written) {
    const a = findArc(ch.n);
    const g = a ? a.title.es : 'Otros';
    if (!groups.has(g)) groups.set(g, []);
    groups.get(g).push(ch);
  }
  const lang = state.vLang;
  const select = h('select', { class: 'chapter-select', title: 'Capítulo' }, [...groups.entries()].map(([g, chs]) => h('optgroup', { label: g },
    chs.map(ch => h('option', { value: ch.n, selected: ch.n === state.vChapter }, `${ch.n} — ${ch.title || '(sin título)'}${ch[lang] ? '' : ' (sin ' + lang.toUpperCase() + ')'}`)))));
  select.addEventListener('change', () => { state.vChapter = parseInt(select.value, 10); state.vSel = null; render(); });
  const step = d => {
    const i = written.findIndex(x => x.n === state.vChapter);
    const t = written[i + d];
    if (t) { state.vChapter = t.n; state.vSel = null; render(); }
  };
  const input = h('span', { class: 'chapter-nav' },
    h('button', { title: 'Capítulo anterior', onclick: () => step(-1) }, '‹'), select, h('button', { title: 'Capítulo siguiente', onclick: () => step(1) }, '›'));
  const file = c && (state.vLang === 'es' ? c.es : c.en)?.file;
  const head = h('div', {},
    h('h1', {}, 'Versiones'),
    h('div', { class: 'sub' }, 'Historial de git de un capítulo y diff de cada commit. La lista se actualiza sola al aparecer capítulos nuevos.'),
    h('div', { class: 'tabs' }, input,
      h('button', { class: state.vLang === 'es' ? 'on' : '', onclick: () => { state.vLang = 'es'; state.vSel = null; render(); } }, 'Español'),
      h('button', { class: state.vLang === 'en' ? 'on' : '', onclick: () => { state.vLang = 'en'; state.vSel = null; render(); } }, 'English'),
      h('span', { style: 'width:14px' }),
      h('button', { class: state.vMode !== 'cmp' ? 'on' : '', onclick: () => { state.vMode = 'hist'; render(); } }, 'Historial'),
      h('button', { class: state.vMode === 'cmp' ? 'on' : '', onclick: () => { state.vMode = 'cmp'; render(); } }, 'Comparar ES/EN'),
      c?.backup ? h('span', { class: 'pill' }, 'copia en canon-backup') : null));
  if (state.vMode === 'cmp') return h('div', {}, head, viewCompare(c));
  if (!file) return h('div', {}, head, h('div', { class: 'kv' }, 'Ese capítulo no tiene archivo en este idioma.'));
  if (vstate.key !== file) {
    vstate.key = file; vstate.data = null; vstate.sel = null; vstate.diff = null;
    window.teller.versions(file).then(d => { if (vstate.key === file) { vstate.data = d || { commits: [], dirty: false }; render(); } });
  }
  if (!vstate.data) return h('div', {}, head, h('div', { class: 'kv' }, 'Leyendo historial…'));
  const d = vstate.data;
  const items = [];
  if (d.dirty) items.push({ hash: 'WORKTREE', short: 'ahora', subject: 'Cambios sin commit', date: new Date().toISOString(), add: null, del: null });
  items.push(...d.commits);
  const pick = hash => {
    vstate.sel = hash; vstate.diff = null; render();
    window.teller.diff(file, hash).then(t => { if (vstate.sel === hash) { vstate.diff = t ?? '(sin diff para este commit; el archivo pudo llamarse distinto entonces)'; render(); } });
  };
  const list = h('div', { class: 'vlist' }, items.length ? items.map(i => h('div', { class: 'vitem' + (vstate.sel === i.hash ? ' on' : ''), onclick: () => pick(i.hash) },
    h('div', { class: 's' }, i.subject),
    h('div', { class: 'm' }, `${i.short} · ${new Date(i.date).toLocaleString('es')}`, i.add != null ? [' · ', h('span', { class: 'plus' }, '+' + i.add), ' ', h('span', { class: 'minus' }, '−' + i.del)] : ''))) : h('div', { class: 'vitem' }, 'Sin historial en git.'));
  let diffEl = h('div', { class: 'kv' }, 'Selecciona un commit para ver su diff (líneas = párrafos).');
  if (vstate.sel) diffEl = vstate.diff == null ? h('div', { class: 'kv' }, 'Cargando diff…') : h('div', { class: 'diff' }, vstate.diff.split('\n').slice(0, 1500).map(l => h('div', { class: l.startsWith('+') && !l.startsWith('+++') ? 'a' : l.startsWith('-') && !l.startsWith('---') ? 'd' : l.startsWith('@@') ? 'h' : /^(diff|index|---|\+\+\+|similarity|rename)/.test(l) ? 'f' : '' }, l || ' ')));
  return h('div', {}, head, h('div', { class: 'vgrid' }, list, diffEl));
}

const cmp = { key: null, data: null, onlyDiff: false };
function paragraphs(text) {
  const t = text.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
  const ps = t.split(/\r?\n\s*\r?\n/).map(x => x.trim()).filter(x => x && !/^-{3,}$/.test(x));
  if (ps.length && /^(#\s*)?(Cap[ií]tulo|Chapter)\s+\d+/i.test(ps[0])) ps.shift();
  return ps.map(x => ({ text: x, words: (x.match(/\S+/g) || []).length }));
}
function align(es, en) {
  const tot = a => a.reduce((n, p) => n + p.words, 0);
  const lr = Math.log((tot(en) + 1) / (tot(es) + 1));
  const GAP = -0.9;
  const sc = (a, b) => 1 - Math.min(2, Math.abs(Math.log((b.words + 1) / (a.words + 1)) - lr));
  const n = es.length, m = en.length;
  const D = Array.from({ length: n + 1 }, () => new Float32Array(m + 1));
  const T = Array.from({ length: n + 1 }, () => new Uint8Array(m + 1));
  for (let i = 1; i <= n; i++) { D[i][0] = i * GAP; T[i][0] = 1; }
  for (let j = 1; j <= m; j++) { D[0][j] = j * GAP; T[0][j] = 2; }
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
    const d = D[i - 1][j - 1] + sc(es[i - 1], en[j - 1]), u = D[i - 1][j] + GAP, l = D[i][j - 1] + GAP;
    if (d >= u && d >= l) { D[i][j] = d; T[i][j] = 0; } else if (u >= l) { D[i][j] = u; T[i][j] = 1; } else { D[i][j] = l; T[i][j] = 2; }
  }
  const rows = []; let i = n, j = m;
  while (i > 0 || j > 0) {
    const t = T[i][j];
    if (i > 0 && j > 0 && t === 0) { rows.push({ es: es[i - 1], en: en[j - 1], i, j }); i--; j--; }
    else if (i > 0 && (j === 0 || t === 1)) { rows.push({ es: es[i - 1], en: null, i, j: null }); i--; }
    else { rows.push({ es: null, en: en[j - 1], i: null, j }); j--; }
  }
  rows.reverse();
  for (const r of rows) {
    if (!r.es || !r.en) r.flag = 'gap';
    else { const d = Math.abs(Math.log((r.en.words + 1) / (r.es.words + 1)) - lr); r.flag = d > 0.55 && Math.max(r.es.words, r.en.words) > 8 ? 'len' : null; }
  }
  return { rows, ratio: Math.exp(lr) };
}
function viewCompare(c) {
  if (!c || !c.es || !c.en) return h('div', { class: 'kv' }, 'Este capítulo necesita archivo en español y en inglés para compararse.');
  const key = c.es.file + '|' + c.es.mtime + '|' + c.en.file + '|' + c.en.mtime;
  if (cmp.key !== key) {
    cmp.key = key; cmp.data = null;
    Promise.all([window.teller.readFile(c.es.file), window.teller.readFile(c.en.file)]).then(([a, b]) => {
      if (cmp.key !== key) return;
      const es = paragraphs(a || ''), en = paragraphs(b || '');
      cmp.data = { es, en, ...align(es, en) }; render();
    });
  }
  if (!cmp.data) return h('div', { class: 'kv' }, 'Alineando párrafos…');
  const d = cmp.data;
  const gaps = d.rows.filter(r => r.flag === 'gap').length, lens = d.rows.filter(r => r.flag === 'len').length;
  const rows = d.rows.filter(r => !cmp.onlyDiff || r.flag);
  const cell = (p, cls) => h('div', { class: 'cc ' + cls }, h('div', { class: 'w' }, h('span', { class: 'lang' }, cls.toUpperCase()), p ? p.words + ' pal.' : ''), p ? p.text : h('i', {}, '— sin párrafo equivalente —'));
  return h('div', {},
    h('div', { class: 'cards', style: 'margin-bottom:10px' },
      card(`${d.es.length} / ${d.en.length}`, 'párrafos ES / EN', 'columns'),
      card(`${fmt(c.es.words)} / ${fmt(c.en.words)}`, 'palabras ES / EN', 'type'),
      card(d.ratio.toFixed(2), 'razón EN/ES', 'scale', 'en'),
      card(gaps, 'párrafos sin pareja', 'unlink', gaps ? 'bad' : ''),
      card(lens, 'longitud desviada', 'ruler', lens ? 'warn' : '')),
    h('div', { class: 'tabs' }, h('button', { class: cmp.onlyDiff ? 'on' : '', onclick: () => { cmp.onlyDiff = !cmp.onlyDiff; render(); } }, cmp.onlyDiff ? 'Mostrando solo diferencias' : 'Mostrar solo diferencias'),
      h('span', { class: 'kv', style: 'align-self:center' }, 'Alineación por longitud de párrafo. Rojo: falta pareja. Ámbar: longitud muy distinta a la media del capítulo.')),
    h('div', { class: 'cmp' }, rows.map(r => h('div', { class: 'cr ' + (r.flag || '') }, cell(r.es, 'es'), cell(r.en, 'en')))));
}

const audit = { cache: new Map(), running: false, done: 0, total: 0, sort: 'score', hideOk: true };
async function runAudit(p) {
  if (audit.running) return;
  audit.running = true;
  const list = p.chapters.filter(c => c.es && c.en);
  audit.total = list.length; audit.done = 0;
  for (const c of list) {
    const key = c.es.mtime + '|' + c.en.mtime;
    const hit = audit.cache.get(c.n);
    if (!hit || hit.key !== key) {
      const [a, b] = await Promise.all([window.teller.readFile(c.es.file), window.teller.readFile(c.en.file)]);
      const es = paragraphs(a || ''), en = paragraphs(b || '');
      const al = align(es, en);
      audit.cache.set(c.n, { key, nEs: es.length, nEn: en.length, ratio: al.ratio, gaps: al.rows.filter(r => r.flag === 'gap').length, lens: al.rows.filter(r => r.flag === 'len').length });
    }
    audit.done++;
    if (audit.done % 20 === 0) { render(); await new Promise(r => setTimeout(r)); }
  }
  audit.running = false; render();
}
function viewAuditoria() {
  const p = proj();
  const list = p.chapters.filter(c => c.es && c.en);
  const rows = list.map(c => ({ c, a: audit.cache.get(c.n) })).filter(r => r.a);
  const ratios = rows.map(r => r.a.ratio).sort((x, y) => x - y);
  const med = ratios.length ? ratios[Math.floor(ratios.length / 2)] : 1;
  for (const r of rows) { r.dev = Math.log(r.a.ratio / med); r.score = r.a.gaps * 3 + r.a.lens + Math.abs(r.dev) * 20; }
  const shown = rows.filter(r => !audit.hideOk || r.score >= 2).sort((x, y) => audit.sort === 'cap' ? x.c.n - y.c.n : y.score - x.score);
  if (!audit.running && audit.done < list.length + 0 && list.length) setTimeout(() => runAudit(p), 0);
  else if (!audit.running && !audit.cache.size && list.length) setTimeout(() => runAudit(p), 0);
  return h('div', {},
    h('h1', {}, 'Auditoría ES/EN'),
    h('div', { class: 'sub' }, 'Todos los capítulos con ES y EN, ordenados por desajuste: párrafos sin pareja (x3), párrafos de longitud desviada y distancia de la razón EN/ES a la mediana (' + med.toFixed(2) + '). Clic en una fila para compararlo.'),
    h('div', { class: 'tabs' },
      h('button', { class: audit.hideOk ? 'on' : '', onclick: () => { audit.hideOk = !audit.hideOk; render(); } }, 'Ocultar los que cuadran'),
      h('button', { class: audit.sort === 'score' ? 'on' : '', onclick: () => { audit.sort = 'score'; render(); } }, 'Por desajuste'),
      h('button', { class: audit.sort === 'cap' ? 'on' : '', onclick: () => { audit.sort = 'cap'; render(); } }, 'Por capítulo'),
      h('span', { class: 'kv', style: 'align-self:center' }, audit.running ? `Analizando ${audit.done}/${audit.total}…` : `${shown.length} de ${rows.length} capítulos`)),
    h('table', {}, h('thead', {}, h('tr', {}, ['Cap', 'Título', 'Pár. ES/EN', 'Pal. ES/EN', 'Razón', 'Sin pareja', 'Desviados', 'Puntos'].map(t => h('th', {}, t)))),
      h('tbody', {}, shown.map(r => h('tr', { class: 'click', onclick: () => { state.view = 'versiones'; state.vMode = 'cmp'; state.vChapter = r.c.n; state.vLang = 'es'; cmp.onlyDiff = true; render(); } },
        h('td', {}, r.c.n), h('td', {}, r.c.title), h('td', { class: 'kv' }, `${r.a.nEs} / ${r.a.nEn}`), h('td', { class: 'kv' }, `${fmt(r.c.es.words)} / ${fmt(r.c.en.words)}`),
        h('td', { class: Math.abs(r.dev) > 0.2 ? 'minus' : 'kv' }, r.a.ratio.toFixed(2)), h('td', { class: r.a.gaps ? 'minus' : 'kv' }, r.a.gaps), h('td', { class: r.a.lens ? 'plus' : 'kv', style: r.a.lens ? 'color:var(--warn)' : '' }, r.a.lens), h('td', {}, r.score.toFixed(1)))))));
}

function viewSistema() {
  const d = state.data;
  return h('div', {},
    h('h1', {}, 'Sistema'),
    h('div', { class: 'sub' }, 'Carpetas de Teller, bundles que carga cada tarea, y los comandos y skills disponibles.'),
    h('h2', {}, 'Estructura de carpetas'),
    h('div', { class: 'tree' }, d.folders.map(f => h('div', {},
      h('div', { class: 'row' }, h('span', { class: 'n mono' }, f.name + (f.kind === 'dir' ? '/' : '')), h('span', { class: 'kv' }, f.kind === 'dir' ? `${fmt(f.files)} archivos` : `${fmt(f.size)} B`)),
      f.children && f.children.length ? h('div', { class: 'kids' }, f.children.map(k => h('div', { class: 'row' }, h('span', { class: 'n mono' }, k.name + '/'), h('span', { class: 'kv' }, `${fmt(k.files)} archivos`)))) : null))),
    h('h2', {}, 'Bundles'),
    h('table', {}, h('thead', {}, h('tr', {}, h('th', {}, 'Bundle'), h('th', {}, 'Tarea'), h('th', {}, 'Actualizado'), h('th', {}, 'Menciona'))),
      h('tbody', {}, d.bundles.map(b => h('tr', { class: 'click', onclick: () => window.teller.reveal(b.path) },
        h('td', { class: 'mono' }, b.path.replace('bundles/', '')), h('td', {}, b.task), h('td', {}, b.updated || '—'),
        h('td', { class: 'kv' }, b.loads.length ? b.loads.join(', ') : '—'))))),
    h('div', { class: 'grid2' },
      h('div', {}, h('h2', {}, 'Comandos'), h('table', {}, h('tbody', {}, d.tools.commands.map(c => h('tr', {}, h('td', { class: 'mono' }, c.name), h('td', { class: 'kv' }, c.description)))))),
      h('div', {}, h('h2', {}, 'Skills'), h('table', {}, h('tbody', {}, d.tools.skills.map(s => h('tr', {}, h('td', { class: 'mono' }, s.name), h('td', { class: 'kv' }, s.description))))))),
  );
}

function viewNodos() {
  const p = proj();
  const q = state.q.toLowerCase();
  const tagCount = new Map();
  for (const n of p.nodes) for (const t of n.tags) tagCount.set(t, (tagCount.get(t) || 0) + 1);
  const tags = [...tagCount.entries()].sort((a, b) => b[1] - a[1]).slice(0, 40);
  const list = p.nodes.filter(n => (!state.tag || n.tags.includes(state.tag)) && (!q || (n.path + ' ' + (n.title || '') + ' ' + n.tags.join(' ')).toLowerCase().includes(q)));
  const sel = state.node ? p.nodes.find(n => n.path === state.node) : null;
  const backlinks = sel ? p.nodes.filter(n => n !== sel && (n.loadWith.some(l => l.replace(/\.md$/, '') === sel.path.replace(/\.md$/, '')) || n.relations.includes(sel.id))) : [];
  const search = h('input', { type: 'search', placeholder: 'Buscar por ruta, título o tag', value: state.q });
  search.addEventListener('input', () => { state.q = search.value; const pos = search.selectionStart; render(); const s = $('#view input'); s.focus(); s.setSelectionRange(pos, pos); });
  return h('div', {},
    h('h1', {}, 'Nodos'),
    h('div', { class: 'sub' }, `${p.nodes.length} nodos de ${p.title}. Los tags salen del frontmatter de cada archivo.`),
    search,
    h('div', { style: 'margin:10px 0' }, tags.map(([t, n]) => h('span', { class: 'tag' + (state.tag === t ? ' on' : ''), onclick: () => { state.tag = state.tag === t ? null : t; render(); } }, `${t} ${n}`))),
    h('div', { class: 'split' },
      h('table', {}, h('thead', {}, h('tr', {}, h('th', {}, 'Nodo'), h('th', {}, 'Tipo'), h('th', {}, 'Tags'), h('th', {}, 'Act.'))),
        h('tbody', {}, list.slice(0, 400).map(n => h('tr', { class: 'click', onclick: () => { state.node = n.path; render(); } },
          h('td', { class: 'mono' }, n.path), h('td', { class: 'kv' }, n.type || '—'), h('td', { class: 'kv' }, n.tags.slice(0, 4).join(', ')), h('td', { class: 'kv' }, n.updated || ''))))),
      h('div', { class: 'detail' }, sel ? [
        h('h4', {}, sel.title || sel.path),
        h('div', { class: 'kv mono' }, sel.path),
        h('div', { class: 'kv' }, 'Tags: ' + (sel.tags.join(', ') || '—')),
        h('div', { class: 'kv' }, 'Carga con: ' + (sel.loadWith.join(', ') || '—')),
        h('div', { class: 'kv' }, 'Relaciones: ' + (sel.relations.join(', ') || '—')),
        h('div', { class: 'kv' }, 'Referenciado por: ' + (backlinks.map(b => b.path).join(', ') || '—')),
        h('div', { class: 'actions' }, h('button', { onclick: () => window.teller.reveal('projects/' + p.id + '/' + sel.path) }, 'Mostrar en carpeta')),
      ] : h('div', { class: 'kv' }, 'Selecciona un nodo.'))),
  );
}

/* ---------- arranque ---------- */
function addFeed(files) {
  const t = new Date().toLocaleTimeString('es');
  for (const f of files.slice(0, 12)) state.feed.unshift({ t, f });
  state.feed = state.feed.slice(0, 60);
  $('#feed').replaceChildren(...state.feed.map(e => h('li', {}, h('i', {}, e.t), h('b', {}, e.f.split('/').pop()), ' ', e.f.includes('/') ? e.f.slice(0, e.f.lastIndexOf('/')) : '')));
  const l = $('#live'); l.classList.remove('pulse'); void l.offsetWidth; l.classList.add('pulse');
}

document.addEventListener('DOMContentLoaded', async () => {
  initTerm();
  const navIcons = { resumen: 'home', obra: 'timeline', versiones: 'git', auditoria: 'shield', sistema: 'folder', nodos: 'tag' };
  document.querySelectorAll('#nav button').forEach(b => { const t = b.textContent; b.replaceChildren(icon(navIcons[b.dataset.view], 18), t); });
  $('#nav').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { state.view = b.dataset.view; render(); } });
  $('#project').addEventListener('change', e => { state.project = e.target.value; state.arc = null; state.chapter = null; state.node = null; render(); });
  $('#btn-claude').addEventListener('click', () => sendText('claude', true));
  $('#btn-dock').addEventListener('click', () => setDock(false));
  $('#btn-term').addEventListener('click', () => setDock($('#dock').classList.contains('hidden')));
  document.addEventListener('mouseup', e => { if (e.button === 3) { e.preventDefault(); goBack(); } });
  document.addEventListener('keydown', e => { if (e.altKey && e.key === 'ArrowLeft') { e.preventDefault(); goBack(); } });
  document.addEventListener('keydown', e => { if (e.ctrlKey && e.key === '`') { e.preventDefault(); setDock($('#dock').classList.contains('hidden')); } });
  const saved = parseInt(localStorage.getItem('dockw'), 10);
  if (saved) document.documentElement.style.setProperty('--dockw', saved + 'px');
  $('#dock-resize').addEventListener('mousedown', e => {
    e.preventDefault();
    const handle = $('#dock-resize'); handle.classList.add('drag');
    const move = ev => {
      const w = Math.min(Math.max(window.innerWidth - ev.clientX, 300), Math.round(window.innerWidth * 0.7));
      document.documentElement.style.setProperty('--dockw', w + 'px');
    };
    const up = () => {
      handle.classList.remove('drag');
      document.removeEventListener('mousemove', move); document.removeEventListener('mouseup', up);
      localStorage.setItem('dockw', parseInt(getComputedStyle(document.documentElement).getPropertyValue('--dockw'), 10));
      doFit();
    };
    document.addEventListener('mousemove', move); document.addEventListener('mouseup', up);
  });
  if (localStorage.getItem('dock') === '0') { $('#dock').classList.add('hidden'); $('#dock-resize').classList.add('hidden'); }
  else setTimeout(() => setDock(true), 50);
  let t;
  window.teller.onChanged(files => { addFeed(files); clearTimeout(t); t = setTimeout(() => refresh(files), 250); });
  const t0 = Date.now();
  await refresh();
  const p = proj();
  const w = p.chapters.filter(c => c.es || c.en);
  $('#sp-msg').textContent = `${p.title} · ${w.length} capítulos · ${fmt(w.reduce((a, c) => a + ((c.es || c.en).words || 0), 0))} palabras`;
  setTimeout(() => $('#splash').classList.add('out'), Math.max(900, 1700 - (Date.now() - t0)));
});
