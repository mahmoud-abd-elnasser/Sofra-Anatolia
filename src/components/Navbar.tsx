import React from 'react';
import { Flame, PhoneCall, ShoppingBag, Sparkles } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../data/menu';
import { formatCurrency } from '../utils/whatsapp';

interface NavbarProps {
  totalItems: number;
  totalAmount: number;
  onOpenCart: () => void;
  onJumpToMenu: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  totalItems,
  totalAmount,
  onOpenCart,
  onJumpToMenu,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E4D9C7] bg-[#F8F4EC]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B84228] text-[#FFFDF9] shadow-sm transition-transform group-hover:scale-105">
            <Flame className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <span className="font-display block text-xl font-bold tracking-wide text-[#1A1412] sm:text-2xl">
              {RESTAURANT_CONFIG.name}
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#665B53]">
              Turkish Ocakbaşı &amp; Fırın
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-7 text-sm font-medium text-[#665B53] md:flex">
          <button
            type="button"
            onClick={onJumpToMenu}
            className="cursor-pointer transition-colors hover:text-[#B84228]"
          >
            Menu
          </button>
          <a
            href="#our-craft"
            className="transition-colors hover:text-[#B84228]"
          >
            Our Craft
          </a>
          <a
            href="#whatsapp-ordering"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#B84228]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C7672E]" />
            WhatsApp Ordering
          </a>
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <a
            href={`https://wa.me/${RESTAURANT_CONFIG.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#E4D9C7] bg-[#FFFDF9] px-3.5 py-2 text-xs font-semibold text-[#1A1412] transition-colors hover:border-[#25D366] hover:text-[#1A7F3C] lg:inline-flex"
            title={`WhatsApp ${RESTAURANT_CONFIG.whatsappDisplay}`}
          >
            <PhoneCall className="h-3.5 w-3.5 shrink-0 text-[#1A7F3C]" />
            <span className="tabular-nums">{RESTAURANT_CONFIG.whatsappDisplay}</span>
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-[#1A1412] px-4 py-2 text-sm font-semibold text-[#FFFDF9] shadow-sm transition-all hover:bg-[#B84228] active:scale-[0.98]"
            aria-label="Open order basket"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">Order</span>
            {totalItems > 0 ? (
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#B84228] px-2 py-0.5 text-xs font-bold text-white tabular-nums">
                {totalItems}
                <span className="hidden text-white/80 md:inline">• {formatCurrency(totalAmount)}</span>
              </span>
            ) : (
              <span className="rounded-full bg-white/15 px-2 py-0.5 text-xs font-medium text-white/90">
                0
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
