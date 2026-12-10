const { app, BrowserWindow } = require('electron');
const fs = require('fs');
const path = require('path');

const SIZES = [16, 32, 48, 64, 128, 256];
const svg = fs.readFileSync(path.join(__dirname, '..', 'assets', 'icon.svg'), 'utf8');

app.disableHardwareAcceleration();
app.whenReady().then(async () => {
  const win = new BrowserWindow({ width: 256, height: 256, show: false, frame: false, transparent: true, useContentSize: true, webPreferences: { offscreen: true } });
  const html = `<html><body style="margin:0;background:transparent;overflow:hidden">${svg.replace('<svg ', '<svg width="256" height="256" ')}</body></html>`;
  fs.writeFileSync(path.join(__dirname, 'tmp-icon.html'), html);
  await win.loadFile(path.join(__dirname, 'tmp-icon.html'));
  await new Promise(r => setTimeout(r, 500));
  const big = await win.webContents.capturePage();
  const pngs = SIZES.map(s => (s === 256 ? big : big.resize({ width: s, height: s, quality: 'best' })).toPNG());
  fs.unlinkSync(path.join(__dirname, 'tmp-icon.html'));
  fs.writeFileSync(path.join(__dirname, '..', 'assets', 'icon.png'), pngs[pngs.length - 1]);
  const head = Buffer.alloc(6);
  head.writeUInt16LE(1, 2); head.writeUInt16LE(pngs.length, 4);
  const dir = Buffer.alloc(16 * pngs.length);
  let offset = 6 + dir.length;
  pngs.forEach((p, i) => {
    const s = SIZES[i];
    dir.writeUInt8(s === 256 ? 0 : s, i * 16); dir.writeUInt8(s === 256 ? 0 : s, i * 16 + 1);
    dir.writeUInt16LE(1, i * 16 + 4); dir.writeUInt16LE(32, i * 16 + 6);
    dir.writeUInt32LE(p.length, i * 16 + 8); dir.writeUInt32LE(offset, i * 16 + 12);
    offset += p.length;
  });
  fs.writeFileSync(path.join(__dirname, '..', 'assets', 'icon.ico'), Buffer.concat([head, dir, ...pngs]));
  app.quit();
});
