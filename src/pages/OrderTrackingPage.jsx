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

  const companyAddress = settings.company_address || 'Jyoti Nagar, Sanchore, Rajasthan, Jalore';
  const companyPincode = settings.company_pincode || '343041';

  // Payment Successful Confirmation View (matches uploaded image 2 left)
  if (isConfirmedView && order && !loading) {
    const paidAmount = order.payment_mode === 'COD' ? order.advance_amount : order.total_amount;
    return (
      <div style={{ maxWidth: '540px', margin: '0 auto', padding: '20px 14px 44px' }}>
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              backgroundColor: '#DCFCE7',
              color: '#16A34A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 12px'
            }}
          >
            <Check size={28} strokeWidth={2.8} aria-hidden="true" />
          </div>
          <h1 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#3A0610', marginBottom: '4px' }}>
            Payment Successful
          </h1>
          <p style={{ fontSize: '0.84rem', color: '#6B635B' }}>
            Your order #{order.order_number} has been placed successfully.
          </p>
        </div>

        {/* Payment Summary Card */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '18px',
            border: '1px solid #EDE6DC',
            padding: '16px',
            marginBottom: '14px',
            boxShadow: '0 4px 16px rgba(82, 6, 18, 0.04)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '0.86rem' }}>
            <span style={{ color: '#6B635B' }}>Total Paid</span>
            <strong style={{ color: '#1F1A17', fontSize: '0.96rem' }}>₹{Number(paidAmount || 0).toLocaleString('en-IN')}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '0.86rem' }}>
            <span style={{ color: '#6B635B' }}>Payment Method</span>
            <span style={{ fontWeight: 700, color: '#1F1A17' }}>
              {order.payment_mode === 'COD' ? 'COD Advance (Razorpay)' : 'Online (Razorpay)'}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.86rem' }}>
            <span style={{ color: '#6B635B' }}>Status</span>
            <span
              style={{
                backgroundColor: '#DCFCE7',
                color: '#166534',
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
            backgroundColor: '#FFFFFF',
            borderRadius: '18px',
            border: '1px solid #EDE6DC',
            padding: '16px',
            marginBottom: '16px',
            fontSize: '0.84rem',
            lineHeight: 1.5
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <MapPin size={17} color="#520612" aria-hidden="true" />
            <h2 style={{ fontSize: '0.92rem', fontWeight: 800, color: '#3A0610' }}>Delivery Address</h2>
          </div>
          <p style={{ fontWeight: 600, color: '#1F1A17' }}>
            {order.full_name && order.full_name !== 'Customer' ? `${order.full_name} ` : ''}(+91 {order.primary_mobile})
          </p>
          <p style={{ color: '#4B433E' }}>{order.address}</p>
          <p style={{ color: '#6B635B' }}>PIN: {order.pincode}</p>
        </div>

        {/* Track Order CTA */}
        <button
          type="button"
          onClick={showTrackingView}
          className="btn-outline"
          style={{ width: '100%', minHeight: '48px', fontSize: '0.92rem', fontWeight: 700, marginBottom: '20px' }}
        >
          <Package size={17} aria-hidden="true" /> Track Order <ArrowRight size={16} aria-hidden="true" />
        </button>

        {/* Brand Footer Card */}
        <div
          style={{
            background: 'linear-gradient(145deg, #520612 0%, #36030C 100%)',
            color: '#F3ECE1',
            borderRadius: '18px',
            padding: '22px 18px',
            textAlign: 'center',
            border: '1px solid rgba(197, 160, 89, 0.35)'
          }}
        >
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              overflow: 'hidden',
              margin: '0 auto 10px',
              background: 'linear-gradient(135deg, #5B145B 0%, #3E0942 100%)'
            }}
          >
            <img
              src={settings.logo_url || 'https://res.cloudinary.com/dgxaol7mz/image/upload/v1789872272/ChatGPT_Image_Sep_19_2026_11_08_00_AM_nrqbem.png'}
              alt=""
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <p style={{ fontSize: '1.05rem', fontWeight: 800, color: '#E8CD90', marginBottom: '6px' }}>Golden Zone</p>
          <p style={{ fontSize: '0.76rem', color: '#E5DCD0', lineHeight: 1.5, marginBottom: '10px' }}>
            Thoughtfully designed 1 gram gold-plated jewellery for everyday and occasion wear.
          </p>
          <p style={{ fontSize: '0.72rem', color: '#C5A059', fontWeight: 600 }}>
            {companyAddress} – {companyPincode}
          </p>
        </div>
      </div>
    );
  }

  // Track Your Order View (matches uploaded image 2 right)
  return (
    <div style={{ maxWidth: '580px', margin: '0 auto', padding: '16px 14px 52px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          style={{ background: 'none', border: 'none', color: '#3A0610', cursor: 'pointer', padding: '6px' }}
        >
          <ArrowLeft size={20} strokeWidth={2.2} aria-hidden="true" />
        </button>
        <h1 style={{ fontSize: '1.25rem', color: '#3A0610', fontWeight: 800 }}>
          Track Your Order
        </h1>
      </div>

      <p style={{ fontSize: '0.80rem', color: '#6B635B', textAlign: 'center', marginBottom: '18px' }}>
        Enter your order reference number to track delivery status.
      </p>

      {/* Search Form */}
      <search>
        <form onSubmit={handleSearch} style={{ marginBottom: '20px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#FFFFFF',
              border: '1.5px solid #DED5CA',
              borderRadius: '9999px',
              padding: '4px 6px 4px 14px',
              boxShadow: '0 2px 8px rgba(82, 6, 18, 0.04)'
            }}
          >
            <Search size={17} color="#8E857C" style={{ marginRight: '8px', flexShrink: 0 }} aria-hidden="true" />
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
                color: '#1F1A17',
                outline: 'none',
                fontWeight: 700,
                padding: '8px 0'
              }}
            />
            <button
              type="submit"
              className="btn-maroon"
              style={{ padding: '9px 20px', fontSize: '0.82rem', fontWeight: 700 }}
            >
              Track
            </button>
          </div>
        </form>
      </search>

      {loading && (
        <div style={{ textAlign: 'center', padding: '40px 0', color: '#520612' }}>
          <p style={{ fontSize: '0.88rem', fontWeight: 600 }}>Fetching parcel status...</p>
        </div>
      )}

      {error && (
        <div
          role="alert"
          style={{
            backgroundColor: '#FEF2F2',
            border: '1px solid #FCA5A5',
            color: '#991B1B',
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
            backgroundColor: '#FFFFFF',
            borderRadius: '18px',
            border: '1px solid #EDE6DC'
          }}
        >
          <Package size={40} color="#C5A059" style={{ margin: '0 auto 10px' }} aria-hidden="true" />
          <p style={{ fontSize: '0.90rem', fontWeight: 700, color: '#1F1A17', marginBottom: '4px' }}>
            Looking for an order?
          </p>
          <p style={{ fontSize: '0.80rem', color: '#8E857C', marginBottom: '16px' }}>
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
