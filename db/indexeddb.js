const DB_NAME = 'pos_saas_db';
const DB_VERSION = 1;

const STORES = {
  users: { keyPath: 'id', autoIncrement: true, indices: ['username'] },
  products: { keyPath: 'id', autoIncrement: true, indices: ['categoryId', 'barcode'] },
  categories: { keyPath: 'id', autoIncrement: true, indices: [] },
  customers: { keyPath: 'id', autoIncrement: true, indices: ['name'] },
  sales: { keyPath: 'id', autoIncrement: true, indices: ['date', 'customerId', 'userId', 'cashSessionId'] },
  sale_items: { keyPath: 'id', autoIncrement: true, indices: ['saleId', 'productId'] },
  cash_sessions: { keyPath: 'id', autoIncrement: true, indices: ['status', 'openDate'] },
  cash_movements: { keyPath: 'id', autoIncrement: true, indices: ['cashSessionId', 'date'] },
  settings: { keyPath: 'key', autoIncrement: false, indices: [] },
};

let dbInstance = null;

export function initDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;

      for (const [storeName, config] of Object.entries(STORES)) {
        if (!db.objectStoreNames.contains(storeName)) {
          const store = db.createObjectStore(storeName, {
            keyPath: config.keyPath,
            autoIncrement: config.autoIncrement,
          });

          config.indices.forEach(index => {
            store.createIndex(index, index, { unique: false });
          });
        }
      }
    };

    request.onsuccess = (event) => {
      dbInstance = event.target.result;
      resolve(dbInstance);
    };

    request.onerror = (event) => {
      reject(event.target.error);
    };
  });
}

export function getDB() {
  if (!dbInstance) throw new Error('DB not initialized');
  return dbInstance;
}

export async function dbOperation(storeName, mode, callback) {
  const db = getDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, mode);
    const store = tx.objectStore(storeName);
    const result = callback(store);

    if (result?.onsuccess !== undefined) {
      result.onsuccess = () => resolve(result.result);
      result.onerror = () => reject(result.error);
    } else {
      tx.oncomplete = () => resolve(result);
      tx.onerror = () => reject(tx.error);
    }
  });
}

export function getAll(storeName) {
  return dbOperation(storeName, 'readonly', (store) => store.getAll());
}

export function getById(storeName, id) {
  return dbOperation(storeName, 'readonly', (store) => store.get(id));
}

export function add(storeName, item) {
  return dbOperation(storeName, 'readwrite', (store) => store.add(item));
}

export function put(storeName, item) {
  return dbOperation(storeName, 'readwrite', (store) => store.put(item));
}

export function remove(storeName, id) {
  return dbOperation(storeName, 'readwrite', (store) => store.delete(id));
}

export function clearStore(storeName) {
  return dbOperation(storeName, 'readwrite', (store) => store.clear());
}

export function queryByIndex(storeName, indexName, value) {
  return new Promise((resolve, reject) => {
    const db = getDB();
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const index = store.index(indexName);
    const request = index.getAll(value);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function getLastOpenCashSession() {
  const sessions = await queryByIndex('cash_sessions', 'status', 'open');
  return sessions.length > 0 ? sessions[sessions.length - 1] : null;
}

export { seedDatabase } from '../data/seed.js';
