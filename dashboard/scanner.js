const fs = require('fs');
const path = require('path');
const YAML = require('yaml');

const SKIP_DIRS = new Set(['.git', 'node_modules', 'worktrees', 'profile', 'profile-opera', 'dashboard', '__pycache__']);

function read(file) {
  try { return fs.readFileSync(file, 'utf8'); } catch { return null; }
}

function frontmatter(text) {
  if (!text) return {};
  const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
  if (!m) return {};
  try { return YAML.parse(m[1]) || {}; } catch { return {}; }
}

function body(text) {
  return text.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
}

function firstHeading(text) {
  const m = /^#\s+(.+)$/m.exec(body(text));
  return m ? m[1].trim() : null;
}

function firstLine(text) {
  const b = body(text);
  const m = /^\s*(?:#\s*)?(\S.*)$/m.exec(b);
  return m ? m[1].trim() : '';
}

const msCache = new Map();

function words(text) {
  const t = body(text).replace(/^#.*$/m, '');
  const m = t.match(/\S+/g);
  return m ? m.length : 0;
}

function listMd(dir) {
  const out = [];
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return out; }
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) out.push(...listMd(p)); }
    else if (e.name.endsWith('.md')) out.push(p);
  }
  return out;
}

function countFiles(dir) {
  let n = 0;
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return 0; }
  for (const e of entries) {
    if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) n += countFiles(path.join(dir, e.name)); }
    else n++;
  }
  return n;
}

function splitRow(line) {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map(c => c.trim());
}

function plain(s) {
  return (s || '').replace(/\*\*/g, '').replace(/`/g, '').replace(/\s+/g, ' ').trim();
}

function parseChapterIndex(file) {
  const text = read(file);
  const out = new Map();
  if (!text) return out;
  const lines = text.split(/\r?\n/);
  let cols = null;
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (!l.startsWith('|')) { cols = null; continue; }
    const cells = splitRow(l);
    const low = cells.map(c => c.toLowerCase());
    if (low[0] === 'cap' || low[0] === 'cap/file') {
      cols = {};
      low.forEach((c, idx) => {
        if (c.startsWith('title') || c.startsWith('título')) cols.title = idx;
        else if (c.startsWith('pov')) cols.pov = idx;
        else if (c.startsWith('línea') || c.startsWith('linea') || c === 'line') cols.line = idx;
        else if (c.startsWith('key') || c.startsWith('personajes')) cols.chars = idx;
        else if (c.startsWith('summary') || c.startsWith('resumen')) cols.summary = idx;
        else if (c.startsWith('origen')) cols.origin = idx;
      });
      continue;
    }
    if (!cols || /^:?-+:?$/.test(cells[0])) continue;
    const n = parseInt(cells[0], 10);
    if (!Number.isFinite(n) || String(n) !== cells[0].replace(/\*/g, '')) continue;
    const entry = {
      n,
      title: cols.title != null ? plain(cells[cols.title]) : null,
      pov: cols.pov != null ? plain(cells[cols.pov]) : null,
      line: cols.line != null ? plain(cells[cols.line]) : null,
      origin: cols.origin != null ? plain(cells[cols.origin]) : null,
      chars: cols.chars != null ? plain(cells[cols.chars]) : null,
      summary: cols.summary != null ? plain(cells[cols.summary]).slice(0, 1400) : null,
      discarded: /descartado/i.test(l),
    };
    const prev = out.get(n);
    if (!prev || (entry.summary && entry.summary.length > (prev.summary || '').length)) out.set(n, { ...prev, ...entry });
  }
  return out;
}

function scanManuscript(root) {
  const base = path.join(root, 'manuscript');
  const chapters = new Map();
  const get = n => { if (!chapters.has(n)) chapters.set(n, { n, es: null, en: null, backup: false }); return chapters.get(n); };
  const scanLang = (dirName, re, key) => {
    const dir = path.join(base, dirName);
    let files = [];
    try { files = fs.readdirSync(dir); } catch { return; }
    for (const f of files) {
      const m = re.exec(f);
      if (!m) continue;
      const full = path.join(dir, f);
      const st = fs.statSync(full);
      const ck = full + '|' + st.mtimeMs + '|' + st.size;
      let info = msCache.get(ck);
      if (!info) {
        const text = read(full) || '';
        info = {
          words: words(text),
          mtime: st.mtimeMs,
          title: firstLine(text).replace(/^\\?#\s*/, '').replace(/^(Cap[ií]tulo|Chapter)\s+\d+\s*[—–-]\s*/i, '').trim(),
          file: path.relative(root, full).replace(/\\/g, '/'),
        };
        msCache.set(ck, info);
      }
      get(parseInt(m[1], 10))[key] = info;
    }
  };
  scanLang('spanish', /^Cap[ií]tulo (\d+)(?: - Libro \d+)?\.md$/i, 'es');
  scanLang('english', /^Chapter (\d+)\.md$/i, 'en');
  try {
    for (const f of fs.readdirSync(path.join(base, 'canon-backup'))) {
      const m = /(\d+)/.exec(f);
      if (m) get(parseInt(m[1], 10)).backup = true;
    }
  } catch { /* sin backup */ }
  return chapters;
}

function nodeSummary(text) {
  const lines = body(text).split(/\r?\n/);
  for (const l of lines) {
    const t = l.trim();
    if (!t || /^(#|\||>|<|-{3,}|[-*]\s|\d+\.\s|```)/.test(t)) continue;
    return plain(t).slice(0, 200);
  }
  return '';
}

