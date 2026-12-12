import React from 'react';
import { Check, CreditCard } from 'lucide-react';

const FALLBACK_IMAGE =
  'https://pashupati.co/cdn/shop/files/B35A6888-45CE-4752-A4A2-7951A478EA61.jpg?v=1775994142&width=600';

export default function OrderTracker({ order }) {
  if (!order) return null;

  const statusLabel = order.is_delivered ? 'Delivered' : order.is_shipped ? 'Shipped' : 'Ordered';
  const statusBg = order.is_delivered ? 'var(--color-primary)' : order.is_shipped ? 'var(--color-surface-purple)' : 'var(--color-surface-purple)';
  const statusColor = order.is_delivered ? 'var(--color-white)' : 'var(--color-primary)';

  const steps = [
    {
      id: 1,
      title: 'Ordered',
      subtitle: 'Order placed & confirmed',
      isCompleted: true,
      timestamp: order.formatted_date || order.created_at
    },
    {
      id: 2,
      title: 'Shipped',
      subtitle: order.is_shipped ? 'Handed to delivery partner' : 'In packaging / dispatch queue',
      isCompleted: Boolean(order.is_shipped),
      timestamp: order.formatted_shipped_date || null
    },
    {
      id: 3,
      title: 'Delivered',
      subtitle: order.is_delivered ? 'Delivered successfully' : 'Estimated in 2 – 4 days',
      isCompleted: Boolean(order.is_delivered),
      timestamp: order.formatted_delivered_date || null
    }
  ];

  const isCod = order.payment_mode === 'COD';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px' }}>
      {/* Order Status & Vertical Timeline Card */}
      <div
        style={{
          backgroundColor: 'var(--color-white)',
          borderRadius: '18px',
          border: '1px solid var(--color-border)',
          padding: '18px 16px',
          boxShadow: '0 4px 16px rgba(81, 1, 147, 0.04)'
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '18px',
            flexWrap: 'wrap'
          }}
        >
          <h2 style={{ fontSize: '1.05rem', color: 'var(--color-text-primary)', fontWeight: 800 }}>
            Order #{order.order_number}
          </h2>
          <span
            style={{
              backgroundColor: statusBg,
              color: statusColor,
              border: '1px solid var(--color-border)',
              padding: '4px 12px',
              borderRadius: '9999px',
              fontSize: '0.74rem',
              fontWeight: 700
            }}
          >
            {statusLabel}
          </span>
        </div>

        {/* Vertical Stepper */}
        <div style={{ position: 'relative', paddingLeft: '32px' }}>
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '10px',
              top: '12px',
              bottom: '22px',
              width: '2px',
              backgroundColor: 'var(--color-border)'
            }}
          />

          {steps.map((st, idx) => {
            const isDone = st.isCompleted;
            return (
              <div
                key={st.id}
                style={{
                  position: 'relative',
                  marginBottom: idx === steps.length - 1 ? 0 : '20px'
                }}
              >
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '-32px',
                    top: '1px',
                    width: '22px',
                    height: '22px',
                    borderRadius: '50%',
                    backgroundColor: isDone ? 'var(--color-primary)' : 'var(--color-white)',
                    border: isDone ? '2px solid var(--color-primary)' : '2px solid var(--color-border)',
                    color: 'var(--color-white)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 2
                  }}
                >
                  {isDone && <Check size={13} strokeWidth={3} />}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
                  <h3 style={{ fontSize: '0.90rem', fontWeight: isDone ? 800 : 600, color: isDone ? 'var(--color-text-primary)' : 'var(--color-text-secondary)' }}>
                    {st.title}
                  </h3>
                  {st.timestamp && (
                    <span style={{ fontSize: '0.72rem', color: 'var(--color-text-secondary)' }}>
                      {st.timestamp}
                    </span>
                  )}
                </div>
                <p style={{ fontSize: '0.76rem', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
                  {st.subtitle}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Items Card */}
      {order.items && order.items.length > 0 && (
        <div
          style={{
            backgroundColor: 'var(--color-white)',
            borderRadius: '18px',
            border: '1px solid var(--color-border)',
            padding: '16px',
            boxShadow: '0 2px 10px rgba(81, 1, 147, 0.03)'
          }}
        >
          <h3 style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--color-text-primary)', marginBottom: '12px' }}>
            Items ({order.items.length})
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {order.items.map((it) => (
              <div key={it.id} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <img
                  src={it.product_image || FALLBACK_IMAGE}
                  alt={it.product_name}
                  style={{
                    width: '54px',
                    height: '54px',
                    borderRadius: '10px',
                    objectFit: 'contain',
                    backgroundColor: 'var(--color-white)',
                    border: '1px solid var(--color-border)',
                    padding: '3px',
                    flexShrink: 0
                  }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--color-text-primary)', lineHeight: 1.25 }}>
                    {it.product_name}
                  </p>
                  <p style={{ fontSize: '0.74rem', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
                    Qty: {it.quantity}
                  </p>
                </div>
                <span style={{ fontSize: '0.90rem', fontWeight: 800, color: 'var(--color-primary)' }}>
                  ₹{(Number(it.unit_price || 0) * it.quantity).toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Payment Card */}
      <div
        style={{
          backgroundColor: 'var(--color-white)',
          borderRadius: '18px',
          border: '1px solid var(--color-border)',
          padding: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <CreditCard size={20} color="var(--color-primary)" aria-hidden="true" />
          <div>
            <p style={{ fontSize: '0.88rem', fontWeight: 800, color: 'var(--color-text-primary)' }}>Payment</p>
            <p style={{ fontSize: '0.76rem', color: 'var(--color-text-secondary)' }}>
              {isCod
                ? `COD (₹${Number(order.advance_amount || 0).toLocaleString('en-IN')} paid, ₹${Number(
                    order.remaining_cod_amount || 0
                  ).toLocaleString('en-IN')} on delivery)`
                : 'Online (Prepaid)'}
            </p>
          </div>
        </div>

        <span
          style={{
            backgroundColor: order.payment_status === 'PAID' ? 'var(--color-surface-purple)' : 'var(--color-bg-light)',
            color: order.payment_status === 'PAID' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
            border: '1px solid var(--color-border)',
            padding: '4px 12px',
            borderRadius: '9999px',
            fontSize: '0.74rem',
            fontWeight: 700
          }}
        >
          {order.payment_status === 'PAID' ? 'Paid' : order.payment_status}
        </span>
      </div>

      {/* Delivery Address Card */}
      <div
        style={{
          backgroundColor: 'var(--color-white)',
          borderRadius: '18px',
          border: '1px solid var(--color-border)',
          padding: '16px',
          fontSize: '0.82rem',
          color: 'var(--color-text-primary)',
          lineHeight: 1.5
        }}
      >
        <h3 style={{ fontSize: '0.88rem', fontWeight: 800, color: 'var(--color-primary)', marginBottom: '4px' }}>
          Delivery Address
        </h3>
        <p style={{ fontWeight: 600 }}>
          {order.full_name && order.full_name !== 'Customer' ? `${order.full_name} ` : ''}(+91 {order.primary_mobile})
        </p>
        <p style={{ color: 'var(--color-text-secondary)' }}>{order.address}</p>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          {[order.city || order.village, order.district !== `PIN ${order.pincode}` ? order.district : null, order.state !== 'India' ? order.state : null]
            .filter(Boolean)
            .join(', ')}
          {order.pincode ? ` - ${order.pincode}` : ''}
        </p>
      </div>
    </div>
  );
}
