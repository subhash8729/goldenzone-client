import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { ProductGridSkeleton } from '../components/LoadingSkeleton';
import { productService } from '../services/api';
import { Search, SlidersHorizontal, ArrowLeft, ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function ShopPage({ categories = [] }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const currentCategory = searchParams.get('category') || '';
  const currentSearch = searchParams.get('search') || '';
  const currentSort = searchParams.get('sort') || 'newest';
  const currentMaxPrice = searchParams.get('max_price') || '';
  const currentPage = parseInt(searchParams.get('page') || '1', 10);

  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, totalItems: 0 });
  const [loading, setLoading] = useState(true);
  const [localSearch, setLocalSearch] = useState(currentSearch);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    setLocalSearch(currentSearch);
  }, [currentSearch]);

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      try {
        const res = await productService.getProducts({
          category: currentCategory || undefined,
          search: currentSearch || undefined,
          sort: currentSort,
          max_price: currentMaxPrice || undefined,
          page: currentPage,
          limit: 16
        });

        setProducts(res.data?.data || []);
        if (res.data?.pagination) {
          setPagination(res.data.pagination);
        }
      } catch (err) {
        console.error('Failed to load collection products:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, [currentCategory, currentSearch, currentSort, currentMaxPrice, currentPage]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const newParams = new URLSearchParams(searchParams);
    if (localSearch.trim()) {
      newParams.set('search', localSearch.trim());
    } else {
      newParams.delete('search');
    }
    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  const handleCategorySelect = (catSlug) => {
    const newParams = new URLSearchParams(searchParams);
    if (catSlug) {
      newParams.set('category', catSlug);
    } else {
      newParams.delete('category');
    }
    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  const handleMaxPriceChange = (maxPriceVal) => {
    const newParams = new URLSearchParams(searchParams);
    if (maxPriceVal) {
      newParams.set('max_price', maxPriceVal);
    } else {
      newParams.delete('max_price');
    }
    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  const handleSortChange = (newSort) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('sort', newSort);
    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  const handlePageChange = (newPage) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('page', newPage.toString());
    setSearchParams(newParams);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeCategoryObj = categories.find((c) => c.slug === currentCategory);
  const pageTitle = activeCategoryObj ? activeCategoryObj.name : 'All Jewellery';

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '14px 14px 44px' }}>
      {/* Top Bar matching reference: ← Category Name */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          marginBottom: '12px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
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
              padding: '6px'
            }}
          >
            <ArrowLeft size={20} strokeWidth={2.2} aria-hidden="true" />
          </button>
          <h1
            style={{
              fontSize: 'clamp(1.2rem, 3.8vw, 1.5rem)',
              color: 'var(--color-text-primary)',
              fontWeight: 800,
              letterSpacing: '-0.01em'
            }}
          >
            {pageTitle}
          </h1>
        </div>

        <span style={{ fontSize: '0.80rem', color: 'var(--color-text-secondary)', fontWeight: 600 }}>
          {pagination.totalItems} {pagination.totalItems === 1 ? 'Product' : 'Products'}
        </span>
      </div>

      {/* Filter / Sort / Search Controls */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          marginBottom: '12px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            onClick={() => setIsFilterOpen((prev) => !prev)}
            aria-expanded={isFilterOpen}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: isFilterOpen || currentMaxPrice ? 'var(--color-primary)' : 'var(--color-white)',
              color: isFilterOpen || currentMaxPrice ? 'var(--color-white)' : 'var(--color-text-primary)',
              border: isFilterOpen || currentMaxPrice ? '1px solid var(--color-primary)' : '1px solid var(--color-border)',
              borderRadius: '10px',
              padding: '7px 12px',
              fontSize: '0.80rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            <SlidersHorizontal size={14} aria-hidden="true" />
            <span>Filter</span>
          </button>

          <label htmlFor="shop-sort-select" className="visually-hidden">
            Sort products
          </label>
          <select
            id="shop-sort-select"
            value={currentSort}
            onChange={(e) => handleSortChange(e.target.value)}
            style={{
              backgroundColor: 'var(--color-white)',
              border: '1px solid var(--color-border)',
              borderRadius: '10px',
              padding: '7px 12px',
              fontSize: '0.80rem',
              fontWeight: 600,
              color: 'var(--color-text-primary)',
              cursor: 'pointer'
            }}
          >
            <option value="newest">Sort: Newest</option>
            <option value="popular">Sort: Bestsellers</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>

        <search style={{ flex: '1 1 220px', maxWidth: '360px' }}>
          <form onSubmit={handleSearchSubmit}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: 'var(--color-white)',
                border: '1px solid var(--color-border)',
                borderRadius: '9999px',
                padding: '4px 12px'
              }}
            >
              <Search size={15} color="var(--color-text-secondary)" style={{ marginRight: '8px', flexShrink: 0 }} aria-hidden="true" />
              <label htmlFor="shop-search-input" className="visually-hidden">
                Search in collection
              </label>
              <input
                id="shop-search-input"
                type="search"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Search in collection..."
                style={{
                  flex: 1,
                  minWidth: 0,
                  border: 'none',
                  background: 'transparent',
                  fontSize: '0.90rem',
                  color: 'var(--color-text-primary)',
                  outline: 'none',
                  padding: '4px 0'
                }}
              />
              {localSearch && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => {
                    setLocalSearch('');
                    const newParams = new URLSearchParams(searchParams);
                    newParams.delete('search');
                    setSearchParams(newParams);
                  }}
                  style={{ background: 'none', border: 'none', color: 'var(--color-text-secondary)', cursor: 'pointer', padding: '2px' }}
                >
                  <X size={14} aria-hidden="true" />
                </button>
              )}
            </div>
          </form>
        </search>
      </div>

      {/* Expandable Filter Panel */}
      {isFilterOpen && (
        <div
          className="animate-dropdown"
          style={{
            backgroundColor: 'var(--color-white)',
            border: '1px solid var(--color-border)',
            borderRadius: '14px',
            padding: '14px',
            marginBottom: '14px',
            boxShadow: '0 4px 14px rgba(81, 1, 147, 0.05)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-primary)' }}>Price Budget</span>
            {currentMaxPrice && (
              <button
                type="button"
                onClick={() => handleMaxPriceChange('')}
                style={{ background: 'none', border: 'none', fontSize: '0.76rem', color: 'var(--color-primary)', fontWeight: 600, cursor: 'pointer', textDecoration: 'underline' }}
              >
                Clear price
              </button>
            )}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {[
              { label: 'All Prices', value: '' },
              { label: 'Under ₹1,000', value: '1000' },
              { label: 'Under ₹1,500', value: '1500' },
              { label: 'Under ₹2,000', value: '2000' },
              { label: 'Under ₹3,000', value: '3000' }
            ].map((opt) => {
              const active = currentMaxPrice === opt.value;
              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => handleMaxPriceChange(opt.value)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '9999px',
                    fontSize: '0.76rem',
                    fontWeight: 600,
                    border: active ? '1.5px solid var(--color-primary)' : '1px solid var(--color-border)',
                    backgroundColor: active ? 'var(--color-primary)' : 'var(--color-bg-light)',
                    color: active ? 'var(--color-white)' : 'var(--color-text-primary)',
                    cursor: 'pointer'
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Horizontal Category Filter Pills */}
      <div
        className="no-scrollbar"
        style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '10px',
          marginBottom: '14px'
        }}
      >
        <button
          type="button"
          onClick={() => handleCategorySelect('')}
          style={{
            padding: '7px 16px',
            borderRadius: '9999px',
            fontSize: '0.78rem',
            fontWeight: 700,
            border: !currentCategory ? '1.5px solid var(--color-primary)' : '1px solid var(--color-border)',
            backgroundColor: !currentCategory ? 'var(--color-primary)' : 'var(--color-white)',
            color: !currentCategory ? 'var(--color-white)' : 'var(--color-text-primary)',
            cursor: 'pointer',
            flexShrink: 0
          }}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => handleCategorySelect(cat.slug)}
            style={{
              padding: '7px 16px',
              borderRadius: '9999px',
              fontSize: '0.78rem',
              fontWeight: 700,
              border: currentCategory === cat.slug ? '1.5px solid var(--color-primary)' : '1px solid var(--color-border)',
              backgroundColor: currentCategory === cat.slug ? 'var(--color-primary)' : 'var(--color-white)',
              color: currentCategory === cat.slug ? 'var(--color-white)' : 'var(--color-text-primary)',
              cursor: 'pointer',
              flexShrink: 0
            }}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      {loading ? (
        <ProductGridSkeleton count={8} />
      ) : products.length === 0 ? (
        <div
          style={{
            textAlign: 'center',
            padding: '54px 16px',
            backgroundColor: 'var(--color-white)',
            borderRadius: '16px',
            border: '1px solid var(--color-border)',
            color: 'var(--color-text-secondary)'
          }}
        >
          <h2 style={{ fontSize: '1.05rem', color: 'var(--color-text-primary)', fontWeight: 700, marginBottom: '6px' }}>
            No jewellery pieces found
          </h2>
          <p style={{ fontSize: '0.82rem', marginBottom: '16px' }}>
            Try clearing your search query or selecting another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setLocalSearch('');
              setSearchParams(new URLSearchParams());
            }}
            className="btn-purple"
            style={{ padding: '9px 22px', fontSize: '0.82rem' }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="gz-product-grid">
          {products.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '8px',
            marginTop: '32px'
          }}
        >
          <button
            type="button"
            aria-label="Previous page"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage <= 1}
            style={{
              padding: '8px 12px',
              borderRadius: '10px',
              border: '1px solid var(--color-border)',
              backgroundColor: 'var(--color-white)',
              color: currentPage <= 1 ? 'var(--color-border)' : 'var(--color-primary)',
              cursor: currentPage <= 1 ? 'not-allowed' : 'pointer'
            }}
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>

          {[...Array(pagination.totalPages)].map((_, idx) => {
            const pageNum = idx + 1;
            return (
              <button
                key={pageNum}
                type="button"
                onClick={() => handlePageChange(pageNum)}
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  border: currentPage === pageNum ? '1.5px solid var(--color-primary)' : '1px solid var(--color-border)',
                  backgroundColor: currentPage === pageNum ? 'var(--color-primary)' : 'var(--color-white)',
                  color: currentPage === pageNum ? 'var(--color-white)' : 'var(--color-text-primary)',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                {pageNum}
              </button>
            );
          })}

          <button
            type="button"
            aria-label="Next page"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage >= pagination.totalPages}
            style={{
              padding: '8px 12px',
              borderRadius: '10px',
              border: '1px solid var(--color-border)',
              backgroundColor: 'var(--color-white)',
              color: currentPage >= pagination.totalPages ? 'var(--color-border)' : 'var(--color-primary)',
              cursor: currentPage >= pagination.totalPages ? 'not-allowed' : 'pointer'
            }}
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
