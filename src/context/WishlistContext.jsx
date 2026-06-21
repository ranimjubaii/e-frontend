import { createContext, useState, useContext, useEffect, useCallback } from "react";
import API from "../api/axios";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);

  // 1. Wrap fetch in useCallback so it's stable
  const fetchWishlist = useCallback(async () => {
    const currentToken = localStorage.getItem("token");
    
    // If no token, just clear the list and stop
    if (!currentToken) {
      setWishlist([]);
      return;
    }

    setLoading(true);
    try {
      const res = await API.get("/wishlist");
      setWishlist(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Fetch error", err);
      // If server says 401/403, clear the list
      if (err.response?.status === 401) setWishlist([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // 2. The Fix: Listen for the "storage" event or login changes
  useEffect(() => {
    // Initial fetch
    fetchWishlist();

    // Create a function to check for login changes
    const handleAuthChange = () => {
      fetchWishlist();
    };

    // Listen for storage changes (works across tabs or manual updates)
    window.addEventListener("storage", handleAuthChange);
    
    // Custom interval check (optional but helps if you don't use a global Auth state)
    const interval = setInterval(() => {
      const activeToken = localStorage.getItem("token");
      if (activeToken && wishlist.length === 0 && !loading) {
        fetchWishlist();
      }
    }, 2000);

    return () => {
      window.removeEventListener("storage", handleAuthChange);
      clearInterval(interval);
    };
  }, [fetchWishlist, wishlist.length, loading]);

  const toggleWishlist = async (product) => {
    if (!localStorage.getItem("token")) {
      alert("Please login first!");
      return;
    }

    const exists = wishlist.find((item) => item.product_id === product.id);

    try {
      if (exists) {
        await API.delete(`/wishlist/${exists.id}`);
        setWishlist((prev) => prev.filter((item) => item.id !== exists.id));
      } else {
        await API.post("/wishlist", { product_id: product.id });
        fetchWishlist(); 
      }
    } catch (err) {
      console.error("Sync failed", err);
    }
  };

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, loading, fetchWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);