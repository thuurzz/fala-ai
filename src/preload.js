const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  copyToClipboard: (text) => ipcRenderer.invoke("copy-to-clipboard", text),
  openExternal: (url) => ipcRenderer.invoke("open-external", url),
  setApiKey: (key) => ipcRenderer.invoke("set-api-key", key),
  getApiKey: () => ipcRenderer.invoke("get-api-key"),
  deleteApiKey: () => ipcRenderer.invoke("delete-api-key"),
  transcribeAudio: (arrayBuffer) =>
    ipcRenderer.invoke("transcribe-audio", arrayBuffer),
});
