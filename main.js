const { app,BrowserWindow,net, ipcMain, protocol } = require("electron");
const path = require("path");

let win;
let store;


async function initStore() {
  const StoreModule = await import("electron-store");
  store = new StoreModule.default();
}

function createWindow() {
  win = new BrowserWindow({
    width: 1200,
    height: 800,
    frame: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, "preload.js"),
    },
  });
  win.webContents.openDevTools();
}

function loadAngularRoute(window, route = "") {
  if (process.env.ELECTRON_DEV) {
    window.loadURL(`http://localhost:4200/#/${route}`);
  } else {
    window.loadFile(path.join(__dirname, 'dist/random-bird/browser/index.html'), {
      hash: route,
    });
  }
}


ipcMain.handle("exit",(_) => {
  app.quit()
});




app.whenReady().then(async() => {
  protocol.handle("local-wallpaper", (request) => {
    const filePath = decodeURIComponent(request.url.slice("local-wallpaper://".length));
    return net.fetch("file://" + filePath);
  });
  createWindow();
  loadAngularRoute(win);
  //await initStore();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});




