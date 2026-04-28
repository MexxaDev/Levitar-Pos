export function formatDate(date, format = 'short') {
  const d = date instanceof Date ? date : new Date(date);
  if (isNaN(d)) return '';

  const day = d.getDate().toString().padStart(2, '0');
  const month = (d.getMonth() + 1).toString().padStart(2, '0');
  const year = d.getFullYear();
  const hours = d.getHours().toString().padStart(2, '0');
  const minutes = d.getMinutes().toString().padStart(2, '0');

  switch (format) {
    case 'short': return `${day}/${month}/${year}`;
    case 'long': return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    case 'datetime': return `${day}/${month}/${year} ${hours}:${minutes}`;
    case 'iso': return d.toISOString();
    default: return `${day}/${month}/${year}`;
  }
}

export function getTodayISO() {
  return new Date().toISOString().split('T')[0];
}

export function getStartOfMonthISO() {
  const d = new Date();
  d.setDate(1);
  return d.toISOString().split('T')[0];
}

export function isToday(dateStr) {
  return dateStr === getTodayISO();
}

export function isThisMonth(dateStr) {
  const d = new Date(dateStr);
  const now = new Date();
  return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
}

export function addDays(dateStr, days) {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}
