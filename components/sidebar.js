import { getState, navigate, subscribe } from '../js/state.js';

const menuItems = [
  { path: '/dashboard', label: 'Dashboard', icon: '📊', roles: ['admin', 'cajero'] },
  { path: '/pos', label: 'POS', icon: '🛒', roles: ['admin', 'cajero'] },
  { path: '/products', label: 'Productos', icon: '📦', roles: ['admin', 'cajero'] },
  { path: '/customers', label: 'Clientes', icon: '👥', roles: ['admin', 'cajero'] },
  { path: '/sales', label: 'Ventas', icon: '🧾', roles: ['admin', 'cajero'] },
  { path: '/reports', label: 'Reportes', icon: '📈', roles: ['admin'] },
  { path: '/settings', label: 'Configuración', icon: '⚙️', roles: ['admin'] },
];

export function renderSidebar() {
  const sidebar = document.createElement('aside');
  sidebar.className = 'sidebar';
  sidebar.id = 'sidebar';

  const state = getState();

  sidebar.innerHTML = `
    <div class="sidebar-header">
      <div class="sidebar-logo">POS Pro</div>
    </div>
    <nav class="sidebar-nav">
      ${menuItems
        .filter(item => item.roles.includes(state.currentUser?.role || 'cajero'))
        .map(item => `
          <a href="#${item.path}" class="sidebar-link ${state.currentRoute === item.path ? 'active' : ''}" data-path="${item.path}">
            <span>${item.icon}</span>
            <span>${item.label}</span>
          </a>
        `).join('')}
    </nav>
    <div class="sidebar-footer">
      <div style="font-size:var(--font-size-sm);color:var(--color-text-muted)">
        ${state.currentUser?.username || ''}
      </div>
      <button class="btn btn-secondary w-full mt-4" id="logout-btn">Cerrar Sesión</button>
    </div>
  `;

  sidebar.querySelector('#logout-btn')?.addEventListener('click', () => {
    setState({ currentUser: null });
    navigate('/login');
  });

  subscribe((s) => {
    if (s.currentRoute !== state.currentRoute) {
      sidebar.querySelectorAll('.sidebar-link').forEach(link => {
        link.classList.toggle('active', link.dataset.path === s.currentRoute);
      });
    }
  });

  return sidebar;
}
