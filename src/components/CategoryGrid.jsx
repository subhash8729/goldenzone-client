import React from 'react';
import { Link } from 'react-router-dom';

const DEFAULT_CATEGORIES = [
  { id: 1, name: 'Ring', slug: 'ring', image_url: 'https://pashupati.co/cdn/shop/files/AABF7349-DF4A-401A-9286-C13FE4C790A4.jpg?v=1775994217&width=600' },
  { id: 2, name: 'Chain', slug: 'chain', image_url: 'https://pashupati.co/cdn/shop/files/528C0149-8522-4CAE-8A08-313DF350EA25.jpg?v=1786735225&width=600' },
  { id: 3, name: 'Bali', slug: 'bali', image_url: 'https://pashupati.co/cdn/shop/files/B35A6888-45CE-4752-A4A2-7951A478EA61.jpg?v=1775994142&width=600' },
  { id: 4, name: 'Other', slug: 'other', image_url: 'https://pashupati.co/cdn/shop/files/0AA1548E-D731-4AB4-82B1-33CF24017298.jpg?v=1775372205&width=600' },
  { id: 5, name: 'Kada', slug: 'kada', image_url: 'https://pashupati.co/cdn/shop/files/47D1911A-421F-494C-BB77-72A38D9A850B.jpg?v=1779897918&width=600' },
  { id: 6, name: 'Bracelet', slug: 'bracelet', image_url: 'https://pashupati.co/cdn/shop/files/1411268E-6884-4954-B621-D33534F06B37.jpg?v=1767719486&width=300' }
];

export default function CategoryGrid({ categories = [] }) {
  const displayCategories = categories && categories.length > 0 ? categories : DEFAULT_CATEGORIES;

  return (
    <section style={{ padding: '24px 16px 16px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '18px' }}>
        <h2 style={{
          fontFamily: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
          fontSize: '1.45rem',
          color: '#520612',
          fontWeight: 700,
          marginBottom: '0'
        }}>
          Shop by Category
        </h2>
      </div>

      {/* Horizontal scroll on mobile, flex-wrap centered on desktop */}
      <div
        className="no-scrollbar"
        style={{
          display: 'flex',
          gap: '18px',
          overflowX: 'auto',
          padding: '4px 6px 12px',
          justifyContent: displayCategories.length > 4 ? 'flex-start' : 'center',
          alignItems: 'flex-start',
          WebkitOverflowScrolling: 'touch'
        }}
      >
        {displayCategories.map((cat) => (
          <Link
            key={cat.id}
            to={`/shop?category=${cat.slug}`}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textDecoration: 'none',
              flexShrink: 0,
              width: '74px',
              transition: 'transform 0.2s ease'
            }}
            onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
            onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            {/* Perfectly Circular Category Thumbnail with Gold Ring Border */}
            <div style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              overflow: 'hidden',
              border: '2.5px solid #C5A059',
              padding: '2.5px',
              backgroundColor: '#FFFFFF',
              boxShadow: '0 2px 8px rgba(82, 6, 18, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <img
                src={cat.image_url || 'https://pashupati.co/cdn/shop/files/B35A6888-45CE-4752-A4A2-7951A478EA61.jpg?v=1775994142&width=600'}
                alt={cat.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  borderRadius: '50%'
                }}
                loading="lazy"
              />
            </div>
            <span style={{
              marginTop: '8px',
              fontSize: '0.80rem',
              fontWeight: 600,
              color: '#1F1A17',
              textAlign: 'center',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              maxWidth: '76px'
            }}>
              {cat.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
