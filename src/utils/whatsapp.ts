import { CartItem, CustomerDetails } from '../types';
import { RESTAURANT_CONFIG } from '../data/menu';

export function formatCurrency(amount: number): string {
  return `${amount.toLocaleString('en-EG')} ${RESTAURANT_CONFIG.currency}`;
}

export function generateOrderReference(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `SA-${num}`;
}

export function computeOrderTotals(cart: CartItem[], orderType: CustomerDetails['orderType']) {
  const subtotal = cart.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);
  const qualifiesForFreeDelivery = subtotal >= RESTAURANT_CONFIG.freeDeliveryThreshold;
  const deliveryFee =
    orderType === 'delivery' && cart.length > 0 && !qualifiesForFreeDelivery
      ? RESTAURANT_CONFIG.deliveryFee
      : 0;
  const total = subtotal + deliveryFee;
  return {
    subtotal,
    deliveryFee,
    total,
    qualifiesForFreeDelivery,
    remainingForFreeDelivery: Math.max(0, RESTAURANT_CONFIG.freeDeliveryThreshold - subtotal),
  };
}

export function buildWhatsAppOrderMessage(
  cart: CartItem[],
  customer: CustomerDetails,
  orderRef: string
): string {
  const { subtotal, deliveryFee, total } = computeOrderTotals(cart, customer.orderType);

  const orderTypeLabel =
    customer.orderType === 'delivery'
      ? 'Delivery'
      : customer.orderType === 'pickup'
      ? 'Pickup (Takeaway)'
      : 'Dine-In Table';

  const lines: string[] = [
    `*NEW ORDER — ${RESTAURANT_CONFIG.name}*`,
    `Order Ref: *#${orderRef}*`,
    `Order Type: *${orderTypeLabel}*`,
    `Date/Time: ${new Date().toLocaleString('en-GB', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    })}`,
    '',
    '*--- CUSTOMER DETAILS ---*',
    `Name: ${customer.name.trim()}`,
    `Phone: ${customer.phone.trim()}`,
  ];

  if (customer.orderType === 'delivery') {
    if (customer.area.trim()) lines.push(`Area: ${customer.area.trim()}`);
    lines.push(`Address: ${customer.address.trim()}`);
  } else if (customer.orderType === 'pickup') {
    lines.push(`Pickup Time: ${customer.pickupTime || 'ASAP (25–35 mins)'}`);
  } else {
    lines.push(
      `Table: ${customer.tableNumber.trim() || 'Not assigned yet'} | Guests: ${
        customer.partySize || '2'
      }`
    );
  }

  lines.push(`Payment: ${customer.paymentMethod}`);
  lines.push('');
  lines.push('*--- ORDER ITEMS ---*');

  cart.forEach((entry, index) => {
    const lineTotal = entry.item.price * entry.quantity;
    lines.push(
      `${index + 1}. ${entry.quantity}x *${entry.item.name}* (${entry.item.turkishName}) — ${formatCurrency(
        lineTotal
      )}`
    );
    if (entry.note.trim()) {
      lines.push(`   _Dish Note:_ ${entry.note.trim()}`);
    }
  });

  lines.push('');
  lines.push('*--- ORDER NOTES / SPECIAL INSTRUCTIONS ---*');
  lines.push(
    customer.orderNotes.trim() ? customer.orderNotes.trim() : 'No special instructions'
  );

  lines.push('');
  lines.push('*--- SUMMARY ---*');
  lines.push(`Subtotal: ${formatCurrency(subtotal)}`);
  if (customer.orderType === 'delivery') {
    lines.push(
      `Delivery Fee: ${deliveryFee === 0 ? 'FREE' : formatCurrency(deliveryFee)}`
    );
  }
  lines.push(`*TOTAL: ${formatCurrency(total)}*`);

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${RESTAURANT_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
