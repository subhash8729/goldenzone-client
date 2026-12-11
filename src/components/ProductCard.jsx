import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { ShoppingBag, Check, Heart, Star } from 'lucide-react';

const FALLBACK_IMAGE =
  'https://pashupati.co/cdn/shop/files/B35A6888-45CE-4752-A4A2-7951A478EA61.jpg?v=1775994142&width=600';

export default function ProductCard({ product, showBestsellerBadge = true }) {
  const { addToCart, showToast } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [isAdded, setIsAdded] = useState(false);

  const discountPercent = product.discount_percentage || 0;
  const isOutOfStock = Boolean(product.is_out_of_stock);
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isOutOfStock) {
      addToCart(product, 1);
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 1500);
    }
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product);
    showToast(added ? 'Saved to your wishlist' : 'Removed from wishlist');
  };

  return (
    <article
      className="product-card-wrap"
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '16px',
        border: '1px solid #EDE6DC',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        boxShadow: '0 2px 10px rgba(82, 6, 18, 0.03)'
      }}
    >
      {/* Clickable Product Image + Info */}
      <Link
        to={`/product/${product.slug || product.id}`}
        style={{
          textDecoration: 'none',
          color: 'inherit',
          display: 'flex',
          flexDirection: 'column',
          flex: 1
        }}
      >
        <div
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '1 / 1',
            backgroundColor: '#F7F1E8',
            overflow: 'hidden'
          }}
        >
          <img
            src={product.primary_image || FALLBACK_IMAGE}
            alt={product.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block'
            }}
            loading="lazy"
          />

          {/* Top-Left Badges */}
          <div
            style={{
              position: 'absolute',
              top: '8px',
              left: '8px',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
              zIndex: 2
            }}
          >
            {isOutOfStock ? (
              <span className="badge-stock-out">OUT OF STOCK</span>
            ) : (
              <>
                {discountPercent > 0 && (
                  <span
                    style={{
                      backgroundColor: '#520612',
                      color: '#FFFFFF',
                      fontSize: '0.66rem',
                      fontWeight: 700,
                      padding: '2px 7px',
                      borderRadius: '6px'
                    }}
                  >
                    {discountPercent}% OFF
                  </span>
                )}
                {showBestsellerBadge && product.is_bestseller && (
                  <span
                    style={{
                      backgroundColor: '#C5A059',
                      color: '#1F1A17',
                      fontSize: '0.62rem',
                      fontWeight: 800,
                      padding: '2px 6px',
                      borderRadius: '6px'
                    }}
                  >
                    BESTSELLER
                  </span>
                )}
              </>
            )}
          </div>

          {/* Top-Right Wishlist Button */}
          <button
            type="button"
            onClick={handleToggleWishlist}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            aria-pressed={wishlisted}
            style={{
              position: 'absolute',
              top: '8px',
              right: '8px',
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.92)',
              border: '1px solid rgba(232, 226, 217, 0.9)',
              color: wishlisted ? '#E11D48' : '#520612',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 2px 6px rgba(0, 0, 0, 0.08)',
              zIndex: 3
            }}
          >
            <Heart size={15} fill={wishlisted ? '#E11D48' : 'none'} aria-hidden="true" />
          </button>
        </div>

        {/* Details */}
        <div style={{ padding: '10px 10px 8px', display: 'flex', flexDirection: 'column', flex: 1 }}>
          <h3
            className="line-clamp-2"
            style={{
              fontSize: '0.84rem',
              fontWeight: 700,
              color: '#1F1A17',
              lineHeight: 1.3,
              marginBottom: '4px',
              minHeight: '2.2em'
            }}
          >
            {product.name}
          </h3>

          {/* Subtle Rating / Finish row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '6px' }}>
            <Star size={12} fill="#EAB308" color="#EAB308" aria-hidden="true" />
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#1F1A17' }}>
              {product.average_rating || '4.8'}
            </span>
            <span style={{ fontSize: '0.70rem', color: '#8E857C' }}>
              • {product.category_name || '1g Gold'}
            </span>
          </div>

          {/* Price + Quick Add Row */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '6px',
              marginTop: 'auto'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.96rem', fontWeight: 800, color: '#520612' }}>
                ₹{Number(product.discounted_price || 0).toLocaleString('en-IN')}
              </span>
              {product.regular_price > product.discounted_price && (
                <span style={{ fontSize: '0.74rem', color: '#8E857C', textDecoration: 'line-through' }}>
                  ₹{Number(product.regular_price || 0).toLocaleString('en-IN')}
                </span>
              )}
            </div>

            {!isOutOfStock && (
              <button
                type="button"
                onClick={handleAddToCart}
                aria-label={isAdded ? `Added ${product.name} to cart` : `Add ${product.name} to cart`}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  border: isAdded ? '1px solid #16A34A' : '1px solid #E8E2D9',
                  backgroundColor: isAdded ? '#DCFCE7' : '#FAF7F2',
                  color: isAdded ? '#16A34A' : '#520612',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  flexShrink: 0
                }}
              >
                {isAdded ? <Check size={14} strokeWidth={2.5} aria-hidden="true" /> : <ShoppingBag size={14} aria-hidden="true" />}
              </button>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}
