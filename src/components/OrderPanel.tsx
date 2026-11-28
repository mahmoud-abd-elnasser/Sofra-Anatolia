import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Loader2,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  Send,
  ShoppingBag,
  StickyNote,
  Store,
  Trash2,
  Utensils,
} from 'lucide-react';
import { ORDER_NOTE_CHIPS, RESTAURANT_CONFIG } from '../data/menu';
import { CartItem, CustomerDetails, OrderType, PaymentMethod } from '../types';
import {
  buildWhatsAppOrderMessage,
  computeOrderTotals,
  formatCurrency,
  generateOrderReference,
} from '../utils/whatsapp';
import { sendTelegramOrder } from '../utils/telegram';

interface OrderPanelProps {
  cart: CartItem[];
  customer: CustomerDetails;
  onUpdateCustomer: (patch: Partial<CustomerDetails>) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onUpdateItemNote: (id: string, note: string) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onCloseDrawer?: () => void;
}

const ORDER_TYPES: { id: OrderType; label: string; icon: React.ReactNode }[] = [
  { id: 'delivery', label: 'Delivery', icon: <MapPin className="h-3.5 w-3.5" /> },
  { id: 'pickup', label: 'Pickup', icon: <Store className="h-3.5 w-3.5" /> },
  { id: 'dine-in', label: 'Dine-In', icon: <Utensils className="h-3.5 w-3.5" /> },
];

const PAYMENT_METHODS: PaymentMethod[] = ['Cash', 'Card on Arrival', 'InstaPay / Mobile Wallet'];

