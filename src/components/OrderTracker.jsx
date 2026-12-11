import React from 'react';
import { Check, CreditCard } from 'lucide-react';

const FALLBACK_IMAGE =
  'https://pashupati.co/cdn/shop/files/B35A6888-45CE-4752-A4A2-7951A478EA61.jpg?v=1775994142&width=600';

export default function OrderTracker({ order }) {
  if (!order) return null;

  const statusLabel = order.is_delivered ? 'Delivered' : order.is_shipped ? 'Shipped' : 'Ordered';
  const statusBg = order.is_delivered ? '#DCFCE7' : order.is_shipped ? '#FEF3C7' : '#F7EEDB';
  const statusColor = order.is_delivered ? '#166534' : order.is_shipped ? '#92400E' : '#520612';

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
          backgroundColor: '#FFFFFF',
          borderRadius: '18px',
          border: '1px solid #EDE6DC',
          padding: '18px 16px',
          boxShadow: '0 4px 16px rgba(82, 6, 18, 0.04)'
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
          <h2 style={{ fontSize: '1.05rem', color: '#3A0610', fontWeight: 800 }}>
            Order #{order.order_number}
          </h2>
          <span
            style={{
              backgroundColor: statusBg,
              color: statusColor,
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
              backgroundColor: '#E8E2D9'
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
                    backgroundColor: isDone ? '#520612' : '#FFFFFF',
                    border: isDone ? '2px solid #520612' : '2px solid #D4C9BC',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 2
                  }}
                >
                  {isDone && <Check size={13} strokeWidth={3} />}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
                  <h3 style={{ fontSize: '0.90rem', fontWeight: isDone ? 800 : 600, color: isDone ? '#1F1A17' : '#8E857C' }}>
                    {st.title}
                  </h3>
                  {st.timestamp && (
                    <span style={{ fontSize: '0.72rem', color: '#8E857C' }}>
                      {st.timestamp}
                    </span>
                  )}
                </div>
                <p style={{ fontSize: '0.76rem', color: '#6B635B', marginTop: '2px' }}>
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
            backgroundColor: '#FFFFFF',
            borderRadius: '18px',
            border: '1px solid #EDE6DC',
            padding: '16px',
            boxShadow: '0 2px 10px rgba(82, 6, 18, 0.03)'
          }}
        >
          <h3 style={{ fontSize: '0.92rem', fontWeight: 800, color: '#1F1A17', marginBottom: '12px' }}>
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
                    objectFit: 'cover',
                    backgroundColor: '#F7F1E8',
                    flexShrink: 0
                  }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: '0.86rem', fontWeight: 700, color: '#1F1A17', lineHeight: 1.25 }}>
                    {it.product_name}
                  </p>
                  <p style={{ fontSize: '0.74rem', color: '#8E857C', marginTop: '2px' }}>
                    Qty: {it.quantity}
                  </p>
                </div>
                <span style={{ fontSize: '0.90rem', fontWeight: 800, color: '#520612' }}>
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
          backgroundColor: '#FFFFFF',
          borderRadius: '18px',
          border: '1px solid #EDE6DC',
          padding: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <CreditCard size={20} color="#3A0610" aria-hidden="true" />
          <div>
            <p style={{ fontSize: '0.88rem', fontWeight: 800, color: '#1F1A17' }}>Payment</p>
            <p style={{ fontSize: '0.76rem', color: '#6B635B' }}>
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
            backgroundColor: order.payment_status === 'PAID' ? '#DCFCE7' : '#FEF2F2',
            color: order.payment_status === 'PAID' ? '#166534' : '#991B1B',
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
          backgroundColor: '#FFFFFF',
          borderRadius: '18px',
          border: '1px solid #EDE6DC',
          padding: '16px',
          fontSize: '0.82rem',
          color: '#1F1A17',
          lineHeight: 1.5
        }}
      >
        <h3 style={{ fontSize: '0.88rem', fontWeight: 800, color: '#3A0610', marginBottom: '4px' }}>
          Delivery Address
        </h3>
        <p style={{ fontWeight: 600 }}>
          {order.full_name && order.full_name !== 'Customer' ? `${order.full_name} ` : ''}(+91 {order.primary_mobile})
        </p>
        <p style={{ color: '#4B433E' }}>{order.address}</p>
        <p style={{ color: '#6B635B' }}>
          {[order.city || order.village, order.district !== `PIN ${order.pincode}` ? order.district : null, order.state !== 'India' ? order.state : null]
            .filter(Boolean)
            .join(', ')}
          {order.pincode ? ` - ${order.pincode}` : ''}
        </p>
      </div>
    </div>
  );
}
