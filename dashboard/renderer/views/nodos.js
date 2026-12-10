const MODULES = {
  characters: ['Personajes', 'users', 'Quién es cada persona: su pasado, su voz y su Domain.'],
  world: ['Mundo', 'globe', 'Lugares, instituciones y reglas del universo.'],
  system: ['Sistema de poder', 'zap', 'Cómo funcionan los Domains y el Odem.'],
  plot: ['Trama', 'timeline', 'Arcos, cronología, planes y retcons.'],
  relations: ['Relaciones', 'link', 'Quién se relaciona con quién.'],
  voice: ['Voz y estilo', 'mic', 'Cómo suena la narración y cada POV.'],
  themes: ['Temas', 'heart', 'Ideas y motivos que recorren la obra.'],
  bestiary: ['Bestiario', 'bug', 'Potestades, criaturas y su clasificación.'],
  chapters: ['Capítulos', 'book', 'Índice de capítulos escritos.'],
  '(raíz)': ['Fichas generales', 'file', 'Archivos sueltos del proyecto.'],
};
const modInfo = m => MODULES[m] || [m, 'file', ''];

function resolveNode(p, ref) {
  const r = ref.replace(/^projects\/[^/]+\//, '').replace(/\.md$/, '');
  return p.nodes.find(n => n.path.replace(/\.md$/, '') === r) || p.nodes.find(n => n.id === ref) || p.nodes.find(n => n.path.replace(/\.md$/, '').split('/').pop() === r);
}

function nodeLinks(p, refs) {
  if (!refs.length) return h('div', { class: 'kv' }, '—');
  return h('div', { class: 'links' }, refs.map(r => {
    const n = resolveNode(p, r);
    return n ? h('button', { class: 'lnk', title: n.path, onclick: () => { state.node = n.path; state.mod = n.module; render(); } }, n.title || n.id || r)
      : h('span', { class: 'lnk dead', title: 'Sin ficha' }, r);
  }));
}

function nodeDetail(p, n) {
  const backs = p.nodes.filter(o => o !== n && (o.loadWith.some(l => resolveNode(p, l) === n) || (n.id && o.relations.includes(n.id)))).map(o => o.path);
  const [mname, mic] = modInfo(n.module);
  return h('div', { class: 'detail' },
    h('button', { class: 'close', title: 'Cerrar', onclick: () => { state.node = null; render(); } }, icon('x', 14)),
    tile(mic, ''),
    h('h4', {}, n.title || n.id || n.path),
    h('div', { class: 'kv' }, mname + (n.type ? ' · ' + n.type : '')),
    h('div', { class: 'kv mono' }, n.path),
    n.summary ? h('div', { class: 'summary' }, n.summary) : null,
    h('div', { class: 'dlabel' }, 'Tags'),
    h('div', { class: 'links' }, n.tags.length ? n.tags.map(t => h('button', { class: 'lnk', onclick: () => { state.tag = t; state.mod = null; state.node = null; render(); } }, t)) : h('span', { class: 'kv' }, '—')),
    h('div', { class: 'dlabel' }, 'Se carga junto con'),
    nodeLinks(p, n.loadWith),
    h('div', { class: 'dlabel' }, 'Relacionado con'),
    nodeLinks(p, n.relations),
    h('div', { class: 'dlabel' }, 'Lo mencionan'),
    nodeLinks(p, backs),
    n.updated ? h('div', { class: 'kv', style: 'margin-top:10px' }, 'Actualizado ' + n.updated) : null,
    h('div', { class: 'actions' }, h('button', { onclick: () => window.teller.reveal('projects/' + p.id + '/' + n.path) }, 'Mostrar en carpeta'),
      h('button', { onclick: () => prompt(`lee projects/${p.id}/${n.path} y dime si hay algo desactualizado`) }, 'Preguntar a Claude')));
}

function viewNodos() {
  const p = proj();
  const q = state.q.toLowerCase();
  const mods = new Map();
  for (const n of p.nodes) mods.set(n.module, (mods.get(n.module) || 0) + 1);
  const order = Object.keys(MODULES);
  const rank = m => { const i = order.indexOf(m); return i < 0 ? 99 : i; };
  const modKeys = [...mods.keys()].sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
  const tagCount = new Map();
  for (const n of p.nodes) if (!state.mod || n.module === state.mod) for (const t of n.tags) tagCount.set(t, (tagCount.get(t) || 0) + 1);
  const tags = [...tagCount.entries()].sort((a, b) => b[1] - a[1]).slice(0, 24);
  const list = p.nodes.filter(n => (!state.mod || n.module === state.mod) && (!state.tag || n.tags.includes(state.tag)) &&
    (!q || (n.path + ' ' + (n.title || '') + ' ' + n.tags.join(' ') + ' ' + (n.summary || '')).toLowerCase().includes(q)));
  const sel = state.node ? p.nodes.find(n => n.path === state.node) : null;

  const search = h('input', { type: 'search', placeholder: 'Buscar por nombre, tag o contenido', value: state.q });
  search.addEventListener('input', () => { state.q = search.value; const pos = search.selectionStart; render(); const s = $('#view input'); s.focus(); s.setSelectionRange(pos, pos); });

  const modPanel = h('div', { class: 'modlist' },
    h('button', { class: 'mod' + (!state.mod ? ' on' : ''), onclick: () => { state.mod = null; render(); } }, tile('layers', 'sm'), 'Todos', h('span', { class: 'c' }, p.nodes.length)),
    modKeys.map(m => { const [name, ic] = modInfo(m); return h('button', { class: 'mod' + (state.mod === m ? ' on' : ''), onclick: () => { state.mod = state.mod === m ? null : m; render(); } }, tile(ic, 'sm'), name, h('span', { class: 'c' }, mods.get(m))); }));

  const groups = new Map();
  if (state.mod || state.tag || q) groups.set(null, list);
  else for (const n of list) { if (!groups.has(n.module)) groups.set(n.module, []); groups.get(n.module).push(n); }

  const cardFor = n => h('div', { class: 'ncard' + (sel === n ? ' sel' : ''), onclick: () => { state.node = n.path; render(); } },
    h('h4', {}, n.title || n.id || n.path),
    h('p', {}, n.summary || n.path),
    h('div', {}, n.tags.slice(0, 3).map(t => h('span', { class: 'tag static' }, t))),
    h('div', { class: 'meta' }, n.relations.length ? h('span', {}, n.relations.length + ' relaciones') : null, n.updated ? h('span', {}, n.updated) : null));

  const body = [];
  for (const [m, items] of groups) {
    if (m != null) { const [name, , desc] = modInfo(m); body.push(h('h2', {}, `${name} · ${items.length}`), desc ? h('div', { class: 'kv', style: 'margin:-6px 0 10px' }, desc) : null); }
    body.push(h('div', { class: 'ncards' }, items.slice(0, m == null ? 300 : 12).map(cardFor)));
    if (m != null && items.length > 12) body.push(h('div', { class: 'actions' }, h('button', { onclick: () => { state.mod = m; render(); } }, `Ver los ${items.length}`)));
  }
  if (!list.length) body.push(h('div', { class: 'kv' }, 'Ningún nodo coincide con el filtro.'));

  return h('div', {},
    h('h1', {}, 'Nodos'),
    h('div', { class: 'sub' }, `${p.nodes.length} fichas de canon de ${p.title}, agrupadas por sección. Cada ficha es un archivo con sus tags y las fichas que se cargan con ella.`),
    h('div', { class: 'nodes-layout' }, modPanel,
      h('div', {}, search,
        h('div', { style: 'margin:10px 0 14px' }, state.tag ? h('span', { class: 'tag on', onclick: () => { state.tag = null; render(); } }, state.tag + '  ✕') : null, tags.filter(([t]) => t !== state.tag).map(([t, n]) => h('span', { class: 'tag', onclick: () => { state.tag = t; render(); } }, `${t} ${n}`))),
        body)),
    sel ? nodeDetail(p, sel) : null);
}
