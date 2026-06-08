const state = {
  allItems: [],
  categories: [],
  selectedCategory: "All",
  searchQuery: "",
  cart: new Map(),
  showingHistory: false,
  dailyReport: null,
  language: "en",
  isAuthenticated: false,
  appStarted: false
};

const AUTH_USERNAME = "admin";
const AUTH_PASSWORD = "admin";

const translations = {
  en: {
    searchLabel: "Search",
    searchPlaceholder: "Search by name or ID (Ctrl+F)",
    subtitle: "Lightweight Restaurant POS for Oman",
    categories: "Categories",
    menuItems: "Menu Items",
    currentOrder: "Current Order",
    items: "Items",
    qty: "Qty",
    subtotal: "Subtotal",
    total: "Total",
    clearCart: "Clear Cart",
    generateBill: "Generate Bill (F9)",
    cardPayment: "Card Payment",
    paymentMethod: "Payment",
    paymentCash: "Cash",
    paymentCard: "Card",
    orderHistory: "Order History",
    from: "From",
    to: "To",
    apply: "Apply",
    orders: "Total Orders",
    totalSales: "History Sales",
    invoices: "Invoices",
    peakHourLabel: "Peak Hour",
    topItems: "Top Items",
    previousOrders: "Previous Orders",
    dailySales: "Daily Sales (Last 7 Days)",
    dailyReportButton: "Daily Summary Report",
    dailyReportTitle: "Daily Summary Report",
    reportDate: "Report Date",
    refreshReport: "Refresh Report",
    printReport: "Print Report",
    reportEmpty: "No report generated for this date.",
    reportGeneratedAt: "Generated",
    reportOrders: "Orders",
    reportItemsSold: "Items Sold",
    reportGrossSales: "Gross Sales",
    reportAvgOrder: "Average Order",
    reportPeakHour: "Peak Hour",
    reportTopItems: "Top Selling Items",
    reportCategorySales: "Category Sales",
    reportHourlySales: "Hourly Sales",
    reportQty: "Qty",
    reportAmount: "Amount",
    reportNoData: "No data",
    all: "All",
    history: "History (Ctrl+H)",
    backToPos: "Back to POS (Ctrl+H)",
    add: "Add",
    remove: "Remove",
    emptyCart: "No items in cart.",
    emptyItems: "No items match your current filters.",
    emptyOrders: "No orders found for selected date range.",
    emptySales: "No daily sales yet.",
    cartCleared: "Cart cleared.",
    cartEmptyToast: "Cart is empty.",
    orderStatusCompleted: "Completed",
    orderStatusPending: "Pending",
    orderStatusCancelled: "Cancelled",
    cancelledReason: "Reason",
    languageToggle: "AR",
    backupData: "Backup Data",
    backupSuccess: "Data backed up successfully."
  },
  ar: {
    searchLabel: "بحث",
    searchPlaceholder: "ابحث بالاسم أو الرقم (Ctrl+F)",
    subtitle: "نظام نقاط بيع خفيف للمطاعم في عمان",
    categories: "الفئات",
    menuItems: "عناصر المنيو",
    currentOrder: "الطلب الحالي",
    items: "العناصر",
    qty: "الكمية",
    subtotal: "المجموع الفرعي",
    total: "الإجمالي",
    clearCart: "تفريغ السلة",
    generateBill: "إنشاء الفاتورة (F9)",
    cardPayment: "دفع بالبطاقة",
    paymentMethod: "الدفع",
    paymentCash: "نقدا",
    paymentCard: "بطاقة",
    orderHistory: "سجل الطلبات",
    from: "من",
    to: "إلى",
    apply: "تطبيق",
    orders: "إجمالي الطلبات",
    totalSales: "مبيعات السجل",
    invoices: "الفواتير",
    peakHourLabel: "ساعة الذروة",
    topItems: "الأصناف الأكثر طلبا",
    previousOrders: "الطلبات السابقة",
    dailySales: "المبيعات اليومية (آخر 7 أيام)",
    dailyReportButton: "التقرير اليومي",
    dailyReportTitle: "تقرير الملخص اليومي",
    reportDate: "تاريخ التقرير",
    refreshReport: "تحديث التقرير",
    printReport: "طباعة التقرير",
    reportEmpty: "لا توجد بيانات تقرير لهذا التاريخ.",
    reportGeneratedAt: "وقت الإنشاء",
    reportOrders: "عدد الطلبات",
    reportItemsSold: "العناصر المباعة",
    reportGrossSales: "إجمالي المبيعات",
    reportAvgOrder: "متوسط الطلب",
    reportPeakHour: "ساعة الذروة",
    reportTopItems: "الأصناف الأكثر مبيعا",
    reportCategorySales: "المبيعات حسب الفئة",
    reportHourlySales: "المبيعات بالساعة",
    reportQty: "الكمية",
    reportAmount: "القيمة",
    reportNoData: "لا توجد بيانات",
    all: "الكل",
    history: "السجل (Ctrl+H)",
    backToPos: "العودة لنقطة البيع (Ctrl+H)",
    add: "إضافة",
    remove: "حذف",
    emptyCart: "لا توجد عناصر في السلة.",
    emptyItems: "لا توجد عناصر مطابقة للبحث أو الفئة.",
    emptyOrders: "لا توجد طلبات ضمن التاريخ المحدد.",
    emptySales: "لا توجد مبيعات يومية بعد.",
    cartCleared: "تم تفريغ السلة.",
    cartEmptyToast: "السلة فارغة.",
    orderStatusCompleted: "مكتمل",
    orderStatusPending: "معلق",
    orderStatusCancelled: "ملغي",
    cancelledReason: "السبب",
    languageToggle: "EN",
    backupData: "النسخ الاحتياطي للبيانات",
    backupSuccess: "تم النسخ الاحتياطي بنجاح."
  }
};