export const OrderPanel: React.FC<OrderPanelProps> = ({
  cart,
  customer,
  onUpdateCustomer,
  onUpdateQty,
  onUpdateItemNote,
  onRemoveItem,
  onClearCart,
  onCloseDrawer,
}) => {
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [submittedOrder, setSubmittedOrder] = useState<{
    ref: string;
    message: string;
  } | null>(null);

  const totals = useMemo(
    () => computeOrderTotals(cart, customer.orderType),
    [cart, customer.orderType]
  );

  const previewRef = useMemo(() => submittedOrder?.ref ?? 'SA-PREVIEW', [submittedOrder]);
  const liveWhatsAppMessage = useMemo(
    () => buildWhatsAppOrderMessage(cart, customer, previewRef),
    [cart, customer, previewRef]
  );

  const appendOrderChip = (chip: string) => {
    const prev = customer.orderNotes;
    const trimmed = prev.trim();
    if (!trimmed) {
      onUpdateCustomer({ orderNotes: chip });
    } else if (!trimmed.toLowerCase().includes(chip.toLowerCase())) {
      onUpdateCustomer({ orderNotes: `${trimmed}, ${chip}` });
    }
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!customer.name.trim()) {
      nextErrors.name = 'Please enter your name';
    }
    if (!customer.phone.trim() || customer.phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'Please enter a valid contact phone number';
    }
    if (customer.orderType === 'delivery' && !customer.address.trim()) {
      nextErrors.address = 'Please enter your delivery street & building/apt';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSendOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!validate()) return;

    const ref = generateOrderReference();
    const message = buildWhatsAppOrderMessage(cart, customer, ref);

    setSending(true);
    setSendError(null);

    const result = await sendTelegramOrder(cart, customer, ref);

    setSending(false);

    if (result.ok) {
      setSubmittedOrder({ ref, message });
    } else {
      setSendError(result.error ?? 'Failed to send. Please try again.');
    }
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(liveWhatsAppMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  if (submittedOrder) {
    return (
      <div className="rounded-3xl border border-[#2CA5E0]/30 bg-[#FFFDF9] p-6 shadow-sm">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2CA5E0]/15 text-[#2CA5E0]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#2CA5E0]">
            Sent via Telegram ✓
          </p>
          <h3 className="font-display mt-1 text-2xl font-bold text-[#1A1412]">
            Order #{submittedOrder.ref}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#665B53]">
            Your order was delivered directly to our kitchen Telegram — no editing possible.
            We'll confirm with you shortly!
          </p>

          <div className="mt-5 flex w-full flex-col gap-2.5">
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#E4D9C7] bg-[#F8F4EC] px-5 py-2.5 text-xs font-semibold text-[#1A1412] hover:border-[#2CA5E0]"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#3C5A3E]" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Order Summary'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSubmittedOrder(null);
                onClearCart();
                onUpdateCustomer({ orderNotes: '' });
                if (onCloseDrawer) onCloseDrawer();
              }}
              className="mt-1 cursor-pointer text-xs font-semibold text-[#B84228] underline-offset-4 hover:underline"
            >
              Clear Basket &amp; Start New Order
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="rounded-3xl border border-[#E4D9C7] bg-[#FFFDF9] p-6 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F8F4EC] text-[#B84228]">
          <ShoppingBag className="h-6 w-6" />
        </div>
        <h3 className="font-display mt-4 text-2xl font-bold text-[#1A1412]">
          Your Sofra Basket is Empty
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#665B53]">
          Add sizzling kebabs, stone-oven pide, or pistachio baklava from the menu. You can
          attach notes to each dish or the entire order before sending to WhatsApp.
        </p>
        <div className="mt-5 rounded-2xl border border-[#E4D9C7] bg-[#F8F4EC] p-3.5 text-left text-xs text-[#665B53]">
          <p className="font-semibold text-[#1A1412]">Direct Kitchen Line</p>
          <p className="mt-0.5 tabular-nums">WhatsApp: {RESTAURANT_CONFIG.whatsappDisplay}</p>
        </div>
      </div>
    );
  }

  const freeDeliveryProgress = Math.min(
    100,
    Math.round((totals.subtotal / RESTAURANT_CONFIG.freeDeliveryThreshold) * 100)
  );

  return (
    <form
      onSubmit={handleSendOrder}
      className="rounded-3xl border border-[#E4D9C7] bg-[#FFFDF9] shadow-[0_14px_40px_-18px_rgba(26,20,18,0.2)]"
      noValidate
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#E4D9C7] px-5 py-4">
        <div>
          <h3 className="font-display text-2xl font-bold text-[#1A1412]">Your Order</h3>
          <p className="text-xs text-[#665B53]">
            Add dish or order notes, then send via WhatsApp
          </p>
        </div>
        <button
          type="button"
          onClick={onClearCart}
          className="cursor-pointer rounded-full px-2.5 py-1 text-xs font-medium text-[#665B53] hover:bg-[#F8F4EC] hover:text-[#7B1E26]"
        >
          Clear
        </button>
      </div>

      {/* Free Delivery Progress */}
      {customer.orderType === 'delivery' && (
        <div className="border-b border-[#F1E9DA] bg-[#F8F4EC]/75 px-5 py-3">
          <div className="flex items-center justify-between text-xs">
            {totals.qualifiesForFreeDelivery ? (
              <span className="font-semibold text-[#3C5A3E]">
                You unlocked FREE delivery!
              </span>
            ) : (
              <span className="text-[#665B53]">
                Add{' '}
                <strong className="text-[#1A1412] tabular-nums">
                  {formatCurrency(totals.remainingForFreeDelivery)}
                </strong>{' '}
                more for free delivery
              </span>
            )}
            <span className="font-semibold text-[#665B53] tabular-nums">
              {freeDeliveryProgress}%
            </span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E4D9C7]">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                totals.qualifiesForFreeDelivery ? 'bg-[#3C5A3E]' : 'bg-[#B84228]'
              }`}
              style={{ width: `${freeDeliveryProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Cart Items */}
      <div className="max-h-72 divide-y divide-[#F1E9DA] overflow-y-auto px-5">
        {cart.map(({ item, quantity, note }) => {
          const isEditingNote = editingNoteId === item.id;
          return (
            <div key={item.id} className="py-3.5">
              <div className="flex items-start gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-14 w-14 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold leading-snug text-[#1A1412]">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-[#665B53] tabular-nums">
                        {formatCurrency(item.price)} each
                      </p>
                    </div>
                    <p className="shrink-0 text-sm font-bold text-[#1A1412] tabular-nums">
                      {formatCurrency(item.price * quantity)}
                    </p>
                  </div>

                  {/* Stepper + Note toggle */}
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <div className="flex items-center rounded-full border border-[#E4D9C7] bg-[#F8F4EC] p-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[#1A1412] hover:bg-[#E4D9C7]"
                          aria-label={`Decrease ${item.name}`}
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[#1A1412] hover:bg-[#E4D9C7]"
                          aria-label={`Increase ${item.name}`}
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setEditingNoteId(isEditingNote ? null : item.id)
                        }
                        className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                          note.trim() || isEditingNote
                            ? 'bg-[#B84228]/12 text-[#B84228]'
                            : 'bg-[#F8F4EC] text-[#665B53] hover:text-[#1A1412]'
                        }`}
                      >
                        <StickyNote className="h-3 w-3" />
                        <span>{note.trim() ? 'Edit Note' : 'Dish Note'}</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      className="cursor-pointer p-1 text-[#8C7E73] transition-colors hover:text-[#7B1E26]"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Inline Dish Note Input or Saved Display */}
                  {isEditingNote ? (
                    <div className="mt-2">
                      <input
                        type="text"
                        value={note}
                        onChange={(e) => onUpdateItemNote(item.id, e.target.value)}
                        placeholder="e.g., No onions, mild spice..."
                        className="w-full rounded-lg border border-[#B84228]/40 bg-[#F8F4EC] px-2.5 py-1.5 text-xs text-[#1A1412] focus:bg-[#FFFDF9] focus:outline-none"
                      />
                    </div>
                  ) : note.trim() ? (
                    <p className="mt-1.5 rounded-lg bg-[#F8F4EC] px-2.5 py-1 text-[11px] text-[#7B1E26]">
                      <span className="font-semibold">Note:</span> {note}
                    </p>
                  ) : null}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Order-Wide Notes & Special Instructions */}
      <div className="border-t border-[#E4D9C7] bg-[#F8F4EC]/55 px-5 py-4">
        <label
          htmlFor="order-wide-notes"
          className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.1em] text-[#1A1412]"
        >
          <span className="inline-flex items-center gap-1.5">
            <StickyNote className="h-3.5 w-3.5 text-[#B84228]" />
            Order Notes &amp; Kitchen Instructions
          </span>
          <span className="font-normal normal-case tracking-normal text-[#665B53]">
            Sent with order
          </span>
        </label>
        <textarea
          id="order-wide-notes"
          rows={2}
          value={customer.orderNotes}
          onChange={(e) => onUpdateCustomer({ orderNotes: e.target.value })}
          placeholder="Add allergies, cutlery request, spice preference, gate code, or special notes..."
          className="mt-2 w-full rounded-xl border border-[#E4D9C7] bg-[#FFFDF9] px-3 py-2 text-sm text-[#1A1412] placeholder-[#665B53]/70 focus:border-[#B84228] focus:outline-none focus:ring-2 focus:ring-[#B84228]/15"
        />
        <div className="mt-2 flex flex-wrap gap-1.5">
          {ORDER_NOTE_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => appendOrderChip(chip)}
              className="cursor-pointer rounded-full border border-[#E4D9C7] bg-[#FFFDF9] px-2.5 py-0.5 text-[11px] font-medium text-[#665B53] transition-colors hover:border-[#B84228] hover:text-[#B84228]"
            >
              + {chip}
            </button>
          ))}
        </div>
      </div>

      {/* Customer & Fulfillment Form */}
      <div className="space-y-3.5 border-t border-[#E4D9C7] px-5 py-4">
        <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#1A1412]">
          Fulfillment &amp; Customer Details
        </p>

        {/* Order Type Segmented Toggle */}
        <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#F1E9DA] p-1">
          {ORDER_TYPES.map((t) => {
            const active = customer.orderType === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onUpdateCustomer({ orderType: t.id })}
                className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-[#FFFDF9] text-[#B84228] shadow-xs'
                    : 'text-[#665B53] hover:text-[#1A1412]'
                }`}
              >
                {t.icon}
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Name & Phone */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div>
            <label htmlFor="cust-name" className="block text-xs font-medium text-[#665B53]">
              Full Name *
            </label>
            <input
              id="cust-name"
              type="text"
              value={customer.name}
              onChange={(e) => {
                onUpdateCustomer({ name: e.target.value });
                if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
              }}
              placeholder="e.g., Karim Hassan"
              className={`mt-1 w-full rounded-xl border bg-[#FFFDF9] px-3 py-2 text-sm text-[#1A1412] focus:outline-none focus:ring-2 ${
                errors.name
                  ? 'border-[#7B1E26] focus:ring-[#7B1E26]/15'
                  : 'border-[#E4D9C7] focus:border-[#B84228] focus:ring-[#B84228]/15'
              }`}
            />
            {errors.name && <p className="mt-1 text-[11px] text-[#7B1E26]">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="cust-phone" className="block text-xs font-medium text-[#665B53]">
              Phone / WhatsApp *
            </label>
            <input
              id="cust-phone"
              type="tel"
              value={customer.phone}
              onChange={(e) => {
                onUpdateCustomer({ phone: e.target.value });
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
              }}
              placeholder="+20 10 1234 5678"
              className={`mt-1 w-full rounded-xl border bg-[#FFFDF9] px-3 py-2 text-sm text-[#1A1412] focus:outline-none focus:ring-2 ${
                errors.phone
                  ? 'border-[#7B1E26] focus:ring-[#7B1E26]/15'
                  : 'border-[#E4D9C7] focus:border-[#B84228] focus:ring-[#B84228]/15'
              }`}
            />
            {errors.phone && <p className="mt-1 text-[11px] text-[#7B1E26]">{errors.phone}</p>}
          </div>
        </div>

        {/* Conditional Fields */}
        {customer.orderType === 'delivery' && (
          <div className="space-y-2.5">
            <div>
              <label htmlFor="cust-area" className="block text-xs font-medium text-[#665B53]">
                Area / District
              </label>
              <input
                id="cust-area"
                type="text"
                value={customer.area}
                onChange={(e) => onUpdateCustomer({ area: e.target.value })}
                placeholder="e.g., Zamalek, Maadi, New Cairo"
                className="mt-1 w-full rounded-xl border border-[#E4D9C7] bg-[#FFFDF9] px-3 py-2 text-sm text-[#1A1412] focus:border-[#B84228] focus:outline-none focus:ring-2 focus:ring-[#B84228]/15"
              />
            </div>
            <div>
              <label htmlFor="cust-address" className="block text-xs font-medium text-[#665B53]">
                Street Address, Building &amp; Apt *
              </label>
              <input
                id="cust-address"
                type="text"
                value={customer.address}
                onChange={(e) => {
                  onUpdateCustomer({ address: e.target.value });
                  if (errors.address) setErrors((prev) => ({ ...prev, address: '' }));
                }}
                placeholder="e.g., 14 Brazil St, Bldg 4, Floor 3, Apt 6"
                className={`mt-1 w-full rounded-xl border bg-[#FFFDF9] px-3 py-2 text-sm text-[#1A1412] focus:outline-none focus:ring-2 ${
                  errors.address
                    ? 'border-[#7B1E26] focus:ring-[#7B1E26]/15'
                    : 'border-[#E4D9C7] focus:border-[#B84228] focus:ring-[#B84228]/15'
                }`}
              />
              {errors.address && (
                <p className="mt-1 text-[11px] text-[#7B1E26]">{errors.address}</p>
              )}
            </div>
          </div>
        )}

        {customer.orderType === 'pickup' && (
          <div>
            <label htmlFor="cust-pickup-time" className="block text-xs font-medium text-[#665B53]">
              Preferred Pickup Time
            </label>
            <select
              id="cust-pickup-time"
              value={customer.pickupTime}
              onChange={(e) => onUpdateCustomer({ pickupTime: e.target.value })}
              className="mt-1 w-full rounded-xl border border-[#E4D9C7] bg-[#FFFDF9] px-3 py-2 text-sm text-[#1A1412] focus:border-[#B84228] focus:outline-none"
            >
              <option value="ASAP (25–35 mins)">ASAP (25–35 mins)</option>
              <option value="In 45 minutes">In 45 minutes</option>
              <option value="In 1 hour">In 1 hour</option>
              <option value="Tonight at 8:00 PM">Tonight at 8:00 PM</option>
            </select>
          </div>
        )}

        {customer.orderType === 'dine-in' && (
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label htmlFor="cust-table" className="block text-xs font-medium text-[#665B53]">
                Table Number
              </label>
              <input
                id="cust-table"
                type="text"
                value={customer.tableNumber}
                onChange={(e) => onUpdateCustomer({ tableNumber: e.target.value })}
                placeholder="e.g., Table 7"
                className="mt-1 w-full rounded-xl border border-[#E4D9C7] bg-[#FFFDF9] px-3 py-2 text-sm text-[#1A1412] focus:border-[#B84228] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="cust-guests" className="block text-xs font-medium text-[#665B53]">
                Party Size
              </label>
              <input
                id="cust-guests"
                type="number"
                min={1}
                max={20}
                value={customer.partySize}
                onChange={(e) => onUpdateCustomer({ partySize: e.target.value })}
                placeholder="2"
                className="mt-1 w-full rounded-xl border border-[#E4D9C7] bg-[#FFFDF9] px-3 py-2 text-sm text-[#1A1412] focus:border-[#B84228] focus:outline-none"
              />
            </div>
          </div>
        )}

        {/* Payment Method */}
        <div>
          <label htmlFor="cust-payment" className="block text-xs font-medium text-[#665B53]">
            Payment Preference
          </label>
          <select
            id="cust-payment"
            value={customer.paymentMethod}
            onChange={(e) =>
              onUpdateCustomer({ paymentMethod: e.target.value as PaymentMethod })
            }
            className="mt-1 w-full rounded-xl border border-[#E4D9C7] bg-[#FFFDF9] px-3 py-2 text-sm text-[#1A1412] focus:border-[#B84228] focus:outline-none"
          >
            {PAYMENT_METHODS.map((pm) => (
              <option key={pm} value={pm}>
                {pm}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Totals & Submit */}
      <div className="border-t border-[#E4D9C7] px-5 py-4">
        <div className="space-y-1.5 text-sm">
          <div className="flex justify-between text-[#665B53]">
            <span>Subtotal</span>
            <span className="font-medium text-[#1A1412] tabular-nums">
              {formatCurrency(totals.subtotal)}
            </span>
          </div>
          {customer.orderType === 'delivery' && (
            <div className="flex justify-between text-[#665B53]">
              <span>Delivery Fee</span>
              <span className="font-medium text-[#1A1412] tabular-nums">
                {totals.deliveryFee === 0 ? (
                  <span className="font-semibold text-[#3C5A3E]">FREE</span>
                ) : (
                  formatCurrency(totals.deliveryFee)
                )}
              </span>
            </div>
          )}
          <div className="flex justify-between border-t border-[#F1E9DA] pt-2 text-base font-bold text-[#1A1412]">
            <span>Total</span>
            <span className="text-[#B84228] tabular-nums">{formatCurrency(totals.total)}</span>
          </div>
        </div>

        {/* WhatsApp Message Preview Toggle */}
        <div className="mt-3">
          <button
            type="button"
            onClick={() => setShowPreview((p) => !p)}
            className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-[#E4D9C7] bg-[#F8F4EC] px-3 py-2 text-xs font-semibold text-[#665B53] hover:text-[#1A1412]"
          >
            <span>Preview WhatsApp Order Payload</span>
            {showPreview ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>

          {showPreview && (
            <div className="mt-2 rounded-xl border border-[#E4D9C7] bg-[#1A1412] p-3 text-[11px] leading-relaxed text-[#F8F4EC]">
              <pre className="whitespace-pre-wrap font-mono">{liveWhatsAppMessage}</pre>
            </div>
          )}
        </div>

        {/* Telegram Error */}
        {sendError && (
          <div className="mb-3 flex items-start gap-2 rounded-xl border border-[#7B1E26]/30 bg-[#7B1E26]/8 px-3.5 py-3 text-xs text-[#7B1E26]">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <p><span className="font-semibold">Send failed:</span> {sendError}</p>
          </div>
        )}

        {/* Submit CTA */}
        <button
          type="submit"
          disabled={sending}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#2CA5E0] px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-[#2CA5E0]/20 transition-all hover:bg-[#1A8FC7] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {sending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending to Kitchen…</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Send Order via Telegram</span>
            </>
          )}
        </button>

        <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#665B53]">
          <span className="inline-flex items-center gap-1">
            <MessageCircle className="h-3 w-3 text-[#2CA5E0]" />
            <span>Direct to kitchen — no editing</span>
          </span>
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex cursor-pointer items-center gap-1 font-semibold text-[#B84228] hover:underline"
          >
            {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            <span>{copied ? 'Copied' : 'Copy order text'}</span>
          </button>
        </div>
      </div>
    </form>
  );
};
