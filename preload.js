const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  exit: () => ipcRenderer.invoke("exit"),
  downloadImage: (data) => ipcRenderer.invoke("download-image",data),
  openExternal: (url) => ipcRenderer.invoke("open-external",url),
  getAboutData: () => ipcRenderer.invoke("get-about-data"),
});

