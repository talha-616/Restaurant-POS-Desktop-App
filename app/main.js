const path = require("path");
const { app, BrowserWindow, ipcMain, dialog } = require("electron");
const { ThermalPrinter, PrinterTypes, CharacterSet } = require("node-thermal-printer");
const {
  getItems,
  createOrder,
  updateOrderStatus,
  getOrders,
  getSalesSummary,
  getDailySummaryReport,
  backupData
} = require("./db");

const APP_TITLE = "Abyat Halban Cafe POS";
let mainWindow = null;

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1200,
    minHeight: 760,
    title: APP_TITLE,
    backgroundColor: "#f6f6f2",
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      devTools: true
    }
  });

  mainWindow.loadFile(path.join(__dirname, "index.html"));
  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

function formatMoney(value) {
  return Number(value || 0).toFixed(3);
}

const RECEIPT_COLS = {
  name: 16,
  qty: 4,
  unit: 9,
  amount: 9
};

function normalizeReceiptItemName(raw) {
  const safe = String(raw || "")
    .replace(/[\u200E\u200F\u202A-\u202E]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (!safe) {
    return "";
  }

  const withSuffixMatch = safe.match(/^(.*?)(\s*\(.*\))?$/);
  const base = (withSuffixMatch?.[1] || safe).trim();
  const suffix = (withSuffixMatch?.[2] || "").trim();
  const englishBase = base.includes(" / ") ? base.split(" / ")[0].trim() : base;
  const englishSuffix = suffix
    .replace(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  return `${englishBase}${englishSuffix ? ` ${englishSuffix}` : ""}`.trim();
}

function buildReceiptHeaderRow() {
  return `${"Item".padEnd(RECEIPT_COLS.name, " ")} ${"Qty".padStart(RECEIPT_COLS.qty, " ")} ${"Price".padStart(RECEIPT_COLS.unit, " ")} ${"Amt".padStart(RECEIPT_COLS.amount, " ")}`;
}

function splitTextByWidth(text, width) {
  const safe = String(text || "").replace(/\s+/g, " ").trim();
  if (!safe) {
    return [""];
  }

  const words = safe.split(" ");
  const lines = [];
  let current = "";

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length <= width) {
      current = next;
      continue;
    }

    if (current) {
      lines.push(current);
      current = "";
    }

    if (word.length <= width) {
      current = word;
      continue;
    }

    let start = 0;
    while (start < word.length) {
      lines.push(word.slice(start, start + width));
      start += width;
    }
  }

  if (current) {
    lines.push(current);
  }

  return lines;
}

function buildReceiptRow({ name, quantity = "", unitPrice = "", amount = "" }) {
  const nameWidth = RECEIPT_COLS.name;
  const qtyWidth = RECEIPT_COLS.qty;
  const unitWidth = RECEIPT_COLS.unit;
  const amountWidth = RECEIPT_COLS.amount;

  const normalizedName = normalizeReceiptItemName(name);
  const nameLines = splitTextByWidth(normalizedName, nameWidth);
  const rows = [];

  for (let index = 0; index < nameLines.length; index += 1) {
    const first = index === 0;
    const namePart = nameLines[index].padEnd(nameWidth, " ");
    const qtyPart = (first ? String(quantity) : "").padStart(qtyWidth, " ");
    const unitPart = (first ? String(unitPrice) : "").padStart(unitWidth, " ");
    const amtPart = (first ? String(amount) : "").padStart(amountWidth, " ");
    rows.push(`${namePart} ${qtyPart} ${unitPart} ${amtPart}`);
  }

  return rows;
}

function buildReceiptText(order) {
  const lineWidth = 42;
  const divider = "-".repeat(lineWidth);
  const date = new Date(order.datetime);

  const lines = [
    "ABYAT HALBAN CAFE",
    "Restaurant POS Receipt",
    divider,
    `Order ID: #${order.id}`,
    `Date: ${date.toLocaleDateString()} ${date.toLocaleTimeString()}`,
    divider,
    buildReceiptHeaderRow(),
    divider
  ];

  for (const item of order.items) {
    const rows = buildReceiptRow({
      name: item.receiptName || item.name,
      quantity: item.quantity,
      unitPrice: formatMoney(item.price),
      amount: formatMoney(item.quantity * item.price)
    });
    lines.push(...rows);
  }

  lines.push(divider);
  lines.push(`TOTAL OMR: ${formatMoney(order.total).padStart(31, " ")}`);
  lines.push(divider);
  lines.push("Thank you for visiting!");
  lines.push("Powered by Abyat Halban Cafe POS");

  return lines.join("\n");
}

