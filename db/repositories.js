import { getAll, getById, add, put, remove, queryByIndex } from './indexeddb.js';

export const productsRepo = {
  getAll: () => getAll('products'),
  getById: (id) => getById('products', id),
  add: (p) => add('products', p),
  update: (p) => put('products', p),
  delete: (id) => remove('products', id),
  getByBarcode: (code) => queryByIndex('products', 'barcode', code),
  getByCategory: (catId) => queryByIndex('products', 'categoryId', catId),
  updateStock: async (id, delta) => {
    const p = await getById('products', id);
    if (p) {
      p.stock = Math.max(0, (p.stock || 0) + delta);
      await put('products', p);
    }
    return p;
  },
};

export const categoriesRepo = {
  getAll: () => getAll('categories'),
  getById: (id) => getById('categories', id),
  add: (c) => add('categories', c),
  update: (c) => put('categories', c),
  delete: (id) => remove('categories', id),
};

export const customersRepo = {
  getAll: () => getAll('customers'),
  getById: (id) => getById('customers', id),
  add: (c) => add('customers', c),
  update: (c) => put('customers', c),
  delete: (id) => remove('customers', id),
};

export const salesRepo = {
  getAll: () => getAll('sales'),
  getById: (id) => getById('sales', id),
  add: (s) => add('sales', s),
  getByDateRange: async (start, end) => {
    const all = await getAll('sales');
    return all.filter(s => {
      const d = new Date(s.date).toISOString().split('T')[0];
      return d >= start && d <= end;
    });
  },
  getTodaySales: async () => {
    const today = new Date().toISOString().split('T')[0];
    return salesRepo.getByDateRange(today, today);
  },
};

export const saleItemsRepo = {
  getBySaleId: (saleId) => queryByIndex('sale_items', 'saleId', saleId),
  add: (item) => add('sale_items', item),
  addBatch: async (items) => {
    for (const item of items) {
      await add('sale_items', item);
    }
  },
};

export const cashSessionsRepo = {
  getAll: () => getAll('cash_sessions'),
  getById: (id) => getById('cash_sessions', id),
  add: (s) => add('cash_sessions', s),
  update: (s) => put('cash_sessions', s),
  getLastOpen: () => queryByIndex('cash_sessions', 'status', 'open'),
};

export const cashMovementsRepo = {
  getBySessionId: (sessionId) => queryByIndex('cash_movements', 'cashSessionId', sessionId),
  add: (m) => add('cash_movements', m),
};

export const usersRepo = {
  getAll: () => getAll('users'),
  getByUsername: (username) => queryByIndex('users', 'username', username),
  add: (u) => add('users', u),
};

export const settingsRepo = {
  getAll: () => getAll('settings'),
  get: async (key) => {
    const result = await getById('settings', key);
    return result?.value;
  },
  set: async (key, value) => {
    await put('settings', { key, value });
  },
  getAllAsObject: async () => {
    const all = await getAll('settings');
    return all.reduce((acc, { key, value }) => ({ ...acc, [key]: value }), {});
  },
};

export async function getSettings() {
  return await settingsRepo.getAllAsObject();
}
