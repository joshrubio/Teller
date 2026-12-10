const FOLDER_INFO = {
  projects: ['layers', 'Proyectos', 'Una carpeta por obra, con todo su canon: personajes, mundo, trama, voz y el estado actual.'],
  manuscript: ['book', 'Manuscrito', 'Los capítulos terminados. Una carpeta en español, otra en inglés y copias de seguridad.'],
  spanish: ['book', 'Capítulos en español', 'Un archivo por capítulo: «Capitulo N.md».'],
  english: ['globe', 'Capítulos en inglés', 'La traducción, un archivo por capítulo: «Chapter N.md».'],
  'canon-backup': ['save', 'Copias de seguridad', 'Versiones antiguas guardadas antes de reescrituras grandes.'],
  bundles: ['layers', 'Paquetes de instrucciones', 'Cada paquete le dice a Claude qué archivos leer y cómo trabajar según la tarea.'],
  write: ['edit', 'Paquetes de escritura', 'Variantes del paquete «escribir» según el tipo de escena.'],
  '.claude': ['cpu', 'Configuración de Claude', 'Comandos, skills y notas de estilo que Claude usa en este repositorio.'],
  commands: ['terminal', 'Comandos', 'Atajos que empiezan con «/», como /session-close.'],
  skills: ['zap', 'Skills', 'Especialistas que Claude invoca para una tarea concreta: podar, afinar, escribir…'],
  prosa: ['type', 'Sistema de prosa', 'Lo aprendido de tu voz: patrones, estados y medidor de tics.'],
  worktrees: ['git', 'Copias de trabajo', 'Ramas temporales de git que crea la app. No hace falta tocarlas.'],
  reports: ['clipboard', 'Informes', 'Resultados de las revisiones: poda, afinado y análisis de fondo.'],
  poda: ['edit', 'Informes de poda', 'Qué se recortó en cada capítulo revisado.'],
  afina: ['edit', 'Informes de afinado', 'Cambios de claridad en diálogos y escenas.'],
  raiz: ['search', 'Análisis de fondo', 'Mediciones y síntesis sobre el estilo de la obra.'],
  launch: ['play', 'Lanzamiento', 'Calendario de publicación, horarios y notas de autor.'],
  patreon: ['save', 'Patreon', 'Scripts para programar publicaciones y accesos.'],
  shoutouts: ['users', 'Shoutouts', 'Intercambios de promoción con otros autores, mensajes y seguimiento.'],
  _ideas: ['compass', 'Ideas', 'Propuestas de historias derivadas que aún no son proyectos.'],
  _planning: ['clipboard', 'Planificación', 'Referencias y análisis de temas previos a escribir.'],
  _templates: ['file', 'Plantillas', 'Moldes para crear fichas nuevas con el formato correcto.'],
  characters: ['users', 'Personajes', 'Una ficha por personaje.'],
  world: ['globe', 'Mundo', 'Lugares, instituciones y lore.'],
  system: ['zap', 'Sistema de poder', 'Reglas de Domains y Odem.'],
  plot: ['timeline', 'Trama', 'Arcos, cronología, planes y retcons. Aquí vive structure.yml.'],
  relations: ['link', 'Relaciones', 'La red de vínculos entre personajes.'],
  voice: ['mic', 'Voz y estilo', 'Cómo suena la narración y cada punto de vista.'],
  themes: ['heart', 'Temas', 'Motivos y reglas de escritura.'],
  bestiary: ['bug', 'Bestiario', 'Potestades, criaturas y su clasificación.'],
  chapters: ['book', 'Índice de capítulos', 'Resumen, POV y personajes de cada capítulo.'],
};
const FILE_INFO = {
  'CLAUDE.md': ['Reglas de la sesión', 'Lo primero que lee Claude. Define qué hacer al empezar y qué paquete cargar según lo que pidas.'],
  'manifest.md': ['Entrada al sistema', 'Explica los conceptos básicos: nodos, módulos, paquetes y rutas.'],
  'routes.md': ['Mapa de rutas', 'Dónde vive cada cosa dentro del repositorio.'],
  'README.md': ['Presentación', 'Qué es Teller y cómo se usa, para quien llega por primera vez.'],
  'AGENTS.md': ['Guía para agentes', 'Instrucciones equivalentes para otras herramientas de IA.'],
  '_roadmap.md': ['Hoja de ruta', 'Ideas y mejoras pendientes del propio sistema.'],
};
const KEY_FILES = [
  ['file', 'CLAUDE.md', 'Reglas de la sesión', 'Lo primero que lee Claude al abrir Teller: qué mostrar y qué paquete cargar según tu petición.', 'CLAUDE.md'],
  ['compass', 'state.md', 'Dónde vas', 'La posición actual de cada obra: último capítulo, siguiente paso e hilos abiertos. Se actualiza con /session-close.', p => `projects/${p}/state.md`],
  ['timeline', 'structure.yml', 'Libros y arcos', 'La división en libros, arcos y tramos con sus rangos de capítulos. Es lo que lee este panel.', p => `projects/${p}/plot/structure.yml`],
  ['book', 'chapters/index.md', 'Índice de capítulos', 'Título, POV, personajes y resumen de cada capítulo escrito.', p => `projects/${p}/chapters/index.md`],
  ['link', 'routes.md', 'Mapa de rutas', 'Una tabla de dónde está cada módulo y cada paquete.', 'routes.md'],
  ['layers', 'manifest.md', 'Conceptos base', 'Define qué es un nodo, un módulo, un paquete y cómo se cargan.', 'manifest.md'],
];
const BUNDLE_INFO = {
  write: ['edit', 'Escribir', 'escribe el cap 181', 'Prepara a Claude para redactar un capítulo nuevo con tu voz y las reglas de estilo.'],
  plan: ['compass', 'Planificar', 'planifiquemos el arco Hesperia', 'Ayuda a planear un capítulo, un tramo, un arco o un libro entero. Detecta solo el nivel.'],
  edit: ['edit', 'Editar', 'edita el cap 160', 'Para revisar o reescribir un capítulo que ya existe, sin tocar el estado del proyecto.'],
  'continuity-check': ['shield', 'Revisar continuidad', 'verifica continuidad del cap 160', 'Comprueba que un capítulo no contradiga lo ya establecido en las fichas de canon.'],
  'update-nodes': ['layers', 'Actualizar canon', '(lo ofrece /session-close)', 'Tras escribir, propone qué fichas de personajes, mundo o trama deben cambiar.'],
  develop: ['play', 'Empezar una historia', 'quiero empezar una historia nueva', 'Guía paso a paso para crear las fichas de una obra nueva. Pregunta datos concretos, no improvisa.'],
  dashboard: ['home', 'Panel de inicio', '(al abrir Teller)', 'La bienvenida que Claude muestra al empezar la sesión. Este panel la sustituye con más detalle.'],
  'write/dialogue': ['users', 'Escribir diálogo', 'escenas con conversación', 'Variante de «escribir» centrada en diálogos.'],
  'write/action': ['zap', 'Escribir acción', 'combates y uso de Domains', 'Variante de «escribir» centrada en combate y poderes.'],
  'write/introspection': ['heart', 'Escribir introspección', 'escenas internas', 'Variante de «escribir» centrada en pensamientos y emociones.'],
};
const CMD_INFO = {
  '/session-close': ['save', 'Cerrar sesión', 'Guarda el estado: revisa flags de continuidad, actualiza state.md y el índice, y ofrece actualizar el canon.', '/session-close'],
  '/new-book': ['book', 'Nuevo libro', 'Empieza otro libro dentro del mismo universo, compartiendo mundo, sistema y personajes.', '/new-book 4'],
  '/new-project': ['layers', 'Nueva obra', 'Crea un proyecto independiente desde cero.', '/new-project nombre-de-la-obra'],
  '/notes': ['clipboard', 'Notas de proceso', 'Diario de escritura, una entrada por capítulo.', '/notes'],
  '/shoutouts': ['users', 'Shoutouts', 'Pide, agenda y mantiene intercambios de promoción en LitRPG Toolkit.', '/shoutouts'],
  '/shoutouts-discord': ['users', 'Shoutouts por Discord', 'Contacta por Discord a autores que no están en Toolkit.', '/shoutouts-discord'],
  '/spinoff-idea': ['compass', 'Idea de spin-off', 'Propone una historia nueva en un universo existente sin tocar el manuscrito.', '/spinoff-idea'],
};
const SKILL_INFO = {
  poda: ['edit', 'Podar', 'poda el cap 160', 'Revisa un capítulo ya escrito: busca tics y repeticiones y cuida tu voz.'],
  afina: ['search', 'Afinar', 'afina el cap 160', 'Aclara diálogos ambiguos y recorta verbosidad a nivel de escena.'],
  escritura: ['type', 'Escritura nueva', 'escribe el cap 181', 'Principios de prosa para capítulos nuevos y para planificar arcos.'],
  'lod-reviews': ['users', 'Reseñas de lector', 'reviews de LoD', 'Simula la reacción de un lector a la trama en cortes progresivos.'],
  'rr-reviews': ['globe', 'Comentarios en Royal Road', 'comenta este capítulo (enlace)', 'Escribe comentarios y reseñas para obras de otros autores.'],
};

