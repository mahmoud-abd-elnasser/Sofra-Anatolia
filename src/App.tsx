import { useEffect, useMemo, useState } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { MENU_ITEMS } from './data/menu';
import { CartItem, CategoryId, CustomerDetails, DietaryTag, MenuItem } from './types';
import { computeOrderTotals, formatCurrency } from './utils/whatsapp';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { DishModal } from './components/DishModal';
import { OrderPanel } from './components/OrderPanel';
import { CraftFooter } from './components/CraftFooter';

const STORAGE_CART_KEY = 'sofra_anatolia_cart_v1';
const STORAGE_CUSTOMER_KEY = 'sofra_anatolia_customer_v1';

const DEFAULT_CUSTOMER: CustomerDetails = {
  name: '',
  phone: '',
  orderType: 'delivery',
  area: '',
  address: '',
  pickupTime: 'ASAP (25–35 mins)',
  tableNumber: '',
  partySize: '2',
  paymentMethod: 'Cash',
  orderNotes: '',
};

export function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [activeTag, setActiveTag] = useState<DietaryTag | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [customer, setCustomer] = useState<CustomerDetails>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CUSTOMER_KEY);
      return saved ? { ...DEFAULT_CUSTOMER, ...JSON.parse(saved) } : DEFAULT_CUSTOMER;
    } catch {
      return DEFAULT_CUSTOMER;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CUSTOMER_KEY, JSON.stringify(customer));
    } catch {
      // Ignore storage quota errors
    }
  }, [customer]);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (activeTag !== 'All' && !item.tags.includes(activeTag)) return false;
      if (query) {
        const haystack = `${item.name} ${item.turkishName} ${item.description} ${item.tags.join(
          ' '
        )}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }, [activeCategory, activeTag, searchQuery]);

  const cartMap = useMemo(() => {
    return cart.reduce<Record<string, CartItem>>((acc, entry) => {
      acc[entry.item.id] = entry;
      return acc;
    }, {});
  }, [cart]);

  const totalItems = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart]
  );

  const totals = useMemo(
    () => computeOrderTotals(cart, customer.orderType),
    [cart, customer.orderType]
  );

  const handleAddItem = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((e) => e.item.id === item.id);
      if (existing) {
        return prev.map((e) =>
          e.item.id === item.id ? { ...e, quantity: e.quantity + 1 } : e
        );
      }
      return [...prev, { item, quantity: 1, note: '' }];
    });
  };

  const handleSaveDishFromModal = (item: MenuItem, quantity: number, note: string) => {
    setCart((prev) => {
      const existing = prev.find((e) => e.item.id === item.id);
      if (existing) {
        return prev.map((e) =>
          e.item.id === item.id ? { ...e, quantity, note } : e
        );
      }
      return [...prev, { item, quantity, note }];
    });
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((e) =>
          e.item.id === id ? { ...e, quantity: e.quantity + delta } : e
        )
        .filter((e) => e.quantity > 0)
    );
  };

  const handleUpdateItemNote = (id: string, note: string) => {
    setCart((prev) =>
      prev.map((e) => (e.item.id === id ? { ...e, note } : e))
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((e) => e.item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleUpdateCustomer = (patch: Partial<CustomerDetails>) => {
    setCustomer((prev) => ({ ...prev, ...patch }));
  };

  const scrollToMenu = () => {
    const el = document.getElementById('menu-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectSignature = () => {
    setActiveCategory('all');
    setActiveTag('Signature');
    setSearchQuery('');
    scrollToMenu();
  };

  const handleOpenCart = () => {
    if (window.innerWidth >= 1024) {
      const el = document.getElementById('desktop-order-panel');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      setIsDrawerOpen(true);
    }
  };

  return (
    <div className="anatolian-pattern min-h-screen flex flex-col">
      <Navbar
        totalItems={totalItems}
        totalAmount={totals.total}
        onOpenCart={handleOpenCart}
        onJumpToMenu={scrollToMenu}
      />

      <Hero
        onExploreMenu={scrollToMenu}
        onSelectSignature={handleSelectSignature}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_420px]">
          <MenuSection
            items={filteredItems}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            activeTag={activeTag}
            onTagChange={setActiveTag}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            cartMap={cartMap}
            onAddItem={handleAddItem}
            onUpdateQty={handleUpdateQty}
            onOpenDishModal={(item) => setSelectedDish(item)}
          />

          {/* Sticky Desktop Order & WhatsApp Checkout Panel */}
          <aside
            id="desktop-order-panel"
            className="hidden lg:sticky lg:top-24 lg:block"
          >
            <OrderPanel
              cart={cart}
              customer={customer}
              onUpdateCustomer={handleUpdateCustomer}
              onUpdateQty={handleUpdateQty}
              onUpdateItemNote={handleUpdateItemNote}
              onRemoveItem={handleRemoveItem}
              onClearCart={handleClearCart}
            />
          </aside>
        </div>
      </main>

      <CraftFooter />

      {/* Mobile / Tablet Floating Bottom Order Bar */}
      {totalItems > 0 && !isDrawerOpen && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E4D9C7] bg-[#FFFDF9]/95 px-4 py-3 backdrop-blur-md lg:hidden">
          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            className="flex w-full cursor-pointer items-center justify-between rounded-full bg-[#B84228] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#B84228]/25 active:scale-[0.99]"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="h-4 w-4" />
              <span>
                View Order ({totalItems} {totalItems === 1 ? 'item' : 'items'})
              </span>
            </span>
            <span className="tabular-nums">{formatCurrency(totals.total)} →</span>
          </button>
        </div>
      )}

      {/* Mobile / Tablet Slide-Over Order Drawer */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#1A1412]/60 backdrop-blur-sm lg:hidden"
          onClick={() => setIsDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Order and WhatsApp Checkout"
        >
          <div
            className="relative h-full w-full max-w-md overflow-y-auto bg-[#F8F4EC] p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="font-display text-xl font-bold text-[#1A1412]">
                Order &amp; WhatsApp Checkout
              </span>
              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E4D9C7] bg-[#FFFDF9] text-[#1A1412]"
                aria-label="Close order drawer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <OrderPanel
              cart={cart}
              customer={customer}
              onUpdateCustomer={handleUpdateCustomer}
              onUpdateQty={handleUpdateQty}
              onUpdateItemNote={handleUpdateItemNote}
              onRemoveItem={handleRemoveItem}
              onClearCart={handleClearCart}
              onCloseDrawer={() => setIsDrawerOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Dish Customization & Kitchen Note Modal */}
      <DishModal
        item={selectedDish}
        initialQty={selectedDish ? cartMap[selectedDish.id]?.quantity ?? 0 : 0}
        initialNote={selectedDish ? cartMap[selectedDish.id]?.note ?? '' : ''}
        onClose={() => setSelectedDish(null)}
        onSave={handleSaveDishFromModal}
      />
    </div>
  );
}

export default App;
