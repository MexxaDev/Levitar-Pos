export function createModal({ title, content, footer, closable = true }) {
  const overlay = document.createElement('div');
  overlay.className = 'overlay';

  const modal = document.createElement('div');
  modal.className = 'card';
  modal.style.cssText = `
    width: 100%;
    max-width: 500px;
    max-height: 90vh;
    overflow-y: auto;
    animation: slideUp 0.3s ease;
  `;

  if (title) {
    const header = document.createElement('div');
    header.className = 'card-header';
    header.innerHTML = `<h3 class="card-title">${title}</h3>`;

    if (closable) {
      const closeBtn = document.createElement('button');
      closeBtn.className = 'btn btn-secondary btn-sm';
      closeBtn.textContent = '✕';
      closeBtn.onclick = () => overlay.remove();
      header.appendChild(closeBtn);
    }

    modal.appendChild(header);
  }

  const body = document.createElement('div');
  body.style.padding = 'var(--space-4) 0';
  if (typeof content === 'string') {
    body.innerHTML = content;
  } else {
    body.appendChild(content);
  }
  modal.appendChild(body);

  if (footer) {
    const footerEl = document.createElement('div');
    footerEl.className = 'card-header';
    footerEl.style.borderTop = '1px solid var(--color-border)';
    footerEl.style.borderBottom = 'none';
    if (typeof footer === 'string') {
      footerEl.innerHTML = footer;
    } else {
      footerEl.appendChild(footer);
    }
    modal.appendChild(footerEl);
  }

  overlay.appendChild(modal);
  overlay.addEventListener('click', (e) => {
    if (closable && e.target === overlay) overlay.remove();
  });

  return overlay;
}