function scanNodes(root, projectId) {
  const pdir = path.join(root, 'projects', projectId);
  const nodes = [];
  for (const f of listMd(pdir)) {
    const text = read(f);
    const fm = frontmatter(text);
    const rel = path.relative(pdir, f).replace(/\\/g, '/');
    nodes.push({
      path: rel,
      module: rel.includes('/') ? rel.split('/')[0] : '(raíz)',
      id: fm.id || null,
      type: fm.type || null,
      tags: Array.isArray(fm.tags) ? fm.tags.map(String) : [],
      relations: Array.isArray(fm.relations) ? fm.relations.map(String) : [],
      loadWith: Array.isArray(fm['load-with']) ? fm['load-with'].map(String) : [],
      updated: fm.updated ? String(fm.updated).slice(0, 10) : null,
      title: firstHeading(text),
      summary: nodeSummary(text),
    });
  }
  return nodes;
}

function scanBundles(root) {
  const dir = path.join(root, 'bundles');
  const out = [];
  for (const f of listMd(dir)) {
    const text = read(f) || '';
    const fm = frontmatter(text);
    const refs = new Set();
    for (const m of text.matchAll(/`([\w./\\-]+\.(?:md|yml|json|py))`/g)) refs.add(m[1].replace(/\\/g, '/'));
    out.push({
      path: path.relative(root, f).replace(/\\/g, '/'),
      task: fm.task || path.basename(f, '.md'),
      type: fm.type || 'bundle',
      updated: fm.updated ? String(fm.updated).slice(0, 10) : null,
      title: firstHeading(text),
      loads: [...refs].slice(0, 40),
      size: text.length,
    });
  }
  return out;
}

function scanTools(root) {
  const out = { commands: [], skills: [] };
  const cdir = path.join(root, '.claude', 'commands');
  try {
    for (const f of fs.readdirSync(cdir)) {
      if (!f.endsWith('.md')) continue;
      const text = read(path.join(cdir, f)) || '';
      out.commands.push({ name: '/' + f.replace(/\.md$/, ''), description: plain(frontmatter(text).description || firstHeading(text) || '') });
    }
  } catch { /* sin comandos */ }
  const sdir = path.join(root, '.claude', 'skills');
  try {
    for (const d of fs.readdirSync(sdir, { withFileTypes: true })) {
      if (!d.isDirectory()) continue;
      const text = read(path.join(sdir, d.name, 'SKILL.md')) || '';
      out.skills.push({ name: d.name, description: plain(frontmatter(text).description || '').slice(0, 220) });
    }
  } catch { /* sin skills */ }
  return out;
}

function dirTree(p, depth) {
  const kids = [];
  if (depth <= 0) return kids;
  let entries;
  try { entries = fs.readdirSync(p, { withFileTypes: true }); } catch { return kids; }
  for (const k of entries) {
    if (!k.isDirectory() || SKIP_DIRS.has(k.name)) continue;
    const full = path.join(p, k.name);
    kids.push({ name: k.name, files: countFiles(full), children: dirTree(full, depth - 1) });
  }
  return kids.sort((a, b) => a.name.localeCompare(b.name));
}

