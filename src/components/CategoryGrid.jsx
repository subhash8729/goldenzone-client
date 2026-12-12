import React from 'react';
import { Link } from 'react-router-dom';

const FALLBACK_IMAGE =
  'https://pashupati.co/cdn/shop/files/B35A6888-45CE-4752-A4A2-7951A478EA61.jpg?v=1775994142&width=600';

export default function CategoryGrid({ categories = [] }) {
  if (!categories || categories.length === 0) return null;

  return (
    <section style={{ padding: '16px 14px 8px', maxWidth: '1200px', margin: '0 auto' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '12px'
        }}
      >
        <h2
          style={{
            fontSize: '1.05rem',
            color: 'var(--color-text-primary)',
            fontWeight: 700
          }}
        >
          Shop by Category
        </h2>
        <Link
          to="/categories"
          style={{
            fontSize: '0.78rem',
            fontWeight: 700,
            color: 'var(--color-primary)',
            textDecoration: 'none'
          }}
        >
          View All
        </Link>
      </div>

      <div className="no-scrollbar gz-category-scroll">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={`/shop?category=${cat.slug}`}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textDecoration: 'none',
              flexShrink: 0,
              width: '66px'
            }}
          >
            <div
              style={{
                width: '58px',
                height: '58px',
                borderRadius: '50%',
                overflow: 'hidden',
                backgroundColor: 'var(--color-surface-purple)',
                border: '1.5px solid var(--color-border)',
                boxShadow: '0 2px 8px rgba(81, 1, 147, 0.06)',
                padding: '2px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <img
                src={cat.image_url || FALLBACK_IMAGE}
                alt={cat.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  borderRadius: '50%',
                  display: 'block'
                }}
                loading="lazy"
              />
            </div>
            <span
              style={{
                marginTop: '6px',
                fontSize: '0.72rem',
                fontWeight: 600,
                color: 'var(--color-text-primary)',
                textAlign: 'center',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                maxWidth: '66px'
              }}
            >
              {cat.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