const sysUi = { open: new Set(['projects']), openAll: false };

function treeNode(node, trail, depth) {
  const key = trail.join('/');
  const info = FOLDER_INFO[node.name];
  const parentIsProjects = trail[trail.length - 2] === 'projects';
  const desc = parentIsProjects ? 'Una obra con todo su canon.' : (info ? info[2] : '');
  const label = h('span', { class: 'nm' }, node.name + '/');
  const head = [h('span', { class: 'chev' }, icon('chevron', 14)), tile(info ? info[0] : 'folder', 'sm'), label, h('span', { class: 'ds' }, desc), h('span', { class: 'ct' }, `${fmt(node.files)} archivo${node.files === 1 ? '' : 's'}`)];
  if (!node.children || !node.children.length) {
    return h('div', { class: 'leaf open', title: 'Mostrar en carpeta', onclick: () => window.teller.reveal(trail.join('/')) }, h('span', { class: 'chev' }), ...head.slice(1));
  }
  const det = h('details', {}, h('summary', {}, ...head), h('div', { class: 'kids' }, node.children.map(c => treeNode(c, [...trail, c.name], depth + 1))));
  if (sysUi.openAll || sysUi.open.has(key)) det.setAttribute('open', '');
  det.addEventListener('toggle', () => { det.open ? sysUi.open.add(key) : sysUi.open.delete(key); });
  return det;
}

