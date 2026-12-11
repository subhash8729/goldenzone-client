import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import AnnouncementBar from '../components/AnnouncementBar';
import CategoryGrid from '../components/CategoryGrid';
import ProductCard from '../components/ProductCard';
import MoveToTop from '../components/MoveToTop';
import { ProductGridSkeleton } from '../components/LoadingSkeleton';
import { productService } from '../services/api';
import { ArrowRight, Phone, Truck, ShieldCheck, RotateCcw } from 'lucide-react';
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
  const contactPhone = settings.contact_phone || '9286129921';
  const whatsappChatUrl =
    settings.whatsapp_chat_url ||
    `https://wa.me/${whatsappNumber}?text=Hello,%20I%20want%20to%20know%20more%20about%20Golden%20Zone%20jewellery.`;
  const whatsappGroupUrl =
    settings.whatsapp_group_url || 'https://chat.whatsapp.com/B6xyKtDmLW10E3JJS8dECc?mode=gi_t';

  return (
    <div>
      {/* 1. Hero Showcase Card */}
      <Hero settings={settings} />

      {/* 2. Shop by Category */}
      <CategoryGrid categories={categories} />

      {/* 3. Trust Assurance 3-Card Row (Matches UI reference) */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '12px 14px 18px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: '10px'
          }}
        >
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #EDE6DC',
              borderRadius: '14px',
              padding: '14px 8px',
              textAlign: 'center',
              boxShadow: '0 2px 6px rgba(82, 6, 18, 0.03)'
            }}
          >
            <div
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '10px',
                backgroundColor: '#FAF7F2',
                color: '#520612',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 8px'
              }}
            >
              <Truck size={18} aria-hidden="true" />
            </div>
            <p style={{ fontSize: '0.76rem', fontWeight: 800, color: '#1F1A17', lineHeight: 1.2 }}>
              Free Shipping
            </p>
            <p style={{ fontSize: '0.68rem', color: '#8E857C', marginTop: '2px' }}>
              Insured Pan-India
            </p>
          </div>

          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #EDE6DC',
              borderRadius: '14px',
              padding: '14px 8px',
              textAlign: 'center',
              boxShadow: '0 2px 6px rgba(82, 6, 18, 0.03)'
            }}
          >
            <div
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '10px',
                backgroundColor: '#FAF7F2',
                color: '#520612',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 8px'
              }}
            >
              <ShieldCheck size={18} aria-hidden="true" />
            </div>
            <p style={{ fontSize: '0.76rem', fontWeight: 800, color: '#1F1A17', lineHeight: 1.2 }}>
              Secure Payment
            </p>
            <p style={{ fontSize: '0.68rem', color: '#8E857C', marginTop: '2px' }}>
              100% Safe
            </p>
          </div>

          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #EDE6DC',
              borderRadius: '14px',
              padding: '14px 8px',
              textAlign: 'center',
              boxShadow: '0 2px 6px rgba(82, 6, 18, 0.03)'
            }}
          >
            <div
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '10px',
                backgroundColor: '#FAF7F2',
                color: '#520612',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 8px'
              }}
            >
              <RotateCcw size={18} aria-hidden="true" />
            </div>
            <p style={{ fontSize: '0.76rem', fontWeight: 800, color: '#1F1A17', lineHeight: 1.2 }}>
              1g Gold-Plated
            </p>
            <p style={{ fontSize: '0.68rem', color: '#8E857C', marginTop: '2px' }}>
              Premium Finish
            </p>
          </div>
        </div>
      </section>

      {/* 4. Announcement Ticker */}
      <AnnouncementBar text={settings.announcement_bar} />

      {/* 5. Curated Recommendations Grid */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '22px 14px 32px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '16px'
          }}
        >
          <h2
            style={{
              fontSize: '1.25rem',
              color: '#3A0610',
              fontWeight: 800
            }}
          >
            Recommendations
          </h2>
          <Link
            to="/shop"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '0.80rem',
              fontWeight: 700,
              color: '#520612'
            }}
          >
            View All <ArrowRight size={14} aria-hidden="true" />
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
          <div style={{ textAlign: 'center', padding: '32px 16px', color: '#8E857C' }}>
            <p style={{ fontSize: '0.88rem' }}>Explore our exquisite handcrafted jewellery collection.</p>
          </div>
        )}

        <div style={{ textAlign: 'center', marginTop: '26px' }}>
          <Link
            to="/shop"
            className="btn-maroon"
            style={{
              padding: '12px 30px',
              fontSize: '0.86rem',
              fontWeight: 700,
              letterSpacing: '0.03em'
            }}
          >
            Explore Full Collection <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 6. Connect With Golden Zone */}
      <section
        style={{
          backgroundColor: '#FFFFFF',
          borderTop: '1px solid #EDE6DC',
          borderBottom: '1px solid #EDE6DC',
          padding: '32px 16px 36px'
        }}
      >
        <div style={{ maxWidth: '920px', margin: '0 auto', textAlign: 'center' }}>
          <h3
            style={{
              fontSize: '1.25rem',
              color: '#520612',
              fontWeight: 800,
              marginBottom: '6px'
            }}
          >
            Connect With Golden Zone
          </h3>
          <p style={{ fontSize: '0.82rem', color: '#6B635B', marginBottom: '20px' }}>
            Have questions about jewellery styling or urgent orders? Our support team is here to assist.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '12px'
            }}
          >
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
                borderRadius: '14px',
                textDecoration: 'none',
                color: '#1F1A17'
              }}
            >
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: '#16A34A',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  flexShrink: 0
                }}
              >
                <WhatsAppIcon size={22} />
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#1F1A17' }}>WhatsApp</div>
                <div style={{ fontSize: '0.74rem', color: '#6B635B' }}>Chat with our jewellery team</div>
              </div>
            </a>

            <a
              href={`tel:${contactPhone}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '14px 16px',
                backgroundColor: '#FAF7F2',
                border: '1px solid #E8E2D9',
                borderRadius: '14px',
                textDecoration: 'none',
                color: '#1F1A17'
              }}
            >
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: '#C5A059',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#1F1A17',
                  flexShrink: 0
                }}
              >
                <Phone size={20} aria-hidden="true" />
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#1F1A17' }}>Call Support</div>
                <div style={{ fontSize: '0.74rem', color: '#6B635B' }}>{contactPhone}</div>
              </div>
            </a>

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
                borderRadius: '14px',
                textDecoration: 'none',
                color: '#1F1A17'
              }}
            >
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: '#520612',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#F5E8C7',
                  flexShrink: 0
                }}
              >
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

      <MoveToTop />
    </div>
  );
}
