"use client";
import { useAuth, useUser } from "@clerk/nextjs";
import axios from "axios";
import { useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import toast, { Toaster } from "react-hot-toast";

export const AppContext = createContext();

export const useAppContext = () => {
  return useContext(AppContext);
};

export const AppContextProvider = (props) => {
  const currency = process.env.NEXT_PUBLIC_CURRENCY;
  const router = useRouter();
  const { user, isLoaded } = useUser();

  const { getToken } = useAuth();

  const [products, setProducts] = useState([]);
  const [userData, setUserData] = useState(false);
  const [isSeller, setIsSeller] = useState(false);
  const [cartItems, setCartItems] = useState({});

  const fetchProductData = async () => {
    try {
      const { data } = await axios.get("/api/product/list");
      if (data.success) {
        setProducts(data.products);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  useEffect(() => {
    fetchProductData();
  }, []);

  const fetchUserData = useCallback(async () => {
    try {
      const token = await getToken();

      if (user?.publicMetadata?.role == "seller") {
        setIsSeller(true);
      }
      // console.log("Clerk token:", token);

      const { data } = await axios.get("/api/user/data", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.success) {
        setUserData(data.user);
        setCartItems(data.user.cartItem || {});
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("fetchUserData error:", error);
      toast.error(error.message);
    }
  }, [getToken, user]);

  const addToCart = async (itemId) => {
    const previousCart = cartItems;
    const cartData = { ...cartItems };

    cartData[itemId] = (cartData[itemId] || 0) + 1;

    // Update the UI immediately
    setCartItems(cartData);

    // Guests can use the local cart
    if (!user) {
      toast.success("Item added to cart");
      return;
    }

    try {
      const token = await getToken();

      const { data } = await axios.post(
        "/api/cart/update",
        { cartData },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!data.success) {
        throw new Error(data.message || "Failed to update cart");
      }

      // Show success only after the server confirms the update
      toast.success("Item added to cart");
    } catch (error) {
      // Restore the previous cart if saving failed
      setCartItems(previousCart);

      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Failed to add item to cart",
      );
    }
  };

  const updateCartQuantity = async (itemId, quantity) => {
    let cartData = structuredClone(cartItems);
    if (quantity === 0) {
      delete cartData[itemId];
    } else {
      cartData[itemId] = quantity;
    }
    setCartItems(cartData);

    if (user) {
      try {
        const token = await getToken();
        await axios.post(
          "/api/cart/update",
          { cartData },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        toast.success("Cart updated successfully");
      } catch (error) {
        toast.error("Failed to update cart: " + error.message);
      }
    }
  };

  const getCartCount = () => {
    let totalCount = 0;
    for (const items in cartItems) {
      if (cartItems[items] >= 0) {
        totalCount += cartItems[items];
      }
    }
    console.log("Cart items:", cartItems);
    console.log("Cart count:", totalCount);
    return totalCount;
  };

  const getCartAmount = () => {
    let totalAmount = 0;
    for (const items in cartItems) {
      const itemInfo = products.find(
        (product) => String(product._id) === String(items),
      );

      if (cartItems[items] > 0 && itemInfo) {
        totalAmount += itemInfo.offerPrice * cartItems[items];
      }
    }
    return Math.floor(totalAmount * 100) / 100;
  };

  useEffect(() => {
    if (!isLoaded || !user) return;

    let isActive = true;

    const loadUserData = async () => {
      try {
        await fetchUserData();
      } finally {
        if (isActive) {
          isActive = false;
        }
      }
    };

    void loadUserData();

    return () => {
      isActive = false;
    };
  }, [isLoaded, user, fetchUserData]);

  const value = {
    user,
    getToken,
    currency,
    router,
    isSeller,
    setIsSeller,
    userData,
    fetchUserData,
    products,
    fetchProductData,
    cartItems,
    setCartItems,
    addToCart,
    updateCartQuantity,
    getCartCount,
    getCartAmount,
  };

  return (
    <>
      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          duration: 4000,
          style: {
            background: "#1f2937",
            color: "#ffffff",
            borderRadius: "10px",
            padding: "14px 16px",
          },
          success: {
            iconTheme: {
              primary: "#22c55e",
              secondary: "#ffffff",
            },
          },
          error: {
            iconTheme: {
              primary: "#ef4444",
              secondary: "#ffffff",
            },
          },
        }}
      />
      <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
    </>
  );
};
