import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import AnnouncementBar from '../components/AnnouncementBar';
import CategoryGrid from '../components/CategoryGrid';
import ProductCard from '../components/ProductCard';
import MoveToTop from '../components/MoveToTop';
import { ProductGridSkeleton } from '../components/LoadingSkeleton';
import { productService } from '../services/api';
import { ArrowRight, Phone } from 'lucide-react';
import { WhatsAppIcon } from '../components/Icons';

export default function HomePage({ settings = {}, categories = [] }) {
  const [recommended, setRecommended] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadHomeProducts() {
      try {
        // Fetch curated recommended products selected in admin
        const recRes = await productService.getProducts({ is_recommended: '1', limit: 8 });
        let recData = recRes.data?.data || [];

        // Fallback to active catalog products if no recommendations flagged yet
        if (!recData || recData.length === 0) {
          const fallbackRes = await productService.getProducts({ limit: 6 });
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
  const contactPhone = settings.contact_phone || '+919286129921';
  const whatsappChatUrl = settings.whatsapp_chat_url || `https://wa.me/${whatsappNumber}?text=Hello,%20I%20want%20to%20know%20more%20about%20Golden%20Zone%20jewellery.`;
  const whatsappGroupUrl = settings.whatsapp_group_url || 'https://chat.whatsapp.com/B6xyKtDmLW10E3JJS8dECc?mode=gi_t';

  return (
    <div>
      {/* 1. Hero Showcase */}
      <Hero settings={settings} />

      {/* 2. Promotional Strip */}
      <AnnouncementBar text={settings.announcement_bar} />

      {/* 3. Shop by Category (Circular Items) */}
      <CategoryGrid categories={categories} />

      {/* 4. Curated Recommendations Section */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '12px 12px 28px' }}>
        <div style={{ textAlign: 'center', marginBottom: '18px' }}>
          <h2 style={{
            fontFamily: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
            fontSize: '1.45rem',
            color: '#520612',
            fontWeight: 700,
            marginBottom: '4px'
          }}>
            Curated Recommendations
          </h2>
        </div>

        {loading ? (
          <ProductGridSkeleton count={4} />
        ) : recommended.length > 0 ? (
          <div className="recommendations-grid">
            {recommended.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                showBestsellerBadge={false}
              />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '32px 16px', color: '#8E857C' }}>
            <p style={{ fontSize: '0.88rem' }}>Explore our exquisite handcrafted jewellery collection.</p>
          </div>
        )}

        {/* 5. Explore Full Collection CTA */}
        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <Link
            to="/shop"
            className="btn-maroon"
            style={{
              padding: '12px 32px',
              fontSize: '0.88rem',
              fontWeight: 700,
              letterSpacing: '0.04em',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            EXPLORE FULL COLLECTION <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* 6. Connect With Golden Zone Contact Section */}
      <section style={{
        backgroundColor: '#FFFFFF',
        borderTop: '1px solid #E8E2D9',
        borderBottom: '1px solid #E8E2D9',
        padding: '32px 16px 36px',
        margin: '16px 0 0'
      }}>
        <div style={{ maxWidth: '880px', margin: '0 auto', textAlign: 'center' }}>
          <h3 style={{
            fontFamily: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
            fontSize: '1.35rem',
            color: '#520612',
            fontWeight: 700,
            marginBottom: '6px'
          }}>
            Connect With Golden Zone
          </h3>
          <p style={{
            fontSize: '0.82rem',
            color: '#6B635B',
            marginBottom: '20px'
          }}>
            Have questions about jewellery styling or urgent orders? Our support team is here to assist.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '12px',
            justifyContent: 'center'
          }}>
            {/* WhatsApp Card */}
            <a
              href={whatsappChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '14px 16px',
                backgroundColor: '#FAF7F2',
                border: '1px solid #E8E2D9',
                borderRadius: '12px',
                textDecoration: 'none',
                color: '#1F1A17',
                transition: 'all 0.2s ease',
                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.02)'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = '#25D366';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 16px rgba(37, 211, 102, 0.12)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = '#E8E2D9';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 6px rgba(0, 0, 0, 0.02)';
              }}
            >
              <div style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                backgroundColor: '#25D366',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                flexShrink: 0
              }}>
                <WhatsAppIcon size={22} />
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#1F1A17' }}>WhatsApp</div>
                <div style={{ fontSize: '0.74rem', color: '#6B635B' }}>Chat with our jewellery team</div>
              </div>
            </a>

            {/* Call Support Card */}
            <a
              href={`tel:${contactPhone}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '14px 16px',
                backgroundColor: '#FAF7F2',
                border: '1px solid #E8E2D9',
                borderRadius: '12px',
                textDecoration: 'none',
                color: '#1F1A17',
                transition: 'all 0.2s ease',
                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.02)'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = '#C5A059';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 16px rgba(197, 160, 89, 0.18)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = '#E8E2D9';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 6px rgba(0, 0, 0, 0.02)';
              }}
            >
              <div style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                backgroundColor: '#C5A059',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#1F1A17',
                flexShrink: 0
              }}>
                <Phone size={20} />
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#1F1A17' }}>Call Support</div>
                <div style={{ fontSize: '0.74rem', color: '#6B635B' }}>{contactPhone}</div>
              </div>
            </a>

            {/* WhatsApp VIP Group Card */}
            <a
              href={whatsappGroupUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '14px 16px',
                backgroundColor: '#FAF7F2',
                border: '1px solid #E8E2D9',
                borderRadius: '12px',
                textDecoration: 'none',
                color: '#1F1A17',
                transition: 'all 0.2s ease',
                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.02)'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = '#520612';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 16px rgba(82, 6, 18, 0.14)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = '#E8E2D9';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 6px rgba(0, 0, 0, 0.02)';
              }}
            >
              <div style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                backgroundColor: '#520612',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#F5E8C7',
                flexShrink: 0
              }}>
                <WhatsAppIcon size={22} />
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#1F1A17' }}>WhatsApp VIP Group</div>
                <div style={{ fontSize: '0.74rem', color: '#6B635B' }}>Join exclusive member drops</div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* 7. Floating Move to Top button */}
      <MoveToTop />
    </div>
  );
}
