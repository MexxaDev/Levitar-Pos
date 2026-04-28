import { renderSidebar } from './sidebar.js';
import { renderHeader } from './header.js';
import { getState, subscribe } from '../js/state.js';

export async function renderLayout(app) {
  app.innerHTML = '';
  app.id = 'app';

  const state = getState();

  if (!state.currentUser) {
    app.innerHTML = '<div id="login-container"></div>';

    import('../modules/login/index.js').then(m => {
      const loginContainer = document.getElementById('login-container');
      if (loginContainer) loginContainer.appendChild(m.default());
    });
    return;
  }

  const sidebar = renderSidebar();
  const header = await renderHeader();
  const main = document.createElement('main');
  main.className = 'main-content';

  app.appendChild(sidebar);
  app.appendChild(header);
  app.appendChild(main);

  subscribe((s) => {
    const sidebarEl = document.getElementById('sidebar');
    if (s.sidebarOpen !== undefined && sidebarEl) {
      sidebarEl.classList.toggle('open', s.sidebarOpen);
    }
  });
}
