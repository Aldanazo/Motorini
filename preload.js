const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  openLibrary: () => ipcRenderer.send('open-library'),
  backToMain: () => ipcRenderer.send('back-to-main')
});
