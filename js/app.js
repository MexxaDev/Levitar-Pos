import './router.js';
import { setState } from './state.js';
import { initDB, seedDatabase } from '../db/indexeddb.js';
import { initRouter } from './router.js';
import { registerRoutes } from './routes.js';
import { renderLayout } from '../components/layout.js';
import { initCurrency } from '../utils/currency.js';

async function init() {
  const app = document.getElementById('app');
  app.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100vh"><div class="spinner" style="width:40px;height:40px"></div></div>';

  try {
    await initDB();
    await seedDatabase();

    const settings = await getSettings();
    if (settings?.currency) {
      initCurrency(settings.currency);
    }

    renderLayout(app);
    registerRoutes();
    initRouter();
  } catch (err) {
    console.error('Init error:', err);
    app.innerHTML = `<div style="padding:2rem;text-align:center;color:red">Error inicializando: ${err.message}</div>`;
  }
}

async function getSettings() {
  try {
    const { getSettings: get } = await import('../db/repositories.js');
    return await get();
  } catch {
    return null;
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
