import { registerRoute } from './router.js';

export function registerRoutes() {
  registerRoute('/login', () => import('../modules/login/index.js').then(m => m.default()));

  registerRoute('/dashboard', () => import('../modules/dashboard/index.js').then(m => m.default()));

  registerRoute('/pos', () => import('../modules/pos/index.js').then(m => m.default()));

  registerRoute('/products', () => import('../modules/products/index.js').then(m => m.default()));

  registerRoute('/customers', () => import('../modules/customers/index.js').then(m => m.default()));

  registerRoute('/sales', () => import('../modules/sales/index.js').then(m => m.default()));

  registerRoute('/reports', () => import('../modules/reports/index.js').then(m => m.default()));

  registerRoute('/settings', () => import('../modules/settings/index.js').then(m => m.default()));
}
