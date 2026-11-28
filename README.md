# SOFRA ANATOLIA — Turkish Ocakbaşı & Stone Oven Restaurant App

A responsive React + TypeScript + Tailwind CSS web application for an authentic Turkish restaurant (**Sofra Anatolia**), featuring a curated Anatolian menu, **dish-level and order-wide kitchen notes**, full customer & fulfillment data collection, and **one-click WhatsApp order dispatch** to **`+201277616291`**.

---

## Key Features

- **Authentic Turkish Menu (`21` dishes across `5` categories)**
  - **Mezze & Starters (Mezeler):** Istanbul Mezze Tasting, Warm Hummus with Pastırma, Smoky Charcoal Babaganoush, Crispy Cheese Sigara Böreği.
  - **Charcoal Ocakbaşı (Kebaplar):** Signature Adana Kebap, Bursa İskender Kebap, Smoky Urfa Kebap, Marinated Chicken Şiş, Chargrilled Lamb Chops, Sofra Mixed Ocakbaşı Feast.
  - **Stone Oven Pide & Lahmacun (Fırından):** Minced Beef & Kaşar Pide, Spiced Sucuk & Egg Pide, Antep Crisp Lahmacun, Spinach & White Cheese Pide.
  - **Salads & Sides (Salatalar):** Turkish Shepherd's Salad, Gavurdağı Walnut Salad, Buttered Orzo Rice Pilav.
  - **Baklava & Drinks (Tatlı & İçecek):** Gaziantep Pistachio Baklava, Hot Cheese Künefe & Kaymak, Chilled House-Churned Ayran, Rize Turkish Tea Service.
- **Search & Dietary Filtering**
  - Instant search across English names, Turkish names, descriptions, and tags.
  - Category pill navigation and dietary/style quick filters (`Signature`, `Vegetarian`, `Spicy`, `Wood-Fired`, `For 2`).
- **Two-Level Order Notes**
  - **Per-Dish Kitchen Notes:** Attach preparation notes to individual items via the dish modal or inline inside the order basket, with quick-tap chips (`No onions`, `Extra sumac`, `Mild spice`, `Extra crispy`, `Sauces on side`, `Well done`).
  - **Order-Wide Notes & Special Instructions:** Add general instructions (allergies, cutlery, sauce packing, gate/delivery notes) using the dedicated textarea and quick-tap chips (`Include cutlery & napkins`, `Pack sauces separately`, `Extra warm lavash bread`, `Less spicy overall`, `Ring doorbell gently`).
- **Fulfillment & Customer Data Collection**
  - Supports **Delivery**, **Pickup (Takeaway)**, and **Dine-In Table** modes with dynamic required fields:
    - Full Name & Phone/WhatsApp (required)
    - Area/District & Street Address/Building/Apt (required for Delivery)
    - Preferred Pickup Time (for Pickup)
    - Table Number & Party Size (for Dine-In)
    - Payment Preference (`Cash`, `Card on Arrival`, `InstaPay / Mobile Wallet`)
  - Automatic delivery fee calculation (`45 EGP`, waived automatically for orders of `1,200 EGP` or more) with a live progress bar.
  - Persistent cart and customer info stored in `localStorage`.
- **Direct WhatsApp Checkout (`+201277616291`)**
  - Compiles a structured, readable WhatsApp order message containing a generated order reference (`#SA-XXXX`), timestamp, order type, customer details, itemized breakdown with per-dish notes, order-wide instructions, and totals.
  - Includes an expandable **Preview WhatsApp Order Payload** viewer, a **Copy order text** fallback button, and a **Send Order to WhatsApp** CTA opening `https://wa.me/201277616291?text=...`.
- **Responsive Design**
  - **Desktop (`lg+`):** Two-column layout with a sticky right-hand Order & WhatsApp Checkout sidebar.
  - **Mobile & Tablet (`< lg`):** Floating bottom order summary bar that opens a full-height slide-over checkout drawer.

---

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 7 (`@vitejs/plugin-react`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React (`lucide-react`)
- **Typography:** Cormorant Garamond (display serif) & Plus Jakarta Sans (UI/body)

---

## Project Structure

```text
├── index.html                  # Document entry & Google Fonts
├── package.json                # Scripts & dependencies
├── public/
│   └── images/                 # Turkish cuisine photography assets
│       ├── adana-kebab.jpg
│       ├── baklava-tea.jpg
│       ├── hero-ocakbasi.jpg
│       ├── mezze-platter.jpg
│       └── turkish-pide.jpg
└── src/
    ├── App.tsx                 # Root state, localStorage persistence & responsive shell
    ├── index.css               # Tailwind v4 theme variables & Anatolian background pattern
    ├── main.tsx                # React root mount
    ├── types.ts                # TypeScript interfaces for menu, cart & customer details
    ├── components/
    │   ├── CraftFooter.tsx     # Kitchen hours, locations & direct WhatsApp link
    │   ├── DishModal.tsx       # Dish detail modal with quantity & per-dish note editor
    │   ├── Hero.tsx            # Editorial Ocakbaşı hero banner & craft highlights
    │   ├── MenuSection.tsx     # Search, category tabs, dietary filters & menu grid
    │   ├── Navbar.tsx          # Sticky top header with brand, WhatsApp link & cart trigger
    │   └── OrderPanel.tsx      # Cart items, dish/order notes, customer form & WhatsApp dispatch
    ├── data/
    │   └── menu.ts             # Restaurant config, categories, 21 menu items & note chips
    └── utils/
        └── whatsapp.ts         # Currency formatting, totals, WhatsApp message & wa.me URL builder
```

---

## Getting Started

### Prerequisites

- Node.js `v18+` (tested with `v25.8.2`)
- npm

### Installation & Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open `http://localhost:5173` in your browser.

### Production Build

```bash
npm run build
npm run preview
```

---

## Configuration

Restaurant details and the destination WhatsApp number are centralized in `src/data/menu.ts` under `RESTAURANT_CONFIG`:


