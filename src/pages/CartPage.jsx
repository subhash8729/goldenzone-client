import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';

const FALLBACK_IMAGE =
  'https://pashupati.co/cdn/shop/files/B35A6888-45CE-4752-A4A2-7951A478EA61.jpg?v=1775994142&width=600';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, subtotal, total, totalItems } = useCart();
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', padding: '16px 14px 52px' }}>
      {/* Header matching reference: ← My Cart (2) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--color-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            padding: '6px'
          }}
        >
          <ArrowLeft size={20} strokeWidth={2.2} aria-hidden="true" />
        </button>
        <h1 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-text-primary)' }}>
          My Cart ({totalItems})
        </h1>
      </div>

      {cart.length === 0 ? (
        <div
          style={{
            backgroundColor: 'var(--color-white)',
            border: '1px solid var(--color-border)',
            borderRadius: '18px',
            padding: '48px 20px',
            textAlign: 'center',
            boxShadow: '0 4px 16px rgba(81, 1, 147, 0.04)'
          }}
        >
          <ShoppingBag size={40} color="var(--color-primary)" style={{ margin: '0 auto 12px' }} aria-hidden="true" />
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: '6px' }}>
            Your cart is empty
          </h2>
          <p style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)', marginBottom: '20px' }}>
            Explore our 1 gram gold-plated rings, chains, kadas, and balis.
          </p>
          <button type="button" onClick={() => navigate('/shop')} className="btn-purple" style={{ padding: '11px 24px', fontSize: '0.86rem' }}>
            Start Shopping
          </button>
        </div>
      ) : (
        <>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '18px' }}>
            {cart.map((item) => (
              <div
                key={item.id}
                style={{
                  backgroundColor: 'var(--color-white)',
                  borderRadius: '16px',
                  border: '1px solid var(--color-border)',
                  padding: '12px',
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'center',
                  boxShadow: '0 2px 10px rgba(81, 1, 147, 0.03)'
                }}
              >
                <img
                  src={item.image || FALLBACK_IMAGE}
                  alt={item.name}
                  style={{
                    width: '74px',
                    height: '74px',
                    borderRadius: '12px',
                    objectFit: 'contain',
                    backgroundColor: 'var(--color-white)',
                    border: '1px solid var(--color-border)',
                    padding: '4px',
                    flexShrink: 0
                  }}
                />

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                    <h2 style={{ fontSize: '0.90rem', fontWeight: 700, color: 'var(--color-text-primary)', lineHeight: 1.3 }}>
                      {item.name}
                    </h2>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Remove ${item.name}`}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--color-text-secondary)',
                        cursor: 'pointer',
                        padding: '4px',
                        flexShrink: 0
                      }}
                    >
                      <Trash2 size={16} aria-hidden="true" />
                    </button>
                  </div>

                  <p style={{ fontSize: '0.88rem', fontWeight: 800, color: 'var(--color-primary)', marginTop: '2px' }}>
                    ₹{Number(item.price || 0).toLocaleString('en-IN')}
                  </p>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        border: '1px solid var(--color-border)',
                        borderRadius: '9999px',
                        backgroundColor: 'var(--color-bg-light)',
                        padding: '2px'
                      }}
                    >
                      <button
                        type="button"
                        aria-label={`Decrease ${item.name} quantity`}
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        style={{
                          border: 'none',
                          background: 'transparent',
                          padding: '5px 10px',
                          cursor: 'pointer',
                          color: 'var(--color-primary)',
                          display: 'flex',
                          alignItems: 'center'
                        }}
                      >
                        <Minus size={12} aria-hidden="true" />
                      </button>
                      <span style={{ fontSize: '0.82rem', fontWeight: 700, minWidth: '22px', textAlign: 'center', color: 'var(--color-text-primary)' }}>
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase ${item.name} quantity`}
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        style={{
                          border: 'none',
                          background: 'transparent',
                          padding: '5px 10px',
                          cursor: 'pointer',
                          color: 'var(--color-primary)',
                          display: 'flex',
                          alignItems: 'center'
                        }}
                      >
                        <Plus size={12} aria-hidden="true" />
                      </button>
                    </div>

                    <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                      ₹{(Number(item.price || 0) * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Card */}
          <div
            style={{
              backgroundColor: 'var(--color-white)',
              borderRadius: '16px',
              border: '1px solid var(--color-border)',
              padding: '16px',
              marginBottom: '18px'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>
              <span>Subtotal ({totalItems} {totalItems === 1 ? 'item' : 'items'})</span>
              <span style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', color: 'var(--color-text-secondary)', marginBottom: '12px' }}>
              <span>Shipping</span>
              <span style={{ fontWeight: 700, color: 'var(--color-primary)' }}>FREE</span>
            </div>
            <div
              style={{
                borderTop: '1px solid var(--color-border)',
                paddingTop: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline'
              }}
            >
              <span style={{ fontSize: '0.96rem', fontWeight: 800, color: 'var(--color-text-primary)' }}>Total Amount</span>
              <span style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--color-primary)' }}>₹{total.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/checkout')}
            className="btn-purple"
            style={{
              width: '100%',
              minHeight: '50px',
              fontSize: '0.94rem',
              fontWeight: 700,
              boxShadow: '0 6px 18px rgba(81, 1, 147, 0.22)'
            }}
          >
            Proceed to Checkout <ArrowRight size={17} aria-hidden="true" />
          </button>
        </>
      )}
    </div>
  );
}
