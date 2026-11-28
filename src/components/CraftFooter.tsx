import React from 'react';
import { Clock, Flame, MapPin, MessageCircle } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../data/menu';

export const CraftFooter: React.FC = () => {
  return (
    <footer
      id="our-craft"
      className="mt-16 border-t border-[#E4D9C7] bg-[#1A1412] text-[#F8F4EC]"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#B84228] text-white">
                <Flame className="h-4 w-4" />
              </div>
              <div>
                <p className="font-display text-xl font-bold tracking-wide text-[#FFFDF9]">
                  {RESTAURANT_CONFIG.name}
                </p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#D5C9B8]">
                  {RESTAURANT_CONFIG.tagline}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#D5C9B8]">
              Inspired by the classic Ocakbaşı grill houses of Gaziantep and Istanbul. Every
              skewer is hand-minced with traditional zırh blades, and our pide dough ferments
              slowly for 24 hours before hitting the stone hearth.
            </p>
          </div>

          <div id="whatsapp-ordering" className="space-y-3 text-sm">
            <h3 className="font-display text-lg font-semibold text-[#FFFDF9]">
              Kitchen Hours &amp; Locations
            </h3>
            <p className="flex items-center gap-2 text-[#D5C9B8]">
              <Clock className="h-4 w-4 shrink-0 text-[#E8A075]" />
              <span>{RESTAURANT_CONFIG.hours}</span>
            </p>
            <p className="flex items-center gap-2 text-[#D5C9B8]">
              <MapPin className="h-4 w-4 shrink-0 text-[#E8A075]" />
              <span>{RESTAURANT_CONFIG.location}</span>
            </p>
            <p className="text-xs leading-relaxed text-[#B5A897]">
              Orders placed here are compiled with your dish notes, order-wide instructions,
              and fulfillment details, then sent straight to our WhatsApp kitchen desk.
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#E8A075]">
                Direct WhatsApp Kitchen
              </p>
              <p className="mt-1.5 text-lg font-bold text-[#FFFDF9] tabular-nums">
                {RESTAURANT_CONFIG.whatsappDisplay}
              </p>
              <p className="mt-1 text-xs text-[#D5C9B8]">
                Questions about allergies, catering trays, or custom orders? Message us directly.
              </p>
            </div>
            <a
              href={`https://wa.me/${RESTAURANT_CONFIG.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-bold text-[#0F2918] transition-transform hover:scale-[1.02]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#B5A897] sm:flex-row">
          <p>© {new Date().getFullYear()} {RESTAURANT_CONFIG.name}. Afiyet Olsun!</p>
          <p>Authentic Turkish Cuisine • WhatsApp Order Dispatch</p>
        </div>
      </div>
    </footer>
  );
};
