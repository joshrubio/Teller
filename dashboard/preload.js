const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('teller', {
  scan: () => ipcRenderer.invoke('scan'),
  readFile: rel => ipcRenderer.invoke('read-file', rel),
  versions: rel => ipcRenderer.invoke('versions', rel),
  diff: (rel, hash) => ipcRenderer.invoke('diff', rel, hash),
  reveal: rel => ipcRenderer.invoke('open-path', rel),
  onChanged: cb => ipcRenderer.on('fs:changed', (_e, files) => cb(files)),
  term: {
    start: (c, r) => ipcRenderer.send('term:start', c, r),
    input: d => ipcRenderer.send('term:input', d),
    resize: (c, r) => ipcRenderer.send('term:resize', c, r),
    kill: () => ipcRenderer.send('term:kill'),
    onData: cb => ipcRenderer.on('term:data', (_e, d) => cb(d)),
    onExit: cb => ipcRenderer.on('term:exit', () => cb()),
  },
});
