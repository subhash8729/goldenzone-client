import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Search,
  User,
  ShoppingBag,
  ChevronRight,
  Layers,
  Gem,
  Link2,
  Sparkles,
  CircleDot,
  Watch,
  Headphones,
  Info,
  Package,
  UserCircle2
} from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

function getCategoryIcon(slug = '') {
  const s = slug.toLowerCase();
  if (s.includes('ring')) return Gem;
  if (s.includes('chain')) return Link2;
  if (s.includes('bali') || s.includes('ear')) return Sparkles;
  if (s.includes('kada')) return CircleDot;
  if (s.includes('bracelet')) return Watch;
  return Layers;
}

export default function Header({ categories = [], settings = {} }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { isAuthenticated, user, openAuthModal } = useAuth();
  const { totalItems, openCart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const drawerRef = useRef(null);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    if (isMobileMenuOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isMobileMenuOpen]);

  // Close drawer on route navigation
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleUserClick = () => {
    if (isAuthenticated) {
      navigate('/profile');
    } else {
      openAuthModal();
    }
  };

  const whatsappChatUrl =
    settings.whatsapp_chat_url ||
    `https://wa.me/${(settings.whatsapp_number || '919286129921').replace(/\D/g, '')}?text=Hello,%20I%20want%20to%20know%20more%20about%20Golden%20Zone%20jewellery.`;

  const isShopAllActive = location.pathname === '/categories' || (location.pathname === '/shop' && !location.search);

  return (
    <>
      <header
        style={{
          position: 'sticky',
          top: 0,
          left: 0,
          right: 0,
          width: '100%',
          zIndex: 40,
          backgroundColor: '#FAF7F2',
          borderBottom: '1px solid #EDE6DC',
          boxShadow: '0 2px 10px rgba(82, 6, 18, 0.04)'
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '10px 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px'
          }}
        >
          {/* Left: Hamburger Menu + Desktop Nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: '1 1 0' }}>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="gz-navigation-drawer"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#520612',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minWidth: '40px',
                minHeight: '40px',
                borderRadius: '10px',
                padding: '6px'
              }}
            >
              <Menu size={24} strokeWidth={2.2} aria-hidden="true" />
            </button>

            <nav aria-label="Primary" className="gz-desktop-nav">
              <Link
                to="/"
                style={{
                  fontSize: '0.88rem',
                  fontWeight: location.pathname === '/' ? 700 : 600,
                  color: location.pathname === '/' ? '#520612' : '#1F1A17'
                }}
              >
                Home
              </Link>
              <Link
                to="/categories"
                style={{
                  fontSize: '0.88rem',
                  fontWeight: location.pathname === '/categories' ? 700 : 600,
                  color: location.pathname === '/categories' ? '#520612' : '#1F1A17'
                }}
              >
                Categories
              </Link>
              <Link
                to="/shop"
                style={{
                  fontSize: '0.88rem',
                  fontWeight: location.pathname === '/shop' ? 700 : 600,
                  color: location.pathname === '/shop' ? '#520612' : '#1F1A17'
                }}
              >
                Jewellery
              </Link>
              <Link
                to="/orders"
                style={{
                  fontSize: '0.88rem',
                  fontWeight: location.pathname.startsWith('/orders') ? 700 : 600,
                  color: location.pathname.startsWith('/orders') ? '#520612' : '#1F1A17'
                }}
              >
                Track Order
              </Link>
              <Link
                to="/contact"
                style={{
                  fontSize: '0.88rem',
                  fontWeight: location.pathname === '/contact' ? 700 : 600,
                  color: location.pathname === '/contact' ? '#520612' : '#1F1A17'
                }}
              >
                Contact
              </Link>
            </nav>
          </div>

          {/* Center: Golden Zone Purple/Gold Badge Logo */}
          <Link
            to="/"
            aria-label="Golden Zone Home"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              textDecoration: 'none',
              flexShrink: 0
            }}
          >
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '11px',
                overflow: 'hidden',
                background: 'linear-gradient(135deg, #5B145B 0%, #3E0942 100%)',
                boxShadow: '0 3px 10px rgba(74, 21, 75, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid rgba(197, 160, 89, 0.35)'
              }}
            >
              <img
                src={settings.logo_url || 'https://res.cloudinary.com/dgxaol7mz/image/upload/v1789872272/ChatGPT_Image_Sep_19_2026_11_08_00_AM_nrqbem.png'}
                alt="Golden Zone"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </Link>

          {/* Right: Circular Action Buttons (Search, Account, Cart) */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px', flex: '1 1 0' }}>
            <button
              type="button"
              onClick={() => setIsSearchOpen((prev) => !prev)}
              aria-label="Search jewellery"
              aria-expanded={isSearchOpen}
              className="gz-icon-circle-btn"
              style={{
                width: '38px',
                height: '38px',
                boxShadow: '0 2px 6px rgba(82, 6, 18, 0.08)'
              }}
            >
              <Search size={18} strokeWidth={2.1} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleUserClick}
              aria-label={isAuthenticated ? 'My account' : 'Login or register'}
              title={isAuthenticated ? `Logged in: ${user?.full_name || user?.mobile_number}` : 'Login / Register'}
              className="gz-icon-circle-btn"
              style={{
                width: '38px',
                height: '38px',
                position: 'relative',
                boxShadow: '0 2px 6px rgba(82, 6, 18, 0.08)'
              }}
            >
              <User size={18} strokeWidth={2.1} aria-hidden="true" />
              {isAuthenticated && (
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '1px',
                    right: '1px',
                    width: '9px',
                    height: '9px',
                    backgroundColor: '#22C55E',
                    borderRadius: '50%',
                    border: '1.5px solid #FFFFFF'
                  }}
                />
              )}
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Shopping bag with ${totalItems} items`}
              className="gz-icon-circle-btn"
              style={{
                width: '38px',
                height: '38px',
                position: 'relative',
                boxShadow: '0 2px 6px rgba(82, 6, 18, 0.08)'
              }}
            >
              <ShoppingBag size={18} strokeWidth={2.1} aria-hidden="true" />
              {totalItems > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: '-4px',
                    right: '-4px',
                    backgroundColor: '#520612',
                    color: '#FFFFFF',
                    fontSize: '0.66rem',
                    fontWeight: 800,
                    minWidth: '18px',
                    height: '18px',
                    padding: '0 4px',
                    borderRadius: '9999px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px solid #FAF7F2'
                  }}
                >
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Collapsible Search Bar */}
        {isSearchOpen && (
          <div
            className="animate-dropdown"
            style={{
              backgroundColor: '#FFFFFF',
              borderTop: '1px solid #EDE6DC',
              padding: '10px 14px',
              boxShadow: '0 6px 16px rgba(82, 6, 18, 0.06)'
            }}
          >
            <search>
              <form
                onSubmit={handleSearchSubmit}
                style={{
                  maxWidth: '600px',
                  margin: '0 auto',
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: '#FAF7F2',
                  borderRadius: '9999px',
                  border: '1.5px solid #D4C9BC',
                  padding: '3px 6px 3px 14px'
                }}
              >
                <Search size={17} color="#8E857C" aria-hidden="true" />
                <label htmlFor="header-search-input" className="visually-hidden">
                  Search jewellery
                </label>
                <input
                  id="header-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search rings, chains, balis, kadas..."
                  autoFocus
                  style={{
                    flex: 1,
                    border: 'none',
                    background: 'transparent',
                    padding: '8px 10px',
                    fontSize: '1rem',
                    outline: 'none',
                    color: '#1F1A17',
                    minWidth: 0
                  }}
                />
                <button
                  type="submit"
                  style={{
                    backgroundColor: '#520612',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '9999px',
                    padding: '8px 16px',
                    fontSize: '0.80rem',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  Search
                </button>
              </form>
            </search>
          </div>
        )}
      </header>

      {/* Native <dialog> Navigation Drawer */}
      <dialog
        ref={drawerRef}
        id="gz-navigation-drawer"
        aria-label="Navigation menu"
        className="gz-drawer-dialog"
        onCancel={(e) => {
          e.preventDefault();
          setIsMobileMenuOpen(false);
        }}
        onClick={(e) => {
          if (e.target === drawerRef.current) {
            setIsMobileMenuOpen(false);
          }
        }}
      >
        <div className="gz-drawer-sheet">
          {/* Drawer Header */}
          <div
            style={{
              padding: '16px 18px',
              borderBottom: '1px solid #EDE6DC',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: '#FFFFFF'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '9px',
                  overflow: 'hidden',
                  background: 'linear-gradient(135deg, #5B145B 0%, #3E0942 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <img
                  src={settings.logo_url || 'https://res.cloudinary.com/dgxaol7mz/image/upload/v1789872272/ChatGPT_Image_Sep_19_2026_11_08_00_AM_nrqbem.png'}
                  alt=""
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <span style={{ fontWeight: 800, color: '#520612', fontSize: '1.05rem', letterSpacing: '-0.01em' }}>
                Golden Zone
              </span>
            </div>

            <button
              type="button"
              autoFocus
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#520612',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          {/* Drawer Navigation Links */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px 12px' }}>
            <p
              style={{
                padding: '0 8px 8px',
                fontSize: '0.70rem',
                fontWeight: 700,
                color: '#8E857C',
                textTransform: 'uppercase',
                letterSpacing: '0.08em'
              }}
            >
              Categories
            </p>

            <nav aria-label="Jewellery categories">
              <Link
                to="/categories"
                onClick={() => setIsMobileMenuOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '11px 12px',
                  borderRadius: '12px',
                  backgroundColor: isShopAllActive ? '#F3E8F5' : 'transparent',
                  color: '#4A154B',
                  fontWeight: 700,
                  fontSize: '0.90rem',
                  marginBottom: '6px'
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Layers size={18} color="#4A154B" aria-hidden="true" />
                  <span>Shop All Jewellery</span>
                </span>
                <ChevronRight size={16} color="#4A154B" aria-hidden="true" />
              </Link>

              {categories.map((cat) => {
                const Icon = getCategoryIcon(cat.slug);
                const isCatActive = location.search.includes(`category=${cat.slug}`);
                return (
                  <Link
                    key={cat.id}
                    to={`/shop?category=${cat.slug}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      backgroundColor: isCatActive ? '#F3E8F5' : 'transparent',
                      color: isCatActive ? '#4A154B' : '#1F1A17',
                      fontWeight: isCatActive ? 700 : 500,
                      fontSize: '0.88rem',
                      marginBottom: '2px'
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Icon size={17} color={isCatActive ? '#4A154B' : '#6B635B'} aria-hidden="true" />
                      <span>{cat.name}</span>
                    </span>
                    <ChevronRight size={15} color="#8E857C" aria-hidden="true" />
                  </Link>
                );
              })}
            </nav>

            <div style={{ borderTop: '1px solid #EDE6DC', margin: '14px 4px' }} />

            <p
              style={{
                padding: '0 8px 8px',
                fontSize: '0.70rem',
                fontWeight: 700,
                color: '#8E857C',
                textTransform: 'uppercase',
                letterSpacing: '0.08em'
              }}
            >
              Customer Care
            </p>

            <nav aria-label="Customer care">
              <Link
                to="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 12px',
                  borderRadius: '10px',
                  color: '#1F1A17',
                  fontSize: '0.88rem',
                  fontWeight: 500
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Headphones size={17} color="#520612" aria-hidden="true" />
                  <span>Contact & Support</span>
                </span>
                <ChevronRight size={15} color="#8E857C" aria-hidden="true" />
              </Link>

              <Link
                to="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 12px',
                  borderRadius: '10px',
                  color: '#1F1A17',
                  fontSize: '0.88rem',
                  fontWeight: 500
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Info size={17} color="#520612" aria-hidden="true" />
                  <span>About Golden Zone</span>
                </span>
                <ChevronRight size={15} color="#8E857C" aria-hidden="true" />
              </Link>

              <Link
                to="/orders"
                onClick={() => setIsMobileMenuOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 12px',
                  borderRadius: '10px',
                  color: '#1F1A17',
                  fontSize: '0.88rem',
                  fontWeight: 500
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Package size={17} color="#520612" aria-hidden="true" />
                  <span>Track Your Order</span>
                </span>
                <ChevronRight size={15} color="#8E857C" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  if (isAuthenticated) {
                    navigate('/profile');
                  } else {
                    openAuthModal();
                  }
                }}
                style={{
                  width: '100%',
                  background: 'none',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 12px',
                  borderRadius: '10px',
                  color: '#1F1A17',
                  fontSize: '0.88rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <UserCircle2 size={17} color="#520612" aria-hidden="true" />
                  <span>{isAuthenticated ? 'My Orders & Account' : 'Login / Register'}</span>
                </span>
                <ChevronRight size={15} color="#8E857C" aria-hidden="true" />
              </button>
            </nav>
          </div>

          {/* Drawer Footer */}
          <div
            style={{
              padding: '14px 16px 18px',
              backgroundColor: '#FFFFFF',
              borderTop: '1px solid #EDE6DC'
            }}
          >
            <p style={{ fontSize: '0.74rem', color: '#6B635B', textAlign: 'center', marginBottom: '10px' }}>
              Need Assistance? Chat with us:
            </p>
            <a
              href={whatsappChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                backgroundColor: '#16A34A',
                color: '#FFFFFF',
                padding: '11px 16px',
                borderRadius: '9999px',
                fontSize: '0.84rem',
                fontWeight: 700,
                textDecoration: 'none',
                boxShadow: '0 4px 12px rgba(22, 163, 74, 0.22)'
              }}
            >
              <WhatsAppIcon size={17} /> WhatsApp Support
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
