const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('discPrintNative', {
  print: (image) => ipcRenderer.invoke('print', image),
});
