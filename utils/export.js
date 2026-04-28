import { downloadFile } from './helpers.js';

export async function exportToJSON(storeNames, db) {
  const data = {};
  for (const store of storeNames) {
    data[store] = await db.getAll(store);
  }
  const json = JSON.stringify(data, null, 2);
  const timestamp = new Date().toISOString().split('T')[0];
  downloadFile(json, `backup-${timestamp}.json`);
}

export function exportSaleToTicket(sale, items, customer, businessName) {
  const lines = [];
  lines.push(businessName || 'Mi Negocio');
  lines.push('='.repeat(32));
  lines.push(`Ticket #${sale.id}`);
  lines.push(new Date(sale.date).toLocaleString());
  lines.push('-'.repeat(32));

  items.forEach(item => {
    lines.push(`${item.quantity}x ${item.name}`);
    lines.push(`  ${item.unitPrice.toFixed(2)} = ${item.subtotal.toFixed(2)}`);
  });

  lines.push('-'.repeat(32));
  if (sale.discount > 0) {
    lines.push(`Descuento: -${sale.discount.toFixed(2)}`);
  }
  lines.push(`TOTAL: ${sale.total.toFixed(2)}`);
  lines.push('');
  sale.payments.forEach(p => {
    lines.push(`${p.method}: ${p.amount.toFixed(2)}`);
  });
  if (customer) {
    lines.push(`Cliente: ${customer.name}`);
  }
  lines.push('='.repeat(32));
  lines.push('¡Gracias por su compra!');

  return lines.join('\n');
}
