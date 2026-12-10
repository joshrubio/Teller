function ago(ms) {
  const m = Math.round((Date.now() - ms) / 60000);
  if (m < 2) return 'hace un momento';
  if (m < 60) return `hace ${m} min`;
  const hr = Math.round(m / 60);
  if (hr < 24) return `hace ${hr} h`;
  const d = Math.round(hr / 24);
  if (d < 45) return `hace ${d} día${d === 1 ? '' : 's'}`;
  const mo = Math.round(d / 30);
  return `hace ${mo} mes${mo === 1 ? '' : 'es'}`;
}

function sentences(text, n) {
  const parts = (text || '').split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ*(¿¡])/);
  return { head: parts.slice(0, n).join(' '), rest: parts.slice(n).join(' ') };
}

function rangeText(nums) {
  if (!nums.length) return '';
  const out = []; let a = nums[0], b = a;
  for (const n of nums.slice(1)) { if (n === b + 1) b = n; else { out.push(a === b ? `${a}` : `${a}–${b}`); a = b = n; } }
  out.push(a === b ? `${a}` : `${a}–${b}`);
  return out.join(', ');
}

const resumenUi = { nextOpen: false, threadsAll: false, threadOpen: new Set() };

function projectAlerts(p, written, maxN) {
  const alerts = [];
  const f = p.report?.fields || {};
  const m = /Cap\s*(\d+)/i.exec(f['Last written (sincronizado)'] || '');
  const stateCap = m ? parseInt(m[1], 10) : null;
  if (stateCap != null && stateCap < maxN) {
    alerts.push({ tone: 'warn', icon: 'clock', title: 'El state.md va por detrás del manuscrito',
      text: `Registra como último capítulo el ${stateCap}, pero ya hay manuscrito hasta el ${maxN} (${maxN - stateCap} capítulos sin reflejar). Un /session-close lo pondría al día.`,
      actions: [askBtn('Actualizar con Claude', '/session-close'), ['Abrir state.md', () => window.teller.reveal('projects/' + p.id + '/state.md')]] });
  }
  const onlyEs = written.filter(c => c.es && !c.en).map(c => c.n);
  if (onlyEs.length) alerts.push({ tone: 'en', icon: 'globe', title: `${onlyEs.length} capítulo${onlyEs.length === 1 ? '' : 's'} sin versión en inglés`, text: `Solo existen en español: ${rangeText(onlyEs)}.`, actions: [['Ir a Traducir', () => { state.view = 'traducir'; render(); }]] });
  const noSummary = written.filter(c => !c.summary).map(c => c.n);
  if (noSummary.length) alerts.push({ tone: 'warn', icon: 'clipboard', title: `${noSummary.length} capítulo${noSummary.length === 1 ? '' : 's'} sin resumen en el índice`, text: `Faltan en chapters/index.md: ${rangeText(noSummary)}.`,
      actions: [askBtn('Redactar con Claude', `Añade a projects/${p.id}/chapters/index.md las filas de los capítulos ${rangeText(noSummary)} con el mismo formato que las existentes (título, POV, personajes y resumen), leyendo cada capítulo en manuscript/spanish.`)] });
  const lastEdit = Math.max(0, ...written.map(c => Math.max(c.es?.mtime || 0, c.en?.mtime || 0)));
  if (p.updated && lastEdit && !alerts.some(x => x.title.startsWith('El state.md'))) {
    const days = Math.round((lastEdit - new Date(p.updated).getTime()) / 86400000);
    if (days > 7) alerts.push({ tone: 'warn', icon: 'save', title: 'El estado no se ha guardado hace tiempo', text: `El último cambio en el manuscrito es ${days} días posterior a la última actualización de state.md (${p.updated}).`, actions: [askBtn('Actualizar con Claude', '/session-close')] });
  }
  if (!alerts.length) alerts.push({ tone: '', icon: 'check', title: 'Todo al día', text: 'El estado, el índice y las traducciones coinciden con el manuscrito.' });
  return alerts;
}

