const { app, BrowserWindow, ipcMain, shell } = require('electron');
const fs = require('fs/promises');
const os = require('os');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({ width: 1100, height: 800, minWidth: 420, minHeight: 600, autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, 'preload.js') } });
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://')) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
}

// Prints one A4 sheet at true size through the system print window.
ipcMain.handle('print', async (event, image) => {
  if (typeof image !== 'string' || !/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(image)) {
    return { ok: false, reason: 'bad image' };
  }
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'discprint-'));
  const file = path.join(dir, 'sheet.html');
  const win = new BrowserWindow({ show: false });
  try {
    await fs.writeFile(file, `<!doctype html><style>@page{size:A4;margin:0}html,body{margin:0}img{display:block;width:210mm;height:296.8mm}</style><img src="${image}">`);
    await win.loadFile(file);
    return await new Promise((resolve) => {
      win.webContents.print(
        { silent: false, pageSize: 'A4', margins: { marginType: 'none' }, scaleFactor: 100, printBackground: true },
        (ok, reason) => resolve({ ok, reason }),
      );
    });
  } finally {
    win.destroy();
    await fs.rm(dir, { recursive: true, force: true });
  }
});

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => BrowserWindow.getAllWindows().length === 0 && createWindow());
});
app.on('window-all-closed', () => process.platform !== 'darwin' && app.quit());
