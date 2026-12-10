function viewTraducir() {
  const p = proj();
  const only = p.chapters.filter(c => c.es && !c.en).sort((a, b) => a.n - b.n);
  const guide = `projects/${p.id}/world/translation-guide.md`;
  const ask = n => `Traduce el capítulo ${n} al inglés siguiendo ${guide}. Parte de manuscript/spanish y guarda el resultado en manuscript/english/Chapter ${n}.md. Respeta la puntuación del autor y conserva los párrafos uno a uno.`;
  const batch = rangeText(only.map(c => c.n));
  return h('div', {},
    h('h1', {}, 'Traducir'),
    h('div', { class: 'sub' }, 'Capítulos que existen en español y aún no tienen versión en inglés. El botón de cada uno escribe la petición en la terminal; tú la revisas y pulsas Enter.'),
    h('div', { class: 'alert' }, tile('book', ''), h('div', { class: 'alert-body' }, h('b', {}, 'Guía que se aplica'),
      h('p', {}, `Todas las traducciones siguen ${guide} (diálogo con comillas dobles, sin dos puntos ni paréntesis, pensamientos entre asteriscos).`),
      h('div', { class: 'actions' }, h('button', { onclick: () => window.teller.reveal(guide) }, 'Abrir la guía')))),
    only.length ? h('h2', {}, `Pendientes (${only.length})`) : h('div', { class: 'alert' }, tile('check', ''), h('div', { class: 'alert-body' }, h('b', {}, 'Todo traducido'), h('p', {}, 'Cada capítulo en español tiene su versión en inglés.'))),
    only.length > 1 ? h('div', { class: 'actions', style: 'margin:0 0 12px' }, askBtn(`Traducir ${batch} uno a uno`, `Traduce al inglés los capítulos ${batch}, de uno en uno y en orden, siguiendo ${guide}. Guarda cada uno en manuscript/english/Chapter N.md y detente al terminar cada capítulo para que lo revise.`)) : null,
    h('div', { class: 'cards wide' }, only.map(c => h('div', { class: 'card' },
      h('div', { class: 'bk-top' }, tile('globe2', 'en'), h('span', { class: 'pill' }, `${fmt(c.es.words)} palabras`)),
      h('h4', {}, `Cap ${c.n}`), h('p', {}, c.title || '(sin título)'),
      h('div', { class: 'actions' }, askBtn('Traducir con Claude', ask(c.n)), h('button', { onclick: () => window.teller.reveal(c.es.file) }, 'Ver ES'))))));
}