const nodes = {
  appShell: document.getElementById("appShell"),
  loginView: document.getElementById("loginView"),
  loginForm: document.getElementById("loginForm"),
  usernameInput: document.getElementById("usernameInput"),
  passwordInput: document.getElementById("passwordInput"),
  loginError: document.getElementById("loginError"),
  backupBtn: document.getElementById("backupBtn"),
  categoriesContainer: document.getElementById("categoriesContainer"),
  itemsContainer: document.getElementById("itemsContainer"),
  cartContainer: document.getElementById("cartContainer"),
  subtotalValue: document.getElementById("subtotalValue"),
  totalValue: document.getElementById("totalValue"),
  cartItemsCount: document.getElementById("cartItemsCount"),
  cartQtyCount: document.getElementById("cartQtyCount"),
  languageToggleBtn: document.getElementById("languageToggleBtn"),
  generateBillBtn: document.getElementById("generateBillBtn"),
  cardPaymentCheck: document.getElementById("cardPaymentCheck"),
  clearCartBtn: document.getElementById("clearCartBtn"),
  searchInput: document.getElementById("searchInput"),
  switchViewBtn: document.getElementById("switchViewBtn"),
  posView: document.getElementById("posView"),
  historyView: document.getElementById("historyView"),
  fromDate: document.getElementById("fromDate"),
  toDate: document.getElementById("toDate"),
  applyFilterBtn: document.getElementById("applyFilterBtn"),
  dailyReportBtn: document.getElementById("dailyReportBtn"),
  reportDate: document.getElementById("reportDate"),
  refreshReportBtn: document.getElementById("refreshReportBtn"),
  printReportBtn: document.getElementById("printReportBtn"),
  reportPreview: document.getElementById("reportPreview"),
  orderCountStat: document.getElementById("orderCountStat"),
  invoiceCountStat: document.getElementById("invoiceCountStat"),
  totalSalesStat: document.getElementById("totalSalesStat"),
  topItemsStat: document.getElementById("topItemsStat"),
  peakHourStat: document.getElementById("peakHourStat"),
  ordersList: document.getElementById("ordersList"),
  dailySalesList: document.getElementById("dailySalesList"),
  toast: document.getElementById("toast")
};

function setLoginError(message) {
  if (nodes.loginError) {
    nodes.loginError.textContent = message;
  }
}

function showApp() {
  nodes.loginView.classList.add("app-hidden");
  nodes.appShell.classList.remove("app-hidden");
}

function showLogin() {
  nodes.appShell.classList.add("app-hidden");
  nodes.loginView.classList.remove("app-hidden");
}

