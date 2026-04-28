import { getAll, add, getDB } from '../db/indexeddb.js';

const SEED_URL = './seed.json';

export async function seedDatabase() {
  const db = getDB();
  const tx = db.transaction(['users', 'categories', 'products', 'customers', 'cash_sessions', 'sales', 'sale_items', 'cash_movements', 'settings'], 'readwrite');

  const stores = [
    'users', 'categories', 'products', 'customers',
    'cash_sessions', 'sales', 'sale_items', 'cash_movements', 'settings'
  ];

  const counts = {};
  for (const store of stores) {
    const req = tx.objectStore(store).getAll();
    await new Promise((resolve) => {
      req.onsuccess = () => { counts[store] = req.result.length; resolve(); };
    });
  }

  const alreadySeeded = stores.some(s => counts[s] > 0);
  if (alreadySeeded) return;

  try {
    const resp = await fetch(SEED_URL);
    const data = await resp.json();

    for (const storeName of stores) {
      const items = data[storeName] || [];
      const store = tx.objectStore(storeName);
      for (const item of items) {
        store.put(item);
      }
    }

    await new Promise((resolve, reject) => {
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
  } catch (err) {
    console.warn('Seed failed:', err);
  }
}
