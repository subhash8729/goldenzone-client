import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const FALLBACK_IMAGE =
  'https://pashupati.co/cdn/shop/files/B35A6888-45CE-4752-A4A2-7951A478EA61.jpg?v=1775994142&width=600';

export default function CategoriesPage({ categories = [] }) {
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: '1040px', margin: '0 auto', padding: '16px 14px 48px' }}>
      {/* Header Row matching reference: ← Shop All Jewellery */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          marginBottom: '18px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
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
              padding: '6px',
              borderRadius: '50%'
            }}
          >
            <ArrowLeft size={20} strokeWidth={2.2} aria-hidden="true" />
          </button>
          <h1
            style={{
              fontSize: 'clamp(1.2rem, 3.5vw, 1.45rem)',
              color: 'var(--color-text-primary)',
              fontWeight: 800,
              letterSpacing: '-0.01em'
            }}
          >
            Shop All Jewellery
          </h1>
        </div>

        <Link
          to="/shop"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '0.80rem',
            fontWeight: 700,
            color: 'var(--color-primary)'
          }}
        >
          All Products <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>

      {/* Circular Category Grid */}
      {categories.length === 0 ? (
        <div
          style={{
            backgroundColor: 'var(--color-white)',
            border: '1px solid var(--color-border)',
            borderRadius: '16px',
            padding: '40px 20px',
            textAlign: 'center',
            color: 'var(--color-text-secondary)'
          }}
        >
          <p style={{ fontSize: '0.90rem', marginBottom: '14px' }}>Loading collections...</p>
          <Link to="/shop" className="btn-purple" style={{ padding: '10px 22px', fontSize: '0.84rem' }}>
            Browse All Jewellery
          </Link>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
            gap: '16px'
          }}
        >
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/shop?category=${cat.slug}`}
              className="product-card-wrap"
              style={{
                backgroundColor: 'var(--color-white)',
                borderRadius: '18px',
                border: '1px solid var(--color-border)',
                padding: '16px 10px',
                textDecoration: 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                boxShadow: '0 2px 10px rgba(81, 1, 147, 0.03)'
              }}
            >
              <div
                style={{
                  width: '76px',
                  height: '76px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  backgroundColor: 'var(--color-surface-purple)',
                  border: '1.5px solid var(--color-border)',
                  padding: '6px',
                  marginBottom: '10px',
                  flexShrink: 0
                }}
              >
                <img
                  src={cat.image_url || FALLBACK_IMAGE}
                  alt={cat.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    borderRadius: '50%',
                    display: 'block'
                  }}
                  loading="lazy"
                />
              </div>

              <h2
                style={{
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  color: 'var(--color-text-primary)',
                  textAlign: 'center',
                  marginBottom: '2px'
                }}
              >
                {cat.name}
              </h2>
              <span
                style={{
                  fontSize: '0.70rem',
                  color: 'var(--color-primary)',
                  fontWeight: 600
                }}
              >
                Explore
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
