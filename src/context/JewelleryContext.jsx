import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  INITIAL_PRODUCTS, 
  INITIAL_RATES, 
  CATEGORIES, 
  INITIAL_SHOWROOM_REQUESTS, 
  SALESMEN, 
  REVIEWS as INITIAL_REVIEWS 
} from '../data/mockData';

const JewelleryContext = createContext(null);

export const JewelleryProvider = ({ children }) => {
  // Theme state
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('gj_theme') || 'dark';
  });

  // Current Role: 'customer' | 'admin' | 'salesman'
  const [currentRole, setCurrentRole] = useState('customer');

  // Rates state
  const [rates, setRates] = useState(() => {
    const saved = localStorage.getItem('gj_rates');
    return saved ? JSON.parse(saved) : INITIAL_RATES;
  });

  // Products state
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('gj_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  // Categories state
  const [categories, setCategories] = useState(CATEGORIES);

  // Showroom requests state
  const [showroomRequests, setShowroomRequests] = useState(() => {
    const saved = localStorage.getItem('gj_showroom_requests');
    return saved ? JSON.parse(saved) : INITIAL_SHOWROOM_REQUESTS;
  });

  // Active customer's tracked request (for simulated customer in-store view)
  const [activeCustomerRequest, setActiveCustomerRequest] = useState(null);

  // Reviews state
  const [reviews, setReviews] = useState(() => {
    const saved = localStorage.getItem('gj_reviews');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  // Wishlist state
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('gj_wishlist');
    return saved ? JSON.parse(saved) : ['GJ-1001', 'GJ-1002'];
  });

  // Modals state
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isShowroomModalOpen, setIsShowroomModalOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isArchitectureModalOpen, setIsArchitectureModalOpen] = useState(false);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Persist theme to document & localStorage
  useEffect(() => {
    localStorage.setItem('gj_theme', theme);
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
    } else {
      root.classList.remove('light');
    }
  }, [theme]);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('gj_rates', JSON.stringify(rates));
  }, [rates]);

  useEffect(() => {
    localStorage.setItem('gj_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('gj_showroom_requests', JSON.stringify(showroomRequests));
  }, [showroomRequests]);

  useEffect(() => {
    localStorage.setItem('gj_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const toggleWishlist = (productId) => {
    setWishlist(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  // Admin Rate Update
  const updateRates = (newRates) => {
    setRates({
      ...newRates,
      lastUpdated: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    });
  };

  // Add Product
  const addProduct = (productData) => {
    const newProduct = {
      ...productData,
      id: `GJ-${Math.floor(1000 + Math.random() * 9000)}`,
      sku: productData.sku || `GJ-SKU-${Math.floor(100 + Math.random() * 900)}`,
      rating: 5.0,
      reviewsCount: 1,
      inStock: true,
      gallery: [productData.image],
    };
    setProducts(prev => [newProduct, ...prev]);
    return newProduct;
  };

  // Update Product
  const updateProduct = (productId, updatedFields) => {
    setProducts(prev => prev.map(p => p.id === productId ? { ...p, ...updatedFields } : p));
  };

  // Delete Product
  const deleteProduct = (productId) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
  };

  // Customer creates a Showroom "Request to View"
  const createShowroomRequest = ({ product, customerName, customerPhone, counter, notes }) => {
    const newRequest = {
      id: `REQ-${Math.floor(8000 + Math.random() * 1999)}`,
      customerName: customerName || 'Valued Guest',
      customerPhone: customerPhone || '+91 98XXX XXXXX',
      counter: counter || 'Counter 02 - Main Salon',
      productId: product.id,
      productName: product.name,
      productSku: product.sku,
      productImage: product.image,
      price: product.price,
      timestamp: 'Just now',
      status: 'pending', // 'pending' | 'assigned' | 'in-presentation' | 'completed'
      assignedTo: 'Unassigned',
      notes: notes || 'Requested from interactive showroom digital card'
    };

    setShowroomRequests(prev => [newRequest, ...prev]);
    setActiveCustomerRequest(newRequest);
    return newRequest;
  };

  // Salesman / Admin updates request status
  const updateRequestStatus = (requestId, newStatus, assignedTo) => {
    setShowroomRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        const updated = {
          ...req,
          status: newStatus,
          assignedTo: assignedTo !== undefined ? assignedTo : req.assignedTo
        };
        // If it matches active customer request, keep customer view updated in real-time!
        if (activeCustomerRequest && activeCustomerRequest.id === requestId) {
          setActiveCustomerRequest(updated);
        }
        return updated;
      }
      return req;
    }));
  };

  // Review status toggle
  const toggleReviewApproval = (reviewId) => {
    setReviews(prev => prev.map(r => r.id === reviewId ? { ...r, approved: !r.approved } : r));
  };

  return (
    <JewelleryContext.Provider
      value={{
        theme,
        toggleTheme,
        currentRole,
        setCurrentRole,
        rates,
        updateRates,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        categories,
        setCategories,
        showroomRequests,
        createShowroomRequest,
        updateRequestStatus,
        activeCustomerRequest,
        setActiveCustomerRequest,
        salesmen: SALESMEN,
        reviews,
        toggleReviewApproval,
        wishlist,
        toggleWishlist,
        selectedProduct,
        setSelectedProduct,
        isCalculatorOpen,
        setIsCalculatorOpen,
        isShowroomModalOpen,
        setIsShowroomModalOpen,
        isWishlistOpen,
        setIsWishlistOpen,
        isArchitectureModalOpen,
        setIsArchitectureModalOpen,
        activeCategoryFilter,
        setActiveCategoryFilter,
        searchQuery,
        setSearchQuery
      }}
    >
      {children}
    </JewelleryContext.Provider>
  );
};

export const useJewellery = () => {
  const context = useContext(JewelleryContext);
  if (!context) {
    throw new Error('useJewellery must be used within a JewelleryProvider');
  }
  return context;
};