function viewSistema() {
  const d = state.data, p = proj();
  const bundleKey = b => b.path.replace(/^bundles\//, '').replace(/\.md$/, '');
  const bundles = d.bundles.map(b => ({ b, key: bundleKey(b), info: BUNDLE_INFO[bundleKey(b)] })).filter(x => x.key !== 'write/index');
  const main = bundles.filter(x => !x.key.startsWith('write/'));
  const writeSubs = bundles.filter(x => x.key.startsWith('write/'));
  const writeIdx = d.bundles.find(b => bundleKey(b) === 'write/index');

  const flow = [
    ['compass', 'Tú pides', 'Dices en la terminal algo como «escribe el cap 181» o «planifiquemos el arco».'],
    ['layers', 'Claude elige un paquete', 'CLAUDE.md le dice qué paquete de instrucciones corresponde a tu frase.'],
    ['users', 'Lee las fichas de canon', 'El paquete carga solo las fichas necesarias: personajes, mundo, voz y trama.'],
    ['edit', 'Escribe o edita', 'El resultado va al manuscrito, en español y, si toca, en inglés.'],
    ['save', 'Guardas el estado', 'Con /session-close se actualizan state.md y el índice de capítulos.'],
  ];

  const bundleCard = (x, small) => {
    const [ic, name, say, what] = x.info || ['file', x.b.task, '', x.b.title || ''];
    return h('div', { class: 'card click', onclick: () => window.teller.reveal(x.b.path) },
      tile(ic, ''), h('h4', {}, name), h('p', {}, what),
      say ? h('div', { class: 'when' }, h('span', { class: 'kv' }, 'Cuándo se usa'), h('span', { class: 'cmd' }, say)) : null,
      x.key === 'write' || !x.b.loads.length ? null : h('div', { class: 'kv', style: 'margin-top:10px' }, `Menciona ${x.b.loads.length} archivo${x.b.loads.length === 1 ? '' : 's'}`));
  };

  const writeCard = () => {
    const info = BUNDLE_INFO.write;
    return h('div', { class: 'card click', onclick: () => window.teller.reveal(writeIdx ? writeIdx.path : 'bundles/write') },
      tile(info[0], ''), h('h4', {}, info[1]), h('p', {}, info[3]),
      h('div', { class: 'when' }, h('span', { class: 'kv' }, 'Cuándo se usa'), h('span', { class: 'cmd' }, info[2])),
      h('div', { class: 'subchips' }, writeSubs.map(s => h('span', {}, BUNDLE_INFO[s.key] ? BUNDLE_INFO[s.key][1] : s.key))));
  };

  const keyFiles = KEY_FILES.map(([ic, file, title, text, pathFn]) => h('div', { class: 'card click', onclick: () => window.teller.reveal(typeof pathFn === 'function' ? pathFn(p.id) : pathFn) },
    tile(ic, ''), h('h4', {}, title), h('p', {}, text), h('span', { class: 'cmd', style: 'margin-top:10px;align-self:flex-start' }, file)));

  const tree = h('div', { class: 'tree' }, d.folders.map(f => f.kind === 'dir' ? treeNode(f, [f.name], 0) :
    h('div', { class: 'leaf open', onclick: () => window.teller.reveal(f.name), title: 'Mostrar en carpeta' }, h('span', { class: 'chev' }), tile('file', 'sm'), h('span', { class: 'nm' }, f.name),
      h('span', { class: 'ds' }, FILE_INFO[f.name] ? FILE_INFO[f.name][1] : ''), h('span', { class: 'ct' }, `${(f.size / 1024).toFixed(1)} KB`))));

  const cmds = d.tools.commands.map(c => ({ c, info: CMD_INFO[c.name] }));
  const skills = d.tools.skills.map(s => ({ s, info: SKILL_INFO[s.name] }));

  return h('div', {},
    h('h1', {}, 'Sistema'),
    h('div', { class: 'sub' }, 'Cómo está montado Teller: qué hace cada carpeta, cada paquete de instrucciones y cada comando. Pensado para aprender el sistema o recordar dónde está cada cosa.'),
    h('h2', {}, 'Cómo funciona, paso a paso'),
    h('div', { class: 'flow' }, flow.map(([ic, t, tx], i) => h('div', { class: 'step' }, h('span', { class: 'n' }, i + 1), tile(ic, ''), h('h4', {}, t), h('p', {}, tx)))),
    h('h2', {}, 'Archivos clave'),
    h('div', { class: 'cards wide' }, keyFiles),
    h('h2', {}, 'Mapa de carpetas'),
    h('div', { class: 'tools' },
      h('button', { onclick: () => { sysUi.openAll = true; render(); } }, 'Expandir todo'),
      h('button', { onclick: () => { sysUi.openAll = false; sysUi.open.clear(); render(); } }, 'Contraer todo')),
    tree,
    h('h2', {}, 'Paquetes de instrucciones'),
    h('div', { class: 'sub' }, 'Cada uno es un archivo que Claude lee antes de trabajar. Haz clic para abrirlo.'),
    h('div', { class: 'cards wide' }, [writeCard(), ...main.map(x => bundleCard(x))]),
    h('h2', {}, 'Comandos'),
    h('div', { class: 'sub' }, 'Atajos que se escriben en la terminal. El botón escribe el comando; tú pulsas Enter.'),
    h('div', { class: 'cards wide' }, cmds.map(({ c, info }) => h('div', { class: 'card' },
      tile(info ? info[0] : 'terminal', ''), h('h4', {}, info ? info[1] : c.name), h('p', {}, info ? info[2] : c.description),
      h('span', { class: 'cmd', style: 'margin-top:10px;align-self:flex-start' }, c.name),
      h('div', { class: 'actions' }, h('button', { onclick: () => prompt(info ? info[3] : c.name) }, 'Escribir en la terminal'))))),
    h('h2', {}, 'Skills'),
    h('div', { class: 'sub' }, 'Especialistas que Claude activa cuando tu petición encaja con su tarea.'),
    h('div', { class: 'cards wide' }, skills.map(({ s, info }) => h('div', { class: 'card' },
      tile(info ? info[0] : 'zap', ''), h('h4', {}, info ? info[1] : s.name), h('p', {}, info ? info[3] : s.description),
      info ? h('div', { class: 'when' }, h('span', { class: 'kv' }, 'Cómo pedirla'), h('span', { class: 'cmd' }, info[2])) : null,
      info ? h('div', { class: 'actions' }, h('button', { onclick: () => prompt(info[2]) }, 'Escribir en la terminal')) : null))),
  );
}
