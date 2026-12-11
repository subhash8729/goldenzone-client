import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const WishlistContext = createContext(null);
const STORAGE_KEY = 'goldenzone_wishlist';

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  const isWishlisted = useCallback(
    (productId) => wishlist.some((item) => Number(item.id) === Number(productId)),
    [wishlist]
  );

  const toggleWishlist = useCallback((product) => {
    if (!product?.id) return false;
    let added = false;
    setWishlist((prev) => {
      const exists = prev.some((item) => Number(item.id) === Number(product.id));
      if (exists) {
        added = false;
        return prev.filter((item) => Number(item.id) !== Number(product.id));
      }
      added = true;
      return [
        {
          id: product.id,
          name: product.name,
          slug: product.slug,
          discounted_price: product.discounted_price,
          regular_price: product.regular_price,
          discount_percentage: product.discount_percentage,
          primary_image: product.primary_image || (Array.isArray(product.images) ? product.images[0] : ''),
          category_name: product.category_name,
          sku: product.sku,
          is_out_of_stock: Boolean(product.is_out_of_stock)
        },
        ...prev
      ];
    });
    return added;
  }, []);

  const removeFromWishlist = useCallback((productId) => {
    setWishlist((prev) => prev.filter((item) => Number(item.id) !== Number(productId)));
  }, []);

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        isWishlisted,
        toggleWishlist,
        removeFromWishlist
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used within a WishlistProvider');
  return context;
};
