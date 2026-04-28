let _currencyCode = 'USD';
let _currencySymbol = '$';

export function setCurrencyConfig({ code, symbol }) {
  _currencyCode = code;
  _currencySymbol = symbol;
}

export function formatCurrency(amount, decimals = 2) {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: _currencyCode,
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num).replace(_currencyCode, _currencySymbol);
}

export function parseCurrency(value) {
  if (typeof value === 'number') return value;
  const cleaned = String(value).replace(/[^0-9.\-]/g, '');
  return parseFloat(cleaned) || 0;
}

export function formatNumber(num, decimals = 0) {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num);
}
