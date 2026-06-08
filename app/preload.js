const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("posAPI", {
  getItems: () => ipcRenderer.invoke("pos:get-items"),
  createOrder: (payload) => ipcRenderer.invoke("pos:create-order", payload),
  getOrders: (filters) => ipcRenderer.invoke("pos:get-orders", filters),
  getSalesSummary: (filters) => ipcRenderer.invoke("pos:get-sales-summary", filters),
  getDailyReport: (reportDate) => ipcRenderer.invoke("pos:get-daily-report", reportDate),
  printOrder: (order) => ipcRenderer.invoke("pos:print-order", order),
  printDailyReport: (payload) => ipcRenderer.invoke("pos:print-daily-report", payload),
  backupData: () => ipcRenderer.invoke("pos:backup-data")
});
