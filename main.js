const { app, BrowserWindow, ipcMain, Menu, shell } = require('electron');
const path = require('path');
const Store = require('electron-store');

// Initialize store for settings
const store = new Store({
  name: 'echonet-config',
  defaults: {
    windowBounds: { width: 1200, height: 800 },
    theme: 'dark',
    stayOnTop: false,
    sidebarFixed: true
  }
});

let mainWindow;

function createWindow() {
  const { width, height } = store.get('windowBounds');
  
  mainWindow = new BrowserWindow({
    width,
    height,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      webviewTag: true
    },
    icon: path.join(__dirname, 'assets', 'icon.png'),
    backgroundColor: '#2e2c29',
    titleBarStyle: 'hiddenInset',
    frame: false
  });

  // Save window size when resized
  mainWindow.on('resize', () => {
    const { width, height } = mainWindow.getBounds();
    store.set('windowBounds', { width, height });
  });

  // Load the index.html file
  mainWindow.loadFile('index.html');

  // Open DevTools in development
  if (process.env.NODE_ENV === 'development') {
    mainWindow.webContents.openDevTools();
  }

  // Handle window close
  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Create application menu
  createMenu();
}

function createMenu() {
  const template = [
    {
      label: 'File',
      submenu: [
        { role: 'quit' }
      ]
    },
    {
      label: 'Edit',
      submenu: [
        { role: 'undo' },
        { role: 'redo' },
        { type: 'separator' },
        { role: 'cut' },
        { role: 'copy' },
        { role: 'paste' },
        { role: 'delete' },
        { type: 'separator' },
        { role: 'selectAll' }
      ]
    },
    {
      label: 'View',
      submenu: [
        { role: 'reload' },
        { role: 'forceReload' },
        { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' }
      ]
    },
    {
      label: 'Settings',
      submenu: [
        {
          label: 'Theme',
          submenu: [
            {
              label: 'Light',
              type: 'radio',
              checked: store.get('theme') === 'light',
              click: () => {
                store.set('theme', 'light');
                mainWindow.webContents.send('theme-changed', 'light');
              }
            },
            {
              label: 'Dark',
              type: 'radio',
              checked: store.get('theme') === 'dark',
              click: () => {
                store.set('theme', 'dark');
                mainWindow.webContents.send('theme-changed', 'dark');
              }
            }
          ]
        },
        {
          label: 'Stay On Top',
          type: 'checkbox',
          checked: store.get('stayOnTop'),
          click: () => {
            const newValue = !store.get('stayOnTop');
            store.set('stayOnTop', newValue);
            mainWindow.setAlwaysOnTop(newValue);
          }
        }
      ]
    },
    {
      label: 'Help',
      submenu: [
        {
          label: 'About Echonet',
          click: () => {
            shell.openExternal('https://github.com/yourusername/echonet');
          }
        },
        {
          label: 'Report Issue',
          click: () => {
            shell.openExternal('https://github.com/yourusername/echonet/issues');
          }
        }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

// IPC handlers for Echo chatbot
ipcMain.on('echo-message', (event, message) => {
  // Simple echo response for now
  setTimeout(() => {
    event.reply('echo-response', {
      text: `Echo: ${message}`,
      timestamp: new Date().toISOString()
    });
  }, 500);
});

// App lifecycle events
app.on('ready', createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});