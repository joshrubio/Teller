document.addEventListener('DOMContentLoaded', async () => {
  applyTheme(localStorage.getItem('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  initTerm();
  const navIcons = { resumen: 'home', obra: 'timeline', versiones: 'git', auditoria: 'shield', sistema: 'folder', nodos: 'tag', traducir: 'globe2' };
  document.querySelectorAll('#nav button').forEach(b => { const t = b.textContent; b.replaceChildren(icon(navIcons[b.dataset.view], 18), t); });
  $('#nav').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { state.view = b.dataset.view; render(); } });
  $('#project').addEventListener('change', e => { state.project = e.target.value; state.arc = null; state.chapter = null; state.node = null; render(); });
  $('#btn-claude').addEventListener('click', () => startClaude());
  $('#btn-dock').addEventListener('click', () => setDock(false));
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
