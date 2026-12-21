// Sandboxed preload: the only bridge the page gets. It exposes the AI agent
// access switch and the local certificate trust status/retry, nothing else.
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("acrylDesktop", {
  setAgentAccess: (enabled) => ipcRenderer.invoke("desktop:set-agent-access", enabled === true),
  getTrustStatus: () => ipcRenderer.invoke("desktop:get-trust-status"),
  retryTrust: () => ipcRenderer.invoke("desktop:retry-trust"),
  onTrustStatus: (callback) => {
    ipcRenderer.on("desktop:trust-status", (_event, status) => {
      if (typeof callback === "function") callback(status);
    });
  },
});
