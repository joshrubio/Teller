const { app, BrowserWindow, ipcMain, shell } = require('electron');
const path = require('path');
const fs = require('fs');
const { execFile } = require('child_process');
const { scan } = require('./scanner');

function findRoot() {
  if (process.env.TELLER_ROOT) return path.resolve(process.env.TELLER_ROOT);
  if (!app.isPackaged) return path.resolve(__dirname, '..');
  let dir = path.dirname(process.execPath);
  for (let i = 0; i < 8; i++) {
    if (fs.existsSync(path.join(dir, 'manifest.md')) && fs.existsSync(path.join(dir, 'projects'))) return dir;
    dir = path.dirname(dir);
  }
  return 'D:\\Writting\\Teller';
}
const ROOT = findRoot();
const IGNORE = /(^|[\\/])(\.git|node_modules|worktrees|profile|profile-opera|dashboard|__pycache__)([\\/]|$)/;

let win = null;
let pty = null;
let term = null;
let watcher = null;
let pending = new Set();
let timer = null;

function createWindow() {
  win = new BrowserWindow({
    width: 1500,
    height: 940,
    minWidth: 1000,
    minHeight: 640,
    backgroundColor: '#f4f7f7',
    icon: path.join(__dirname, 'assets', 'icon.png'),
    title: 'Teller',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      backgroundThrottling: false,
    },
  });
  win.loadFile(path.join(__dirname, 'renderer', 'index.html'));
  win.on('closed', () => { win = null; });
}

function startWatcher() {
  try {
    watcher = fs.watch(ROOT, { recursive: true }, (_evt, name) => {
      if (!name || IGNORE.test(name)) return;
      pending.add(name.replace(/\\/g, '/'));
      clearTimeout(timer);
      timer = setTimeout(() => {
        const files = [...pending];
        pending = new Set();
        if (win) win.webContents.send('fs:changed', files);
      }, 500);
    });
  } catch (e) {
    console.error('watch', e);
  }
}

function startTerminal(cols, rows) {
  if (term) return;
  if (!pty) pty = require('@lydell/node-pty');
  term = pty.spawn('powershell.exe', ['-NoLogo'], {
    name: 'xterm-256color',
    cols: cols || 100,
    rows: rows || 24,
    cwd: ROOT,
    env: process.env,
  });
  term.onData(d => { if (win) win.webContents.send('term:data', d); });
  term.onExit(() => { term = null; if (win) win.webContents.send('term:exit'); });
}

function git(args) {
  return new Promise(resolve => {
    execFile('git', args, { cwd: ROOT, maxBuffer: 8 * 1024 * 1024, windowsHide: true }, (err, stdout) => resolve(err ? null : stdout));
  });
}
function safeRel(rel) {
  const full = path.resolve(ROOT, rel);
  return full.startsWith(ROOT) && !rel.startsWith('-') ? rel : null;
}

ipcMain.handle('versions', async (_e, rel) => {
  if (!safeRel(rel)) return null;
  const out = await git(['log', '--follow', '--numstat', '--date=iso-strict', '--format=@@%H%x09%h%x09%ad%x09%an%x09%s', '--', rel]);
  const status = await git(['status', '--porcelain', '--', rel]);
  const commits = [];
  for (const block of (out || '').split('@@').slice(1)) {
    const [head, ...rest] = block.split('\n');
    const [hash, short, date, author, ...subj] = head.split('\t');
    let add = 0, del = 0;
    for (const l of rest) { const m = /^(\d+)\t(\d+)\t/.exec(l); if (m) { add += +m[1]; del += +m[2]; } }
    commits.push({ hash, short, date, author, subject: subj.join('\t'), add, del });
  }
  return { commits, dirty: !!(status && status.trim()) };
});
ipcMain.handle('diff', async (_e, rel, hash) => {
  if (!safeRel(rel)) return null;
  if (hash === 'WORKTREE') return git(['diff', 'HEAD', '--', rel]);
  if (!/^[0-9a-f]{7,40}$/.test(hash)) return null;
  return git(['show', '-M', '--format=', hash, '--', rel]);
});
ipcMain.handle('scan', () => scan(ROOT));
ipcMain.handle('read-file', (_e, rel) => {
  const full = path.resolve(ROOT, rel);
  if (!full.startsWith(ROOT)) return null;
  try { return fs.readFileSync(full, 'utf8'); } catch { return null; }
});
ipcMain.handle('open-path', (_e, rel) => {
  const full = path.resolve(ROOT, rel);
  if (!full.startsWith(ROOT)) return false;
  shell.showItemInFolder(full);
  return true;
});
ipcMain.on('term:start', (_e, cols, rows) => startTerminal(cols, rows));
ipcMain.on('term:input', (_e, d) => { if (term) term.write(d); });
ipcMain.on('term:resize', (_e, cols, rows) => { if (term) try { term.resize(cols, rows); } catch { /* cerrando */ } });
ipcMain.on('term:kill', () => { if (term) { term.kill(); term = null; } });

function selfShot(spec) {
  const [out, view, extra] = spec.split('|');
  win.webContents.once('did-finish-load', async () => {
    await new Promise(r => setTimeout(r, process.env.TELLER_SPLASH ? 600 : 3000));
    const js = `document.querySelector('#nav [data-view="${view || 'resumen'}"]').click();${extra || ''}`;
    try { console.log('JSRESULT', await win.webContents.executeJavaScript(`(()=>{try{${js};return 'view='+state.view+' html='+document.querySelector('#view').innerHTML.length+(window.__diag?' DIAG '+window.__diag():'')}catch(e){return 'ERR '+e.stack}})()`)); } catch (e) { console.error('selfShot js', e.message); }
    await new Promise(r => setTimeout(r, process.env.TELLER_SPLASH ? 100 : 2500));
    const img = await win.webContents.capturePage();
    fs.writeFileSync(out, img.toPNG());
    app.quit();
  });
}

app.whenReady().then(() => {
  createWindow();
  startWatcher();
  if (process.env.TELLER_SHOT) selfShot(process.env.TELLER_SHOT);
});

app.on('window-all-closed', () => {
  if (term) { try { term.kill(); } catch { /* ya cerrado */ } }
  if (watcher) watcher.close();
  app.quit();
});
