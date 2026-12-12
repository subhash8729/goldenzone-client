import React from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { X, Trash2, Plus, Minus, ArrowRight, ShieldCheck } from 'lucide-react';

const FALLBACK_IMAGE =
  'https://pashupati.co/cdn/shop/files/B35A6888-45CE-4752-A4A2-7951A478EA61.jpg?v=1775994142&width=600';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    subtotal,
    total,
    totalItems
  } = useCart();

  const navigate = useNavigate();

  const handleProceedToCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  if (typeof document === 'undefined') return null;

  const drawerContent = (
    <>
      <div
        className={`drawer-backdrop ${isCartOpen ? 'open' : ''}`}
        style={{ zIndex: 99990 }}
        onClick={closeCart}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={`drawer-panel-right ${isCartOpen ? 'open' : ''}`}
        style={{ zIndex: 99991 }}
      >
        {/* Header */}
        <div
          style={{
            padding: '14px 18px',
            backgroundColor: 'var(--color-white)',
            borderBottom: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--color-text-primary)' }}>
              My Cart ({totalItems})
            </h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {cart.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  closeCart();
                  navigate('/cart');
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  color: 'var(--color-primary)',
                  cursor: 'pointer',
                  textDecoration: 'underline'
                }}
              >
                Full View
              </button>
            )}
            <button
              type="button"
              onClick={closeCart}
              aria-label="Close cart"
              style={{ background: 'none', border: 'none', color: 'var(--color-text-secondary)', cursor: 'pointer', padding: '4px' }}
            >
              <X size={21} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Shipping Strip */}
        <div
          style={{
            backgroundColor: 'var(--color-surface-purple)',
            color: 'var(--color-primary)',
            padding: '7px 14px',
            fontSize: '0.72rem',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px'
          }}
        >
          <ShieldCheck size={14} color="var(--color-primary)" aria-hidden="true" /> Free Insured Delivery across India
        </div>

        {/* Cart Items */}
        <div style={{ maxHeight: '46vh', overflowY: 'auto', padding: '14px 16px', flexShrink: 1 }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '36px 16px', color: 'var(--color-text-secondary)' }}>
              <p style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: '4px' }}>
                Your cart is empty
              </p>
              <p style={{ fontSize: '0.80rem', marginBottom: '18px' }}>
                Explore our 1 gram gold-plated rings, chains, kadas, and balis.
              </p>
              <button
                type="button"
                onClick={() => {
                  closeCart();
                  navigate('/shop');
                }}
                className="btn-purple"
                style={{ padding: '9px 22px', fontSize: '0.84rem' }}
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {cart.map((item) => (
                <div
                  key={item.id}
                  style={{
                    backgroundColor: 'var(--color-white)',
                    borderRadius: '14px',
                    border: '1px solid var(--color-border)',
                    padding: '10px',
                    display: 'flex',
                    gap: '12px',
                    alignItems: 'center'
                  }}
                >
                  <img
                    src={item.image || FALLBACK_IMAGE}
                    alt={item.name}
                    style={{
                      width: '64px',
                      height: '64px',
                      objectFit: 'contain',
                      borderRadius: '10px',
                      backgroundColor: 'var(--color-white)',
                      border: '1px solid var(--color-border)',
                      padding: '4px',
                      flexShrink: 0
                    }}
                  />

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '6px' }}>
                      <h3 style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--color-text-primary)', lineHeight: 1.25 }}>
                        {item.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name}`}
                        style={{ background: 'none', border: 'none', color: 'var(--color-text-secondary)', cursor: 'pointer', padding: '2px' }}
                      >
                        <Trash2 size={15} aria-hidden="true" />
                      </button>
                    </div>

                    <p style={{ fontSize: '0.84rem', fontWeight: 800, color: 'var(--color-primary)', marginTop: '2px', marginBottom: '6px' }}>
                      ₹{Number(item.price || 0).toLocaleString('en-IN')}
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          border: '1px solid var(--color-border)',
                          borderRadius: '9999px',
                          backgroundColor: 'var(--color-bg-light)'
                        }}
                      >
                        <button
                          type="button"
                          aria-label={`Decrease ${item.name} quantity`}
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          style={{
                            border: 'none',
                            background: 'transparent',
                            padding: '4px 9px',
                            cursor: 'pointer',
                            color: 'var(--color-primary)',
                            display: 'flex',
                            alignItems: 'center'
                          }}
                        >
                          <Minus size={12} aria-hidden="true" />
                        </button>
                        <span style={{ fontSize: '0.78rem', fontWeight: 700, minWidth: '18px', textAlign: 'center', color: 'var(--color-text-primary)' }}>
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase ${item.name} quantity`}
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          style={{
                            border: 'none',
                            background: 'transparent',
                            padding: '4px 9px',
                            cursor: 'pointer',
                            color: 'var(--color-primary)',
                            display: 'flex',
                            alignItems: 'center'
                          }}
                        >
                          <Plus size={12} aria-hidden="true" />
                        </button>
                      </div>

                      <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                        ₹{(Number(item.price || 0) * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Summary */}
        {cart.length > 0 && (
          <div
            style={{
              padding: '14px 18px 18px',
              backgroundColor: 'var(--color-white)',
              borderTop: '1px solid var(--color-border)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.82rem', color: 'var(--color-text-secondary)' }}>
              <span>Subtotal ({totalItems} {totalItems === 1 ? 'item' : 'items'})</span>
              <span style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '0.82rem', color: 'var(--color-text-secondary)' }}>
              <span>Shipping</span>
              <span style={{ color: 'var(--color-primary)', fontWeight: 700 }}>FREE</span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '14px',
                fontSize: '1.02rem',
                fontWeight: 800,
                color: 'var(--color-primary)',
                borderTop: '1px solid var(--color-border)',
                paddingTop: '10px'
              }}
            >
              <span>Total Amount</span>
              <span>₹{total.toLocaleString('en-IN')}</span>
            </div>

            <button
              type="button"
              onClick={handleProceedToCheckout}
              className="btn-purple"
              style={{
                width: '100%',
                minHeight: '48px',
                fontSize: '0.90rem',
                fontWeight: 700
              }}
            >
              Proceed to Checkout <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </>
  );

  return createPortal(drawerContent, document.body);
}
