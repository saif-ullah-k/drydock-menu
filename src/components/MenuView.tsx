"use client";

import { useState, useEffect, useRef } from "react";
import { menu, restaurant, MenuItem } from "@/data/menu";
import DishImage from "./DishImage";
import CartDrawer from "./CartDrawer";
import DishModal from "./DishModal";

interface CartItem extends MenuItem {
  qty: number;
}

export default function MenuView() {
  const [activeCategory, setActiveCategory] = useState(menu[0].id);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const categoryRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const addToCart = (item: MenuItem, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const updateQty = (id: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.id !== id));
    } else {
      setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)));
    }
  };

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const scrollToCategory = (id: string) => {
    setActiveCategory(id);
    categoryRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 250;
      for (const cat of menu) {
        const el = categoryRefs.current[cat.id];
        if (el) {
          const top = el.offsetTop;
          const bottom = top + el.offsetHeight;
          if (scrollY >= top && scrollY < bottom) {
            setActiveCategory(cat.id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen relative pb-32">
      <div className="ocean-bg" />

      {/* Hero */}
      <section className="relative h-[75vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img src={restaurant.coverImage} alt={restaurant.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[--bg]/50 via-[--bg]/80 to-[--bg]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[--bg]/70 via-transparent to-[--bg]/70" />
        </div>

        {/* Wave decorator */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[--bg] to-transparent z-10" />

        {/* Content */}
        <div className="relative z-10 text-center px-6 animate-fade-in-up">
          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[--accent]" />
            <span className="text-[--accent] text-sm tracking-[0.3em] uppercase font-medium">{restaurant.logo} Longboat Key</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[--accent]" />
          </div>

          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-none">
            <span className="gold-text">{restaurant.name}</span>
            <br />
            <span className="text-white">Waterfront</span>
          </h1>

          <p className="text-lg md:text-xl text-[--text-dim] max-w-xl mx-auto mb-8 leading-relaxed">
            {restaurant.tagline}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-[--text-dim]">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Open Now
            </span>
            <span className="w-px h-4 bg-[--border]" />
            <span>{restaurant.hours}</span>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a href="#menu" className="btn-gold">
              View Menu
            </a>
            <a href={`tel:${restaurant.phone}`} className="btn-ghost">
              📞 {restaurant.phone}
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-float">
          <span className="text-[10px] text-[--accent] uppercase tracking-[0.3em]">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-[--accent] to-transparent" />
        </div>
      </section>

      {/* Featured 3D showcase */}
      <section className="relative py-16 px-6 max-w-6xl mx-auto" id="menu">
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-[--accent] mb-3">Chef's Selection</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white">
            Featured <span className="gold-text">Dishes</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 stagger">
          {menu[0].items.slice(0, 3).map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedDish(item)}
              className="dish-card p-6 cursor-pointer group"
            >
              <div className="relative mb-6">
                <DishImage image={item.image} alt={item.name} />
              </div>
              <div className="flex items-center gap-2 mb-2">
                {item.popular && <span className="badge badge-gold">★ Popular</span>}
                {item.chef && <span className="badge badge-chef">Chef's</span>}
              </div>
              <h3 className="font-serif text-2xl font-bold text-white mb-2 group-hover:text-[--accent] transition-colors">
                {item.name}
              </h3>
              <p className="text-sm text-[--text-dim] leading-relaxed mb-4 line-clamp-2">{item.description}</p>
              <div className="flex items-center justify-between">
                <span className="font-serif text-2xl gold-text font-bold">${item.price}</span>
                <button
                  onClick={(e) => addToCart(item, e)}
                  className="w-11 h-11 rounded-full gold-bg text-black flex items-center justify-center text-xl font-bold hover:scale-110 transition-transform shadow-lg"
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Category nav */}
      <div className="sticky top-0 z-30 glass-strong py-4 mt-4">
        <div className="no-scrollbar max-w-6xl mx-auto overflow-x-auto flex gap-3 px-6">
          {menu.map((cat) => (
            <button
              key={cat.id}
              onClick={() => scrollToCategory(cat.id)}
              className={`cat-pill ${activeCategory === cat.id ? "active" : ""}`}
            >
              <span className="mr-1">{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Full menu */}
      <section className="max-w-6xl mx-auto px-6 py-12 space-y-20">
        {menu.map((cat) => (
          <div
            key={cat.id}
            ref={(el) => {
              categoryRefs.current[cat.id] = el;
            }}
            id={cat.id}
            className="scroll-mt-28"
          >
            <div className="mb-8 text-center">
              <div className="flex items-center justify-center gap-3 mb-3">
                <div className="h-px w-16 bg-gradient-to-r from-transparent to-[--accent]/50" />
                <span className="text-[--accent] text-2xl">{cat.icon}</span>
                <div className="h-px w-16 bg-gradient-to-l from-transparent to-[--accent]/50" />
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-white">
                {cat.name}
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {cat.items.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedDish(item)}
                  className="dish-card cursor-pointer group"
                >
                  <div className="relative aspect-[5/4] overflow-hidden">
                    {/* Glow under image */}
                    <div className="absolute inset-0 bg-gradient-radial from-[--accent]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-0" />

                    <img
                      src={item.image}
                      alt={item.name}
                      className="relative z-10 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                      style={{ filter: "brightness(1.05) saturate(1.15) contrast(1.05)" }}
                    />

                    {/* Light from top */}
                    <div
                      className="absolute inset-0 z-20 pointer-events-none"
                      style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.08) 0%, transparent 30%, transparent 55%, rgba(0,0,0,0.85) 100%)" }}
                    />

                    {/* Badges */}
                    <div className="absolute top-4 left-4 z-30 flex gap-1.5 flex-wrap">
                      {item.popular && <span className="badge badge-gold">★ Popular</span>}
                      {item.chef && <span className="badge badge-chef">Chef's</span>}
                      {item.new && <span className="badge badge-new">New</span>}
                    </div>

                    {/* Price floating */}
                    <div className="absolute bottom-4 right-4 z-30">
                      <div className="glass-strong rounded-2xl px-4 py-2 font-serif text-xl gold-text font-bold">
                        ${item.price}
                      </div>
                    </div>

                    {/* Title over image (bottom-left) */}
                    <div className="absolute bottom-4 left-4 right-24 z-30">
                      <h3 className="font-serif text-2xl font-bold text-white leading-tight drop-shadow-lg">
                        {item.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-5">
                    <p className="text-sm text-[--text-dim] leading-relaxed mb-4 line-clamp-2 italic">
                      {item.description}
                    </p>
                    <button
                      onClick={(e) => addToCart(item, e)}
                      className="w-full py-3 rounded-2xl bg-[--accent]/10 border border-[--accent]/30 text-[--accent] font-semibold text-sm hover:bg-[--accent] hover:text-black transition-all flex items-center justify-center gap-2 group/btn"
                    >
                      <span>Add to Order</span>
                      <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="border-t border-[--border] py-12 px-6 mt-20">
        <div className="max-w-6xl mx-auto text-center">
          <div className="font-serif text-3xl gold-text font-bold mb-3">{restaurant.fullName}</div>
          <p className="text-[--text-dim] mb-6">{restaurant.address}</p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-[--text-muted]">
            <a href={`tel:${restaurant.phone}`} className="hover:text-[--accent] transition-colors">📞 {restaurant.phone}</a>
            <span>·</span>
            <span>{restaurant.hours}</span>
          </div>
        </div>
      </footer>

      {/* Floating cart button */}
      {cartCount > 0 && (
        <button
          onClick={() => setCartOpen(true)}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 gold-bg text-black font-bold px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 hover:scale-105 transition-transform animate-pulse-ring"
        >
          <span className="bg-black/20 rounded-full w-7 h-7 flex items-center justify-center text-sm font-bold">{cartCount}</span>
          <span>View Order</span>
          <span className="font-serif text-lg">${cartTotal.toFixed(2)}</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" /></svg>
        </button>
      )}

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        updateQty={updateQty}
        total={cartTotal}
      />

      {selectedDish && (
        <DishModal
          dish={selectedDish}
          onClose={() => setSelectedDish(null)}
          onAdd={(item) => addToCart(item)}
        />
      )}
    </div>
  );
}