async function printEscPos(order) {
  const printerInterface = process.env.POS_PRINTER_INTERFACE || "printer:POS-58";
  const printer = new ThermalPrinter({
    type: PrinterTypes.EPSON,
    interface: printerInterface,
    options: {
      timeout: 5000
    },
    characterSet: CharacterSet.PC852_LATIN2,
    removeSpecialCharacters: false,
    lineCharacter: "-"
  });

  const isConnected = await printer.isPrinterConnected();
  if (!isConnected) {
    throw new Error(`ESC/POS printer not reachable on interface: ${printerInterface}`);
  }

  printer.clear();
  printer.alignCenter();
  printer.setTextQuadArea();
  printer.println("ABYAT HALBAN CAFE");
  printer.setTextNormal();
  printer.println("Restaurant POS Receipt");
  printer.newLine();

  printer.alignLeft();
  printer.drawLine();
  printer.println(`Order ID: #${order.id}`);
  printer.println(`Date: ${new Date(order.datetime).toLocaleString()}`);
  printer.drawLine();
  printer.println(buildReceiptHeaderRow());
  printer.drawLine();

  for (const item of order.items) {
    const rows = buildReceiptRow({
      name: item.receiptName || item.name,
      quantity: item.quantity,
      unitPrice: formatMoney(item.price),
      amount: formatMoney(item.quantity * item.price)
    });

    for (const row of rows) {
      printer.println(row);
    }
  }

  printer.drawLine();
  printer.bold(true);
  printer.leftRight("TOTAL OMR", formatMoney(order.total));
  printer.bold(false);
  printer.newLine();
  printer.alignCenter();
  printer.println("Thank you for visiting!");
  printer.newLine();
  printer.cut();

  await printer.execute();
}

