import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const FALLBACK_IMAGE =
  'https://pashupati.co/cdn/shop/files/B35A6888-45CE-4752-A4A2-7951A478EA61.jpg?v=1775994142&width=600';

export default function CategoryGrid({ categories = [] }) {
  if (!categories || categories.length === 0) return null;

  return (
    <section style={{ padding: '18px 14px 10px', maxWidth: '1200px', margin: '0 auto' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '14px'
        }}
      >
        <h2
          style={{
            fontSize: '1.15rem',
            color: '#3A0610',
            fontWeight: 800,
            letterSpacing: '-0.01em'
          }}
        >
          Shop by Category
        </h2>
        <Link
          to="/categories"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '0.80rem',
            fontWeight: 700,
            color: '#520612',
            textDecoration: 'none'
          }}
        >
          View All <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>

      <div className="gz-category-strip">
        {categories.slice(0, 6).map((cat) => (
          <Link
            key={cat.id}
            to={`/shop?category=${cat.slug}`}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textDecoration: 'none',
              backgroundColor: '#FFFFFF',
              borderRadius: '14px',
              border: '1px solid #EDE6DC',
              padding: '8px 6px 10px',
              boxShadow: '0 2px 8px rgba(82, 6, 18, 0.03)',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease'
            }}
          >
            <div
              style={{
                width: '100%',
                aspectRatio: '1 / 1',
                borderRadius: '10px',
                overflow: 'hidden',
                backgroundColor: '#F7F1E8',
                marginBottom: '7px'
              }}
            >
              <img
                src={cat.image_url || FALLBACK_IMAGE}
                alt={cat.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block'
                }}
                loading="lazy"
              />
            </div>
            <span
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                color: '#1F1A17',
                textAlign: 'center',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                maxWidth: '100%'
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
