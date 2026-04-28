import { getState, navigate, subscribe, setState } from '../js/state.js';
import { getSettings } from '../db/repositories.js';

export async function renderHeader() {
  const header = document.createElement('header');
  header.className = 'header';

  const settings = await getSettings();
  const businessName = settings?.businessName || 'POS Pro';

  header.innerHTML = `
    <div class="header-left">
      <button class="mobile-menu-btn" id="mobile-menu-toggle">☰</button>
      <h1 style="font-size:var(--font-size-lg);font-weight:var(--font-weight-semibold)">${businessName}</h1>
    </div>
    <div class="header-right">
      <span style="font-size:var(--font-size-sm);color:var(--color-text-muted)">
        ${getState().currentUser?.username || ''}
      </span>
    </div>
  `;

  header.querySelector('#mobile-menu-toggle')?.addEventListener('click', () => {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
      sidebar.classList.toggle('open');
      setState({ sidebarOpen: sidebar.classList.contains('open') });
    }
  });

  return header;
}