function viewResumen() {
  const p = proj();
  const rep = p.report || { fields: {}, threads: [] };
  const written = p.chapters.filter(c => c.es || c.en);
  const maxN = Math.max(0, ...written.map(c => c.n));
  const lastCh = p.chapters.find(c => c.n === maxN);
  const words = written.reduce((a, c) => a + ((c.es || c.en).words || 0), 0);
  const both = written.filter(c => c.es && c.en).length;
  const books = p.structure?.books || [];
  const arc = maxN ? findArc(maxN) : null;
  const book = books.find(b => arc && b.arcs.includes(arc));
  const stretch = arc?.stretches?.find(s => maxN >= s.from && (s.to == null || maxN <= s.to));
  const lastTime = lastCh ? Math.max(lastCh.es?.mtime || 0, lastCh.en?.mtime || 0) : 0;
  const open = book && book.status !== 'complete';

  const crumbs = [book && h('span', { class: 'pill ok' }, book.title.es), arc && h('span', { class: 'pill' }, arc.title.es), stretch && h('span', { class: 'pill' }, stretch.title)].filter(Boolean);
  const hero = h('div', { class: 'hero-main' },
    h('div', { class: 'crumbs' }, crumbs.flatMap((c, i) => i ? [h('span', { class: 'sep' }, '›'), c] : [c])),
    h('div', { class: 'hero-title' }, p.title),
    h('div', { class: 'hero-sub' }, open ? `En progreso · ${written.length} capítulos escritos y ${fmt(words)} palabras` : `${written.length} capítulos escritos y ${fmt(words)} palabras`),
    lastCh ? h('div', { class: 'hero-last', onclick: () => { state.view = 'obra'; state.chapter = lastCh.n; if (arc) state.arc = arc.id; render(); } },
      tile('edit', ''),
      h('div', {}, h('b', {}, `Último capítulo: ${lastCh.n} — ${lastCh.title || '(sin título)'}`),
        h('span', { class: 'kv' }, `${lastCh.pov ? lastCh.pov + ' · ' : ''}editado ${ago(lastTime)}`))) : null);

  const next = sentences(rep.fields['Next'] || '', 2);
  const nextCard = h('div', { class: 'card next-card' },
    tile('compass', ''),
    h('h4', {}, 'Siguiente paso'),
    h('p', {}, next.head || 'state.md no indica un siguiente paso.'),
    next.rest ? h('p', {}, resumenUi.nextOpen ? next.rest : '') : null,
    next.rest ? h('button', { class: 'more', onclick: () => { resumenUi.nextOpen = !resumenUi.nextOpen; render(); } }, resumenUi.nextOpen ? 'Ver menos' : 'Leer más') : null,
    h('div', { class: 'actions' }, h('button', { onclick: () => window.teller.reveal('projects/' + p.id + '/state.md') }, 'Abrir state.md')));

  const alerts = projectAlerts(p, written, maxN);
  const threads = rep.threads || [];
  const shown = resumenUi.threadsAll ? threads : threads.slice(0, 6);

  const recent = [...written].sort((a, b) => Math.max(b.es?.mtime || 0, b.en?.mtime || 0) - Math.max(a.es?.mtime || 0, a.en?.mtime || 0)).slice(0, 7);

  return h('div', {},
    h('div', { class: 'cards' },
      card(fmt(written.length), 'capítulos escritos', 'book'),
      card(fmt(words), 'palabras en total', 'type'),
      card(`${both} / ${written.length}`, 'con ES y EN', 'globe', 'en'),
      card(p.nodes.length, 'nodos de canon', 'layers')),
    books.length ? h('h2', {}, 'Libros') : null,
    h('div', { class: 'cards wide' }, books.map(b => {
      const st = arcStats(p, { from: b.from, to: b.to });
      const total = b.to != null ? b.to - b.from + 1 : null;
      const pct = total ? Math.round(100 * st.written / total) : null;
      return h('div', { class: 'card click', onclick: () => { state.view = 'obra'; state.arc = b.arcs[b.arcs.length - 1].id; render(); } },
        h('div', { class: 'bk-top' }, tile('book', b.status === 'complete' ? '' : 'warn'), pct != null ? h('span', { class: 'ringwrap' }, ring(pct, 44), h('b', {}, pct)) : null),
        h('h4', {}, b.title.es),
        h('p', {}, `Cap ${b.from}–${b.to ?? '…'} · ${b.arcs.length} arcos`),
        h('p', {}, `${st.written} escritos · ${fmt(st.words)} palabras`),
        h('span', { class: 'pill ' + (b.status === 'complete' ? 'ok' : 'warn') }, b.status === 'complete' ? 'completo' : 'en progreso'));
    })),
    h('div', { class: 'hero' }, hero, nextCard),
    h('h2', {}, 'Avisos del proyecto'),
    h('div', { class: 'alerts' }, alerts.map(a => h('div', { class: 'alert' }, tile(a.icon, a.tone), h('div', { class: 'alert-body' }, h('b', {}, a.title), h('p', {}, a.text),
      a.actions ? h('div', { class: 'actions' }, a.actions.map(x => Array.isArray(x) ? h('button', { onclick: x[1] }, x[0]) : x)) : null)))),
    threads.length ? h('h2', {}, `Hilos abiertos (${threads.length})`) : null,
    threads.length ? h('div', { class: 'sub' }, 'Salen de la lista «Open threads» de state.md. Abre uno para revisarlo con Claude.') : null,
    threads.length ? h('div', { class: 'threads' }, shown.map(t => h('div', { class: 'thread' + (resumenUi.threadOpen.has(t.name) ? ' open' : ''), onclick: () => { resumenUi.threadOpen.has(t.name) ? resumenUi.threadOpen.delete(t.name) : resumenUi.threadOpen.add(t.name); render(); } },
      h('b', {}, t.name), h('p', {}, t.text),
      resumenUi.threadOpen.has(t.name) ? h('div', { class: 'actions' }, askBtn('Revisar con Claude', `Hilo abierto «${t.name}» (${t.text}). Busca en el manuscrito y en las fichas de canon dónde se planteó y si ya se cerró o se retomó. Dime qué falta y propón correcciones puntuales, sin aplicarlas todavía.`)) : null))) : null,
    threads.length > 6 ? h('div', { class: 'actions' }, h('button', { onclick: () => { resumenUi.threadsAll = !resumenUi.threadsAll; render(); } }, resumenUi.threadsAll ? 'Mostrar menos' : `Ver los ${threads.length} hilos`)) : null,
    recent.length ? h('h2', {}, 'Actividad reciente') : null,
    h('div', { class: 'activity' }, recent.map(c => h('div', { class: 'act-row', onclick: () => { state.view = 'obra'; state.chapter = c.n; const a = findArc(c.n); if (a) state.arc = a.id; render(); } },
      chip(c), h('span', { class: 't' }, c.title || '(sin título)'), h('span', { class: 'kv' }, ago(Math.max(c.es?.mtime || 0, c.en?.mtime || 0)))))),
  );
}
