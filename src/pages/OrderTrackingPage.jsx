import React, { useState, useEffect, useRef } from 'react';
import { useParams, useSearchParams, useNavigate, Link } from 'react-router-dom';
import OrderTracker from '../components/OrderTracker';
import { orderService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Search, ArrowLeft, ArrowRight, Package, Check, MapPin } from 'lucide-react';

export default function OrderTrackingPage({ settings = {} }) {
  const { orderNumber } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isAuthenticated, loading: authLoading, openAuthModal } = useAuth();

  const isConfirmedView = searchParams.get('confirmed') === '1';
  const [inputOrderNum, setInputOrderNum] = useState(orderNumber || '');
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(Boolean(orderNumber));
  const [error, setError] = useState('');
  const promptedRef = useRef(false);

  const loadOrder = async (num) => {
    setLoading(true);
    setError('');
    try {
      const res = await orderService.trackOrder(num.trim());
      if (res.data?.order) {
        setOrder(res.data.order);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Order not found. Please verify the order number.');
      setOrder(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setInputOrderNum(orderNumber || '');
    if (orderNumber && isAuthenticated) {
      loadOrder(orderNumber);
    } else if (orderNumber && !authLoading && !isAuthenticated && !promptedRef.current) {
      promptedRef.current = true;
      setLoading(false);
      setError('Please log in to view your order tracking details.');
      openAuthModal();
    }
  }, [orderNumber, isAuthenticated, authLoading, openAuthModal]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      setError('Please log in to track your order.');
      openAuthModal();
    } else if (inputOrderNum.trim()) {
      navigate(`/orders/${encodeURIComponent(inputOrderNum.trim())}`);
    }
  };

  const showTrackingView = () => {
    const next = new URLSearchParams(searchParams);
    next.delete('confirmed');
    setSearchParams(next);
  };

  // Payment Successful Confirmation View
  if (isConfirmedView && order && !loading) {
    const paidAmount = order.payment_mode === 'COD' ? order.advance_amount : order.total_amount;
    return (
      <div style={{ maxWidth: '540px', margin: '0 auto', padding: '20px 14px 40px' }}>
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-surface-purple)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 12px'
            }}
          >
            <Check size={28} strokeWidth={2.8} aria-hidden="true" />
          </div>
          <h1 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--color-text-primary)', marginBottom: '4px' }}>
            Payment Successful
          </h1>
          <p style={{ fontSize: '0.84rem', color: 'var(--color-text-secondary)' }}>
            Your order #{order.order_number} has been placed successfully.
          </p>
        </div>

        {/* Payment Summary Card */}
        <div
          style={{
            backgroundColor: 'var(--color-white)',
            borderRadius: '18px',
            border: '1px solid var(--color-border)',
            padding: '16px',
            marginBottom: '14px',
            boxShadow: '0 4px 16px rgba(81, 1, 147, 0.04)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '0.86rem' }}>
            <span style={{ color: 'var(--color-text-secondary)' }}>Total Paid</span>
            <strong style={{ color: 'var(--color-text-primary)', fontSize: '0.96rem' }}>₹{Number(paidAmount || 0).toLocaleString('en-IN')}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '0.86rem' }}>
            <span style={{ color: 'var(--color-text-secondary)' }}>Payment Method</span>
            <span style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>
              {order.payment_mode === 'COD' ? 'COD Advance (Razorpay)' : 'Online (Razorpay)'}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.86rem' }}>
            <span style={{ color: 'var(--color-text-secondary)' }}>Status</span>
            <span
              style={{
                backgroundColor: 'var(--color-surface-purple)',
                color: 'var(--color-primary)',
                border: '1px solid var(--color-border)',
                padding: '3px 12px',
                borderRadius: '9999px',
                fontSize: '0.76rem',
                fontWeight: 700
              }}
            >
              Paid
            </span>
          </div>
        </div>

        {/* Delivery Address Card */}
        <div
          style={{
            backgroundColor: 'var(--color-white)',
            borderRadius: '18px',
            border: '1px solid var(--color-border)',
            padding: '16px',
            marginBottom: '16px',
            fontSize: '0.84rem',
            lineHeight: 1.5
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <MapPin size={17} color="var(--color-primary)" aria-hidden="true" />
            <h2 style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--color-primary)' }}>Delivery Address</h2>
          </div>
          <p style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>
            {order.full_name && order.full_name !== 'Customer' ? `${order.full_name} ` : ''}(+91 {order.primary_mobile})
          </p>
          <p style={{ color: 'var(--color-text-secondary)' }}>{order.address}</p>
          <p style={{ color: 'var(--color-text-secondary)' }}>PIN: {order.pincode}</p>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button
            type="button"
            onClick={showTrackingView}
            className="btn-purple"
            style={{ width: '100%', minHeight: '48px', fontSize: '0.92rem', fontWeight: 700 }}
          >
            <Package size={17} aria-hidden="true" /> Track Order <ArrowRight size={16} aria-hidden="true" />
          </button>
          <Link
            to="/shop"
            className="btn-outline"
            style={{ width: '100%', minHeight: '46px', fontSize: '0.88rem', fontWeight: 700 }}
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  // Track Your Order View
  return (
    <div style={{ maxWidth: '580px', margin: '0 auto', padding: '16px 14px 44px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          style={{ background: 'none', border: 'none', color: 'var(--color-primary)', cursor: 'pointer', padding: '6px' }}
        >
          <ArrowLeft size={20} strokeWidth={2.2} aria-hidden="true" />
        </button>
        <h1 style={{ fontSize: '1.25rem', color: 'var(--color-text-primary)', fontWeight: 800 }}>
          Track Your Order
        </h1>
      </div>

      <p style={{ fontSize: '0.80rem', color: 'var(--color-text-secondary)', textAlign: 'center', marginBottom: '18px' }}>
        Enter your order reference number to track delivery status.
      </p>

      {/* Search Form */}
      <search>
        <form onSubmit={handleSearch} style={{ marginBottom: '20px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: 'var(--color-white)',
              border: '1.5px solid var(--color-border)',
              borderRadius: '9999px',
              padding: '4px 6px 4px 14px',
              boxShadow: '0 2px 8px rgba(81, 1, 147, 0.04)'
            }}
          >
            <Search size={17} color="var(--color-text-secondary)" style={{ marginRight: '8px', flexShrink: 0 }} aria-hidden="true" />
            <label htmlFor="track-order-input" className="visually-hidden">
              Order reference number
            </label>
            <input
              id="track-order-input"
              type="text"
              value={inputOrderNum}
              onChange={(e) => setInputOrderNum(e.target.value)}
              placeholder="e.g. GZ-504325-7884"
              style={{
                flex: 1,
                minWidth: 0,
                border: 'none',
                background: 'transparent',
                fontSize: '0.94rem',
                color: 'var(--color-text-primary)',
                outline: 'none',
                fontWeight: 700,
                padding: '8px 0'
              }}
            />
            <button
              type="submit"
              className="btn-purple"
              style={{ padding: '9px 20px', fontSize: '0.82rem', fontWeight: 700 }}
            >
              Track
            </button>
          </div>
        </form>
      </search>

      {loading && (
        <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--color-primary)' }}>
          <p style={{ fontSize: '0.88rem', fontWeight: 600 }}>Fetching parcel status...</p>
        </div>
      )}

      {error && (
        <div
          role="alert"
          style={{
            backgroundColor: 'var(--color-surface-purple)',
            border: '1px solid var(--color-primary)',
            color: 'var(--color-text-primary)',
            fontSize: '0.84rem',
            padding: '12px 16px',
            borderRadius: '12px',
            textAlign: 'center',
            marginBottom: '20px'
          }}
        >
          {error}
        </div>
      )}

      {order && <OrderTracker order={order} />}

      {!order && !loading && !error && (
        <div
          style={{
            textAlign: 'center',
            padding: '40px 20px',
            backgroundColor: 'var(--color-white)',
            borderRadius: '18px',
            border: '1px solid var(--color-border)'
          }}
        >
          <Package size={40} color="var(--color-primary)" style={{ margin: '0 auto 10px' }} aria-hidden="true" />
          <p style={{ fontSize: '0.90rem', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: '4px' }}>
            Looking for an order?
          </p>
          <p style={{ fontSize: '0.80rem', color: 'var(--color-text-secondary)', marginBottom: '16px' }}>
            Enter your GZ order number above or check your past orders in your account.
          </p>
          <Link to="/profile" className="btn-outline" style={{ padding: '9px 20px', fontSize: '0.82rem' }}>
            Go to My Account
          </Link>
        </div>
      )}
    </div>
  );
}
