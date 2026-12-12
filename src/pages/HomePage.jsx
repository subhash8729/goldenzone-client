import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import CategoryGrid from '../components/CategoryGrid';
import ProductCard from '../components/ProductCard';
import MoveToTop from '../components/MoveToTop';
import { ProductGridSkeleton } from '../components/LoadingSkeleton';
import { productService } from '../services/api';
import { ArrowRight, Headphones } from 'lucide-react';
import { WhatsAppIcon } from '../components/Icons';

export default function HomePage({ settings = {}, categories = [] }) {
  const [recommended, setRecommended] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadHomeProducts() {
      try {
        const recRes = await productService.getProducts({ is_recommended: '1', limit: 8 });
        let recData = recRes.data?.data || [];

        if (!recData || recData.length === 0) {
          const fallbackRes = await productService.getProducts({ limit: 8 });
          recData = fallbackRes.data?.data || [];
        }

        setRecommended(recData);
      } catch (err) {
        console.error('Failed to load recommended products for homepage:', err);
      } finally {
        setLoading(false);
      }
    }

    loadHomeProducts();
  }, []);

  const whatsappNumber = (settings.whatsapp_number || '919286129921').replace(/\D/g, '');
  const whatsappChatUrl =
    settings.whatsapp_chat_url ||
    `https://wa.me/${whatsappNumber}?text=Hello,%20I%20want%20to%20know%20more%20about%20Golden%20Zone%20jewellery.`;

  return (
    <div style={{ backgroundColor: 'var(--color-white)' }}>
      {/* 1. Hero Video Showcase */}
      <Hero settings={settings} />

      {/* 2. Compact Circular Categories */}
      <CategoryGrid categories={categories} />

      {/* 3. Curated Jewellery Grid */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '16px 14px 28px' }}>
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
              fontSize: '1.1rem',
              color: 'var(--color-text-primary)',
              fontWeight: 700
            }}
          >
            Featured Jewellery
          </h2>
          <Link
            to="/shop"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '0.78rem',
              fontWeight: 700,
              color: 'var(--color-primary)'
            }}
          >
            Explore All <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>

        {loading ? (
          <ProductGridSkeleton count={4} />
        ) : recommended.length > 0 ? (
          <div className="gz-product-grid">
            {recommended.map((product) => (
              <ProductCard key={product.id} product={product} showBestsellerBadge={false} />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '32px 16px', color: 'var(--color-text-secondary)' }}>
            <p style={{ fontSize: '0.88rem' }}>Explore our handcrafted 1 gram gold-plated jewellery collection.</p>
          </div>
        )}

        {/* Minimal Support Bar (Replaces Footer Links cleanly) */}
        <div
          style={{
            marginTop: '24px',
            padding: '14px 16px',
            backgroundColor: 'var(--color-bg-light)',
            border: '1px solid var(--color-border)',
            borderRadius: '14px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-surface-purple)',
                color: 'var(--color-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              <Headphones size={17} aria-hidden="true" />
            </div>
            <div>
              <p style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                Need assistance with sizing or orders?
              </p>
              <p style={{ fontSize: '0.74rem', color: 'var(--color-text-secondary)' }}>
                Reach Golden Zone care directly
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <Link
              to="/contact"
              className="btn-outline"
              style={{ padding: '7px 14px', fontSize: '0.78rem' }}
            >
              Contact Support
            </Link>
            <a
              href={whatsappChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-purple"
              style={{ padding: '7px 14px', fontSize: '0.78rem' }}
            >
              <WhatsAppIcon size={15} /> WhatsApp
            </a>
          </div>
        </div>
      </section>

      <MoveToTop />
    </div>
  );
}
