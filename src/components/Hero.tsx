import React from 'react';
import { ArrowDownRight, Clock, Flame, MessageCircle, ShieldCheck, UtensilsCrossed } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../data/menu';

interface HeroProps {
  onExploreMenu: () => void;
  onSelectSignature: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreMenu, onSelectSignature }) => {
  return (
    <section id="top" className="relative overflow-hidden border-b border-[#E4D9C7] bg-[#1A1412] text-[#FFFDF9]">
      {/* Background image with rich editorial gradient */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-ocakbasi.webp"
          alt="Sizzling Turkish Ocakbaşı charcoal grill table with Adana kebabs, lavash bread, and copper mezze"
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1412] via-[#1A1412]/85 to-[#1A1412]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1412] via-transparent to-[#1A1412]/40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#F8F4EC] backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#25D366] shadow-[0_0_8px_#25D366]" />
            <span>Open Today • {RESTAURANT_CONFIG.hours}</span>
          </div>

          <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-tight text-[#FFFDF9] sm:text-5xl lg:text-6xl">
            Anatolian Fire,{' '}
            <span className="italic text-[#E8A075]">Handcrafted</span> Daily.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E9DFD1] sm:text-lg">
            Oak-charcoal Adana kebabs, blistered stone-oven pide, and vibrant Antep mezze made
            fresh to order. Customize every dish with kitchen notes and send your order straight
            to our kitchen on WhatsApp.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onExploreMenu}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#B84228] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#B84228]/30 transition-all hover:bg-[#C7672E] active:scale-[0.98]"
            >
              <span>Explore Full Menu</span>
              <ArrowDownRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onSelectSignature}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-[#FFFDF9] backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              <Flame className="h-4 w-4 text-[#E8A075]" />
              <span>Chef&apos;s Signatures</span>
            </button>
          </div>
        </div>

        {/* Bottom Craft & Ordering Highlights */}
        <div className="mt-12 grid grid-cols-1 gap-3 border-t border-white/15 pt-7 sm:grid-cols-3 sm:gap-6">
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-white/10 p-2 text-[#E8A075]">
              <UtensilsCrossed className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#FFFDF9]">100% Halal &amp; Charcoal Fired</p>
              <p className="text-xs text-[#D5C9B8]">Hand-minced zırh lamb &amp; wood-oven dough</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-white/10 p-2 text-[#E8A075]">
              <Clock className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#FFFDF9]">Dish &amp; Order Notes</p>
              <p className="text-xs text-[#D5C9B8]">Tailor spice, toppings &amp; packing per item</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-[#25D366]/20 p-2 text-[#6EE79B]">
              <MessageCircle className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#FFFDF9]">Direct WhatsApp Kitchen</p>
              <p className="text-xs text-[#D5C9B8]">Instant confirmation via {RESTAURANT_CONFIG.whatsappDisplay}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative subtle badge */}
      <div className="pointer-events-none hidden items-center gap-1.5 rounded-tl-2xl border-l border-t border-white/15 bg-[#1A1412]/80 px-4 py-2 text-[11px] font-medium text-[#D5C9B8] backdrop-blur-md lg:absolute lg:bottom-0 lg:right-0 lg:flex">
        <ShieldCheck className="h-3.5 w-3.5 text-[#6EE79B]" />
        <span>Free Delivery over {RESTAURANT_CONFIG.freeDeliveryThreshold.toLocaleString()} {RESTAURANT_CONFIG.currency}</span>
      </div>
    </section>
  );
};
