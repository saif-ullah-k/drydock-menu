"use client";

import { useEffect, useState } from "react";
import { MenuItem } from "@/data/menu";
import DishImage from "./DishImage";

export default function DishModal({
  dish,
  onClose,
  onAdd,
}: {
  dish: MenuItem;
  onClose: () => void;
  onAdd: (item: MenuItem) => void;
}) {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) onAdd(dish);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in-up" onClick={onClose}>
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

      <div
        className="relative glass-strong rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden grid md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 backdrop-blur-sm hover:bg-black/80 flex items-center justify-center text-white"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Left — 3D dish */}
        <div className="relative bg-gradient-to-br from-[--navy] to-black p-6 md:p-10 flex items-center justify-center min-h-[300px]">
          <div className="w-full max-w-md">
            <DishImage image={dish.image} alt={dish.name} />
          </div>
        </div>

        {/* Right — Details */}
        <div className="p-6 md:p-10 overflow-y-auto max-h-[90vh]">
          <div className="flex flex-wrap gap-1.5 mb-4">
            {dish.popular && <span className="badge badge-gold">★ Popular</span>}
            {dish.chef && <span className="badge badge-chef">Chef's Special</span>}
            {dish.new && <span className="badge badge-new">New</span>}
          </div>

          <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-3">{dish.name}</h2>
          <div className="font-serif text-4xl gold-text font-bold mb-6">${dish.price}</div>

          <div className="h-px bg-gradient-to-r from-[--accent]/30 via-transparent to-transparent mb-6" />

          <p className="text-[--text-dim] leading-relaxed mb-8">{dish.description}</p>

          {/* Quantity selector */}
          <div className="mb-6">
            <label className="text-xs text-[--text-muted] uppercase tracking-wider mb-3 block">Quantity</label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="w-12 h-12 rounded-full bg-white/5 border border-[--border] hover:border-[--accent] flex items-center justify-center text-xl transition-colors"
              >
                −
              </button>
              <span className="font-serif text-3xl font-bold w-12 text-center">{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                className="w-12 h-12 rounded-full gold-bg text-black flex items-center justify-center text-xl font-bold hover:scale-110 transition-transform"
              >
                +
              </button>
            </div>
          </div>

          {/* Add button */}
          <button
            onClick={handleAdd}
            className="w-full btn-gold py-4 text-base flex items-center justify-center gap-3"
          >
            Add to Order
            <span className="font-serif">· ${(dish.price * qty).toFixed(2)}</span>
          </button>

          <p className="text-xs text-[--text-muted] text-center mt-4">
            Drag the dish to rotate 360°
          </p>
        </div>
      </div>
    </div>
  );
}
