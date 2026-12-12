import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { orderService, authService } from '../services/api';
import OrderTracker from '../components/OrderTracker';
import { WhatsAppIcon } from '../components/Icons';
import {
  LogOut,
  Package,
  MapPin,
  Heart,
  User,
  ChevronRight,
  Headphones,
  Info,
  Save,
  CheckCircle2,
  Trash2,
  ShoppingBag
} from 'lucide-react';

export default function ProfilePage({ settings = {} }) {
  const { user, isAuthenticated, logout, openAuthModal, updateUser } = useAuth();
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [activePanel, setActivePanel] = useState('orders'); // 'address' | 'orders' | 'wishlist' | 'details'

  // Form states
  const [fullName, setFullName] = useState(user?.full_name || '');
  const [secondaryMobile, setSecondaryMobile] = useState(user?.secondary_mobile || '');
  const [address, setAddress] = useState(user?.address || '');
  const [pincode, setPincode] = useState(user?.pincode || '');
  const [saveMessage, setSaveMessage] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setFullName(user.full_name && user.full_name !== 'Not Named' ? user.full_name : '');
      setSecondaryMobile(user.secondary_mobile || '');
      setAddress(user.address || '');
      setPincode(user.pincode || '');
    }
  }, [user]);

  useEffect(() => {
    if (isAuthenticated) {
      setLoadingOrders(true);
      orderService.getMyOrders()
        .then((res) => {
          setOrders(res.data?.orders || []);
        })
        .catch((err) => console.error('Failed to load customer orders:', err))
        .finally(() => setLoadingOrders(false));
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div style={{ maxWidth: '420px', margin: '64px auto', padding: '0 16px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '1.35rem', color: 'var(--color-primary)', fontWeight: 800, marginBottom: '8px' }}>
          Customer Account
        </h1>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '20px', fontSize: '0.86rem' }}>
          Log in with your mobile number to view orders, saved address, and wishlist.
        </p>
        <button type="button" onClick={openAuthModal} className="btn-purple" style={{ minHeight: '46px' }}>
          Login / Register
        </button>
      </div>
    );
  }

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaveMessage('');
    try {
      const res = await authService.updateProfile({
        full_name: fullName.trim() || 'Not Named',
        secondary_mobile: secondaryMobile.trim() || null,
        address: address.trim() || null,
        pincode: pincode.trim() || null
      });
      if (res.data?.customer) {
        updateUser(res.data.customer);
        setSaveMessage('Account details saved!');
        setTimeout(() => setSaveMessage(''), 3000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const whatsappChatUrl =
    settings.whatsapp_chat_url ||
    `https://wa.me/${(settings.whatsapp_number || '919286129921').replace(/\D/g, '')}?text=Hello,%20I%20need%20help%20with%20my%20Golden%20Zone%20account.`;

  const displayName = user?.full_name && user.full_name !== 'Not Named' ? user.full_name : 'Golden Zone Member';
  const avatarInitial = displayName.charAt(0).toUpperCase();

  const menuRows = [
    { id: 'address', label: 'Saved Delivery Address', icon: MapPin },
    { id: 'orders', label: `My Orders (${orders.length})`, icon: Package },
    { id: 'wishlist', label: `My Wishlist (${wishlist.length})`, icon: Heart },
    { id: 'details', label: 'Account Details', icon: User }
  ];

  return (
    <div style={{ maxWidth: '640px', margin: '0 auto', padding: '16px 14px 48px' }}>
      {/* Purple Profile Header Card */}
      <div
        style={{
          backgroundColor: 'var(--color-primary)',
          color: 'var(--color-white)',
          borderRadius: '18px',
          padding: '18px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          marginBottom: '16px',
          boxShadow: '0 6px 18px rgba(81, 1, 147, 0.16)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.18)',
              border: '1.5px solid rgba(255, 255, 255, 0.35)',
              color: 'var(--color-white)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '1.15rem',
              flexShrink: 0
            }}
          >
            {avatarInitial}
          </div>
          <div style={{ minWidth: 0 }}>
            <h1 style={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--color-white)', lineHeight: 1.2 }}>
              {displayName}
            </h1>
            <p style={{ fontSize: '0.78rem', color: 'rgba(255, 255, 255, 0.86)', marginTop: '2px' }}>
              +91 {user?.mobile_number}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            logout();
            navigate('/');
          }}
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.16)',
            border: '1px solid rgba(255, 255, 255, 0.32)',
            color: 'var(--color-white)',
            padding: '7px 14px',
            borderRadius: '9999px',
            fontSize: '0.76rem',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            flexShrink: 0
          }}
        >
          <LogOut size={14} aria-hidden="true" /> Logout
        </button>
      </div>

      {/* Menu List Card */}
      <div
        style={{
          backgroundColor: 'var(--color-white)',
          borderRadius: '18px',
          border: '1px solid var(--color-border)',
          overflow: 'hidden',
          marginBottom: '18px',
          boxShadow: '0 2px 10px rgba(81, 1, 147, 0.03)'
        }}
      >
        {menuRows.map((row, idx) => {
          const Icon = row.icon;
          const active = activePanel === row.id;
          return (
            <button
              key={row.id}
              type="button"
              onClick={() => setActivePanel(active ? null : row.id)}
              aria-expanded={active}
              style={{
                width: '100%',
                background: active ? 'var(--color-surface-purple)' : 'var(--color-white)',
                border: 'none',
                borderBottom: idx === menuRows.length - 1 ? 'none' : '1px solid var(--color-border)',
                padding: '15px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
                textAlign: 'left',
                color: 'var(--color-text-primary)'
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.90rem', fontWeight: 700 }}>
                <Icon size={18} color="var(--color-primary)" aria-hidden="true" />
                <span>{row.label}</span>
              </span>
              <ChevronRight
                size={17}
                color="var(--color-text-secondary)"
                style={{ transform: active ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      {saveMessage && (
        <div
          role="status"
          style={{
            backgroundColor: 'var(--color-surface-purple)',
            border: '1px solid var(--color-primary)',
            color: 'var(--color-primary)',
            fontSize: '0.80rem',
            padding: '10px 14px',
            borderRadius: '12px',
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontWeight: 600
          }}
        >
          <CheckCircle2 size={16} aria-hidden="true" /> {saveMessage}
        </div>
      )}

      {/* Active Panel Content */}
      {activePanel === 'address' && (
        <form
          onSubmit={handleSaveProfile}
          style={{
            backgroundColor: 'var(--color-white)',
            borderRadius: '18px',
            border: '1px solid var(--color-border)',
            padding: '18px 16px',
            marginBottom: '20px'
          }}
        >
          <h2 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--color-primary)', marginBottom: '12px' }}>
            Saved Delivery Address
          </h2>
          <div style={{ display: 'grid', gap: '12px' }}>
            <div>
              <label htmlFor="prof-address" style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: '4px' }}>
                Address / Area
              </label>
              <textarea
                id="prof-address"
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House / Street / Colony / Area"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: '1.5px solid var(--color-border)',
                  borderRadius: '10px',
                  fontSize: '1rem',
                  color: 'var(--color-text-primary)',
                  backgroundColor: 'var(--color-bg-light)'
                }}
              />
            </div>
            <div>
              <label htmlFor="prof-pincode" style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: '4px' }}>
                PIN Code
              </label>
              <input
                id="prof-pincode"
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                placeholder="6-digit PIN"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: '1.5px solid var(--color-border)',
                  borderRadius: '10px',
                  fontSize: '1rem',
                  color: 'var(--color-text-primary)',
                  backgroundColor: 'var(--color-bg-light)'
                }}
              />
            </div>
            <button type="submit" disabled={saving} className="btn-purple" style={{ width: 'fit-content', padding: '10px 20px', fontSize: '0.84rem' }}>
              <Save size={15} aria-hidden="true" /> {saving ? 'Saving...' : 'Save Address'}
            </button>
          </div>
        </form>
      )}

      {activePanel === 'details' && (
        <form
          onSubmit={handleSaveProfile}
          style={{
            backgroundColor: 'var(--color-white)',
            borderRadius: '18px',
            border: '1px solid var(--color-border)',
            padding: '18px 16px',
            marginBottom: '20px'
          }}
        >
          <h2 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--color-primary)', marginBottom: '12px' }}>
            Account Details
          </h2>
          <div style={{ display: 'grid', gap: '12px' }}>
            <div>
              <label htmlFor="prof-name" style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: '4px' }}>
                Full Name
              </label>
              <input
                id="prof-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: '1.5px solid var(--color-border)',
                  borderRadius: '10px',
                  fontSize: '1rem',
                  color: 'var(--color-text-primary)',
                  backgroundColor: 'var(--color-bg-light)'
                }}
              />
            </div>
            <div>
              <label htmlFor="prof-sec-mobile" style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: '4px' }}>
                Alternate Mobile (Optional)
              </label>
              <input
                id="prof-sec-mobile"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={secondaryMobile}
                onChange={(e) => setSecondaryMobile(e.target.value.replace(/\D/g, ''))}
                placeholder="10-digit alternate mobile"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: '1.5px solid var(--color-border)',
                  borderRadius: '10px',
                  fontSize: '1rem',
                  color: 'var(--color-text-primary)',
                  backgroundColor: 'var(--color-bg-light)'
                }}
              />
            </div>
            <button type="submit" disabled={saving} className="btn-purple" style={{ width: 'fit-content', padding: '10px 20px', fontSize: '0.84rem' }}>
              <Save size={15} aria-hidden="true" /> {saving ? 'Saving...' : 'Save Details'}
            </button>
          </div>
        </form>
      )}

      {activePanel === 'wishlist' && (
        <div
          style={{
            backgroundColor: 'var(--color-white)',
            borderRadius: '18px',
            border: '1px solid var(--color-border)',
            padding: '18px 16px',
            marginBottom: '20px'
          }}
        >
          <h2 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--color-primary)', marginBottom: '12px' }}>
            My Wishlist ({wishlist.length})
          </h2>
          {wishlist.length === 0 ? (
            <p style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)' }}>
              No saved items yet. Tap the heart icon on any jewellery piece to save it here.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {wishlist.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px',
                    borderRadius: '12px',
                    border: '1px solid var(--color-border)',
                    backgroundColor: 'var(--color-bg-light)'
                  }}
                >
                  <Link to={`/product/${item.slug || item.id}`} style={{ flexShrink: 0 }}>
                    <img
                      src={item.primary_image}
                      alt={item.name}
                      style={{
                        width: '54px',
                        height: '54px',
                        borderRadius: '8px',
                        objectFit: 'contain',
                        backgroundColor: 'var(--color-white)',
                        border: '1px solid var(--color-border)',
                        padding: '2px'
                      }}
                    />
                  </Link>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <Link
                      to={`/product/${item.slug || item.id}`}
                      style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--color-text-primary)', display: 'block' }}
                    >
                      {item.name}
                    </Link>
                    <span style={{ fontSize: '0.84rem', fontWeight: 800, color: 'var(--color-primary)' }}>
                      ₹{Number(item.discounted_price || 0).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => addToCart(item, 1)}
                    aria-label={`Add ${item.name} to cart`}
                    style={{
                      backgroundColor: 'var(--color-primary)',
                      color: 'var(--color-white)',
                      border: 'none',
                      borderRadius: '9999px',
                      padding: '7px 12px',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <ShoppingBag size={13} aria-hidden="true" /> Add
                  </button>
                  <button
                    type="button"
                    onClick={() => removeFromWishlist(item.id)}
                    aria-label={`Remove ${item.name} from wishlist`}
                    style={{ background: 'none', border: 'none', color: 'var(--color-text-secondary)', cursor: 'pointer', padding: '4px' }}
                  >
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activePanel === 'orders' && (
        <div style={{ marginBottom: '22px' }}>
          <h2 style={{ fontSize: '1.05rem', color: 'var(--color-text-primary)', fontWeight: 800, marginBottom: '12px' }}>
            Order History ({orders.length})
          </h2>

          {loadingOrders ? (
            <p style={{ fontSize: '0.84rem', color: 'var(--color-text-secondary)' }}>Loading your orders...</p>
          ) : orders.length === 0 ? (
            <div
              style={{
                backgroundColor: 'var(--color-white)',
                borderRadius: '16px',
                border: '1px solid var(--color-border)',
                padding: '32px 16px',
                textAlign: 'center',
                color: 'var(--color-text-secondary)'
              }}
            >
              <Package size={36} color="var(--color-primary)" style={{ margin: '0 auto 8px' }} aria-hidden="true" />
              <p style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>No orders placed yet</p>
              <p style={{ fontSize: '0.78rem', marginTop: '4px' }}>
                Explore our 1 gram gold-plated collection and place your first order.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {orders.map((ord) => (
                <OrderTracker key={ord.id} order={ord} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Customer Care Section */}
      <p
        style={{
          fontSize: '0.72rem',
          fontWeight: 700,
          color: 'var(--color-text-secondary)',
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          marginBottom: '8px',
          paddingLeft: '4px'
        }}
      >
        Customer Care
      </p>

      <div
        style={{
          backgroundColor: 'var(--color-white)',
          borderRadius: '18px',
          border: '1px solid var(--color-border)',
          overflow: 'hidden',
          marginBottom: '20px'
        }}
      >
        <Link
          to="/contact"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 16px',
            borderBottom: '1px solid var(--color-border)',
            color: 'var(--color-text-primary)',
            fontSize: '0.88rem',
            fontWeight: 700
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Headphones size={18} color="var(--color-primary)" aria-hidden="true" />
            <span>Contact & Support</span>
          </span>
          <ChevronRight size={16} color="var(--color-text-secondary)" aria-hidden="true" />
        </Link>

        <Link
          to="/about"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 16px',
            color: 'var(--color-text-primary)',
            fontSize: '0.88rem',
            fontWeight: 700
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Info size={18} color="var(--color-primary)" aria-hidden="true" />
            <span>About Golden Zone</span>
          </span>
          <ChevronRight size={16} color="var(--color-text-secondary)" aria-hidden="true" />
        </Link>
      </div>

      {/* Bottom WhatsApp Support CTA */}
      <p style={{ fontSize: '0.76rem', color: 'var(--color-text-secondary)', textAlign: 'center', marginBottom: '10px' }}>
        Need Assistance? Chat with us:
      </p>
      <a
        href={whatsappChatUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-purple"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          minHeight: '48px',
          fontSize: '0.88rem',
          fontWeight: 700,
          textDecoration: 'none',
          boxShadow: '0 4px 14px rgba(81, 1, 147, 0.18)'
        }}
      >
        <WhatsAppIcon size={18} /> WhatsApp Support
      </a>
    </div>
  );
}
