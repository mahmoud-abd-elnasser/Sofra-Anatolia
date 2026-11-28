import { CartItem, CustomerDetails } from '../types';
import { buildWhatsAppOrderMessage } from './whatsapp';

const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN as string;
const CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID as string;

export function isTelegramConfigured(): boolean {
  return Boolean(BOT_TOKEN && CHAT_ID);
}

export async function sendTelegramOrder(
  cart: CartItem[],
  customer: CustomerDetails,
  orderRef: string
): Promise<{ ok: boolean; error?: string }> {
  if (!isTelegramConfigured()) {
    return {
      ok: false,
      error:
        'Telegram is not configured. Add VITE_TELEGRAM_BOT_TOKEN and VITE_TELEGRAM_CHAT_ID to your .env file.',
    };
  }

  // Reuse the same well-formatted order message already built for WhatsApp
  // but strip WhatsApp-specific markdown (*bold*, _italic_) → Telegram uses the same syntax ✔
  const text = buildWhatsAppOrderMessage(cart, customer, orderRef);

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text,
          parse_mode: 'Markdown', // *bold* and _italic_ render natively in Telegram
        }),
      }
    );

    const data = await response.json();

    if (!data.ok) {
      return { ok: false, error: data.description ?? 'Telegram API error' };
    }

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Network error — check your connection.',
    };
  }
}