function escapeHtml(raw) {
  return String(raw)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function printWindowsFallback(order) {
  const receiptText = buildReceiptText(order);
  const html = `
    <html>
      <head>
        <meta charset="UTF-8" />
        <style>
          body { font-family: Consolas, 'Courier New', monospace; margin: 0; padding: 8px; }
          pre { font-size: 12px; line-height: 1.35; white-space: pre; margin: 0; }
        </style>
      </head>
      <body>
        <pre>${escapeHtml(receiptText)}</pre>
      </body>
    </html>
  `;

  const printWindow = new BrowserWindow({
    show: false,
    webPreferences: {
      sandbox: false
    }
  });

  await printWindow.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(html)}`);

  try {
    await new Promise((resolve, reject) => {
      printWindow.webContents.print(
        {
          silent: true,
          printBackground: false,
          deviceName: process.env.POS_PRINTER_NAME || "",
          margins: {
            marginType: "none"
          }
        },
        (ok, errType) => {
          if (ok) {
            resolve();
          } else {
            reject(new Error(errType || "Windows printing failed"));
          }
        }
      );
    });
  } finally {
    if (!printWindow.isDestroyed()) {
      printWindow.close();
    }
  }
}

function buildDailyReportPrintHtml(reportHtml, { dir = "ltr" } = {}) {
  const safeDir = dir === "rtl" ? "rtl" : "ltr";

  // Keep this intentionally self-contained so silent printing works from a data: URL
  // in a hidden BrowserWindow.
  const css = `
    :root {
      --text: #232323;
      --muted: #666057;
      --border: #e3d8cc;
    }

    html, body {
      margin: 0;
      padding: 0;
      font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
      color: var(--text);
      background: #fff;
    }

    .report-preview {
      border: 1px solid #111;
      padding: 10mm;
      background: #fff;
    }

    .report-headline {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      padding-bottom: 10px;
      border-bottom: 2px solid #283f57;
      margin-bottom: 14px;
    }

    .report-headline h4 { margin: 0; font-size: 1.25rem; color: #1f2e3d; }
    .report-headline p { margin: 2px 0 0; color: #5f6b77; }
    .report-headline-meta { text-align: right; }

    .report-kpis-grid {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 10px;
      margin-bottom: 14px;
    }

    .report-kpi-card {
      border: 1px solid #d7deea;
      border-radius: 10px;
      background: #fff;
      padding: 10px;
    }

    .report-kpi-card p { margin: 0; color: #5a6977; font-size: 0.82rem; }
    .report-kpi-card strong { display: block; margin-top: 6px; color: #1f2e3d; font-size: 1.2rem; }

    .report-table-block {
      border: 1px solid #d7deea;
      border-radius: 10px;
      background: #fff;
      padding: 10px;
    }

    .report-table-block h5 { margin: 0 0 8px; color: #1f2e3d; font-size: 0.95rem; }

    .report-table-block table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.88rem;
    }

    .report-table-block th,
    .report-table-block td {
      border-bottom: 1px solid #e3e8f1;
      text-align: left;
      padding: 7px 6px;
    }

    .report-table-block th {
      color: #42566c;
      font-weight: 700;
      background: #f6f9fe;
    }

    .report-two-col {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-top: 10px;
    }

    @page {
      size: A4;
      margin: 8mm;
    }
  `;

  return `
    <html dir="${safeDir}">
      <head>
        <meta charset="UTF-8" />
        <style>${css}</style>
      </head>
      <body>
        <article class="report-preview">${reportHtml}</article>
      </body>
    </html>
  `;
}

async function printDailyReportWindows({ reportHtml, language } = {}) {
  const html = buildDailyReportPrintHtml(String(reportHtml || ""), {
    dir: language === "ar" ? "rtl" : "ltr"
  });

  const printWindow = new BrowserWindow({
    show: false,
    webPreferences: {
      sandbox: false
    }
  });

  await printWindow.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(html)}`);

  try {
    await new Promise((resolve, reject) => {
      printWindow.webContents.print(
        {
          silent: true,
          printBackground: true,
          deviceName: process.env.POS_REPORT_PRINTER_NAME || process.env.POS_PRINTER_NAME || "",
          margins: {
            marginType: "none"
          }
        },
        (ok, errType) => {
          if (ok) {
            resolve();
          } else {
            reject(new Error(errType || "Windows report printing failed"));
          }
        }
      );
    });
  } finally {
    if (!printWindow.isDestroyed()) {
      printWindow.close();
    }
  }
}

function isCancellationError(text) {
  return /cancel|canceled|cancelled|aborted|abort/i.test(String(text || ""));
}

async function printOrder(order) {
  try {
    await printEscPos(order);
    return { ok: true, mode: "escpos", cancelled: false };
  } catch (escError) {
    try {
      await printWindowsFallback(order);
      return { ok: true, mode: "windows", warning: escError.message, cancelled: false };
    } catch (winError) {
      const errorText = `ESC/POS: ${escError.message}. Windows Print: ${winError.message}`;
      return {
        ok: false,
        cancelled: isCancellationError(winError?.message) || isCancellationError(escError?.message),
        error: errorText
      };
    }
  }
}

ipcMain.handle("pos:get-items", async () => getItems());

ipcMain.handle("pos:create-order", async (_event, payload) => {
  if (!payload || !Array.isArray(payload.items) || payload.items.length === 0) {
    throw new Error("Order must include at least one item.");
  }

  const paymentMethod = payload.paymentMethod === "card" ? "card" : "cash";

  const normalizedItems = payload.items.map((item) => ({
    itemId: Number(item.itemId || 0) || null,
    name: String(item.name || "").trim(),
    receiptName: normalizeReceiptItemName(item.receiptName || item.name),
    quantity: Number(item.quantity || 0),
    price: Number(item.price || 0)
  }));

  for (const item of normalizedItems) {
    if (!item.name || item.quantity <= 0 || item.price < 0) {
      throw new Error("Invalid cart item detected.");
    }
  }

  const total = Number(
    normalizedItems.reduce((sum, item) => sum + item.quantity * item.price, 0).toFixed(3)
  );

  const datetime = new Date().toISOString();
  const orderId = createOrder({
    datetime,
    total,
    status: "pending",
    paymentMethod,
    items: normalizedItems
  });

  const orderForPrint = {
    id: orderId,
    datetime,
    total,
    items: normalizedItems
  };

  const printResult = await printOrder(orderForPrint);

  if (printResult.ok) {
    updateOrderStatus(orderId, "completed", "");
  } else {
    const cancellationReason = printResult.cancelled
      ? "User cancelled print/save"
      : String(printResult.error || "Print or save failed");
    updateOrderStatus(orderId, "cancelled", cancellationReason);
  }

  if (!printResult.ok) {
    dialog.showErrorBox("Printing Error", printResult.error);
  }

  return {
    orderId,
    datetime,
    total,
    items: normalizedItems,
    printResult
  };
});

ipcMain.handle("pos:get-orders", async (_event, filters) => getOrders(filters || {}));
ipcMain.handle("pos:get-sales-summary", async (_event, filters) => getSalesSummary(filters || {}));
ipcMain.handle("pos:get-daily-report", async (_event, reportDate) => getDailySummaryReport(reportDate));
ipcMain.handle("pos:print-order", async (_event, order) => printOrder(order));
ipcMain.handle("pos:print-daily-report", async (_event, payload) => {
  const reportHtml = String(payload?.reportHtml || "");
  if (!reportHtml.trim()) {
    throw new Error("Report preview is empty.");
  }

  try {
    await printDailyReportWindows({
      reportHtml,
      language: payload?.language === "ar" ? "ar" : "en"
    });
    return { ok: true };
  } catch (error) {
    const message = String(error?.message || "Report printing failed");
    if (!isCancellationError(message)) {
      dialog.showErrorBox("Report Printing Error", message);
    }
    return { ok: false, cancelled: isCancellationError(message), error: message };
  }
});

ipcMain.handle("pos:backup-data", async () => {
  const { canceled, filePath } = await dialog.showSaveDialog({
    title: "Backup Database",
    defaultPath: "database_backup.db",
    filters: [{ name: "Database Files", extensions: ["db"] }]
  });

  if (canceled || !filePath) {
    return { ok: false, cancelled: true };
  }

  try {
    await backupData(filePath);
    return { ok: true, filePath };
  } catch (error) {
    const message = String(error?.message || "Backup failed");
    dialog.showErrorBox("Backup Error", message);
    return { ok: false, error: message };
  }
});

app.whenReady().then(() => {
  createMainWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