function setupLogin() {
  nodes.loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = nodes.usernameInput.value.trim();
    const password = nodes.passwordInput.value.trim();

    if (username !== AUTH_USERNAME || password !== AUTH_PASSWORD) {
      setLoginError("Invalid username or password.");
      return;
    }

    setLoginError("");
    state.isAuthenticated = true;
    showApp();
    await startPosApp();
    nodes.searchInput.focus();
  });

  if (nodes.backupBtn) {
    nodes.backupBtn.addEventListener("click", async () => {
      nodes.backupBtn.disabled = true;
      try {
        const res = await window.posAPI.backupData();
        if (res.ok) {
          toast(t("backupSuccess"));
        } else if (!res.cancelled) {
          toast(res.error || "Backup failed", true);
        }
      } catch (err) {
        toast("Backup failed: " + err.message, true);
      } finally {
        nodes.backupBtn.disabled = false;
      }
    });
  }
}

function money(value) {
  return Number(value || 0).toFixed(3);
}

function formatCurrency(value) {
  return `OMR ${money(value)}`;
}

function toEnglishReceiptName(rawName) {
  const raw = String(rawName || "").replace(/\s+/g, " ").trim();
  if (!raw) {
    return "";
  }

  const match = raw.match(/^(.*?)(\s*\(.*\))?$/);
  const base = (match?.[1] || raw).trim();
  const suffix = (match?.[2] || "").trim();
  const englishBase = base.includes(" / ") ? base.split(" / ")[0].trim() : base;
  const englishSuffix = suffix
    .replace(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  return `${englishBase}${englishSuffix ? ` ${englishSuffix}` : ""}`.trim();
}

function formatOrderStatus(status) {
  if (status === "cancelled") {
    return t("orderStatusCancelled");
  }
  if (status === "pending") {
    return t("orderStatusPending");
  }
  return t("orderStatusCompleted");
}

function formatPaymentMethod(paymentMethod) {
  return paymentMethod === "card" ? t("paymentCard") : t("paymentCash");
}

function t(key) {
  return translations[state.language]?.[key] || translations.en[key] || key;
}

function setText(id, value) {
  const node = document.getElementById(id);
  if (node) {
    node.textContent = value;
  }
}

function updateSwitchViewLabel() {
  nodes.switchViewBtn.textContent = state.showingHistory ? t("backToPos") : t("history");
}

function applyLanguage() {
  setText("subtitleText", t("subtitle"));
  setText("searchLabel", t("searchLabel"));
  nodes.searchInput.placeholder = t("searchPlaceholder");
  setText("categoriesTitle", t("categories"));
  setText("menuItemsTitle", t("menuItems"));
  setText("currentOrderTitle", t("currentOrder"));
  setText("itemsCountLabel", t("items"));
  setText("qtyCountLabel", t("qty"));
  setText("subtotalLabel", t("subtotal"));
  setText("totalLabel", t("total"));
  setText("clearCartBtn", t("clearCart"));
  setText("generateBillBtn", t("generateBill"));
  setText("cardPaymentLabel", t("cardPayment"));
  setText("orderHistoryTitle", t("orderHistory"));
  setText("fromDateLabel", t("from"));
  setText("toDateLabel", t("to"));
  setText("applyFilterBtn", t("apply"));
  setText("dailyReportBtn", t("dailyReportButton"));
  setText("dailyReportTitle", t("dailyReportTitle"));
  setText("reportDateLabel", t("reportDate"));
  setText("refreshReportBtn", t("refreshReport"));
  setText("printReportBtn", t("printReport"));
  setText("ordersStatLabel", t("orders"));
  setText("invoicesStatLabel", t("invoices"));
  setText("historySalesLabel", t("totalSales"));
  setText("topItemsLabel", t("topItems"));
  setText("peakHourLabel", t("peakHourLabel"));
  setText("previousOrdersTitle", t("previousOrders"));
  setText("dailySalesTitle", t("dailySales"));
  nodes.languageToggleBtn.textContent = t("languageToggle");
  updateSwitchViewLabel();

  document.documentElement.lang = state.language === "ar" ? "ar" : "en";
  document.documentElement.dir = state.language === "ar" ? "rtl" : "ltr";
}

function updateCartKpis() {
  if (!nodes.cartItemsCount || !nodes.cartQtyCount) {
    return;
  }

  nodes.cartItemsCount.textContent = String(state.cart.size);

  const quantity = Array.from(state.cart.values()).reduce((sum, item) => sum + item.quantity, 0);
  nodes.cartQtyCount.textContent = String(quantity);
}

function toast(message, isError = false) {
  nodes.toast.textContent = message;
  nodes.toast.classList.add("show");
  nodes.toast.classList.toggle("error", Boolean(isError));

  window.clearTimeout(toast.timer);
  toast.timer = window.setTimeout(() => {
    nodes.toast.classList.remove("show");
  }, 2500);
}

function setTodayFilterDefaults() {
  const today = new Date().toISOString().slice(0, 10);
  nodes.fromDate.value = today;
  nodes.toDate.value = today;
  if (nodes.reportDate) {
    nodes.reportDate.value = today;
  }
}

function getFilteredItems() {
  const query = state.searchQuery.trim().toLowerCase();

  return state.allItems.filter((item) => {
    const byCategory = state.selectedCategory === "All" || item.category === state.selectedCategory;
    const byQuery = (() => {
      if (query.length === 0) {
        return true;
      }

      const name = String(item.name || "").toLowerCase();
      const code = String(item.code || "").toLowerCase();
      const id = String(item.id || "").toLowerCase();

      return name.includes(query) || code.includes(query) || id.includes(query);
    })();

    return byCategory && byQuery;
  });
}

function renderCategories() {
  nodes.categoriesContainer.innerHTML = "";

  for (const category of state.categories) {
    const button = document.createElement("button");
    button.className = "category-btn";
    if (category === state.selectedCategory) {
      button.classList.add("active");
    }
    button.textContent = category === "All" ? t("all") : category;
    button.addEventListener("click", () => {
      state.selectedCategory = category;
      renderCategories();
      renderItems();
    });

    nodes.categoriesContainer.appendChild(button);
  }
}

function addToCart(item, selectedPrice, selectedLabel) {
  const price = Number(selectedPrice);
  const labelSuffix = selectedLabel ? ` (${selectedLabel})` : "";
  const cartKey = `${item.id}:${price.toFixed(3)}`;
  const found = state.cart.get(cartKey);
  if (found) {
    found.quantity += 1;
  } else {
    state.cart.set(cartKey, {
      key: cartKey,
      id: item.id,
      name: `${item.name}${labelSuffix}`,
      price,
      quantity: 1
    });
  }

  renderCart();
}

function renderItems() {
  nodes.itemsContainer.innerHTML = "";
  const items = getFilteredItems();

  if (items.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-note";
    empty.textContent = t("emptyItems");
    nodes.itemsContainer.appendChild(empty);
    return;
  }

  for (const item of items) {
    const card = document.createElement("article");
    card.className = "item-card";

    const number = document.createElement("span");
    number.className = "item-number";
    number.textContent = item.code ? `#${item.code}` : "#";

    const title = document.createElement("h3");
    title.className = "item-title";
    title.textContent = item.name;

    const meta = document.createElement("div");
    meta.className = "item-meta";

    const cat = document.createElement("span");
    cat.textContent = item.category;

    const price = document.createElement("span");
    price.className = "item-price";
    const rawOptions = Array.isArray(item.priceOptions) && item.priceOptions.length > 0
      ? item.priceOptions
      : [{ en: "", ar: "", price: Number(item.price) }];

    const normalizedOptions = rawOptions.map((option) => ({
      en: String(option.en || "").trim(),
      ar: String(option.ar || "").trim(),
      price: Number(option.price)
    }));

    const priceLine = normalizedOptions.map((option) => money(option.price)).join(" / ");
    price.textContent = `OMR ${priceLine}`;

    meta.append(cat, price);

    const controls = document.createElement("div");
    controls.className = "item-controls";

    let optionSelector = null;
    if (normalizedOptions.length > 1) {
      optionSelector = document.createElement("select");
      optionSelector.className = "item-option-select";

      normalizedOptions.forEach((option, index) => {
        const optionNode = document.createElement("option");
        const labelPart = state.language === "ar" ? option.ar : option.en;
        const fallbackLabel = state.language === "ar" ? `الخيار ${index + 1}` : `Option ${index + 1}`;
        const visibleLabel = labelPart || fallbackLabel;
        optionNode.value = String(option.price);
        optionNode.textContent = `${visibleLabel} - ${formatCurrency(option.price)}`;
        optionSelector.appendChild(optionNode);
      });

      controls.appendChild(optionSelector);
    }

    const addBtn = document.createElement("button");
    addBtn.className = "btn btn-primary";
    addBtn.textContent = t("add");
    addBtn.addEventListener("click", () => {
      let selected = normalizedOptions[0];
      if (optionSelector) {
        const pickedPrice = Number(optionSelector.value);
        selected = normalizedOptions.find((option) => option.price === pickedPrice) || normalizedOptions[0];
      }

      const selectedIndex = normalizedOptions.findIndex((option) => option === selected);
      const selectedLabel = selected.en || `Option ${selectedIndex + 1}`;

      addToCart(item, selected.price, selectedLabel);
    });

    controls.appendChild(addBtn);
    card.append(number, title, meta, controls);
    nodes.itemsContainer.appendChild(card);
  }
}

function updateTotals() {
  const subtotal = Array.from(state.cart.values()).reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  nodes.subtotalValue.textContent = formatCurrency(subtotal);
  nodes.totalValue.textContent = formatCurrency(subtotal);
  updateCartKpis();
}

function changeQuantity(cartKey, delta) {
  const item = state.cart.get(cartKey);
  if (!item) {
    return;
  }

  item.quantity += delta;
  if (item.quantity <= 0) {
    state.cart.delete(cartKey);
  }

  renderCart();
}

function removeFromCart(cartKey) {
  state.cart.delete(cartKey);
  renderCart();
}

function renderCart() {
  nodes.cartContainer.innerHTML = "";

  if (state.cart.size === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-note";
    empty.textContent = t("emptyCart");
    nodes.cartContainer.appendChild(empty);
    updateTotals();
    return;
  }

  for (const item of state.cart.values()) {
    const row = document.createElement("div");
    row.className = "cart-item";

    const top = document.createElement("div");
    top.className = "cart-item-row";

    const name = document.createElement("strong");
    name.textContent = item.name;

    const amount = document.createElement("span");
    amount.textContent = formatCurrency(item.price * item.quantity);

    top.append(name, amount);

    const controls = document.createElement("div");
    controls.className = "cart-item-row";

    const qtyControls = document.createElement("div");
    qtyControls.className = "qty-controls";

    const minus = document.createElement("button");
    minus.className = "qty-btn";
    minus.textContent = "-";
    minus.addEventListener("click", () => changeQuantity(item.key, -1));

    const qty = document.createElement("span");
    qty.className = "qty-value";
    qty.textContent = String(item.quantity);

    const plus = document.createElement("button");
    plus.className = "qty-btn";
    plus.textContent = "+";
    plus.addEventListener("click", () => changeQuantity(item.key, 1));

    qtyControls.append(minus, qty, plus);

    const remove = document.createElement("button");
    remove.className = "btn btn-danger";
    remove.textContent = t("remove");
    remove.addEventListener("click", () => removeFromCart(item.key));

    controls.append(qtyControls, remove);

    row.append(top, controls);
    nodes.cartContainer.appendChild(row);
  }

  updateTotals();
}

function getCartPayload() {
  return Array.from(state.cart.values()).map((item) => ({
    itemId: item.id,
    name: item.name,
    receiptName: toEnglishReceiptName(item.name),
    quantity: item.quantity,
    price: item.price
  }));
}

async function generateBill() {
  if (state.cart.size === 0) {
    toast(t("cartEmptyToast"), true);
    return;
  }

  nodes.generateBillBtn.disabled = true;

  try {
    const result = await window.posAPI.createOrder({
      paymentMethod: nodes.cardPaymentCheck.checked ? "card" : "cash",
      items: getCartPayload()
    });

    if (result.printResult?.ok) {
      const mode = result.printResult.mode === "escpos" ? "ESC/POS" : "Windows";
      toast(`Bill #${result.orderId} generated and printed via ${mode}.`);
    } else {
      const suffix = result.printResult?.cancelled
        ? "Cancelled and tagged as cancelled."
        : "Failed and tagged as cancelled.";
      toast(`Bill #${result.orderId} ${suffix}`, true);
    }

    state.cart.clear();
    if (nodes.cardPaymentCheck) {
      nodes.cardPaymentCheck.checked = false;
    }
    renderCart();

    if (state.showingHistory) {
      await loadHistory();
      await loadDailyReport();
    }
  } catch (error) {
    toast(`Failed to generate bill: ${error.message}`, true);
  } finally {
    nodes.generateBillBtn.disabled = false;
  }
}

function toggleView() {
  state.showingHistory = !state.showingHistory;

  nodes.posView.classList.toggle("active", !state.showingHistory);
  nodes.historyView.classList.toggle("active", state.showingHistory);
  updateSwitchViewLabel();

  if (state.showingHistory) {
    loadHistory();
    loadDailyReport();
  }
}

function renderOrders(orders) {
  nodes.ordersList.innerHTML = "";

  if (orders.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-note";
    empty.textContent = t("emptyOrders");
    nodes.ordersList.appendChild(empty);
    return;
  }

  for (const order of orders) {
    const card = document.createElement("article");
    card.className = "order-card";

    const dt = new Date(order.datetime);

    const title = document.createElement("h4");
    title.textContent = `#${order.id} - ${formatCurrency(order.total)}`;

    const statusBadge = document.createElement("span");
    const orderStatus = String(order.status || "completed");
    statusBadge.className = `order-status-badge status-${orderStatus}`;
    statusBadge.textContent = formatOrderStatus(orderStatus);

    const meta = document.createElement("p");
    meta.textContent = `${dt.toLocaleDateString()} ${dt.toLocaleTimeString()} | ${t("paymentMethod")}: ${formatPaymentMethod(String(order.payment_method || "cash"))}`;

    const itemsLine = document.createElement("div");
    itemsLine.className = "order-items-mini";
    itemsLine.textContent = order.items
      .map((item) => `${item.item_name} x${item.quantity}`)
      .join(" | ");

    card.append(title, statusBadge, meta, itemsLine);

    if (orderStatus === "cancelled" && order.cancellation_reason) {
      const reason = document.createElement("p");
      reason.className = "order-cancel-reason";
      reason.textContent = `${t("cancelledReason")}: ${order.cancellation_reason}`;
      card.appendChild(reason);
    }
    nodes.ordersList.appendChild(card);
  }
}

function renderSummary(summary) {
  nodes.orderCountStat.textContent = String(summary.orderCount || 0);
  nodes.invoiceCountStat.textContent = String(summary.orderCount || 0);
  nodes.totalSalesStat.textContent = formatCurrency(summary.totalSales || 0);

  if (summary.topItems?.length) {
    nodes.topItemsStat.textContent = summary.topItems
      .slice(0, 3)
      .map((item) => `${item.name} (${item.qty})`)
      .join(", ");
  } else {
    nodes.topItemsStat.textContent = "-";
  }

  nodes.dailySalesList.innerHTML = "";
  if (!summary.dailySales || summary.dailySales.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-note";
    empty.textContent = t("emptySales");
    nodes.dailySalesList.appendChild(empty);
    return;
  }

  for (const entry of summary.dailySales) {
    const card = document.createElement("div");
    card.className = "daily-sale-card";

    const p = document.createElement("p");
    p.textContent = `${entry.day}: ${formatCurrency(entry.total)}`;

    card.appendChild(p);
    nodes.dailySalesList.appendChild(card);
  }
}

function escapeHtml(raw) {
  return String(raw)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatReportDate(value) {
  if (!value) {
    return "-";
  }

  const dt = new Date(`${value}T00:00:00`);
  if (Number.isNaN(dt.getTime())) {
    return value;
  }

  return dt.toLocaleDateString(state.language === "ar" ? "ar-OM" : "en-GB", {
    weekday: "long",
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

function renderTableRows(rows, columnCount, rowBuilder, emptyText) {
  if (!Array.isArray(rows) || rows.length === 0) {
    return `<tr><td colspan="${columnCount}" class="report-empty-cell">${escapeHtml(emptyText)}</td></tr>`;
  }
  return rows.map((row, index) => rowBuilder(row, index)).join("");
}

function renderDailyReport(report) {
  if (!report || !nodes.reportPreview) {
    nodes.reportPreview.innerHTML = `<div class="report-empty">${escapeHtml(t("reportEmpty"))}</div>`;
    if (nodes.peakHourStat) {
      nodes.peakHourStat.textContent = "-";
    }
    return;
  }

  const generated = new Date(report.generatedAt || Date.now()).toLocaleString(
    state.language === "ar" ? "ar-OM" : "en-GB"
  );

  const peakHourText = report.peakHour
    ? `${report.peakHour.hour} (${report.peakHour.orders} / ${formatCurrency(report.peakHour.sales)})`
    : t("reportNoData");

  if (nodes.peakHourStat) {
    nodes.peakHourStat.textContent = peakHourText;
  }

  const topItemsRows = renderTableRows(
    report.topItems,
    4,
    (entry, index) => `
      <tr>
        <td>${index + 1}</td>
        <td>${escapeHtml(entry.name)}</td>
        <td>${Number(entry.qty || 0)}</td>
        <td>${formatCurrency(entry.amount || 0)}</td>
      </tr>
    `,
    t("reportNoData")
  );

  const categoryRows = renderTableRows(
    report.categorySales,
    3,
    (entry) => `
      <tr>
        <td>${escapeHtml(entry.category)}</td>
        <td>${Number(entry.qty || 0)}</td>
        <td>${formatCurrency(entry.amount || 0)}</td>
      </tr>
    `,
    t("reportNoData")
  );

  const hourlyRows = renderTableRows(
    report.hourly,
    3,
    (entry) => `
      <tr>
        <td>${escapeHtml(entry.hour)}</td>
        <td>${Number(entry.orders || 0)}</td>
        <td>${formatCurrency(entry.amount || 0)}</td>
      </tr>
    `,
    t("reportNoData")
  );

  nodes.reportPreview.innerHTML = `
    <header class="report-headline">
      <div>
        <h4>Abyat Halban Cafe</h4>
        <p>${escapeHtml(t("dailyReportTitle"))}</p>
      </div>
      <div class="report-headline-meta">
        <p><strong>${escapeHtml(formatReportDate(report.reportDate))}</strong></p>
        <p>${escapeHtml(t("reportGeneratedAt"))}: ${escapeHtml(generated)}</p>
      </div>
    </header>

    <section class="report-kpis-grid">
      <article class="report-kpi-card">
        <p>${escapeHtml(t("reportOrders"))}</p>
        <strong>${Number(report.orderCount || 0)}</strong>
      </article>
      <article class="report-kpi-card">
        <p>${escapeHtml(t("reportItemsSold"))}</p>
        <strong>${Number(report.itemsSold || 0)}</strong>
      </article>
      <article class="report-kpi-card">
        <p>${escapeHtml(t("reportGrossSales"))}</p>
        <strong>${escapeHtml(formatCurrency(report.grossSales || 0))}</strong>
      </article>
      <article class="report-kpi-card">
        <p>${escapeHtml(t("reportAvgOrder"))}</p>
        <strong>${escapeHtml(formatCurrency(report.averageOrderValue || 0))}</strong>
      </article>
      <article class="report-kpi-card report-kpi-wide">
        <p>${escapeHtml(t("reportPeakHour"))}</p>
        <strong>${escapeHtml(peakHourText)}</strong>
      </article>
    </section>

    <section class="report-table-block">
      <h5>${escapeHtml(t("reportTopItems"))}</h5>
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>${escapeHtml(t("menuItems"))}</th>
            <th>${escapeHtml(t("reportQty"))}</th>
            <th>${escapeHtml(t("reportAmount"))}</th>
          </tr>
        </thead>
        <tbody>${topItemsRows}</tbody>
      </table>
    </section>

    <div class="report-two-col">
      <section class="report-table-block">
        <h5>${escapeHtml(t("reportCategorySales"))}</h5>
        <table>
          <thead>
            <tr>
              <th>${escapeHtml(t("categories"))}</th>
              <th>${escapeHtml(t("reportQty"))}</th>
              <th>${escapeHtml(t("reportAmount"))}</th>
            </tr>
          </thead>
          <tbody>${categoryRows}</tbody>
        </table>
      </section>

      <section class="report-table-block">
        <h5>${escapeHtml(t("reportHourlySales"))}</h5>
        <table>
          <thead>
            <tr>
              <th>Hour</th>
              <th>${escapeHtml(t("reportOrders"))}</th>
              <th>${escapeHtml(t("reportAmount"))}</th>
            </tr>
          </thead>
          <tbody>${hourlyRows}</tbody>
        </table>
      </section>
    </div>
  `;
}

async function loadDailyReport() {
  try {
    const selectedDate = nodes.reportDate.value || new Date().toISOString().slice(0, 10);
    const report = await window.posAPI.getDailyReport(selectedDate);
    state.dailyReport = report;
    renderDailyReport(report);
  } catch (error) {
    toast(`Failed to load daily report: ${error.message}`, true);
  }
}

function printDailyReport() {
  if (!state.dailyReport) {
    toast(t("reportEmpty"), true);
    return;
  }

  const reportHtml = nodes.reportPreview?.innerHTML || "";
  if (!reportHtml.trim()) {
    toast(t("reportEmpty"), true);
    return;
  }

  nodes.printReportBtn.disabled = true;

  window.posAPI
    .printDailyReport({
      reportHtml,
      language: state.language
    })
    .then((result) => {
      if (result?.ok) {
        toast(t("reportPrintedToast") || "Report sent to printer.");
        return;
      }

      if (result?.cancelled) {
        toast("Report printing cancelled.", true);
        return;
      }

      toast(`Report printing failed: ${result?.error || "Unknown error"}`, true);
    })
    .catch((error) => {
      toast(`Report printing failed: ${error.message}`, true);
    })
    .finally(() => {
      nodes.printReportBtn.disabled = false;
    });
}

async function loadHistory() {
  try {
    const filters = {
      fromDate: nodes.fromDate.value || undefined,
      toDate: nodes.toDate.value || undefined
    };

    const [orders, summary] = await Promise.all([
      window.posAPI.getOrders(filters),
      window.posAPI.getSalesSummary(filters)
    ]);

    renderOrders(orders);
    renderSummary(summary);
  } catch (error) {
    toast(`Failed to load history: ${error.message}`, true);
  }
}

async function startPosApp() {
  if (state.appStarted) {
    return;
  }

  state.appStarted = true;

  try {
    setTodayFilterDefaults();

    state.allItems = await window.posAPI.getItems();
    const uniqueCategories = Array.from(new Set(state.allItems.map((item) => item.category)));
    state.categories = ["All", ...uniqueCategories];

    renderCategories();
    renderItems();
    renderCart();

    nodes.searchInput.addEventListener("input", (event) => {
      state.searchQuery = event.target.value;
      renderItems();
    });

    nodes.clearCartBtn.addEventListener("click", () => {
      state.cart.clear();
      renderCart();
      toast(t("cartCleared"));
    });

    nodes.generateBillBtn.addEventListener("click", generateBill);
    nodes.switchViewBtn.addEventListener("click", toggleView);
    nodes.applyFilterBtn.addEventListener("click", loadHistory);
    nodes.dailyReportBtn.addEventListener("click", () => {
      if (!state.showingHistory) {
        toggleView();
        return;
      }
      loadDailyReport();
    });
    nodes.refreshReportBtn.addEventListener("click", loadDailyReport);
    nodes.reportDate.addEventListener("change", loadDailyReport);
    nodes.printReportBtn.addEventListener("click", printDailyReport);
    nodes.languageToggleBtn.addEventListener("click", () => {
      state.language = state.language === "en" ? "ar" : "en";
      applyLanguage();
      renderCategories();
      renderItems();
      renderCart();
      if (state.showingHistory) {
        loadHistory();
        renderDailyReport(state.dailyReport);
      }
    });

    applyLanguage();

    window.addEventListener("keydown", (event) => {
      if (event.key === "F9") {
        event.preventDefault();
        generateBill();
      }

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "r") {
        event.preventDefault();
        if (!state.showingHistory) {
          toggleView();
          return;
        }
        loadDailyReport();
      }

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "h") {
        event.preventDefault();
        toggleView();
      }

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "f") {
        event.preventDefault();
        nodes.searchInput.focus();
        nodes.searchInput.select();
      }
    });
  } catch (error) {
    toast(`Startup error: ${error.message}`, true);
  }
}

async function init() {
  setupLogin();
  showLogin();
  nodes.usernameInput.focus();
}

init();