function scanFolders(root) {
  const out = [];
  for (const e of fs.readdirSync(root, { withFileTypes: true })) {
    if (e.name === '.git' || e.name === 'node_modules' || e.name === 'dashboard') continue;
    const p = path.join(root, e.name);
    if (e.isDirectory()) {
      out.push({ name: e.name, kind: 'dir', files: countFiles(p), children: dirTree(p, e.name === 'projects' ? 3 : 2) });
    } else {
      out.push({ name: e.name, kind: 'file', size: fs.statSync(p).size });
    }
  }
  return out.sort((a, b) => (a.kind === b.kind ? a.name.localeCompare(b.name) : a.kind === 'dir' ? -1 : 1));
}

function parseStateReport(text) {
  const fields = {};
  for (const m of text.matchAll(/^\|\s*\*\*(.+?)\*\*\s*\|\s*(.+?)\s*\|\s*$/gm)) fields[m[1].trim()] = plain(m[2]).slice(0, 2400);
  const threads = [];
  const lines = text.split(/\r?\n/);
  const start = lines.findIndex(l => /^open threads/i.test(l.trim()));
  if (start >= 0) {
    for (let i = start + 1; i < lines.length; i++) {
      const l = lines[i];
      if (/^(---|#)/.test(l)) break;
      if (!/^-\s+/.test(l)) continue;
      const t = plain(l.replace(/^-\s+/, ''));
      const m = /^(.{2,48}?):\s+(.*)$/.exec(t);
      threads.push(m ? { name: m[1], text: m[2].slice(0, 480) } : { name: t.split(' ').slice(0, 4).join(' '), text: t.slice(0, 480) });
    }
  }
  return { fields, threads };
}

function readState(root, projectId) {
  const text = read(path.join(root, 'projects', projectId, 'state.md')) || '';
  const fm = frontmatter(text);
  let status = '';
  const m = /\|\s*\*\*Status\*\*\s*\|\s*(.+?)\s*\|\s*$/m.exec(text);
  if (m) status = plain(m[1]);
  return { fm, status, updated: fm.updated ? String(fm.updated).slice(0, 10) : null, report: parseStateReport(text) };
}

function loadStructure(root, projectId) {
  const text = read(path.join(root, 'projects', projectId, 'plot', 'structure.yml'));
  if (!text) return null;
  try { return YAML.parse(text); } catch (e) { return { error: String(e.message) }; }
}

function scan(root) {
  const projectsDir = path.join(root, 'projects');
  const projects = [];
  const manuscript = scanManuscript(root);
  for (const e of fs.readdirSync(projectsDir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const id = e.name;
    const state = readState(root, id);
    const index = parseChapterIndex(path.join(projectsDir, id, 'chapters', 'index.md'));
    const structure = loadStructure(root, id);
    const sharesManuscript = !!structure;
    const chapters = [];
    if (sharesManuscript) {
      const maxN = Math.max(...manuscript.keys(), ...index.keys(), 0);
      for (let n = 1; n <= maxN; n++) {
        const ms = manuscript.get(n);
        const ix = index.get(n);
        if (!ms && !ix) continue;
        chapters.push({
          n,
          title: (ms && ms.es && ms.es.title) || (ms && ms.en && ms.en.title) || (ix && ix.title) || '',
          titleEn: ms && ms.en ? ms.en.title : null,
          pov: ix ? ix.pov : null,
          line: ix ? ix.line : null,
          chars: ix ? ix.chars : null,
          summary: ix ? ix.summary : null,
          discarded: !!(ix && ix.discarded && !ms),
          es: ms ? ms.es : null,
          en: ms ? ms.en : null,
          backup: ms ? ms.backup : false,
        });
      }
    } else {
      for (const [n, ix] of index) chapters.push({ n, title: ix.title, pov: ix.pov, line: ix.line, chars: ix.chars, summary: ix.summary, es: null, en: null, backup: false });
      chapters.sort((a, b) => a.n - b.n);
    }
    projects.push({
      id,
      title: firstHeading(read(path.join(projectsDir, id, 'state.md')) || '')?.replace(/^Project State\s*[—–-]\s*/i, '') || id,
      parent: state.fm['parent-project'] || null,
      stateStatus: state.status,
      report: state.report,
      updated: state.updated,
      structure,
      chapters,
      nodes: scanNodes(root, id),
    });
  }
  return {
    root,
    scannedAt: Date.now(),
    projects,
    folders: scanFolders(root),
    bundles: scanBundles(root),
    tools: scanTools(root),
  };
}

module.exports = { scan };
