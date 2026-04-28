const listeners = new Map();

const state = {
  currentUser: null,
  currentRoute: null,
  sidebarOpen: false,
  loading: false,
  toasts: [],
};

export function getState() {
  return { ...state };
}

export function setState(updates) {
  Object.assign(state, updates);
  listeners.forEach(cb => cb({ ...state }));
}

export function subscribe(callback) {
  const id = Symbol();
  listeners.set(id, callback);
  return () => listeners.delete(id);
}

export function isAuthenticated() {
  return !!state.currentUser;
}

export function hasRole(role) {
  return state.currentUser?.role === role;
}

export function canAccess(route) {
  if (!isAuthenticated()) return false;
  const restricted = ['settings', 'reports'];
  if (restricted.includes(route) && state.currentUser.role !== 'admin') return false;
  return true;
}
