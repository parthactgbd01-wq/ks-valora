import type { CartItem, Product } from './types';

export const WHATSAPP_NUMBERS = ['+9660577328413', '+966578014670'] as const;

export function formatTaka(amount: number): string {
  return `৳${amount.toLocaleString('en-IN')}`;
}

export function buildOrderMessage(items: CartItem[]): string {
  const lines: string[] = ['*KS Valora - New Order*', ''];
  let total = 0;

  items.forEach((item, i) => {
    const lineTotal = item.product.price * item.quantity;
    total += lineTotal;
    lines.push(
      `${i + 1}. ${item.product.name}` +
        `\n   Size: ${item.size} | Color: ${item.color}` +
        `\n   Qty: ${item.quantity} x ${formatTaka(item.product.price)} = ${formatTaka(lineTotal)}`
    );
  });

  lines.push('', `*Total: ${formatTaka(total)}*`, 'Free Delivery on Every Order', '', 'Please confirm my order. Thank you!');

  return lines.join('\n');
}

export function buildSingleProductMessage(product: Product, size: string, color: string, quantity: number): string {
  const lineTotal = product.price * quantity;
  const lines = [
    '*KS Valora - Order*',
    '',
    `Product: ${product.name}`,
    `Size: ${size}`,
    `Color: ${color}`,
    `Qty: ${quantity} x ${formatTaka(product.price)} = ${formatTaka(lineTotal)}`,
    `Photo: ${product.image_url}`,
    `*Total: ${formatTaka(lineTotal)}*`,
    'Free Delivery on Every Order',
    '',
    'Please confirm my order. Thank you!',
  ];
  return lines.join('\n');
}

export function whatsappLink(phone: string, message: string): string {
  return `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
}
