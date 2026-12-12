import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import ProductGallery from '../components/ProductGallery';
import ProductCard from '../components/ProductCard';
import ReviewsSection from '../components/ReviewsSection';
import { productService } from '../services/api';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import {
  Star,
  Share2,
  Minus,
  Plus,
  ShoppingBag,
  ChevronDown,
  ArrowLeft,
  Sparkles,
  Check,
  Heart,
  ShieldCheck,
  Gem
} from 'lucide-react';
import { WhatsAppIcon } from '../components/Icons';

export default function ProductDetailPage({ settings = {} }) {
  const { identifier } = useParams();
  const navigate = useNavigate();
  const { addToCart, showToast } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const fetchProduct = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await productService.getProductDetail(identifier);
      if (res.data?.product) {
        setProduct(res.data.product);
      }
    } catch {
      setError('Product not found or has been removed.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [identifier]);

  const handleAddToCart = () => {
    if (product && !product.is_out_of_stock) {
      addToCart(product, quantity);
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 1800);
    }
  };

  const handleBuyNow = () => {
    if (product && !product.is_out_of_stock) {
      addToCart(product, quantity);
      navigate('/checkout');
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${product.name} | Golden Zone`,
        text: `Check out ${product.name} at Golden Zone!`,
        url: window.location.href
      }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Product link copied to clipboard!');
    }
  };

  if (loading) {
    return (
      <div style={{ maxWidth: '720px', margin: '0 auto', padding: '24px 16px' }}>
        <div className="skeleton" style={{ width: '100%', aspectRatio: '1 / 0.92', borderRadius: '20px', marginBottom: '20px' }} />
        <div className="skeleton" style={{ width: '68%', height: '26px', marginBottom: '10px' }} />
        <div className="skeleton" style={{ width: '42%', height: '22px', marginBottom: '16px' }} />
        <div className="skeleton" style={{ width: '100%', height: '48px', borderRadius: '9999px' }} />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div style={{ maxWidth: '600px', margin: '60px auto', padding: '0 16px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '1.4rem', color: 'var(--color-primary)', fontWeight: 800, marginBottom: '8px' }}>
          Product Not Found
        </h1>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '20px', fontSize: '0.88rem' }}>
          {error || 'This jewellery piece is unavailable.'}
        </p>
        <Link to="/shop" className="btn-purple">
          Back to Collection
        </Link>
      </div>
    );
  }

  const isOutOfStock = Boolean(product.is_out_of_stock);
  const discountPercent = product.discount_percentage || 0;
  const wishlisted = isWishlisted(product.id);
  const reviewCount = Number(product.review_count || 0);
  const hasRating = reviewCount > 0 && product.average_rating != null;

  return (
    <div style={{ maxWidth: '780px', margin: '0 auto', padding: '12px 14px 40px' }}>
      {/* Top Action Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
        <button
          type="button"
          onClick={() => navigate(-1)}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--color-primary)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.84rem',
            fontWeight: 700,
            cursor: 'pointer',
            padding: '6px 0'
          }}
        >
          <ArrowLeft size={18} aria-hidden="true" /> Back
        </button>

        <button
          type="button"
          onClick={handleShare}
          aria-label="Share product"
          style={{
            background: 'var(--color-white)',
            border: '1px solid var(--color-border)',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: 'var(--color-primary)'
          }}
        >
          <Share2 size={16} aria-hidden="true" />
        </button>
      </div>

      {/* 1. Gallery with Wishlist Heart Overlay */}
      <ProductGallery
        images={product.images}
        productName={product.name}
        overlayTopRight={
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              const added = toggleWishlist(product);
              showToast(added ? 'Saved to your wishlist' : 'Removed from wishlist');
            }}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
            aria-pressed={wishlisted}
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.94)',
              color: 'var(--color-primary)',
              border: '1px solid var(--color-border)',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(81, 1, 147, 0.08)'
            }}
          >
            <Heart size={16} fill={wishlisted ? 'var(--color-primary)' : 'none'} aria-hidden="true" />
          </button>
        }
      />

      {/* 2. Title & Optional Real Rating */}
      <div style={{ marginTop: '16px' }}>
        <h1
          style={{
            fontSize: 'clamp(1.25rem, 4vw, 1.55rem)',
            color: 'var(--color-text-primary)',
            fontWeight: 800,
            lineHeight: 1.25
          }}
        >
          {product.name}
        </h1>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px', flexWrap: 'wrap' }}>
          {hasRating && (
            <>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <Star size={14} fill="var(--color-primary)" color="var(--color-primary)" aria-hidden="true" />
                <span style={{ fontSize: '0.80rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                  {product.average_rating}
                </span>
              </div>
              <span style={{ fontSize: '0.78rem', color: 'var(--color-text-secondary)' }}>
                ({reviewCount} {reviewCount === 1 ? 'review' : 'reviews'})
              </span>
              <span style={{ fontSize: '0.72rem', color: 'var(--color-text-secondary)' }}>•</span>
            </>
          )}
          <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
            {product.category_name}
          </span>
        </div>
      </div>

      {/* 3. Price Row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          marginTop: '12px',
          marginBottom: '10px',
          flexWrap: 'wrap'
        }}
      >
        <span style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--color-primary)' }}>
          ₹{Number(product.discounted_price || 0).toLocaleString('en-IN')}
        </span>

        {product.regular_price > product.discounted_price && (
          <span style={{ fontSize: '0.94rem', color: 'var(--color-text-secondary)', textDecoration: 'line-through' }}>
            ₹{Number(product.regular_price || 0).toLocaleString('en-IN')}
          </span>
        )}

        {discountPercent > 0 && (
          <span
            style={{
              backgroundColor: 'var(--color-primary)',
              color: 'var(--color-white)',
              fontSize: '0.70rem',
              fontWeight: 700,
              padding: '3px 9px',
              borderRadius: '9999px'
            }}
          >
            {discountPercent}% OFF
          </span>
        )}

        <div style={{ marginLeft: 'auto' }}>
          {isOutOfStock ? (
            <span className="badge-stock-out">OUT OF STOCK</span>
          ) : (
            <span
              style={{
                backgroundColor: 'var(--color-surface-purple)',
                color: 'var(--color-primary)',
                border: '1px solid var(--color-border)',
                fontSize: '0.70rem',
                fontWeight: 700,
                padding: '3px 9px',
                borderRadius: '9999px'
              }}
            >
              IN STOCK
            </span>
          )}
        </div>
      </div>

      {/* Short Description */}
      <p style={{ fontSize: '0.84rem', color: 'var(--color-text-secondary)', lineHeight: 1.55, marginBottom: '14px' }}>
        {product.description ||
          'Thoughtfully designed 1 gram gold-plated jewellery crafted with a rich finish for everyday and festive occasions.'}
      </p>

      {/* 4. 3 Feature Badges Row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: '8px',
          marginBottom: '16px'
        }}
      >
        <div
          style={{
            backgroundColor: 'var(--color-bg-light)',
            border: '1px solid var(--color-border)',
            borderRadius: '12px',
            padding: '10px 6px',
            textAlign: 'center'
          }}
        >
          <Sparkles size={16} color="var(--color-primary)" style={{ margin: '0 auto 4px' }} aria-hidden="true" />
          <p style={{ fontSize: '0.70rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>Anti Tarnish</p>
        </div>
        <div
          style={{
            backgroundColor: 'var(--color-bg-light)',
            border: '1px solid var(--color-border)',
            borderRadius: '12px',
            padding: '10px 6px',
            textAlign: 'center'
          }}
        >
          <ShieldCheck size={16} color="var(--color-primary)" style={{ margin: '0 auto 4px' }} aria-hidden="true" />
          <p style={{ fontSize: '0.70rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>Skin Friendly</p>
        </div>
        <div
          style={{
            backgroundColor: 'var(--color-bg-light)',
            border: '1px solid var(--color-border)',
            borderRadius: '12px',
            padding: '10px 6px',
            textAlign: 'center'
          }}
        >
          <Gem size={16} color="var(--color-primary)" style={{ margin: '0 auto 4px' }} aria-hidden="true" />
          <p style={{ fontSize: '0.70rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>Premium Finish</p>
        </div>
      </div>

      {/* 5. Quantity Selector */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
        <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>Quantity</span>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            backgroundColor: 'var(--color-white)',
            border: '1px solid var(--color-border)',
            borderRadius: '9999px',
            padding: '2px'
          }}
        >
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            disabled={isOutOfStock}
            style={{
              border: 'none',
              background: 'transparent',
              padding: '7px 12px',
              cursor: 'pointer',
              color: 'var(--color-primary)',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <Minus size={14} aria-hidden="true" />
          </button>
          <span style={{ minWidth: '28px', textAlign: 'center', fontSize: '0.88rem', fontWeight: 800, color: 'var(--color-text-primary)' }}>
            {quantity}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQuantity((q) => Math.min(20, q + 1))}
            disabled={isOutOfStock}
            style={{
              border: 'none',
              background: 'transparent',
              padding: '7px 12px',
              cursor: 'pointer',
              color: 'var(--color-primary)',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <Plus size={14} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* 6. Primary CTAs: Add to Cart + Buy Now */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '22px' }}>
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          style={{
            width: '100%',
            minHeight: '48px',
            backgroundColor: isOutOfStock ? 'var(--color-border)' : isAdded ? 'var(--color-primary-hover)' : 'var(--color-primary)',
            color: isOutOfStock ? 'var(--color-text-secondary)' : 'var(--color-white)',
            border: 'none',
            padding: '13px 20px',
            borderRadius: '9999px',
            fontSize: '0.92rem',
            fontWeight: 700,
            cursor: isOutOfStock ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            boxShadow: isOutOfStock ? 'none' : '0 4px 14px rgba(81, 1, 147, 0.18)'
          }}
        >
          {isAdded ? (
            <>
              <Check size={18} strokeWidth={2.5} aria-hidden="true" /> Added to Bag
            </>
          ) : (
            <>
              <ShoppingBag size={18} aria-hidden="true" /> Add to Cart
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleBuyNow}
          disabled={isOutOfStock}
          style={{
            width: '100%',
            minHeight: '48px',
            backgroundColor: 'var(--color-white)',
            color: isOutOfStock ? 'var(--color-text-secondary)' : 'var(--color-primary)',
            border: isOutOfStock ? '1.5px solid var(--color-border)' : '1.5px solid var(--color-primary)',
            padding: '13px 20px',
            borderRadius: '9999px',
            fontSize: '0.92rem',
            fontWeight: 700,
            cursor: isOutOfStock ? 'not-allowed' : 'pointer'
          }}
        >
          Buy Now
        </button>
      </div>

      {/* 7. Product Details & Specifications Accordion */}
      <div
        style={{
          backgroundColor: 'var(--color-white)',
          border: '1px solid var(--color-border)',
          borderRadius: '14px',
          overflow: 'hidden',
          marginBottom: '20px'
        }}
      >
        <button
          type="button"
          onClick={() => setIsDetailsOpen(!isDetailsOpen)}
          aria-expanded={isDetailsOpen}
          style={{
            width: '100%',
            padding: '14px 16px',
            background: 'none',
            border: 'none',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            cursor: 'pointer',
            textAlign: 'left'
          }}
        >
          <span style={{ fontSize: '0.90rem', fontWeight: 700, color: 'var(--color-primary)' }}>
            Product Details & Specifications
          </span>
          <ChevronDown
            size={18}
            color="var(--color-primary)"
            style={{
              transform: isDetailsOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s'
            }}
            aria-hidden="true"
          />
        </button>

        {isDetailsOpen && (
          <div
            style={{
              padding: '12px 16px 16px',
              fontSize: '0.82rem',
              color: 'var(--color-text-primary)',
              lineHeight: 1.6,
              borderTop: '1px solid var(--color-border)'
            }}
          >
            <ul style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px', color: 'var(--color-text-secondary)' }}>
              <li><strong>Category:</strong> {product.category_name}</li>
              <li><strong>Plating:</strong> 1 Gram Gold Plating (High-Polish Gloss)</li>
              <li><strong>SKU:</strong> {product.sku}</li>
              <li><strong>Styling:</strong> Daily Wear, Festivals & Family Functions</li>
              <li><strong>Care Advice:</strong> Keep away from direct perfumes, chlorinated water, and harsh chemicals.</li>
            </ul>
            <div
              style={{
                backgroundColor: 'var(--color-bg-light)',
                border: '1px solid var(--color-border)',
                borderRadius: '10px',
                padding: '10px 12px',
                marginTop: '12px',
                fontSize: '0.74rem',
                color: 'var(--color-text-secondary)'
              }}
            >
              <strong>Transparency Note:</strong> This product is imitation jewellery with 1 gram gold plating (not solid 22K/24K gold).
            </div>
          </div>
        )}
      </div>

      {/* 8. WhatsApp Quick Enquiry */}
      <div style={{ textAlign: 'center', marginBottom: '28px' }}>
        <a
          href={`https://wa.me/${(settings.whatsapp_number || '919286129921').replace(/\D/g, '')}?text=${encodeURIComponent(
            `Hello, I want to inquire about "${product.name}" (SKU: ${product.sku}) on Golden Zone.`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: 'var(--color-primary)',
            color: 'var(--color-white)',
            padding: '10px 20px',
            borderRadius: '9999px',
            fontSize: '0.82rem',
            fontWeight: 700,
            textDecoration: 'none'
          }}
        >
          <WhatsAppIcon size={17} /> Have a Question? Chat on WhatsApp
        </a>
      </div>

      {/* 9. Related Products */}
      {product.related && product.related.length > 0 && (
        <div style={{ marginBottom: '28px' }}>
          <h2 style={{ fontSize: '1.15rem', color: 'var(--color-primary)', fontWeight: 800, marginBottom: '12px' }}>
            You May Also Like
          </h2>
          <div className="no-scrollbar" style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '6px' }}>
            {product.related.map((rel) => (
              <div key={rel.id} style={{ width: '165px', flexShrink: 0 }}>
                <ProductCard product={rel} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 10. Customer Reviews */}
      <ReviewsSection reviews={product.reviews} productId={product.id} onReviewSubmitted={fetchProduct} />
    </div>
  );
}
