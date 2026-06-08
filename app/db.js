const fs = require("fs");
const path = require("path");
const { app } = require("electron");
const { MENU_VERSION, buildSeedItems, sortItems } = require("./menu-data");

const userDataPath = app ? app.getPath("userData") : __dirname;
const dbPath = path.join(userDataPath, "database.db");

// If running in production for the first time, copy the bundled database so data is preserved
const devDbPath = path.join(__dirname, "database.db");
if (fs.existsSync(devDbPath) && !fs.existsSync(dbPath) && devDbPath !== dbPath) {
  try {
    fs.copyFileSync(devDbPath, dbPath);
  } catch (err) {
    console.error("Could not copy initial database:", err);
  }
}

const seedItems = buildSeedItems();

let betterSqlite;
try {
  betterSqlite = require("better-sqlite3");
} catch (_error) {
  betterSqlite = null;
}

let sqliteReady = Boolean(betterSqlite);
if (sqliteReady) {
  try {
    const probe = new betterSqlite(dbPath);
    probe.pragma("user_version");
    probe.close();
  } catch (_error) {
    sqliteReady = false;
  }
}

if (sqliteReady) {
  const db = new betterSqlite(dbPath);

  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");

  db.exec(`
  CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT NOT NULL DEFAULT '',
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price_options TEXT NOT NULL DEFAULT '[]',
    price REAL NOT NULL CHECK (price >= 0)
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    datetime TEXT NOT NULL,
    total REAL NOT NULL CHECK (total >= 0),
    status TEXT NOT NULL DEFAULT 'completed',
    cancellation_reason TEXT NOT NULL DEFAULT '',
    payment_method TEXT NOT NULL DEFAULT 'cash'
  );

  CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    item_id INTEGER,
    item_name TEXT NOT NULL,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    price REAL NOT NULL CHECK (price >= 0),
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (item_id) REFERENCES items(id) ON DELETE SET NULL
  );

  CREATE TABLE IF NOT EXISTS app_meta (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_items_category ON items(category);
  CREATE INDEX IF NOT EXISTS idx_orders_datetime ON orders(datetime);
  CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
  `);

  try {
    db.exec("ALTER TABLE items ADD COLUMN code TEXT NOT NULL DEFAULT ''");
  } catch (_error) {
    // Column already exists in upgraded databases.
  }

  try {
    db.exec("ALTER TABLE items ADD COLUMN price_options TEXT NOT NULL DEFAULT '[]'");
  } catch (_error) {
    // Column already exists in upgraded databases.
  }

  try {
    db.exec("ALTER TABLE order_items ADD COLUMN item_id INTEGER");
  } catch (_error) {
    // Column already exists in upgraded databases.
  }

  try {
    db.exec("ALTER TABLE orders ADD COLUMN status TEXT NOT NULL DEFAULT 'completed'");
  } catch (_error) {
    // Column already exists in upgraded databases.
  }

  try {
    db.exec("ALTER TABLE orders ADD COLUMN cancellation_reason TEXT NOT NULL DEFAULT ''");
  } catch (_error) {
    // Column already exists in upgraded databases.
  }

  try {
    db.exec("ALTER TABLE orders ADD COLUMN payment_method TEXT NOT NULL DEFAULT 'cash'");
  } catch (_error) {
    // Column already exists in upgraded databases.
  }

  db.prepare("UPDATE orders SET status = 'completed' WHERE status IS NULL OR trim(status) = ''").run();
  db.prepare("UPDATE orders SET cancellation_reason = '' WHERE cancellation_reason IS NULL").run();
  db.prepare("UPDATE orders SET payment_method = 'cash' WHERE payment_method IS NULL OR trim(payment_method) = ''").run();

  // Clear test orders once for production delivery
  const isCleared = db.prepare("SELECT value FROM app_meta WHERE key = 'orders_cleared_production'").get()?.value;
  if (!isCleared) {
    db.prepare("DELETE FROM order_items").run();
    db.prepare("DELETE FROM orders").run();
    try { db.prepare("DELETE FROM sqlite_sequence WHERE name='orders' OR name='order_items'").run(); } catch(e) {}
    db.prepare("INSERT INTO app_meta (key, value) VALUES ('orders_cleared_production', 'true')").run();
  }

  const currentMenuVersion = db
    .prepare("SELECT value FROM app_meta WHERE key = 'menu_version'")
    .get()?.value;

  if (currentMenuVersion !== MENU_VERSION) {
    const findByCode = db.prepare("SELECT id FROM items WHERE code = ? LIMIT 1");
    const findByNameCategory = db.prepare(
      "SELECT id FROM items WHERE name = ? AND category = ? LIMIT 1"
    );
    const insertItem = db.prepare(
      "INSERT INTO items (code, name, category, price_options, price) VALUES (?, ?, ?, ?, ?)"
    );
    const updateItem = db.prepare(
      "UPDATE items SET code = ?, name = ?, category = ?, price_options = ?, price = ? WHERE id = ?"
    );
    const setMenuVersion = db.prepare(
      "INSERT INTO app_meta (key, value) VALUES ('menu_version', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
    );

    const upsertMenuOnly = db.transaction(() => {
      for (const row of seedItems) {
        const safeCode = String(row.code || "").trim();
        const existing = safeCode
          ? findByCode.get(safeCode)
          : findByNameCategory.get(row.name, row.category);

        if (existing?.id) {
          updateItem.run(
            row.code,
            row.name,
            row.category,
            JSON.stringify(row.priceOptions || []),
            row.price,
            existing.id
          );
        } else {
          insertItem.run(
            row.code,
            row.name,
            row.category,
            JSON.stringify(row.priceOptions || []),
            row.price
          );
        }
      }

      setMenuVersion.run(MENU_VERSION);
    });

    upsertMenuOnly();
  }

  function getItems() {
    const rows = db
      .prepare("SELECT id, code, name, category, price, price_options FROM items")
      .all();
    return sortItems(rows).map((item) => ({
      id: Number(item.id),
      code: String(item.code || ""),
      name: item.name,
      category: item.category,
      priceOptions: (() => {
        try {
          const parsed = JSON.parse(item.price_options || "[]");
          return Array.isArray(parsed) && parsed.length > 0
            ? parsed
            : [{ en: "", ar: "", price: Number(item.price) }];
        } catch (_error) {
          return [{ en: "", ar: "", price: Number(item.price) }];
        }
      })(),
      price: Number(item.price)
    }));
  }

  function createOrder(order) {
    const insertOrder = db.prepare(
      "INSERT INTO orders (datetime, total, status, cancellation_reason, payment_method) VALUES (?, ?, ?, ?, ?)"
    );
    const insertOrderItem = db.prepare(
      "INSERT INTO order_items (order_id, item_id, item_name, quantity, price) VALUES (?, ?, ?, ?, ?)"
    );

    const createTx = db.transaction((payload) => {
      const orderResult = insertOrder.run(
        payload.datetime,
        payload.total,
        payload.status || "pending",
        payload.cancellationReason || "",
        payload.paymentMethod === "card" ? "card" : "cash"
      );
      const orderId = orderResult.lastInsertRowid;

      for (const item of payload.items) {
        insertOrderItem.run(orderId, item.itemId || null, item.name, item.quantity, item.price);
      }

      return Number(orderId);
    });

    return createTx(order);
  }

  function updateOrderStatus(orderId, status, cancellationReason = "") {
    const safeStatus = ["pending", "completed", "cancelled"].includes(status)
      ? status
      : "cancelled";

    db.prepare(
      "UPDATE orders SET status = ?, cancellation_reason = ? WHERE id = ?"
    ).run(safeStatus, String(cancellationReason || ""), Number(orderId));
  }

  function getOrders(filters = {}) {
    let sql = "SELECT id, datetime, total, status, cancellation_reason, payment_method FROM orders";
    const params = [];
    const clauses = [];

    if (filters.fromDate) {
      clauses.push("date(datetime) >= date(?)");
      params.push(filters.fromDate);
    }

    if (filters.toDate) {
      clauses.push("date(datetime) <= date(?)");
      params.push(filters.toDate);
    }

    if (clauses.length > 0) {
      sql += ` WHERE ${clauses.join(" AND ")}`;
    }

    sql += " ORDER BY datetime DESC, id DESC";

    const orders = db.prepare(sql).all(...params);
    const itemsStmt = db.prepare(
      "SELECT item_id, item_name, quantity, price FROM order_items WHERE order_id = ? ORDER BY id"
    );

    return orders.map((order) => ({
      ...order,
      items: itemsStmt.all(order.id)
    }));
  }

  function getSalesSummary(filters = {}) {
    let where = "";
    const params = [];
    const clauses = ["status = 'completed'"];

    if (filters.fromDate) {
      clauses.push("date(datetime) >= date(?)");
      params.push(filters.fromDate);
    }

    if (filters.toDate) {
      clauses.push("date(datetime) <= date(?)");
      params.push(filters.toDate);
    }

    if (clauses.length > 0) {
      where = `WHERE ${clauses.join(" AND ")}`;
    }

    const totals = db
      .prepare(`SELECT COUNT(*) AS orderCount, COALESCE(SUM(total), 0) AS totalSales FROM orders ${where}`)
      .get(...params);

    const topItems = db
      .prepare(
        `
        SELECT oi.item_name AS name, SUM(oi.quantity) AS qty
        FROM order_items oi
        INNER JOIN orders o ON o.id = oi.order_id
        ${where.replace(/datetime/g, "o.datetime")}
        GROUP BY oi.item_name
        ORDER BY qty DESC, oi.item_name ASC
        LIMIT 5
        `
      )
      .all(...params);

    const dailySales = db
      .prepare(
        `
        SELECT date(datetime) AS day, ROUND(SUM(total), 3) AS total
        FROM orders
        WHERE status = 'completed'
        GROUP BY date(datetime)
        ORDER BY day DESC
        LIMIT 7
        `
      )
      .all();

    return {
      orderCount: totals.orderCount,
      totalSales: Number(totals.totalSales || 0),
      topItems,
      dailySales: dailySales.reverse()
    };
  }

  function getDailySummaryReport(reportDate) {
    const day = String(reportDate || "").slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) {
      throw new Error("Invalid report date. Expected YYYY-MM-DD.");
    }

    const header = db
      .prepare(
        `
        SELECT
          COUNT(*) AS orderCount,
          COALESCE(SUM(total), 0) AS grossSales,
          COALESCE(AVG(total), 0) AS averageOrderValue
        FROM orders
        WHERE date(datetime) = date(?) AND status = 'completed'
        `
      )
      .get(day);

    const itemsSummary = db
      .prepare(
        `
        SELECT
          COALESCE(SUM(oi.quantity), 0) AS itemsSold,
          COUNT(oi.id) AS lineCount
        FROM order_items oi
        INNER JOIN orders o ON o.id = oi.order_id
        WHERE date(o.datetime) = date(?) AND o.status = 'completed'
        `
      )
      .get(day);

    const peakHour = db
      .prepare(
        `
        SELECT
          strftime('%H', datetime) AS hour,
          COUNT(*) AS orders,
          COALESCE(SUM(total), 0) AS sales
        FROM orders
        WHERE date(datetime) = date(?) AND status = 'completed'
        GROUP BY hour
        ORDER BY sales DESC, orders DESC, hour ASC
        LIMIT 1
        `
      )
      .get(day);

    const topItems = db
      .prepare(
        `
        SELECT
          oi.item_name AS name,
          SUM(oi.quantity) AS qty,
          ROUND(SUM(oi.quantity * oi.price), 3) AS amount
        FROM order_items oi
        INNER JOIN orders o ON o.id = oi.order_id
        WHERE date(o.datetime) = date(?) AND o.status = 'completed'
        GROUP BY oi.item_name
        ORDER BY qty DESC, amount DESC, oi.item_name ASC
        LIMIT 10
        `
      )
      .all(day)
      .map((row) => ({
        name: row.name,
        qty: Number(row.qty || 0),
        amount: Number(row.amount || 0)
      }));

    const categorySales = db
      .prepare(
        `
        SELECT
          COALESCE(i.category, 'Unmapped') AS category,
          SUM(oi.quantity) AS qty,
          ROUND(SUM(oi.quantity * oi.price), 3) AS amount
        FROM order_items oi
        INNER JOIN orders o ON o.id = oi.order_id
        LEFT JOIN items i ON i.id = oi.item_id
        WHERE date(o.datetime) = date(?) AND o.status = 'completed'
        GROUP BY COALESCE(i.category, 'Unmapped')
        ORDER BY amount DESC, category ASC
        `
      )
      .all(day)
      .map((row) => ({
        category: row.category,
        qty: Number(row.qty || 0),
        amount: Number(row.amount || 0)
      }));

    const hourly = db
      .prepare(
        `
        SELECT
          strftime('%H:00', datetime) AS hour,
          COUNT(*) AS orders,
          ROUND(SUM(total), 3) AS amount
        FROM orders
        WHERE date(datetime) = date(?) AND status = 'completed'
        GROUP BY strftime('%H', datetime)
        ORDER BY strftime('%H', datetime) ASC
        `
      )
      .all(day)
      .map((row) => ({
        hour: row.hour,
        orders: Number(row.orders || 0),
        amount: Number(row.amount || 0)
      }));

    return {
      reportDate: day,
      generatedAt: new Date().toISOString(),
      orderCount: Number(header.orderCount || 0),
      itemsSold: Number(itemsSummary.itemsSold || 0),
      lineCount: Number(itemsSummary.lineCount || 0),
      grossSales: Number(header.grossSales || 0),
      averageOrderValue: Number(header.averageOrderValue || 0),
      peakHour: peakHour
        ? {
            hour: `${peakHour.hour}:00`,
            orders: Number(peakHour.orders || 0),
            sales: Number(peakHour.sales || 0)
          }
        : null,
      topItems,
      categorySales,
      hourly
    };
  }

  async function backupData(destPath) {
    return db.backup(destPath);
  }

  module.exports = {
    dbPath,
    engine: "better-sqlite3",
    getItems,
    createOrder,
    updateOrderStatus,
    getOrders,
    getSalesSummary,
    getDailySummaryReport,
    backupData
  };
} else {
  const fallbackPath = dbPath;

  function createFallbackStore() {
    return {
      meta: {
        engine: "json-fallback",
        menuVersion: MENU_VERSION
      },
      counters: {
        itemId: seedItems.length,
        orderId: 0,
        orderItemId: 0
      },
      items: seedItems.map((row, i) => ({
        id: i + 1,
        code: row.code,
        name: row.name,
        category: row.category,
        priceOptions: row.priceOptions || [{ en: "", ar: "", price: Number(row.price) }],
        price: row.price
      })),
      orders: [],
      order_items: []
    };
  }

  function ensureFallbackStore() {
    if (!fs.existsSync(fallbackPath) || fs.statSync(fallbackPath).size === 0) {
      const payload = createFallbackStore();
      fs.writeFileSync(fallbackPath, JSON.stringify(payload, null, 2), "utf8");
      return payload;
    }

    try {
      const raw = fs.readFileSync(fallbackPath, "utf8");
      const parsed = JSON.parse(raw);
      if (!parsed.items || !parsed.orders || !parsed.order_items || !parsed.counters || !parsed.meta) {
        throw new Error("Invalid fallback database shape");
      }

      if (parsed.meta.menuVersion !== MENU_VERSION) {
        const byCode = new Map();
        const byNameCategory = new Map();

        for (const item of parsed.items) {
          const codeKey = String(item.code || "").trim();
          if (codeKey) {
            byCode.set(codeKey, item);
          }
          byNameCategory.set(`${item.name}::${item.category}`, item);
        }

        for (const seed of seedItems) {
          const codeKey = String(seed.code || "").trim();
          const found = codeKey
            ? byCode.get(codeKey)
            : byNameCategory.get(`${seed.name}::${seed.category}`);

          if (found) {
            found.code = seed.code;
            found.name = seed.name;
            found.category = seed.category;
            found.priceOptions = seed.priceOptions || [{ en: "", ar: "", price: Number(seed.price) }];
            found.price = seed.price;
          } else {
            parsed.counters.itemId += 1;
            parsed.items.push({
              id: parsed.counters.itemId,
              code: seed.code,
              name: seed.name,
              category: seed.category,
              priceOptions: seed.priceOptions || [{ en: "", ar: "", price: Number(seed.price) }],
              price: seed.price
            });
          }
        }

        parsed.meta.menuVersion = MENU_VERSION;
        fs.writeFileSync(fallbackPath, JSON.stringify(parsed, null, 2), "utf8");
        return parsed;
      }

      // Backfill new order status fields in existing fallback stores.
      let backfillChanged = false;
      for (const order of parsed.orders) {
        if (!order.status || !String(order.status).trim()) {
          order.status = "completed";
          backfillChanged = true;
        }
        if (order.cancellation_reason == null) {
          order.cancellation_reason = "";
          backfillChanged = true;
        }
        if (!order.payment_method || !String(order.payment_method).trim()) {
          order.payment_method = "cash";
          backfillChanged = true;
        }
      }

      // Clear test orders once for production delivery
      if (!parsed.meta.orders_cleared_production) {
        parsed.orders = [];
        parsed.order_items = [];
        parsed.counters.orderId = 0;
        parsed.counters.orderItemId = 0;
        parsed.meta.orders_cleared_production = true;
        backfillChanged = true;
      }

      if (backfillChanged) {
        fs.writeFileSync(fallbackPath, JSON.stringify(parsed, null, 2), "utf8");
      }

      return parsed;
    } catch (_error) {
      const payload = createFallbackStore();
      fs.writeFileSync(fallbackPath, JSON.stringify(payload, null, 2), "utf8");
      return payload;
    }
  }

  function saveStore(store) {
    fs.writeFileSync(fallbackPath, JSON.stringify(store, null, 2), "utf8");
  }

  function getItems() {
    const store = ensureFallbackStore();
    return sortItems(store.items).map((item) => ({
      id: Number(item.id),
      code: String(item.code || ""),
      name: item.name,
      category: item.category,
      priceOptions: Array.isArray(item.priceOptions)
        ? item.priceOptions
        : [{ en: "", ar: "", price: Number(item.price) }],
      price: Number(item.price)
    }));
  }

  function createOrder(order) {
    const store = ensureFallbackStore();
    store.counters.orderId += 1;
    const newOrderId = store.counters.orderId;

    store.orders.push({
      id: newOrderId,
      datetime: order.datetime,
      total: Number(order.total),
      status: String(order.status || "pending"),
      cancellation_reason: String(order.cancellationReason || ""),
      payment_method: order.paymentMethod === "card" ? "card" : "cash"
    });

    for (const item of order.items) {
      store.counters.orderItemId += 1;
      store.order_items.push({
        id: store.counters.orderItemId,
        order_id: newOrderId,
        item_id: Number(item.itemId || 0) || null,
        item_name: item.name,
        quantity: Number(item.quantity),
        price: Number(item.price)
      });
    }

    saveStore(store);
    return newOrderId;
  }

  function updateOrderStatus(orderId, status, cancellationReason = "") {
    const store = ensureFallbackStore();
    const target = store.orders.find((order) => Number(order.id) === Number(orderId));
    if (!target) {
      return;
    }

    target.status = ["pending", "completed", "cancelled"].includes(status)
      ? status
      : "cancelled";
    target.cancellation_reason = String(cancellationReason || "");
    saveStore(store);
  }

  function inDateRange(isoText, filters) {
    if (!filters || (!filters.fromDate && !filters.toDate)) {
      return true;
    }

    const day = isoText.slice(0, 10);
    if (filters.fromDate && day < filters.fromDate) {
      return false;
    }
    if (filters.toDate && day > filters.toDate) {
      return false;
    }
    return true;
  }

  function getOrders(filters = {}) {
    const store = ensureFallbackStore();

    const orders = store.orders
      .filter((o) => inDateRange(o.datetime, filters))
      .sort((a, b) => {
        if (a.datetime === b.datetime) {
          return b.id - a.id;
        }
        return a.datetime < b.datetime ? 1 : -1;
      })
      .map((order) => ({
        id: order.id,
        datetime: order.datetime,
        total: Number(order.total),
        status: String(order.status || "completed"),
        cancellation_reason: String(order.cancellation_reason || ""),
        payment_method: String(order.payment_method || "cash"),
        items: store.order_items
          .filter((it) => it.order_id === order.id)
          .sort((a, b) => a.id - b.id)
          .map((it) => ({
            item_id: Number(it.item_id || 0) || null,
            item_name: it.item_name,
            quantity: Number(it.quantity),
            price: Number(it.price)
          }))
      }));

    return orders;
  }

  function getSalesSummary(filters = {}) {
    const orders = getOrders(filters).filter((order) => order.status === "completed");

    const orderCount = orders.length;
    const totalSales = orders.reduce((sum, o) => sum + Number(o.total), 0);

    const itemMap = new Map();
    const dayMap = new Map();

    for (const order of orders) {
      const day = order.datetime.slice(0, 10);
      dayMap.set(day, (dayMap.get(day) || 0) + Number(order.total));

      for (const item of order.items) {
        itemMap.set(item.item_name, (itemMap.get(item.item_name) || 0) + Number(item.quantity));
      }
    }

    const topItems = Array.from(itemMap.entries())
      .map(([name, qty]) => ({ name, qty }))
      .sort((a, b) => {
        if (b.qty === a.qty) {
          return a.name.localeCompare(b.name);
        }
        return b.qty - a.qty;
      })
      .slice(0, 5);

    const dailySales = Array.from(dayMap.entries())
      .map(([day, total]) => ({ day, total: Number(total.toFixed(3)) }))
      .sort((a, b) => a.day.localeCompare(b.day))
      .slice(-7);

    return {
      orderCount,
      totalSales: Number(totalSales.toFixed(3)),
      topItems,
      dailySales
    };
  }

  function getDailySummaryReport(reportDate) {
    const day = String(reportDate || "").slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) {
      throw new Error("Invalid report date. Expected YYYY-MM-DD.");
    }

    const store = ensureFallbackStore();
    const dayOrders = store.orders.filter(
      (order) => order.datetime.slice(0, 10) === day && String(order.status || "completed") === "completed"
    );
    const orderIds = new Set(dayOrders.map((order) => order.id));
    const dayItems = store.order_items.filter((item) => orderIds.has(item.order_id));

    const grossSales = dayOrders.reduce((sum, order) => sum + Number(order.total || 0), 0);
    const itemsSold = dayItems.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
    const averageOrderValue = dayOrders.length > 0 ? grossSales / dayOrders.length : 0;

    const hourMap = new Map();
    for (const order of dayOrders) {
      const date = new Date(order.datetime);
      const hourLabel = `${String(date.getHours()).padStart(2, "0")}:00`;
      const found = hourMap.get(hourLabel) || { hour: hourLabel, orders: 0, amount: 0 };
      found.orders += 1;
      found.amount += Number(order.total || 0);
      hourMap.set(hourLabel, found);
    }

    const hourly = Array.from(hourMap.values())
      .sort((a, b) => a.hour.localeCompare(b.hour))
      .map((entry) => ({
        hour: entry.hour,
        orders: entry.orders,
        amount: Number(entry.amount.toFixed(3))
      }));

    const peakHour = hourly.length
      ? [...hourly].sort((a, b) => {
          if (b.amount === a.amount) {
            if (b.orders === a.orders) {
              return a.hour.localeCompare(b.hour);
            }
            return b.orders - a.orders;
          }
          return b.amount - a.amount;
        })[0]
      : null;

    const topItemMap = new Map();
    for (const item of dayItems) {
      const key = String(item.item_name || "");
      const found = topItemMap.get(key) || { name: key, qty: 0, amount: 0 };
      const qty = Number(item.quantity || 0);
      const price = Number(item.price || 0);
      found.qty += qty;
      found.amount += qty * price;
      topItemMap.set(key, found);
    }

    const topItems = Array.from(topItemMap.values())
      .sort((a, b) => {
        if (b.qty === a.qty) {
          if (b.amount === a.amount) {
            return a.name.localeCompare(b.name);
          }
          return b.amount - a.amount;
        }
        return b.qty - a.qty;
      })
      .slice(0, 10)
      .map((entry) => ({
        name: entry.name,
        qty: entry.qty,
        amount: Number(entry.amount.toFixed(3))
      }));

    const itemCategoryMap = new Map(store.items.map((item) => [Number(item.id), item.category]));
    const categoryMap = new Map();

    for (const item of dayItems) {
      const category = itemCategoryMap.get(Number(item.item_id || 0)) || "Unmapped";
      const found = categoryMap.get(category) || { category, qty: 0, amount: 0 };
      const qty = Number(item.quantity || 0);
      const price = Number(item.price || 0);
      found.qty += qty;
      found.amount += qty * price;
      categoryMap.set(category, found);
    }

    const categorySales = Array.from(categoryMap.values())
      .sort((a, b) => {
        if (b.amount === a.amount) {
          return a.category.localeCompare(b.category);
        }
        return b.amount - a.amount;
      })
      .map((entry) => ({
        category: entry.category,
        qty: entry.qty,
        amount: Number(entry.amount.toFixed(3))
      }));

    return {
      reportDate: day,
      generatedAt: new Date().toISOString(),
      orderCount: dayOrders.length,
      itemsSold,
      lineCount: dayItems.length,
      grossSales: Number(grossSales.toFixed(3)),
      averageOrderValue: Number(averageOrderValue.toFixed(3)),
      peakHour: peakHour
        ? {
            hour: peakHour.hour,
            orders: peakHour.orders,
            sales: Number(peakHour.amount.toFixed(3))
          }
        : null,
      topItems,
      categorySales,
      hourly
    };
  }

  async function backupData(destPath) {
    fs.copyFileSync(fallbackPath, destPath);
  }

  ensureFallbackStore();

  module.exports = {
    dbPath,
    engine: "json-fallback",
    getItems,
    createOrder,
    updateOrderStatus,
    getOrders,
    getSalesSummary,
    getDailySummaryReport,
    backupData
  };
}
