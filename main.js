const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

let mainWindow;
let libraryWindow;

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });
  mainWindow.loadFile('index.html');
}

function createLibraryWindow() {
  libraryWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });
  libraryWindow.loadFile('library.html');

  libraryWindow.on('closed', () => {
    libraryWindow = null;
  });
}

app.on('ready', createMainWindow);

ipcMain.on('open-library', () => {
  if (mainWindow) mainWindow.hide();
  createLibraryWindow();
});

ipcMain.on('back-to-main', () => {
  if (libraryWindow) {
    libraryWindow.close();
    libraryWindow = null;
  }
  if (mainWindow) mainWindow.show();
});
