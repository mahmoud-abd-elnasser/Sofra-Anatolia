import React from 'react';
import { Clock, Flame, Leaf, Minus, Plus, Search, Sparkles, StickyNote, X } from 'lucide-react';
import { CATEGORIES } from '../data/menu';
import { CartItem, CategoryId, DietaryTag, MenuItem } from '../types';
import { formatCurrency } from '../utils/whatsapp';

interface MenuSectionProps {
  items: MenuItem[];
  activeCategory: CategoryId;
  onCategoryChange: (cat: CategoryId) => void;
  activeTag: DietaryTag | 'All';
  onTagChange: (tag: DietaryTag | 'All') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  cartMap: Record<string, CartItem>;
  onAddItem: (item: MenuItem) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onOpenDishModal: (item: MenuItem) => void;
}

const FILTER_TAGS: (DietaryTag | 'All')[] = [
  'All',
  'Signature',
  'Vegetarian',
  'Spicy',
  'Wood-Fired',
  'For 2',
];

export const MenuSection: React.FC<MenuSectionProps> = ({
  items,
  activeCategory,
  onCategoryChange,
  activeTag,
  onTagChange,
  searchQuery,
  onSearchChange,
  cartMap,
  onAddItem,
  onUpdateQty,
  onOpenDishModal,
}) => {
  return (
    <section id="menu-section" className="min-w-0">
      {/* Section Heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B84228]">
            Menümüz • Our Kitchen
          </p>
          <h2 className="font-display mt-1 text-3xl font-bold tracking-tight text-[#1A1412] sm:text-4xl">
            From the Hearth &amp; Stone Oven
          </h2>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#665B53]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search kebab, pide, baklava..."
            className="w-full rounded-full border border-[#E4D9C7] bg-[#FFFDF9] py-2.5 pl-10 pr-9 text-sm text-[#1A1412] placeholder-[#665B53]/75 shadow-xs focus:border-[#B84228] focus:outline-none focus:ring-2 focus:ring-[#B84228]/15"
            aria-label="Search menu dishes"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#665B53] hover:text-[#1A1412]"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Tabs */}
      <div className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onCategoryChange(cat.id)}
              className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 text-left transition-all ${
                isActive
                  ? 'border-[#1A1412] bg-[#1A1412] text-[#FFFDF9] shadow-sm'
                  : 'border-[#E4D9C7] bg-[#FFFDF9] text-[#1A1412] hover:border-[#B84228] hover:text-[#B84228]'
              }`}
            >
              <span className="text-sm font-semibold">{cat.label}</span>
              <span
                className={`ml-1.5 text-[11px] ${
                  isActive ? 'text-[#E8A075]' : 'text-[#665B53]'
                }`}
              >
                {cat.turkishLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Dietary / Style Quick Filters */}
      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-[#665B53]">Filter:</span>
        {FILTER_TAGS.map((tag) => {
          const isSelected = activeTag === tag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => onTagChange(tag)}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                isSelected
                  ? 'bg-[#B84228]/12 font-semibold text-[#B84228] ring-1 ring-[#B84228]/35'
                  : 'bg-[#F1E9DA]/70 text-[#665B53] hover:bg-[#F1E9DA] hover:text-[#1A1412]'
              }`}
            >
              {tag === 'Signature' && <Sparkles className="h-3 w-3" />}
              {tag === 'Vegetarian' && <Leaf className="h-3 w-3 text-[#3C5A3E]" />}
              {tag === 'Spicy' && <Flame className="h-3 w-3 text-[#B84228]" />}
              <span>{tag}</span>
            </button>
          );
        })}
      </div>

      {/* Dish Grid */}
      {items.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-[#D6C7B2] bg-[#FFFDF9] p-10 text-center">
          <p className="font-display text-2xl font-semibold text-[#1A1412]">
            No dishes match your filter
          </p>
          <p className="mt-1.5 text-sm text-[#665B53]">
            Try clearing your search or switching back to All Dishes.
          </p>
          <button
            type="button"
            onClick={() => {
              onCategoryChange('all');
              onTagChange('All');
              onSearchChange('');
            }}
            className="mt-4 cursor-pointer rounded-full bg-[#B84228] px-5 py-2 text-xs font-semibold text-white hover:bg-[#9D3620]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {items.map((item) => {
            const cartEntry = cartMap[item.id];
            const qty = cartEntry?.quantity ?? 0;
            const hasNote = Boolean(cartEntry?.note?.trim());

            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4D9C7] bg-[#FFFDF9] shadow-[0_6px_24px_-14px_rgba(26,20,18,0.18)] transition-all hover:border-[#C7672E]/50 hover:shadow-[0_12px_30px_-14px_rgba(184,66,40,0.22)]"
              >
                {/* Dish Image */}
                <button
                  type="button"
                  onClick={() => onOpenDishModal(item)}
                  className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden bg-[#F1E9DA] text-left focus:outline-none"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1412]/55 via-transparent to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                    {item.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold shadow-xs backdrop-blur-sm ${
                          tag === 'Signature'
                            ? 'bg-[#B84228] text-white'
                            : tag === 'Vegetarian'
                            ? 'bg-[#3C5A3E] text-white'
                            : tag === 'Spicy'
                            ? 'bg-[#7B1E26] text-white'
                            : 'bg-[#FFFDF9]/92 text-[#1A1412]'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Prep time */}
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#1A1412]/75 px-2.5 py-1 text-[11px] font-medium text-[#FFFDF9] backdrop-blur-sm">
                    <Clock className="h-3 w-3 text-[#E8A075]" />
                    {item.prepTime}
                  </span>
                </button>

                {/* Content */}
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenDishModal(item)}
                      className="cursor-pointer text-left focus:outline-none"
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B84228]">
                        {item.turkishName}
                      </p>
                      <h3 className="font-display mt-0.5 text-xl font-bold leading-snug text-[#1A1412] transition-colors group-hover:text-[#B84228]">
                        {item.name}
                      </h3>
                    </button>
                    <span className="shrink-0 text-base font-bold text-[#1A1412] tabular-nums">
                      {formatCurrency(item.price)}
                    </span>
                  </div>

                  <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[#665B53]">
                    {item.description}
                  </p>

                  {item.portion && (
                    <p className="mt-2.5 text-xs font-medium text-[#8C7E73]">
                      Portion: {item.portion}
                    </p>
                  )}

                  {/* Note Preview if set */}
                  {hasNote && (
                    <button
                      type="button"
                      onClick={() => onOpenDishModal(item)}
                      className="mt-2.5 flex w-full cursor-pointer items-center gap-1.5 rounded-lg border border-[#C7672E]/30 bg-[#F8F4EC] px-2.5 py-1.5 text-left text-xs text-[#7B1E26]"
                    >
                      <StickyNote className="h-3.5 w-3.5 shrink-0 text-[#B84228]" />
                      <span className="truncate font-medium">Note: {cartEntry.note}</span>
                    </button>
                  )}

                  {/* Actions */}
                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#F1E9DA] pt-3.5">
                    {qty === 0 ? (
                      <>
                        <button
                          type="button"
                          onClick={() => onOpenDishModal(item)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E4D9C7] bg-[#F8F4EC] px-3 py-2 text-xs font-semibold text-[#665B53] transition-colors hover:border-[#B84228] hover:text-[#B84228]"
                        >
                          <StickyNote className="h-3.5 w-3.5" />
                          <span>Add w/ Note</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onAddItem(item)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1A1412] px-4 py-2 text-xs font-semibold text-[#FFFDF9] transition-colors hover:bg-[#B84228] active:scale-[0.98]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>Add to Order</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => onOpenDishModal(item)}
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition-colors ${
                            hasNote
                              ? 'border-[#B84228]/40 bg-[#B84228]/10 text-[#B84228]'
                              : 'border-[#E4D9C7] bg-[#F8F4EC] text-[#665B53] hover:border-[#B84228] hover:text-[#B84228]'
                          }`}
                        >
                          <StickyNote className="h-3.5 w-3.5" />
                          <span>{hasNote ? 'Edit Note' : 'Add Note'}</span>
                        </button>

                        <div className="flex items-center rounded-full border border-[#E4D9C7] bg-[#F8F4EC] p-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#1A1412] transition-colors hover:bg-[#E4D9C7]"
                            aria-label={`Decrease quantity of ${item.name}`}
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-bold text-[#1A1412] tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[#B84228] text-white transition-colors hover:bg-[#9D3620]"
                            aria-label={`Increase quantity of ${item.name}`}
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
