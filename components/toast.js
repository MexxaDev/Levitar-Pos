import { getState, setState } from '../js/state.js';

const TOAST_DURATION = 3000;

export function showToast(message, type = 'info') {
  const id = Date.now();
  const toast = { id, message, type };
  const state = getState();
  setState({ toasts: [...state.toasts, toast] });

  setTimeout(() => {
    const s = getState();
    setState({ toasts: s.toasts.filter(t => t.id !== id) });
  }, TOAST_DURATION);
}

export function renderToasts() {
  const container = document.createElement('div');
  container.id = 'toast-container';
  container.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: var(--z-toast);
    display: flex;
    flex-direction: column;
    gap: 8px;
  `;

  const state = getState();
  state.toasts.forEach(toast => {
    const el = document.createElement('div');
    el.className = `card`;
    el.style.cssText = `
      padding: 12px 20px;
      font-size: var(--font-size-sm);
      display: flex;
      align-items: center;
      gap: 8px;
      animation: slideUp 0.3s ease;
      border-left: 4px solid;
    `;

    if (toast.type === 'success') el.style.borderLeftColor = 'var(--color-success)';
    else if (toast.type === 'error') el.style.borderLeftColor = 'var(--color-error)';
    else el.style.borderLeftColor = 'var(--color-info)';

    el.textContent = toast.message;
    container.appendChild(el);
  });

  return container;
}

export function initToasts() {
  const existing = document.getElementById('toast-container');
  if (existing) existing.remove();
  const toasts = renderToasts();
  document.body.appendChild(toasts);
}
