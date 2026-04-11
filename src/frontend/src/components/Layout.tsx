import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import type { CartItem, Product } from "@/types";
import { type ReactNode, createContext, useContext } from "react";

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  totalPrice: number;
  totalSavings: number;
  addItem: (
    product: Product,
    size: string,
    color: string,
    quantity?: number,
  ) => void;
  removeItem: (productId: string, size: string, color: string) => void;
  updateQuantity: (
    productId: string,
    size: string,
    color: string,
    quantity: number,
  ) => void;
  clearCart: () => void;
  hasItem: (productId: string, size?: string, color?: string) => boolean;
}

interface WishlistContextValue {
  ids: Set<string>;
  add: (id: string) => void;
  remove: (id: string) => void;
  toggle: (id: string) => void;
  contains: (id: string) => boolean;
  count: number;
}

const CartContext = createContext<CartContextValue | null>(null);
const WishlistContext = createContext<WishlistContextValue | null>(null);

export function useCartContext() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCartContext must be used within Layout");
  return ctx;
}

export function useWishlistContext() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlistContext must be used within Layout");
  return ctx;
}

interface LayoutProps {
  children: ReactNode;
  fullWidth?: boolean;
}

export function Layout({ children, fullWidth = false }: LayoutProps) {
  const cart = useCart();
  const wishlist = useWishlist();

  return (
    <CartContext.Provider value={cart}>
      <WishlistContext.Provider value={wishlist}>
        <div className="min-h-screen flex flex-col bg-background">
          <Header cartCount={cart.itemCount} wishlistCount={wishlist.count} />
          <main
            className={
              fullWidth
                ? "flex-1"
                : "flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6"
            }
          >
            {children}
          </main>
          <Footer />
        </div>
      </WishlistContext.Provider>
    </CartContext.Provider>
  );
}
