const { app,BrowserWindow,net, ipcMain, protocol,shell } = require("electron");
const path = require("path");
const os = require("os");
const fs = require("node:fs");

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

ipcMain.handle("open-external", async (_, url) => {
  await shell.openExternal(url);
});

ipcMain.handle("get-about-data",() => {
    try {
      const pkg = JSON.parse(fs.readFileSync(path.join(__dirname,"package.json")));

      return {
          name: pkg.name,
          version: pkg.version,
          description: pkg.description,
          author: pkg.author
        }
    } catch (error) {
      console.log("error:", error);
    }


})

ipcMain.handle("download-image",async(_,data) => {
  try {
    const response = await net.fetch(data.url);
    if (!response.ok) { return {success: false }; }

    const buffer = Buffer.from(await response.arrayBuffer());
    let picturesDir;
    try {
      picturesDir = app.getPath("pictures");
    } catch (error) {
      picturesDir = os.homedir();
    }
    const fileName = data.name;
    const filePath = path.join(picturesDir, fileName);

 
    fs.writeFileSync(filePath,buffer);

    return {
      name: fileName,
      success: true
    }


  } catch(error) {
    console.log("error: ",error);

  }
})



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




