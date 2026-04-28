import { getState, setState, canAccess, isAuthenticated } from './state.js';

const routes = new Map();

export function registerRoute(path, component, options = {}) {
  routes.set(path, { component, ...options });
}

export function navigate(path) {
  window.location.hash = path;
}

function getRouteFromHash() {
  return window.location.hash.slice(1) || '/';
}

async function handleRouteChange() {
  const hash = getRouteFromHash();
  const path = hash.split('?')[0];

  if (!isAuthenticated() && path !== '/login') {
    setState({ currentRoute: '/login' });
    window.location.hash = '/login';
    return;
  }

  if (isAuthenticated() && path === '/login') {
    setState({ currentRoute: '/dashboard' });
    window.location.hash = '/dashboard';
    return;
  }

  if (!canAccess(path.replace('/', ''))) {
    setState({ currentRoute: '/dashboard' });
    window.location.hash = '/dashboard';
    return;
  }

  const route = routes.get(path) || routes.get('/dashboard');
  if (!route) return;

  setState({ currentRoute: path, loading: true });

  try {
    const view = await route.component();
    const app = document.getElementById('app');
    const main = app.querySelector('.main-content');
    if (main) {
      main.innerHTML = '';
      main.appendChild(view);
    }
  } catch (err) {
    console.error('Route error:', err);
  } finally {
    setState({ loading: false });
  }
}

export function initRouter() {
  window.addEventListener('hashchange', handleRouteChange);
  handleRouteChange();
}

export function getQueryParam(name) {
  const hash = window.location.hash;
  const query = hash.split('?')[1];
  if (!query) return null;
  const params = new URLSearchParams(query);
  return params.get(name);
}
