import React, { useEffect, useState } from 'react';
import { Clock, Flame, Minus, Plus, StickyNote, X } from 'lucide-react';
import { DISH_NOTE_CHIPS } from '../data/menu';
import { MenuItem } from '../types';
import { formatCurrency } from '../utils/whatsapp';

interface DishModalProps {
  item: MenuItem | null;
  initialQty: number;
  initialNote: string;
  onClose: () => void;
  onSave: (item: MenuItem, quantity: number, note: string) => void;
}

export const DishModal: React.FC<DishModalProps> = ({
  item,
  initialQty,
  initialNote,
  onClose,
  onSave,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (item) {
      setQuantity(initialQty > 0 ? initialQty : 1);
      setNote(initialNote || '');
    }
  }, [item, initialQty, initialNote]);

  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  const appendChip = (chip: string) => {
    setNote((prev) => {
      const trimmed = prev.trim();
      if (!trimmed) return chip;
      if (trimmed.toLowerCase().includes(chip.toLowerCase())) return prev;
      return `${trimmed}, ${chip}`;
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#1A1412]/65 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
    >
      <div
        className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-3xl border border-[#E4D9C7] bg-[#FFFDF9] shadow-2xl sm:max-w-lg sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Dish Header Image */}
        <div className="relative h-48 w-full overflow-hidden bg-[#F1E9DA] sm:h-52">
          <img
            src={item.image}
            alt={item.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1412]/70 via-transparent to-transparent" />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3.5 top-3.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#1A1412]/70 text-white backdrop-blur-sm transition-colors hover:bg-[#B84228]"
            aria-label="Close dish details"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap items-center gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[#FFFDF9]/92 px-2.5 py-0.5 text-[11px] font-semibold text-[#1A1412] shadow-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B84228]">
                {item.turkishName}
              </p>
              <h2
                id="dish-modal-title"
                className="font-display mt-0.5 text-2xl font-bold text-[#1A1412] sm:text-3xl"
              >
                {item.name}
              </h2>
            </div>
            <p className="shrink-0 text-lg font-bold text-[#B84228] tabular-nums">
              {formatCurrency(item.price)}
            </p>
          </div>

          <p className="mt-2.5 text-sm leading-relaxed text-[#665B53]">{item.description}</p>

          <div className="mt-4 flex flex-wrap items-center gap-4 border-y border-[#E4D9C7] py-2.5 text-xs font-medium text-[#665B53]">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#C7672E]" />
              Prep: {item.prepTime}
            </span>
            {item.portion && <span>Portion: {item.portion}</span>}
            {item.spiceLevel && (
              <span className="inline-flex items-center gap-1">
                <Flame className="h-3.5 w-3.5 text-[#B84228]" />
                Spice: {item.spiceLevel}
              </span>
            )}
          </div>

          {/* Kitchen Note Input */}
          <div className="mt-5">
            <label
              htmlFor="dish-kitchen-note"
              className="flex items-center gap-1.5 text-sm font-semibold text-[#1A1412]"
            >
              <StickyNote className="h-4 w-4 text-[#B84228]" />
              Kitchen Note for This Dish <span className="font-normal text-[#665B53]">(optional)</span>
            </label>
            <textarea
              id="dish-kitchen-note"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g., No onions, extra sumac, mild spice, sauces on the side..."
              className="mt-2 w-full rounded-xl border border-[#E4D9C7] bg-[#F8F4EC] px-3.5 py-2.5 text-sm text-[#1A1412] placeholder-[#665B53]/70 focus:border-[#B84228] focus:bg-[#FFFDF9] focus:outline-none focus:ring-2 focus:ring-[#B84228]/15"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {DISH_NOTE_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => appendChip(chip)}
                  className="cursor-pointer rounded-full border border-[#E4D9C7] bg-[#F8F4EC] px-2.5 py-1 text-[11px] font-medium text-[#665B53] transition-colors hover:border-[#B84228] hover:text-[#B84228]"
                >
                  + {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity + Save Footer */}
          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center rounded-full border border-[#E4D9C7] bg-[#F8F4EC] p-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#1A1412] transition-colors hover:bg-[#E4D9C7]"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-9 text-center text-sm font-bold text-[#1A1412] tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#1A1412] transition-colors hover:bg-[#E4D9C7]"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onSave(item, quantity, note);
                onClose();
              }}
              className="flex-1 cursor-pointer rounded-full bg-[#B84228] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#9D3620] active:scale-[0.99]"
            >
              {initialQty > 0 ? 'Update Dish' : 'Add to Order'} •{' '}
              <span className="tabular-nums">{formatCurrency(item.price * quantity)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
