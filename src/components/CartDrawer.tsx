"use client";

import { useState } from "react";
import { MenuItem, restaurant } from "@/data/menu";

interface CartItem extends MenuItem {
  qty: number;
}

export default function CartDrawer({
  open,
  onClose,
  cart,
  updateQty,
  total,
}: {
  open: boolean;
  onClose: () => void;
  cart: CartItem[];
  updateQty: (id: string, qty: number) => void;
  total: number;
}) {
  const [step, setStep] = useState<"cart" | "checkout" | "confirmed">("cart");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickup, setPickup] = useState("ASAP (~20 min)");
  const [note, setNote] = useState("");

  const tax = total * 0.08;
  const grandTotal = total + tax;

  const placeOrder = () => setStep("confirmed");

  const reset = () => {
    setStep("cart");
    setName("");
    setPhone("");
    setNote("");
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />

      <div className="relative glass-strong w-full sm:max-w-md sm:rounded-3xl rounded-t-3xl max-h-[92vh] overflow-hidden flex flex-col border border-[--accent]/20 animate-fade-in-up">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[--border] flex items-center justify-between bg-gradient-to-r from-[--accent]/5 to-transparent">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[--accent] mb-0.5">
              {step === "cart" && "Your Order"}
              {step === "checkout" && "Checkout"}
              {step === "confirmed" && "Confirmed"}
            </p>
            <h2 className="font-serif text-2xl font-bold text-white">
              {step === "cart" && "Ready to Order"}
              {step === "checkout" && "Almost There"}
              {step === "confirmed" && "See You Soon"}
            </h2>
          </div>
          <button
            onClick={step === "confirmed" ? reset : onClose}
            className="w-10 h-10 rounded-full bg-white/5 border border-[--border] hover:border-[--accent] hover:bg-[--accent]/10 flex items-center justify-center transition-all"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Cart step */}
        {step === "cart" && (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-3">
              {cart.length === 0 ? (
                <div className="py-16 text-center">
                  <div className="text-5xl mb-4">🍽️</div>
                  <p className="text-[--text-muted]">Your order is empty</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.03] border border-[--border]">
                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm text-white truncate">{item.name}</h4>
                      <p className="text-xs text-[--accent]">${item.price.toFixed(2)} each</p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <button
                          onClick={() => updateQty(item.id, item.qty - 1)}
                          className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-sm"
                        >
                          −
                        </button>
                        <span className="w-6 text-center text-sm font-semibold">{item.qty}</span>
                        <button
                          onClick={() => updateQty(item.id, item.qty + 1)}
                          className="w-6 h-6 rounded-full gold-bg text-black flex items-center justify-center text-sm font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <span className="font-serif text-lg font-bold gold-text flex-shrink-0">
                      ${(item.price * item.qty).toFixed(2)}
                    </span>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-[--border] px-6 py-5 space-y-2 bg-gradient-to-t from-[--accent]/5 to-transparent">
                <div className="flex justify-between text-sm text-[--text-dim]">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-[--text-dim]">
                  <span>Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-[--border] mt-2">
                  <span className="font-serif text-lg font-semibold text-white">Total</span>
                  <span className="font-serif text-2xl gold-text font-bold">${grandTotal.toFixed(2)}</span>
                </div>
                <button
                  onClick={() => setStep("checkout")}
                  className="w-full btn-gold py-3.5 mt-3"
                >
                  Continue to Checkout →
                </button>
              </div>
            )}
          </>
        )}

        {/* Checkout step */}
        {step === "checkout" && (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              <div>
                <label className="text-[10px] text-[--text-muted] uppercase tracking-wider mb-1.5 block">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="input-gold"
                />
              </div>

              <div>
                <label className="text-[10px] text-[--text-muted] uppercase tracking-wider mb-1.5 block">Phone</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 123-4567"
                  className="input-gold"
                />
              </div>

              <div>
                <label className="text-[10px] text-[--text-muted] uppercase tracking-wider mb-1.5 block">Pickup Time</label>
                <select
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  className="input-gold appearance-none cursor-pointer"
                >
                  <option>ASAP (~20 min)</option>
                  <option>In 30 min</option>
                  <option>In 1 hour</option>
                  <option>In 2 hours</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] text-[--text-muted] uppercase tracking-wider mb-1.5 block">Special Instructions</label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. allergies, preferences..."
                  rows={2}
                  className="input-gold resize-none"
                />
              </div>

              <div className="glass rounded-2xl p-4 mt-2">
                <div className="flex justify-between text-sm text-[--text-dim] mb-1">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-[--text-dim] mb-2 pb-2 border-b border-[--border]">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-serif text-lg text-white">Total</span>
                  <span className="font-serif text-2xl gold-text font-bold">${grandTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="border-t border-[--border] px-6 py-4 flex gap-3">
              <button
                onClick={() => setStep("cart")}
                className="btn-ghost py-3 px-5"
              >
                Back
              </button>
              <button
                onClick={placeOrder}
                disabled={!name || !phone}
                className="flex-1 btn-gold py-3 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Place Order · ${grandTotal.toFixed(2)}
              </button>
            </div>
          </>
        )}

        {/* Confirmed step */}
        {step === "confirmed" && (
          <div className="p-8 text-center">
            <div className="relative w-24 h-24 mx-auto mb-6">
              <div className="absolute inset-0 rounded-full bg-emerald-500/20 animate-pulse-ring" />
              <div className="relative w-24 h-24 rounded-full gold-bg flex items-center justify-center text-4xl text-black font-bold">
                ✓
              </div>
            </div>
            <p className="text-xs uppercase tracking-[0.3em] text-[--accent] mb-2">Order Placed</p>
            <h3 className="font-serif text-3xl font-bold text-white mb-3">Thank you!</h3>
            <p className="text-[--text-dim] text-sm mb-6 leading-relaxed">
              Your order will be ready in ~20 minutes.<br />
              We&apos;ll text you at {phone} when it&apos;s ready for pickup.
            </p>

            <div className="glass rounded-2xl p-5 mb-6">
              <p className="text-[10px] text-[--text-muted] uppercase tracking-wider mb-1">Order Number</p>
              <p className="font-serif text-2xl gold-text font-bold">#{Math.floor(Math.random() * 9000 + 1000)}</p>
            </div>

            <button onClick={reset} className="w-full btn-gold py-3.5">
              Done
            </button>

            <p className="text-[10px] text-[--text-muted] mt-4 leading-relaxed">
              This is a demo. Production version includes Stripe payments, order dashboard for staff, and SMS notifications.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
